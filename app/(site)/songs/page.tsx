import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSongSet, type SongSlide } from "@/lib/songs";

// This week's song slides, for the song leader to check. Same link every week;
// scripts/build-song-slides.mjs replaces the set.
// Unlisted: not in the nav or sitemap, and kept out of search results.
export const metadata: Metadata = {
  title: "Song slides",
  robots: { index: false, follow: false },
};

function sundayLabel(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function range(slides: SongSlide[]) {
  const first = slides[0].n;
  const last = slides.at(-1)!.n;
  return first === last ? `Slide ${first}` : `Slides ${first}–${last}`;
}

function Slide({ slide, label, eager }: { slide: SongSlide; label: string; eager: boolean }) {
  return (
    <figure className="min-w-0">
      <img
        src={`/songs/${slide.src}`}
        alt={`Slide ${slide.n}: ${slide.caption}`}
        width={slide.width}
        height={slide.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full rounded-xl bg-white ring-1 ring-ink/10 shadow-card"
      />
      <figcaption className="mt-2.5 flex items-baseline gap-3">
        <span className="font-display text-[1.9rem] leading-none font-extrabold tracking-[-0.03em] text-coral tabular-nums">
          {slide.n}
        </span>
        <span className="text-[0.98rem] text-ink/75">{label}</span>
      </figcaption>
    </figure>
  );
}

export default async function SongSlidesPage() {
  const set = await getSongSet();
  if (!set) notFound();

  const songs = set.groups.filter((g) => g.kind === "song");
  let shown = 0;

  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto max-w-5xl px-5 pt-12 pb-12 sm:px-8 lg:pt-16">
          <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-balance text-ink">
            Song slides for {sundayLabel(set.date)}
          </h1>
          <p className="mt-4 max-w-[46ch] text-[1.1rem] text-pretty text-ink/80">
            Check the songs, verses, and order. If anything needs fixing,{" "}
            <strong className="font-semibold text-ink">text Joe the slide number</strong> and
            what to change.
          </p>

          <ol className="mt-9 grid gap-2.5 sm:grid-cols-2">
            {songs.map((song, i) => (
              <li key={song.id}>
                <a
                  href={`#${song.id}`}
                  className="group flex h-full gap-4 rounded-2xl bg-cloud px-4 py-3.5 shadow-card ring-1 ring-ink/5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal active:translate-y-0"
                >
                  <span className="font-display text-[1.35rem] leading-tight font-extrabold text-teal tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.12rem] leading-snug font-bold text-ink group-hover:text-deepsea">
                      {song.title}
                    </span>
                    <span className="mt-0.5 block text-[0.95rem] text-ink/70">
                      {song.parts.join(", ")}
                    </span>
                    <span className="mt-0.5 block text-[0.85rem] text-ink/55">{range(song.slides)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>

          <a
            href={set.pdf}
            download
            className="mt-8 inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[0.98rem] font-semibold text-cloud transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] hover:-translate-y-0.5 hover:bg-deepsea focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal active:translate-y-0"
          >
            Download all {set.count} slides (PDF)
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-5 pt-12 pb-24 sm:px-8">
        {set.groups.map((group) => {
          const eager = shown < 2;
          shown += group.slides.length;
          if (group.kind === "section") {
            return (
              <section key={group.id} id={group.id} className="scroll-mt-24 sm:max-w-[calc(50%-0.75rem)]">
                <Slide slide={group.slides[0]} label="Section slide" eager={eager} />
              </section>
            );
          }
          return (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <h2 className="font-display text-[clamp(1.6rem,2.4vw+0.9rem,2.25rem)] leading-tight font-extrabold tracking-[-0.03em] text-ink">
                {group.title}
              </h2>
              <p className="mt-1 text-[1rem] text-ink/70">{group.parts.join(", ")}</p>
              <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {group.slides.map((slide, i) => (
                  <Slide
                    key={slide.n}
                    slide={slide}
                    label={slide.caption.split(" · ").slice(1).join(" · ") || slide.caption}
                    eager={eager && i < 2}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
