import { NextResponse } from "next/server";
import { adminEmails } from "@/lib/bulletin/inbound";
import { CONVERSATION, SHARE_KINDS, SHARE_LIMITS } from "@/lib/gift01/share";
import { mailConfigured, sendMailOne } from "@/lib/mail";
import { readJson } from "@/lib/staff-api";
import { tooMany } from "@/lib/together/access";

type Body = {
  name?: unknown;
  kinds?: unknown;
  message?: unknown;
  conversation?: unknown;
  contact?: unknown;
  website?: unknown;
};

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "";

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

/**
 * "We Want to Hear From You" from /gift01. Emailed to the admins only (concerns
 * can be personal, so not the church office); nothing is stored. Sent as a
 * notice from no-reply, never as the person; Reply-To is their email if they
 * gave one as their contact.
 */
export async function POST(request: Request) {
  if (tooMany(request, "gift01-share", 6, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a bit, or talk with us in person." }, { status: 429 });
  }
  const body = await readJson<Body>(request);
  if (!body) return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });

  // Hidden field only a bot fills in: pretend it worked.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, SHARE_LIMITS.name);
  const message = clean(body.message, SHARE_LIMITS.message);
  const contact = clean(body.contact, SHARE_LIMITS.contact);
  const kinds = Array.isArray(body.kinds)
    ? SHARE_KINDS.filter((k) => (body.kinds as unknown[]).includes(k))
    : [];
  const conversation =
    body.conversation === "yes" ? CONVERSATION.yes : body.conversation === "no" ? CONVERSATION.no : "";

  if (!name) return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  if (!message) return NextResponse.json({ error: "Please write what’s on your mind." }, { status: 400 });
  if (!mailConfigured()) {
    return NextResponse.json({ error: "Sending isn’t available right now. Please talk with us in person." }, { status: 503 });
  }

  const to = await adminEmails();
  if (to.length === 0) {
    return NextResponse.json({ error: "That didn’t send. Please try again in a minute." }, { status: 502 });
  }

  const text = [
    `From: ${name}`,
    "",
    "What they'd like to share:",
    kinds.length ? kinds.map((k) => `  - ${k}`).join("\n") : "  (nothing checked)",
    "",
    "What's on their mind:",
    message,
    "",
    "Would they like a personal conversation?",
    `  ${conversation || "(not answered)"}`,
    "",
    `Best way to reach them: ${contact || "(left blank)"}`,
    "",
    "Sent from \"We Want to Hear From You\" at theciscochurch.org/gift01",
  ].join("\n");

  const wantsTalk = conversation === CONVERSATION.yes ? " (would like to talk)" : "";
  const sent = await sendMailOne({
    to: to.join(","),
    subject: `We want to hear from you: ${name}${wantsTalk}`,
    text,
    replyTo: EMAIL.test(contact) ? contact : undefined,
  });
  if (!sent.ok) {
    return NextResponse.json({ error: "That didn’t send. Please try again in a minute." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
