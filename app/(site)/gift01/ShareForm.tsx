"use client";

import { useState, type FormEvent } from "react";
import { CONVERSATION, SHARE_KINDS, SHARE_LIMITS } from "@/lib/gift01/share";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

const box =
  "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-[1.08rem] text-ink placeholder:text-ink/45 focus:border-teal focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";

const choice =
  "choice-tile flex cursor-pointer items-start gap-3 rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-[1.05rem] leading-snug text-ink has-[:checked]:border-teal has-[:checked]:bg-teal/8 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-coral";

export function ShareForm() {
  const [name, setName] = useState("");
  const [kinds, setKinds] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState<"" | "yes" | "no">("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  function toggle(kind: string) {
    setKinds((k) => (k.includes(kind) ? k.filter((x) => x !== kind) : [...k, kind]));
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setStatus({ state: "error", message: "Please add your name." });
    if (!message.trim()) return setStatus({ state: "error", message: "Please write what’s on your mind." });
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/gift01/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, kinds, message, conversation, contact, website }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && body?.ok) return setStatus({ state: "sent" });
      setStatus({ state: "error", message: body?.error ?? "That didn’t send. Please try again in a minute." });
    } catch {
      setStatus({ state: "error", message: "That didn’t send. Check your connection and try again." });
    }
  }

  if (status.state === "sent") {
    const first = name.trim().split(/\s+/)[0];
    return (
      <div role="status" className="rounded-3xl bg-deepsea px-7 py-10 text-white shadow-[var(--shadow-card-lift)] sm:px-10">
        <p className="font-display text-[clamp(1.9rem,4vw,2.6rem)] leading-tight font-extrabold tracking-[-0.03em]">
          Sent. Thank you, {first}.
        </p>
        <p className="mt-3 max-w-[36rem] text-[1.12rem] leading-[1.65] text-white/85">
          {conversation === "yes"
            ? "We’ve received it, and we’ll be in touch about a time to talk."
            : "We’ve received it, and we’re grateful you took the time to share it."}
        </p>
      </div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form onSubmit={send} noValidate className="relative rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
      <div>
        <label htmlFor="share-name" className="font-display text-[1.3rem] font-extrabold text-ink">
          Your name
        </label>
        <input
          id="share-name"
          name="name"
          autoComplete="name"
          required
          maxLength={SHARE_LIMITS.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`${box} mt-2`}
        />
      </div>

      <fieldset className="mt-10">
        <legend className="font-display text-[1.3rem] font-extrabold text-ink">What would you like to share?</legend>
        <p className="mt-1 text-[1rem] text-ink/70">Check any that fit.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SHARE_KINDS.map((k) => (
            <label key={k} className={choice}>
              <input
                type="checkbox"
                checked={kinds.includes(k)}
                onChange={() => toggle(k)}
                className="mt-0.5 h-5 w-5 flex-none accent-teal"
              />
              <span>{k}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="share-message" className="block text-[1.08rem] leading-[1.6] text-ink/90">
          Please share what is on your mind. If you have a concern about a decision, help us understand your
          perspective and what you would like to discuss.
        </label>
        <textarea
          id="share-message"
          name="message"
          required
          rows={7}
          maxLength={SHARE_LIMITS.message}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${box} mt-3 min-h-[11rem] leading-[1.6]`}
        />
      </div>

      <fieldset className="mt-10">
        <legend className="font-display text-[1.3rem] font-extrabold text-ink">
          Would you like a personal conversation?
        </legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(["yes", "no"] as const).map((v) => (
            <label key={v} className={choice}>
              <input
                type="radio"
                name="conversation"
                value={v}
                checked={conversation === v}
                onChange={() => setConversation(v)}
                className="mt-0.5 h-5 w-5 flex-none accent-teal"
              />
              <span>{CONVERSATION[v]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="share-contact" className="block text-[1.08rem] text-ink/90">
          Phone number or other preferred way to contact you <span className="text-ink/60">(optional)</span>
        </label>
        <input
          id="share-contact"
          name="contact"
          autoComplete="tel"
          maxLength={SHARE_LIMITS.contact}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className={`${box} mt-2`}
        />
      </div>

      {/* Only bots fill this in */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {status.state === "error" && (
        <p role="alert" className="mt-8 rounded-xl bg-coral/10 px-4 py-3 text-[1.02rem] font-semibold text-clay">
          {status.message}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={sending} className="btn-coral cursor-pointer text-[1.05rem] disabled:opacity-60">
          {sending ? "Sending…" : "Send"}
        </button>
        <p className="text-[0.98rem] text-ink/70">It goes straight to our church leadership.</p>
      </div>
    </form>
  );
}
