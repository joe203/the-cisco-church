import { getAnonClient as db } from "./supabase/anon";
import { findSeedDeck, seedDeckState, seedSermonList, seedSermons } from "./seed";
import { isAhead, isAnnounced, todayInCisco } from "./series";
import type { Deck, DeckState, Sermon, SermonDetail } from "./types";

/**
 * Server-side data layer. Reads use the ANON key — every read on this site
 * is public by design (RLS: public SELECT, no writes).
 *
 * Every function falls back to bundled seed data when Supabase is
 * unconfigured or unreachable: the site must never render empty because
 * the database is down.
 */

const SERMON_COLUMNS = `id, slug, title, thesis, teaser, hook, scripture_ref, scripture_text, sermon_date, artwork_url, summary, youtube_url, podcast_url, guide_url, pdf_url, nuggets, guide_questions, is_featured, lesson_number,
   series:cisco_series(slug, title, scripture_ref, tagline, artwork_url)`;

/**
 * Normalizes a sermon row: the embedded series arrives as an object (or a
 * one-item array), and a lesson with no art of its own borrows its series'.
 */
function shape<T extends Sermon>(row: T): T {
  const raw = row.series as unknown;
  const series = (Array.isArray(raw) ? raw[0] : raw) ?? null;
  return {
    ...row,
    series,
    lesson_number: row.lesson_number ?? null,
    artwork_url: row.artwork_url ?? series?.artwork_url ?? null,
  };
}

export async function getSermonList(): Promise<Sermon[]> {
  const client = db();
  if (client) {
    const { data, error } = await client
      .from("cisco_sermons")
      .select(SERMON_COLUMNS)
      .order("sermon_date", { ascending: false });
    if (!error && data && data.length > 0) return (data as unknown as Sermon[]).map(shape);
  }
  return seedSermonList()
    .map(shape)
    .sort((a, b) => b.sermon_date.localeCompare(a.sermon_date));
}

export type SermonSpotlight = {
  sermon: SermonDetail;
  /** True until 2 PM on the lesson's Sunday; false = already preached, just the latest one we have. */
  upcoming: boolean;
};

/**
 * The next upcoming sermon; when none is scheduled, the most recent one with
 * `upcoming: false` (the homepage then shows no sermon section at all). Never
 * hardcoded — adding a sermon with a future date is all it takes.
 */
export async function getSermonSpotlight(): Promise<SermonSpotlight | null> {
  const list = await getSermonList();
  if (list.length === 0) return null;

  const today = todayInCisco();
  const announced = list.filter((s) => isAnnounced(s, today));
  if (announced.length === 0) return null;
  const ahead = announced
    .filter((s) => isAhead(s))
    .sort((a, b) => a.sermon_date.localeCompare(b.sermon_date));
  const pick = ahead[0] ?? announced[0];

  const sermon = await getSermonDetail(pick.slug);
  return sermon ? { sermon, upcoming: ahead.length > 0 } : null;
}

export async function getSermonDetail(slug: string): Promise<SermonDetail | null> {
  const client = db();
  if (client) {
    const { data, error } = await client
      .from("cisco_sermons")
      .select(
        `${SERMON_COLUMNS},
         points:cisco_sermon_points(position, title, label, body),
         speaker:cisco_speakers(id, slug, name, photo_url, tags, bio),
         decks:cisco_decks(slug)`,
      )
      .eq("slug", slug)
      .maybeSingle();
    if (!error && data) {
      const { points, speaker, decks, ...sermon } = data as Record<string, unknown>;
      const pointList = (points as SermonDetail["points"] | null) ?? [];
      const deckList = (decks as { slug: string }[] | null) ?? [];
      return {
        ...shape(sermon as unknown as Sermon),
        points: [...pointList].sort((a, b) => a.position - b.position),
        speaker: (speaker as SermonDetail["speaker"]) ?? null,
        deck_slug: deckList[0]?.slug ?? null,
      };
    }
  }
  const seeded = seedSermons.find((s) => s.slug === slug);
  return seeded ? shape(seeded) : null;
}

/** Every lesson in a series (placeholders included), in lesson order. */
export async function getSeriesLessons(seriesSlug: string): Promise<Sermon[]> {
  const list = await getSermonList();
  return list
    .filter((s) => s.series?.slug === seriesSlug)
    .sort((a, b) => (a.lesson_number ?? 0) - (b.lesson_number ?? 0));
}

export async function getDeck(slug: string): Promise<Deck | null> {
  const client = db();
  if (client) {
    // Explicit columns on cisco_slides — anon has no grant on `notes` or
    // `outline_html` (Joe's preaching notes: presenter-only, via the state route).
    const { data, error } = await client
      .from("cisco_decks")
      .select(
        `id, slug, title, metadata,
         sermon:cisco_sermons(slug),
         slides:cisco_slides(position, html, bg)`,
      )
      .eq("slug", slug)
      .maybeSingle();
    if (!error && data) {
      const { slides, sermon, metadata, ...deck } = data as Record<string, unknown>;
      const slideList = (slides as Deck["slides"] | null) ?? [];
      const sermonRow = sermon as { slug: string } | { slug: string }[] | null;
      const meta = (metadata as { backgrounds?: Deck["backgrounds"] } | null) ?? {};
      return {
        ...(deck as Omit<Deck, "slides" | "sermon_slug" | "backgrounds">),
        sermon_slug: Array.isArray(sermonRow) ? (sermonRow[0]?.slug ?? null) : (sermonRow?.slug ?? null),
        backgrounds: meta.backgrounds ?? {},
        slides: [...slideList]
          .sort((a, b) => a.position - b.position)
          .map((s) => ({ ...s, outline_html: null })),
      };
    }
  }
  const seeded = findSeedDeck(slug);
  return seeded && { ...seeded, slides: seeded.slides.map((s) => ({ ...s, outline_html: null })) };
}

export async function getDeckState(deckId: string): Promise<DeckState> {
  const client = db();
  if (client) {
    const { data, error } = await client
      .from("cisco_deck_state")
      .select("current_slide, is_live, is_blank")
      .eq("deck_id", deckId)
      .maybeSingle();
    if (!error && data) return data as DeckState;
  }
  return seedDeckState;
}
