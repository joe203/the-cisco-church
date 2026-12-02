import Link from "next/link";
import { formatDate } from "@/lib/format";
import { seriesLabel } from "@/lib/series";
import type { Sermon } from "@/lib/types";
import { SermonArtwork } from "./SermonArtwork";

type SermonCardProps = {
  sermon: Sermon;
  /** Marks the visually dominant card in an asymmetric grid. */
  featured?: boolean;
  /** What the lesson has, e.g. ["Video", "Handouts"] — shown so nobody has to click in to find out. */
  has?: string[];
};

/**
 * A sermon card responsive to its slot, not the viewport (@container):
 * in a wide slot it lays out horizontally, in a narrow one it stacks.
 */
export function SermonCard({ sermon, featured = false, has = [] }: SermonCardProps) {
  return (
    <div className="@container h-full">
      <Link
        href={`/sermons/${sermon.slug}`}
        className="card-lift grid h-full overflow-hidden rounded-2xl bg-white shadow-(--shadow-card) @2xl:grid-cols-[1.5fr_1fr]"
      >
        <SermonArtwork
          sermon={sermon}
          className="aspect-video @2xl:aspect-auto @2xl:h-full @2xl:min-h-[15rem]"
        />
        <div className="flex flex-col justify-between gap-6 p-6 @2xl:p-8">
          <div>
            {sermon.series && <p className="eyebrow mb-2 text-coral">{seriesLabel(sermon)}</p>}
            <p className="eyebrow text-ink/72">
              {formatDate(sermon.sermon_date)}
              {sermon.scripture_ref && (
                <>
                  {" "}
                  &middot; <span className="text-teal">{sermon.scripture_ref}</span>
                </>
              )}
            </p>
            <h3
              className={`font-display mt-3 font-bold text-ink ${
                featured ? "text-[1.45rem] leading-snug @2xl:text-[1.85rem]" : "text-[1.2rem] leading-snug"
              }`}
            >
              {sermon.title}
            </h3>
            {sermon.thesis && (
              <p className="mt-2.5 text-[0.95rem] italic text-ink/72">{sermon.thesis}</p>
            )}
            {has.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="On this lesson’s page">
                {has.map((h) => (
                  <li
                    key={h}
                    className={`rounded-full px-2.5 py-0.5 text-[0.8rem] font-semibold ${
                      h === "Video" ? "bg-coral text-white" : "bg-teal/10 text-deepsea"
                    }`}
                  >
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="eyebrow text-coral">
            Read the lesson <span aria-hidden>&rarr;</span>
          </p>
        </div>
      </Link>
    </div>
  );
}
