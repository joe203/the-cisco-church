import { createHmac, timingSafeEqual } from "node:crypto";
import { formatDate } from "@/lib/format";
import { sendMail } from "@/lib/mail";
import { getServiceClient } from "@/lib/supabase/server";
import { extractBulletin, type ExtractResult } from "./import";
import { saveImported } from "./staff-data";
import { cleanSection } from "./schema";
import type { ExtraSection, StaffMember, StaffRole } from "./types";

/**
 * Bulletin-by-email. A staff member emails the finished PDF to
 * bulletin@theciscochurch.org; Mailgun forwards it to /api/inbound/bulletin;
 * this turns it into a DRAFT and replies with a link. Nothing is ever
 * published from here — a person still reads the draft and presses Publish.
 */

const SITE = "https://theciscochurch.org";
const MAX_AGE_SECONDS = 300;
export const MAX_PDF_BYTES = 15 * 1024 * 1024;

/** Mailgun signs every webhook: HMAC-SHA256(signing key, timestamp + token). */
export function verifyMailgunSignature(timestamp: string, token: string, signature: string): boolean {
  const key = process.env.MAILGUN_SIGNING_KEY;
  if (!key || !timestamp || !token || !signature) return false;
  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!Number.isFinite(age) || age > MAX_AGE_SECONDS) return false;
  const expected = createHmac("sha256", key).update(timestamp + token).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** "Cyndi K <cyndi@x.com>" → "cyndi@x.com" */
export function addressOf(from: string): string {
  const match = from.match(/<([^>]+)>/);
  return (match ? match[1] : from).trim().toLowerCase();
}

/** Mailgun's receiving servers, as they name themselves in Authentication-Results. */
const MAILGUN_AUTHSERV = /^mx[a-z]?\.mailgun\.org$/i;

/**
 * Did the sender's mail provider really send this, according to Mailgun?
 *
 * Mailgun reports its checks in two ways, and does NOT always add the first:
 *   - X-Mailgun-Dkim-Check-Result: Pass (only sometimes — 2026-12-17, two of
 *     three real Gmail sends arrived without it and were wrongly refused);
 *   - the standard Authentication-Results header it prepends, e.g.
 *     "mxa.mailgun.org; dkim=pass header.d=gmail.com; …; dmarc=pass … header.from=gmail.com".
 * Either is accepted. For the second, only the TOPMOST Authentication-Results
 * counts (Mailgun prepends; anything below it came with the message and could
 * be forged), it must be written by a mailgun.org server, and the passing DKIM
 * or DMARC result must be for the domain in the visible From address. SPF
 * alone is not accepted — it covers only the hidden envelope sender.
 */
export function senderVerified(fields: Record<string, string>, fromAddress = ""): boolean {
  const checkValues: string[] = [];
  for (const [name, value] of Object.entries(fields)) {
    if (/^x-mailgun-dkim-check-result$/i.test(name)) checkValues.push(value);
  }
  let headers: [string, string][] = [];
  try {
    headers = JSON.parse(fields["message-headers"] ?? "[]") as [string, string][];
  } catch {
    headers = [];
  }
  for (const [name, value] of headers) {
    if (/^x-mailgun-dkim-check-result$/i.test(name)) checkValues.push(String(value));
  }
  if (checkValues.some((v) => v.trim().toLowerCase() === "pass")) return true;

  const fromDomain = (fromAddress || addressOf(fields["from"] ?? fields["sender"] ?? "")).split("@")[1] ?? "";
  if (!fromDomain) return false;
  const top = headers.find(([name]) => /^authentication-results$/i.test(name))?.[1];
  return mailgunResultPasses(String(top ?? ""), fromDomain);
}

/** One Authentication-Results value, written by Mailgun, vouching for fromDomain. */
export function mailgunResultPasses(value: string, fromDomain: string): boolean {
  const [authserv, ...rest] = value.split(";");
  if (!/^\s*[a-z0-9.-]+\.mailgun\.org\s*$/i.test(authserv ?? "")) return false;
  const domain = fromDomain.trim().toLowerCase();
  const aligned = (d: string) => {
    const x = d.trim().toLowerCase().replace(/^"|"$/g, "");
    return x === domain || domain.endsWith(`.${x}`);
  };
  for (const raw of rest) {
    const part = raw.trim();
    const dkim = part.match(/^dkim=pass\b.*?\bheader\.d=([^\s;]+)/i);
    if (dkim && aligned(dkim[1])) return true;
    const dmarc = part.match(/^dmarc=pass\b.*?\bheader\.from=([^\s;]+)/i);
    if (dmarc && aligned(dmarc[1])) return true;
  }
  return false;
}

/**
 * What Mailgun actually told us about a message's authenticity, kept on the
 * inbound log when a message is turned away so the cause is visible instead of
 * guessed. Header NAMES plus the values of the authentication headers only —
 * never the body, addresses beyond the sender, or attachments.
 */
