"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { AssistantReply } from "@/lib/assistant/answer";
import type { SermonCard } from "@/lib/assistant/knowledge";
import { formatDateShort } from "@/lib/format";

type Visit = { times: { day: string; time: string; label: string }[]; address: string; mapUrl: string };
type Contact = { phone: string | null; email: string | null };
type Entry = { id: number; question: string; reply?: AssistantReply; error?: string; pending?: boolean };

const MAX_CHARS = 500;

const STARTERS = [
  "What time is worship on Sunday?",
  "Which sermons have a video?",
  "Has Preacher Joe taught about being a church family?",
  "What handouts are there for the latest sermon?",
];

const link =
  "font-semibold text-coral underline decoration-coral/35 underline-offset-4 transition-colors duration-300 hover:text-clay hover:decoration-clay active:text-clay";

export function Assistant({ visit, contact }: { visit: Visit; contact: Contact }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [draft, setDraft] = useState("");
  const lastRef = useRef<HTMLLIElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const busy = entries.some((e) => e.pending);

  async function ask(question: string) {
    const q = question.trim().slice(0, MAX_CHARS);
    if (!q || busy) return;
    const id = Date.now();
    const history = entries
      .filter((e) => e.reply)
      .slice(-3)
      .map((e) => ({ question: e.question, answer: e.reply!.answer }));

    setEntries((list) => [...list, { id, question: q, pending: true }]);
    setDraft("");
    requestAnimationFrame(() => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      lastRef.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    });

    let update: Partial<Entry>;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history, from: document.referrer ? new URL(document.referrer).pathname : null }),
      });
      const data = (await res.json()) as { reply?: AssistantReply; error?: string };
      update = data.reply ? { reply: data.reply } : { error: data.error ?? "That didn’t go through. Please try again." };
    } catch {
      update = { error: "That didn’t go through — check your connection and try again." };
    }
    setEntries((list) => list.map((e) => (e.id === id ? { ...e, ...update, pending: false } : e)));
  }

  function startOver() {
    setEntries([]);
    inputRef.current?.focus();
  }

  return (
    <div className="mt-10">
      {entries.length > 0 && (
        <ol className="space-y-12" aria-live="polite">
          {entries.map((entry, i) => (
            <li key={entry.id} ref={i === entries.length - 1 ? lastRef : undefined} className="ask-enter scroll-mt-8">
              <p className="font-display text-[1.45rem] leading-[1.2] font-bold tracking-[-0.02em] text-teal sm:text-[1.65rem]">
                {entry.question}
              </p>
              <div className="mt-4">
                {entry.pending && (
                  <p className="ask-thinking text-[1.05rem] text-ink/60">Looking through the sermons and church details…</p>
                )}
                {entry.error && <p className="text-[1.05rem] leading-[1.7] text-clay">{entry.error}</p>}
                {entry.reply && <Answer reply={entry.reply} visit={visit} contact={contact} />}
              </div>
            </li>
          ))}
        </ol>
      )}

      <form
        className={entries.length > 0 ? "mt-14" : ""}
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <div className="rounded-2xl bg-white p-2 shadow-panel-light ring-1 ring-ink/10 transition-shadow duration-300 focus-within:ring-2 focus-within:ring-teal">
          <textarea
            id="ask-input"
            ref={inputRef}
            rows={2}
            maxLength={MAX_CHARS}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(draft);
              }
            }}
            placeholder={entries.length ? "Ask another question" : "What would you like to know?"}
            className="block w-full resize-none rounded-xl bg-transparent px-4 pt-3 pb-1 text-[1.15rem] leading-[1.5] text-ink placeholder:text-ink/45 focus:outline-none focus-visible:outline-none"
          />
          <div className="flex items-center justify-between gap-3 px-2 pb-1">
            {entries.length > 0 ? (
              <button
                type="button"
                onClick={startOver}
                disabled={busy}
                className="rounded-full px-3 py-2 text-[0.9rem] font-semibold text-teal transition-colors duration-300 hover:bg-teal/10 hover:text-deepsea active:bg-teal/15 disabled:opacity-40"
              >
                Start over
              </button>
            ) : (
              <span />
            )}
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="btn-coral rounded-full !px-6 !py-2.5 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {busy ? "Looking…" : "Ask"}
            </button>
          </div>
        </div>
      </form>

      {entries.length === 0 && (
        <div className="mt-8">
          <p className="text-[0.95rem] font-semibold text-ink/70">Try one of these</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {STARTERS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full bg-sand px-4 py-2.5 text-left text-[0.95rem] leading-snug text-ink transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-px hover:bg-teal/10 active:scale-[0.97]"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-14 max-w-[60ch] text-[0.88rem] leading-[1.7] text-ink/60">
        Answers come from the sermons and church details on this site, and now and then one may miss — the lesson
        pages have the whole story. Questions are saved, without your name, so we can see what people are looking for.
      </p>
    </div>
  );
}

function Answer({ reply, visit, contact }: { reply: AssistantReply; visit: Visit; contact: Contact }) {
  return (
    <div>
      <p className="max-w-[62ch] text-[1.1rem] leading-[1.7] whitespace-pre-line text-ink/88">{reply.answer}</p>

      {reply.visit && (
        <div className="mt-6 rounded-2xl bg-deepsea p-6 text-cloud shadow-card">
          <ul className="space-y-1.5">
            {visit.times.map((t) => (
              <li key={`${t.day}-${t.time}`} className="text-[1.02rem]">
                <span className="font-bold text-marigold">
                  {t.day} {t.time}
                </span>{" "}
                {t.label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[1.02rem]">{visit.address}</p>
          <a
            href={visit.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-semibold text-marigold underline decoration-marigold/40 underline-offset-4 transition-colors duration-300 hover:decoration-marigold active:opacity-80"
          >
            Get directions
          </a>
        </div>
      )}

      {reply.sermons.length > 0 && (
        <ul className="mt-7 space-y-4">
          {reply.sermons.map((s) => (
            <li key={s.slug}>
              <SermonResult sermon={s} />
            </li>
          ))}
        </ul>
      )}

      {reply.excerpts.length > 0 && (
        <div className="mt-8 space-y-6">
          {reply.excerpts.map((x) => (
            <figure key={x.text} className="border-l-[3px] border-coral pl-5">
              <blockquote className="max-w-[56ch] text-[1.12rem] leading-[1.6] font-medium text-ink">
                “{x.text}”
              </blockquote>
              <figcaption className="mt-2 text-[0.9rem] text-ink/65">
                Preacher Joe,{" "}
                <Link href={`/sermons/${x.slug}`} className={link}>
                  {x.title}
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {reply.contact && (contact.phone || contact.email) && (
        <div className="mt-7 rounded-2xl bg-sand p-5">
          <p className="font-semibold text-ink">Talk with someone at the church</p>
          <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[1.02rem]">
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`} className={link}>
                Call {contact.phone}
              </a>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} className={link}>
                Email the office
              </a>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

function SermonResult({ sermon }: { sermon: SermonCard }) {
  const has: string[] = [];
  if (sermon.released) {
    has.push(sermon.watch ? "Video" : "No video");
    if (sermon.slides) has.push("Slides");
    has.push(...sermon.handouts);
  } else {
    has.push("Coming up");
  }

  return (
    <div className="flex gap-4 rounded-2xl bg-white p-3.5 shadow-card sm:gap-5 sm:p-4">
      {sermon.artwork && (
        <Link href={sermon.href} className="block shrink-0 self-start" tabIndex={-1} aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element -- small thumbnail of a local image */}
          <img
            src={sermon.artwork}
            alt=""
            loading="lazy"
            className="aspect-video w-24 rounded-lg object-cover shadow-photo transition-transform duration-300 ease-[var(--ease-spring)] hover:-rotate-1 sm:w-36"
          />
        </Link>
      )}
      <div className="min-w-0">
        <Link
          href={sermon.href}
          className="font-display text-[1.15rem] leading-tight font-bold tracking-[-0.01em] text-ink transition-colors duration-300 hover:text-teal active:text-deepsea"
        >
          {sermon.title}
        </Link>
        <p className="mt-1 text-[0.88rem] text-ink/65">
          {formatDateShort(sermon.date)}
          {sermon.series ? ` · ${sermon.series}` : ""}
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Available">
          {has.map((h) => (
            <li
              key={h}
              className={`rounded-full px-2.5 py-0.5 text-[0.78rem] font-semibold ${
                h === "No video" ? "bg-ink/6 text-ink/60" : h === "Coming up" ? "bg-marigold/30 text-ink" : "bg-teal/10 text-deepsea"
              }`}
            >
              {h}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem]">
          <Link href={sermon.href} className={link}>
            Open the lesson
          </Link>
          {sermon.watch &&
            (sermon.watch.external ? (
              <a href={sermon.watch.href} target="_blank" rel="noopener noreferrer" className={link}>
                Watch
              </a>
            ) : (
              <Link href={sermon.watch.href} className={link}>
                Watch
              </Link>
            ))}
        </p>
      </div>
    </div>
  );
}
