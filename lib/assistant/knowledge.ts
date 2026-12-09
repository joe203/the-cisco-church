import { expectations } from "@/components/sections/Welcome";
import { getSermonDetail, getSermonList } from "@/lib/data";
import { getSermonPieces, onlineHandouts, pieceMeta } from "@/lib/downloads";
import { datedEvents, firstSunday, ladiesBibleStudy, wednesdayEvening } from "@/lib/events";
import { isAnnounced, isReleased, seriesLabel, todayInCisco } from "@/lib/series";
import { seedDeckNotes } from "@/lib/seed";
import { guestSundays, site } from "@/lib/site";
import { getServiceClient } from "@/lib/supabase/server";
import type { SermonDetail } from "@/lib/types";
import { watchLink } from "@/lib/video";

/**
 * Everything the church assistant may draw on, rebuilt from the same sources the
 * pages use (database sermons, lib/site.ts, lib/events.ts), so it is never staler
 * than the site itself.
 *
 * What is available for each sermon (video, handouts, slides) is worked out here
 * in code and handed to the model as fact, never guessed. Lessons not yet preached
 * (held until Sunday — isReleased) contribute only their public teaser: their
 * points, quotes and notes never reach the model.
 *
 * Joe's preaching notes are included as the source for SHORT excerpts only. The
 * answer route checks every excerpt word for word and refuses answers that copy
 * long runs of the notes (lib/assistant/answer.ts) — the notes themselves are
 * never handed out.
 */

export type SermonCard = {
  slug: string;
  title: string;
  date: string;
  series: string | null;
  scripture: string | null;
  href: string;
  artwork: string | null;
  released: boolean;
  watch: { href: string; external: boolean } | null;
  handouts: string[];
  /** The handouts as a page to read online (e.g. /gift01), once released. */
  online: string | null;
  slides: boolean;
};

export type Knowledge = {
  /** The text the model reads (stable between requests, so it caches). */
  text: string;
  cards: Map<string, SermonCard>;
  /** Per sermon: every word Joe's material contains, normalized, for checking excerpts. */
  sources: Map<string, string>;
  /** All preaching notes normalized together, for catching long copied runs. */
  notes: string;
};

/** Lowercase words only, so quotes compare regardless of punctuation, curly quotes or line breaks. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9']+/g, " ")
    .replace(/'/g, "")
    .trim();
}

function plain(html: string | null | undefined): string {
  return (html ?? "")
    .replace(/<\/(p|li|h\d|div|blockquote)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&[lr]squo;|&#39;|&apos;/g, "'")
    .replace(/&[lr]dquo;|&quot;/g, '"')
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "…")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

/**
 * A deck's preaching outline, one entry per slide. The public can't read it
 * (migration 037), so this uses the server's service key, or the bundled copy
 * if the database is unreachable. Null = no deck, or a deck with no slides.
 */
async function deckOutline(deckSlug: string): Promise<string[] | null> {
  const db = getServiceClient();
  if (db) {
    const { data, error } = await db
      .from("cisco_decks")
      .select("slides:cisco_slides(position, outline_html)")
      .eq("slug", deckSlug)
      .maybeSingle();
    const slides = (data as { slides?: { position: number; outline_html: string | null }[] } | null)?.slides;
    if (!error && slides) {
      return slides.length ? [...slides].sort((a, b) => a.position - b.position).map((x) => plain(x.outline_html)) : null;
    }
  }
  const seeded = seedDeckNotes(deckSlug);
  return seeded && seeded.length ? seeded.map((x) => plain(x.outline_html)) : null;
}

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function churchSection(today: string): string {
  const lines: string[] = [];
  lines.push(`# The church`);
  lines.push(`Name: ${site.shortName} (${site.name}), ${site.town}. Website: ${site.domain}.`);
  lines.push(`Address: ${site.address ?? site.addressFallback}. Map: ${site.mapUrl}`);
  if (site.phone) lines.push(`Church office phone: ${site.phone}`);
  if (site.email) lines.push(`Church email: ${site.email}`);
  lines.push(`Preacher (minister): ${site.people.preacher} — people call him "Preacher Joe".`);
  lines.push(`Elders: ${site.people.elders.join(" and ")}. Church secretary: ${site.people.secretary}.`);
  lines.push("");
  lines.push(`## Sunday and weekly schedule`);
  for (const s of site.services) lines.push(`- ${s.day} ${s.time}: ${s.label}. ${s.note}`);
  for (const day of site.weeklyMeetings) {
    for (const item of day.items) lines.push(`- ${day.day} ${item.time}: ${item.label}`);
  }
  lines.push(`There is no Sunday evening service.`);
  lines.push("");
  lines.push(`## What a first visit is like`);
  for (const e of expectations) lines.push(`- ${e.term}: ${e.detail}`);
  lines.push(`Worship includes singing together, prayer, the Lord's Supper every week, and a lesson from Scripture.`);
  lines.push("");
  lines.push(`## Regular gatherings`);
  for (const e of [ladiesBibleStudy, wednesdayEvening, firstSunday]) {
    lines.push(`- ${e.title} (${e.rhythm}${e.time ? `, ${e.time}` : ""}${e.where ? `, ${e.where}` : ""}): ${e.body}`);
  }
  const upcoming = datedEvents.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  lines.push("");
  lines.push(`## Coming up`);
  for (const g of guestSundays.filter((g) => g.date >= today)) {
    lines.push(`- ${longDate(g.date)}: guest speaker ${g.name} brings the Sunday lesson${g.title ? `, “${g.title}” (part of the series, though Joe isn’t preaching it; no handouts or slides on the site for it)` : ""} (Preacher Joe is away). ${g.note}${g.bio ? ` ${g.bio}` : ""}`);
  }
  if (upcoming.length === 0) lines.push(`No special events are listed right now. The events page is /events.`);
  for (const e of upcoming) {
    lines.push(`- ${longDate(e.date)}${e.time ? `, ${e.time}` : ""}: ${e.title}. ${e.body}${e.where ? ` (${e.where})` : ""}`);
  }
  lines.push("");
  lines.push(`## Pages on the website`);
  lines.push(`- /sermons — every sermon, newest first`);
  lines.push(`- /downloads — printable handouts for each sermon`);
  lines.push(`- /bulletin — this week's bulletin (order of service, announcements, the minister's article)`);
  lines.push(`- /announcements — this Sunday's announcement slides`);
  lines.push(`- /events — what's coming up`);
  lines.push(`- /#visit — service times and directions`);
  return lines.join("\n");
}

