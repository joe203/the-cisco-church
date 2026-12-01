import { NextResponse, after } from "next/server";
import { askAssistant, MAX_HISTORY, MAX_QUESTION_CHARS, type AskResult, type Turn } from "@/lib/assistant/answer";
import { recordQuestion } from "@/lib/assistant/guard";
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

/** One question to the church assistant (/ask). Every question is saved — without anything about who asked. */
export async function POST(request: Request) {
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

  const body = await readJson<{ question?: unknown; history?: unknown; from?: unknown }>(request);
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question) return NextResponse.json({ error: "Type a question first." }, { status: 400 });
  if (question.length > MAX_QUESTION_CHARS) {
    return NextResponse.json({ error: `Please keep it under ${MAX_QUESTION_CHARS} characters.` }, { status: 400 });
  }
  const history = cleanHistory(body?.history);
  const from = typeof body?.from === "string" && body.from.startsWith("/") ? body.from.slice(0, 200) : null;

  const started = Date.now();
  const result = await askAssistant(question, history, todayInCisco());

  after(async () => {
    const db = getServiceClient();
    if (!db) return;
    await db.from("cisco_assistant_questions").insert({
      question,
      answer: result.ok ? result.reply.answer : "",
      sermon_slugs: result.ok ? result.reply.sermons.map((s) => s.slug) : [],
      excerpt_count: result.ok ? result.reply.excerpts.length : 0,
      outcome: result.ok ? "answered" : result.reason === "refused" ? "refused" : "unavailable",
      follow_up: history.length > 0,
      metadata: { from, ms: Date.now() - started, ...(result.ok ? {} : { reason: result.reason }) },
    });
  });

  if (!result.ok) {
    return NextResponse.json({ error: FAILED[result.reason] }, { status: result.reason === "refused" ? 200 : 503 });
  }
  return NextResponse.json({ reply: result.reply });
}