export function authDiagnostics(fields: Record<string, string>): Record<string, unknown> {
  const AUTH = /^(x-mailgun-|authentication-results$|arc-authentication-results$|received-spf$)/i;
  const fieldNames = Object.keys(fields).filter((n) => !/^(body-|stripped-|attachment-)/i.test(n));
  const auth: [string, string][] = [];
  let headerNames: string[] = [];
  const dkimDomains: string[] = [];
  for (const [name, value] of Object.entries(fields)) {
    if (AUTH.test(name)) auth.push([name, value.slice(0, 500)]);
  }
  try {
    const headers = JSON.parse(fields["message-headers"] ?? "[]") as [string, string][];
    headerNames = headers.map(([n]) => n);
    for (const [name, value] of headers) {
      if (AUTH.test(name)) auth.push([name, String(value).slice(0, 500)]);
      if (/^dkim-signature$/i.test(name)) {
        const d = String(value).match(/\bd=([^;\s]+)/i);
        if (d) dkimDomains.push(d[1].toLowerCase());
      }
    }
  } catch {
    headerNames = ["(message-headers unparseable)"];
  }
  return { field_names: fieldNames, header_names: headerNames, auth_headers: auth, dkim_signed_by: dkimDomains };
}

/** Told to a real staff member whose message could not be verified — never silence. */
export const UNVERIFIED_REPLY =
  `Your email to bulletin@ reached the website, but I couldn't confirm it really came from your email account, so I didn't read it. Nothing was changed on the website.\n\n` +
  `Joe has been told and is looking into it. In the meantime you can upload the PDF yourself:\n${SITE}/staff`;

export async function replyUnverified(staff: StaffMember, subject: string): Promise<void> {
  await reply(staff, subject ? `Re: ${subject}` : "Your bulletin email", UNVERIFIED_REPLY);
}

export async function findStaffByEmail(email: string): Promise<StaffMember | null> {
  const db = getServiceClient();
  if (!db) return null;
  const { data } = await db
    .from("cisco_staff")
    .select("user_id, email, name, role")
    .ilike("email", email)
    .maybeSingle();
  return data
    ? {
        user_id: data.user_id as string,
        email: data.email as string,
        name: (data.name as string | null) ?? null,
        role: data.role as StaffRole,
      }
    : null;
}

export async function adminEmails(): Promise<string[]> {
  const db = getServiceClient();
  if (!db) return [];
  const { data } = await db.from("cisco_staff").select("email").eq("role", "admin");
  return (data ?? []).map((r) => String(r.email).toLowerCase());
}

export type InboundMessage = {
  messageId: string;
  staff: StaffMember;
  subject: string;
  pdf: Buffer | null;
};

const FAILURES: Record<Exclude<ExtractResult, { ok: true }>["reason"], string> = {
  "not-configured": "Reading bulletins isn't switched on for the website right now.",
  unreadable: "The PDF couldn't be read. This sometimes happens when a Word file has only been renamed to .pdf.",
  "no-date": "The Sunday's date couldn't be found on the bulletin.",
  refused: "That file couldn't be processed.",
  unavailable: "The reading service had a problem. Waiting a few minutes and sending it again usually fixes this.",
};

async function reply(staff: StaffMember, subject: string, body: string) {
  const to = [...new Set([staff.email.toLowerCase(), ...(await adminEmails())])];
  const first = staff.name?.split(" ")[0] ?? "";
  await sendMail({
    to,
    subject,
    text: `${first ? `Hi ${first},` : "Hello,"}\n\n${body}\n\n— The Cisco Church website\n`,
  });
}

const headingKey = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/**
 * The "ready" email's word on sections beyond the regular ones. They go on the
 * page as printed (the paper is already approved); this only says so, and
 * marks which are new since the Sunday before.
 */
async function extrasNote(date: string, extras: ExtraSection[]): Promise<string> {
  if (extras.length === 0) return "";
  const db = getServiceClient();
  let before = new Set<string>();
  if (db) {
    const { data } = await db
      .from("cisco_bulletins")
      .select("extra_sections")
      .lt("bulletin_date", date)
      .order("bulletin_date", { ascending: false })
      .limit(1)
      .maybeSingle();
    const prev = cleanSection("extra_sections", data?.extra_sections);
    before = new Set(prev.map((x) => headingKey(x.heading)));
  }
  const fresh = extras.filter((x) => !before.has(headingKey(x.heading)));
  const repeat = extras.filter((x) => before.has(headingKey(x.heading)));
  const names = (list: ExtraSection[]) => list.map((x) => `"${x.heading}"`).join(", ");
  const lines: string[] = [];
  if (fresh.length) {
    lines.push(
      `New this week: the paper has ${fresh.length === 1 ? "a section" : "sections"} the website doesn't usually show — ${names(fresh)}. ` +
        `${fresh.length === 1 ? "It's" : "They're"} on the bulletin page as printed. Nothing for you to do, but you can change or remove ${fresh.length === 1 ? "it" : "them"} in the draft.`,
    );
  }
  if (repeat.length) lines.push(`Also included again from last week: ${names(repeat)}.`);
  return `\n\n${lines.join("\n\n")}`;
}