async function sermonEntry(sermon: SermonDetail, today: string): Promise<{ text: string; card: SermonCard; source: string; notes: string }> {
  const released = isReleased(sermon, today);
  const watch = released ? watchLink(sermon) : null;
  const pieces = released ? await getSermonPieces(sermon) : [];
  const outline = released && sermon.deck_slug ? await deckOutline(sermon.deck_slug) : null;
  const slides = outline !== null;
  const series = seriesLabel(sermon);

  const card: SermonCard = {
    slug: sermon.slug,
    title: sermon.title,
    date: sermon.sermon_date,
    series,
    scripture: sermon.scripture_ref,
    href: `/sermons/${sermon.slug}`,
    artwork: sermon.artwork_url,
    released,
    watch,
    handouts: pieces.map((p) => pieceMeta[p.kind].label),
    online: released ? (onlineHandouts[sermon.slug] ?? null) : null,
    slides,
  };

  const lines: string[] = [];
  lines.push(`## ${sermon.title}`);
  lines.push(`slug: ${sermon.slug}`);
  lines.push(`Date: ${longDate(sermon.sermon_date)}${released ? "" : " (not preached yet)"}`);
  if (series) lines.push(`Series: ${series}`);
  lines.push(`Preacher: ${sermon.speaker?.name ?? site.people.preacher}`);
  if (sermon.scripture_ref) lines.push(`Key scripture: ${sermon.scripture_ref}${sermon.scripture_text ? ` — "${sermon.scripture_text}"` : ""}`);
  if (sermon.hook) lines.push(`The question it answers: ${sermon.hook}`);
  if (sermon.teaser) lines.push(`Teaser: ${sermon.teaser}`);

  if (!released) {
    lines.push(`Not preached yet. Its slides, handouts and video appear on the website once it has been preached. Do not guess at its content.`);
    return { text: lines.join("\n"), card, source: "", notes: "" };
  }

  lines.push(
    `Available on the website: ${[
      watch ? "video (yes)" : "video (none)",
      slides ? "slides (yes)" : "slides (none)",
      pieces.length ? `handouts: ${card.handouts.join(", ")}` : "handouts (none)",
    ].join("; ")}`,
  );
  if (card.online) {
    lines.push(`The handouts can also be read online at ${card.online} (tabs for each handout; one part lets people share their thoughts with the church). Point people there.`);
  }
  if (sermon.thesis) lines.push(`Main idea: ${sermon.thesis}`);
  if (sermon.summary) lines.push(`Summary: ${sermon.summary}`);
  if (sermon.points.length) {
    lines.push(`Points:`);
    for (const p of sermon.points) lines.push(`- ${p.title}${p.body ? `: ${plain(p.body)}` : ""}`);
  }
  if (sermon.nuggets.length) {
    lines.push(`Standout lines:`);
    for (const n of sermon.nuggets) lines.push(`- "${n}"`);
  }
  const notes = (outline ?? []).filter(Boolean).join("\n");
  if (notes) {
    lines.push(`Preaching notes (source for short excerpts only — never reproduce at length):`);
    lines.push(`<notes>\n${notes}\n</notes>`);
  }

  const source = normalize(
    [sermon.thesis, sermon.summary, ...sermon.points.map((p) => `${p.title}\n${plain(p.body)}`), ...sermon.nuggets, notes]
      .filter(Boolean)
      .join("\n"),
  );
  return { text: lines.join("\n"), card, source, notes: normalize(notes) };
}

const CACHE_MS = 60_000;
const g = globalThis as unknown as { __assistantKnowledge?: { at: number; day: string; value: Knowledge } };

/** The assistant's material, rebuilt at most once a minute (sermon syncs show up within a minute). */
export async function getKnowledge(): Promise<Knowledge> {
  const today = todayInCisco();
  const cached = g.__assistantKnowledge;
  if (cached && cached.day === today && Date.now() - cached.at < CACHE_MS) return cached.value;

  const list = (await getSermonList()).filter((s) => isAnnounced(s, today));
  const details = (await Promise.all(list.map((s) => getSermonDetail(s.slug)))).filter((s): s is SermonDetail => s !== null);
  details.sort((a, b) => b.sermon_date.localeCompare(a.sermon_date));
  const entries = await Promise.all(details.map((s) => sermonEntry(s, today)));

  const text = [
    churchSection(today),
    "",
    `# Sermons (newest first, ${entries.length} in all)`,
    "",
    entries.map((e) => e.text).join("\n\n"),
  ].join("\n");

  const value: Knowledge = {
    text,
    cards: new Map(entries.map((e) => [e.card.slug, e.card])),
    sources: new Map(entries.map((e) => [e.card.slug, e.source])),
    notes: entries.map((e) => e.notes).filter(Boolean).join(" | "),
  };
  g.__assistantKnowledge = { at: Date.now(), day: today, value };
  return value;
}
