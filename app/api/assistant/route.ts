import { NextResponse, after } from "next/server";
import { askAssistant, MAX_HISTORY, MAX_QUESTION_CHARS, type AskResult, type Turn } from "@/lib/assistant/answer";
import { recordQuestion } from "@/lib/assistant/guard";
import { getAboutTopic, getReadyTopics, matchReady } from "@/lib/assistant/ready";
import { backAt } from "@/lib/directory/guard";
import { site } from "@/lib/site";
import { readJson } from "@/lib/staff-api";
import { getServiceClient } from "@/lib/supabase/server";
import { todayInCisco } from "@/lib/series";
import { tooMany } from "@/lib/together/access";

const office = [site.phone, site.email].filter(Boolean).join(" or ");

const FAILED: Record<Exclude<AskResult, { ok: true }>["reason"], string> = {
  "not-configured": `The church assistant isn't turned on yet. The church office can help: ${office}.`,
  unavailable: `The church assistant couldn't answer just now. Please try again in a minute, or reach the church office: ${office}.`,
  refused: `That's one the church assistant can't help with. The church office can: ${office}.`,
};

function cleanHistory(raw: unknown): Turn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((t): t is Turn => typeof t?.question === "string" && typeof t?.answer === "string")
    .slice(-MAX_HISTORY)
    .map((t) => ({ question: t.question.slice(0, MAX_QUESTION_CHARS), answer: t.answer.slice(0, 1200) }))
    .filter((t) => t.question.trim() && t.answer.trim());
}

type Row = { question: string; answer: string; sermon_slugs: string[]; excerpt_count: number; outcome: string; follow_up: boolean; metadata: Record<string, unknown> };

function save(row: Row) {
  after(async () => {
    const db = getServiceClient();
    if (db) await db.from("cisco_assistant_questions").insert(row);
  });
}

/**
 * One question to the church assistant (/ask). Every question is saved — without
 * anything about who asked.
 *
 * Cheapest first: a tapped quick answer ({ ready }) is only logged (the page
 * already showed it); a typed question that means a quick answer gets it from
 * site data; only the rest go to the model.
 */
export async function POST(request: Request) {
  const body = await readJson<{ question?: unknown; history?: unknown; from?: unknown; ready?: unknown; about?: unknown }>(request);
  const from = typeof body?.from === "string" && body.from.startsWith("/") ? body.from.slice(0, 200) : null;
  const about = typeof body?.about === "string" && /^[a-z0-9-]{1,120}$/.test(body.about) ? body.about : null;

  if (typeof body?.ready === "string") {
    if (!tooMany(request, "assistant-ready", 40, 10 * 60_000)) {
      const id = body.ready;
      const topic = id.startsWith("about-")
        ? (await getAboutTopic(id.slice("about-".length)))?.topic
        : (await getReadyTopics()).find((t) => t.id === id);
      if (topic) {
        save({ question: topic.question, answer: topic.reply.answer, sermon_slugs: topic.reply.sermons.map((s) => s.slug), excerpt_count: 0, outcome: "ready", follow_up: false, metadata: { from, tapped: true } });
      }
    }
    return NextResponse.json({ ok: true });
  }

  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question) return NextResponse.json({ error: "Type a question first." }, { status: 400 });
  if (question.length > MAX_QUESTION_CHARS) {
    return NextResponse.json({ error: `Please keep it under ${MAX_QUESTION_CHARS} characters.` }, { status: 400 });
  }
  const history = cleanHistory(body?.history);

  if (history.length === 0 && !about) {
    const topic = matchReady(question, await getReadyTopics());
    if (topic) {
      if (!tooMany(request, "assistant-ready", 40, 10 * 60_000)) save({ question, answer: topic.reply.answer, sermon_slugs: topic.reply.sermons.map((s) => s.slug), excerpt_count: 0, outcome: "ready", follow_up: false, metadata: { from, matched: topic.id } });
      return NextResponse.json({ reply: topic.reply });
    }
  }

  const paused = await recordQuestion();
  if (paused) {
    return NextResponse.json(
      { error: `The church assistant is resting and will be back around ${backAt(paused)}. The church office can help: ${office}.` },
      { status: 503 },
    );
  }
  if (tooMany(request, "assistant", 20, 10 * 60_000) || tooMany(request, "assistant-day", 80, 24 * 60 * 60_000)) {
    return NextResponse.json({ error: "That's a lot of questions in a short time. Please wait a few minutes and try again." }, { status: 429 });
  }

  const started = Date.now();
  const result = await askAssistant(question, history, todayInCisco(), about);

  save({
    question,
    answer: result.ok ? result.reply.answer : "",
    sermon_slugs: result.ok ? result.reply.sermons.map((s) => s.slug) : [],
    excerpt_count: result.ok ? result.reply.excerpts.length : 0,
    outcome: result.ok ? "answered" : result.reason === "refused" ? "refused" : "unavailable",
    follow_up: history.length > 0,
    metadata: { from, ms: Date.now() - started, ...(about ? { about } : {}), ...(result.ok ? { need: result.reply.need } : {}), ...(result.repeat ? { repeat: true } : {}), ...(result.ok ? {} : { reason: result.reason }) },
  });

  if (!result.ok) {
    return NextResponse.json({ error: FAILED[result.reason] }, { status: result.reason === "refused" ? 200 : 503 });
  }
  return NextResponse.json({ reply: result.reply });
}
