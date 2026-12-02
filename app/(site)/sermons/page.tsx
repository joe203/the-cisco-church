import type { Metadata } from "next";
import Link from "next/link";
import { SermonCard } from "@/components/sermons/SermonCard";
import { getSermonList } from "@/lib/data";
import { getSermonDownloads } from "@/lib/downloads";
import { watchLink } from "@/lib/video";
import { isAnnounced, isReleased } from "@/lib/series";

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Every lesson preached at the Cisco Church of Christ — slides, guides, and recordings.",
};

export default async function SermonsPage() {
  const sermons = (await getSermonList()).filter((s) => isAnnounced(s));
  const withHandouts = new Set(
    (await getSermonDownloads()).filter((d) => d.pieces.length > 0).map((d) => d.sermon.slug),
  );
  const has = (s: (typeof sermons)[number]) => {
    if (!isReleased(s)) return ["Coming up"];
    return [watchLink(s) && "Video", withHandouts.has(s.slug) && "Handouts"].filter((x): x is string => Boolean(x));
  };

  const byYear = new Map<number, typeof sermons>();
  for (const sermon of sermons) {
    const year = Number(sermon.sermon_date.slice(0, 4));
    byYear.set(year, [...(byYear.get(year) ?? []), sermon]);
  }
  const years = [...byYear.keys()].sort((a, b) => b - a);

  return (
    <div className="bg-cloud">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <p className="eyebrow text-teal">The archive</p>
        <h1 className="font-display mt-4 text-display font-extrabold tracking-[-0.02em] text-ink">
          Sermons
        </h1>
        <p className="mt-5 max-w-[52ch] text-[1.02rem] text-ink/70">
          Every lesson preached here, newest first — with the slides, guide,
          and recording wherever they exist. Missed a Sunday? Catch up here.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[1.02rem] text-ink/70">
          <Link
            href="/watch"
            className="font-semibold text-coral underline decoration-coral/35 underline-offset-4 transition-colors duration-300 hover:text-clay hover:decoration-clay active:text-clay"
          >
            Just the videos
          </Link>
          <span>
          Looking for a topic?{" "}
          <Link
            href="/ask"
            className="font-semibold text-coral underline decoration-coral/35 underline-offset-4 transition-colors duration-300 hover:text-clay hover:decoration-clay active:text-clay"
          >
            Ask the church assistant
          </Link>
          </span>
        </p>

        {years.map((year) => (
          <section key={year} className="mt-14">
            <div className="flex items-baseline gap-5">
              <h2 className="font-display text-[1.9rem] font-bold text-teal">{year}</h2>
              <div className="h-px flex-1 rule-tint border-t" aria-hidden />
            </div>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {byYear.get(year)!.map((sermon) => (
                <div key={sermon.id} className="reveal">
                  <SermonCard sermon={sermon} has={has(sermon)} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
