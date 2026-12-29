import type { Sermon } from "./types";

/** Today as yyyy-mm-dd in the church's timezone (the server runs in UTC). */
export function todayInCisco(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
}

/** When a Sunday's lesson counts as over (Cisco time): it leaves the homepage then. */
const LESSON_OVER_AT = "14:00";

function clockInCisco(now: Date): string {
  return now.toLocaleTimeString("en-GB", { timeZone: "America/Chicago", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
}

/** True until 2 PM Cisco time on the lesson's own day. */
export function isAhead(sermon: Pick<Sermon, "sermon_date">, now: Date = new Date()): boolean {
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  return sermon.sermon_date > today || (sermon.sermon_date === today && clockInCisco(now) < LESSON_OVER_AT);
}

/**
 * Changes at midnight and again at 2 PM (Cisco), the two moments pages roll over
 * by themselves. An open page refreshes when it changes (StayCurrent).
 */
export function siteMoment(now: Date = new Date()): string {
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  return clockInCisco(now) < LESSON_OVER_AT ? today : `${today}-pm`;
}

/** The coming Sunday (today, if today is Sunday) as yyyy-mm-dd. */
export function comingSunday(today: string = todayInCisco()): string {
  const [y, m, d] = today.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + ((7 - date.getUTCDay()) % 7));
  return date.toISOString().slice(0, 10);
}

/**
 * The guest whose lesson leads the homepage right now: their Sunday is the
 * coming one, and on the day itself only until `handoffAt` (Cisco time).
 */
export function guestSpotlight<T extends { date: string; handoffAt: string }>(
  guests: readonly T[],
  now: Date = new Date(),
): T | null {
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  const clock = clockInCisco(now);
  return guests.find((g) => g.date === comingSunday(today) && (g.date > today || clock < g.handoffAt)) ?? null;
}

/**
 * A lesson is "announced" once it has happened or has a teaser/summary.
 * Before that it is only a placeholder (title + date) so a series can show
 * its whole run — it appears in the series strip but nowhere else.
 */
export function isAnnounced(
  sermon: Pick<Sermon, "sermon_date" | "teaser" | "summary">,
  today: string = todayInCisco(),
): boolean {
  return sermon.sermon_date <= today || Boolean(sermon.teaser) || Boolean(sermon.summary);
}

/** "Hold On to What Is Good · Lesson 2 of 4", or null for a standalone sermon. */
export function seriesLabel(sermon: Pick<Sermon, "series" | "lesson_number">, total?: number): string | null {
  if (!sermon.series) return null;
  const lesson = sermon.lesson_number ? ` · Lesson ${sermon.lesson_number}${total && total > 1 ? ` of ${total}` : ""}` : "";
  return `${sermon.series.title}${lesson}`;
}

/**
 * A lesson's materials (slides, points, handouts) stay off the site until its
 * Sunday begins in Cisco — Joe doesn't want the sermon given away beforehand.
 * Until then only the title slide, hook, teaser, and key verse show.
 */
export function isReleased(sermon: Pick<Sermon, "sermon_date">, today: string = todayInCisco()): boolean {
  return sermon.sermon_date <= today;
}
