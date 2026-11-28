import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * This week's song slides (/songs): one set at a time in
 * public/songs/, replaced each week by scripts/build-song-slides.mjs.
 */

export type SongSlide = {
  n: number;
  caption: string;
  src: string;
  width: number;
  height: number;
};

/** A song's run of slides, or a single section slide (Welcome, Prayer, …). */
export type SongGroup =
  | { kind: "song"; id: string; title: string; parts: string[]; slides: SongSlide[] }
  | { kind: "section"; id: string; slides: SongSlide[] };

export type SongSet = { date: string; pdf: string; groups: SongGroup[]; count: number };

// "Blessed Assurance · Verse 1 (2/2)" → song + part. Section slides are captioned "Step 12".
function parse(caption: string): { song: string; part: string } | null {
  const m = caption.match(/^(.+?)\s+·\s+(.+?)(?:\s+\(\d+\/\d+\))?$/);
  return m ? { song: m[1], part: m[2] } : null;
}

export async function getSongSet(): Promise<SongSet | null> {
  const dir = path.join(process.cwd(), "public", "songs");
  let date: string;
  let slides: SongSlide[];
  try {
    ({ date, slides } = JSON.parse(await readFile(path.join(dir, "slides.json"), "utf8")) as { date: string; slides: SongSlide[] });
  } catch {
    return null;
  }

  const groups: SongGroup[] = [];
  for (const slide of slides) {
    const parsed = parse(slide.caption);
    const last = groups.at(-1);
    if (!parsed) {
      groups.push({ kind: "section", id: `slide-${slide.n}`, slides: [slide] });
    } else if (last?.kind === "song" && last.title === parsed.song) {
      last.slides.push(slide);
      if (last.parts.at(-1) !== parsed.part) last.parts.push(parsed.part);
    } else {
      groups.push({ kind: "song", id: `slide-${slide.n}`, title: parsed.song, parts: [parsed.part], slides: [slide] });
    }
  }

  return { date, pdf: "/songs/slides.pdf", groups, count: slides.length };
}
