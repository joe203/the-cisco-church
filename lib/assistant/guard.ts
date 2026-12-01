import { sendSms } from "@/lib/sms";

/**
 * Abuse brake for the church assistant. Every question costs a little, so if it
 * is asked far faster than a congregation ever would, it pauses itself for an
 * hour and (if texting is on) sends the operator one fixed sentence. Kept in
 * memory on purpose: a restart or deploy reopens it.
 */
const WINDOW_MS = 10 * 60_000;
const TRIP_AFTER = 120;
const PAUSE_MS = 60 * 60_000;

const TEXT = "The Cisco Church: the church assistant paused itself for 1 hour after unusual traffic. It reopens on its own.";

type State = { hits: number[]; pausedUntil: number };
const g = globalThis as unknown as { __assistantGuard?: State };
const state = (): State => (g.__assistantGuard ??= { hits: [], pausedUntil: 0 });

/** Count one question. Returns the pause end if the brake is on. */
export async function recordQuestion(): Promise<Date | null> {
  const s = state();
  const now = Date.now();
  if (s.pausedUntil > now) return new Date(s.pausedUntil);

  s.hits = s.hits.filter((t) => now - t < WINDOW_MS);
  s.hits.push(now);
  if (s.hits.length <= TRIP_AFTER) return null;

  s.pausedUntil = now + PAUSE_MS;
  s.hits = [];
  const phone = process.env.OPERATOR_PHONE;
  if (process.env.MAIL_ALERT_SMS_ENABLED === "true" && phone) await sendSms(phone, TEXT);
  return new Date(s.pausedUntil);
}