const UPLOAD_FALLBACK = `If you'd rather not wait, you can also upload the PDF yourself:\n${SITE}/staff`;

/** Runs after the webhook has already been answered. Always ends by logging the outcome. */
export async function processInbound(message: InboundMessage): Promise<void> {
  const db = getServiceClient();
  if (!db) return;
  const finish = async (status: string, detail: string, date?: string) => {
    await db
      .from("cisco_inbound_log")
      .update({
        status,
        detail: detail.slice(0, 500),
        bulletin_date: date ?? null,
        processed_at: new Date().toISOString(),
      })
      .eq("message_id", message.messageId);
  };

  try {
    if (!message.pdf) {
      await finish("failed", "no pdf attached");
      await reply(
        message.staff,
        "I couldn't find a bulletin PDF in your email",
        `Your email arrived, but there was no PDF attached. Please send it again with the finished bulletin attached as a PDF.\n\n${UPLOAD_FALLBACK}`,
      );
      return;
    }

    const result = await extractBulletin(message.pdf);
    if (!result.ok) {
      await finish("failed", `read failed: ${result.reason}`);
      await reply(
        message.staff,
        "I couldn't turn that bulletin into a draft",
        `${FAILURES[result.reason]}\n\nNothing was changed on the website. Please try again, or type it in from the Staff page:\n${SITE}/staff`,
      );
      return;
    }

    const { date } = result;
    const label = formatDate(date);

    // An earlier draft for this Sunday may be replaced only if nobody has
    // edited it since it was imported; a published bulletin is never touched.
    const { data: existing } = await db
      .from("cisco_bulletins")
      .select("status, updated_at")
      .eq("bulletin_date", date)
      .maybeSingle();
    let replace = false;
    if (existing?.status === "published") {
      await finish("failed", "already published", date);
      await reply(
        message.staff,
        `The ${label} bulletin is already published`,
        `Your PDF is for Sunday, ${label}, but that bulletin is already live on the website, so I left it alone.\n\nIf it needs a change, open it and edit it here:\n${SITE}/staff/bulletin/${date}`,
      );
      return;
    }
    if (existing) {
      const { data: last } = await db
        .from("cisco_inbound_log")
        .select("processed_at")
        .eq("bulletin_date", date)
        .eq("status", "draft_created")
        .order("processed_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      replace = Boolean(last?.processed_at && new Date(existing.updated_at as string) <= new Date(last.processed_at as string));
      if (!replace) {
        await finish("failed", "draft already exists and was edited", date);
        await reply(
          message.staff,
          `There's already a draft for ${label}`,
          `Your PDF is for Sunday, ${label}, but a draft for that Sunday already exists and has been edited, so I didn't replace it.\n\nOpen it here:\n${SITE}/staff/bulletin/${date}\n\nTo replace it with this PDF, upload the file from the Staff page and choose "Replace that draft":\n${SITE}/staff`,
        );
        return;
      }
    }

    const saved = await saveImported(date, result.sections, replace, message.staff);
    if (!saved.ok) {
      await finish("failed", `save failed: ${saved.reason}`, date);
      await reply(
        message.staff,
        "I couldn't save the draft",
        `The bulletin was read, but saving it failed. Please try again in a few minutes.\n\n${UPLOAD_FALLBACK}`,
      );
      return;
    }

    await finish("draft_created", replace ? "replaced an unedited earlier draft" : "new draft", date);
    await reply(
      message.staff,
      `Bulletin draft ready — Sunday, ${label}`,
      `The bulletin you sent is now a draft for Sunday, ${label}.${replace ? " It replaced the earlier draft you sent for that Sunday." : ""} Nothing is on the website yet.${await extrasNote(date, result.sections.extra_sections)}\n\n` +
        `1. Open the draft:\n   ${SITE}/staff/bulletin/${date}\n   (If it asks you to sign in, enter your email address and use the link we send.)\n` +
        `2. Compare it with the paper copy — especially the names in the prayer list and the dates and times.\n` +
        `3. Press Publish.`,
    );
  } catch {
    await finish("failed", "unexpected error");
    await reply(
      message.staff,
      "I couldn't turn that bulletin into a draft",
      `Something unexpected went wrong. Nothing was changed on the website.\n\n${UPLOAD_FALLBACK}`,
    );
  }
}
