import Image from "next/image";
import Link from "next/link";
import { SeriesTrack } from "@/components/sermons/SeriesTrack";
import { formatDate, formatDateShort } from "@/lib/format";
import { comingSunday } from "@/lib/series";
import { site, type GuestSunday } from "@/lib/site";
import type { Sermon } from "@/lib/types";

const worship = site.services.find((s) => s.day === "Sunday" && s.label.toLowerCase().includes("worship"));
const street = site.address?.split(",")[0] ?? null;

/**
 * The homepage spotlight in a guest's week: their lesson leads, the same way
 * Joe's lessons do (title huge, title slide as a snapshot), and the deep-teal
 * card introduces the guest. No sermon page or handouts — there are none — so
 * the actions are about getting here. Joe's next lesson waits in the track.
 */
export function GuestSpotlight({
  guest,
  lessons,
  seriesTitle,
  tagline,
}: {
  guest: GuestSunday;
  /** Every lesson in the guest's series (empty when not part of one). */
  lessons: Sermon[];
  seriesTitle: string | null;
  tagline: string | null;
}) {
  const title = guest.title ?? `Guest speaker: ${guest.name}`;
  const thisSunday = guest.date === comingSunday();
  const when = thisSunday ? `This Sunday, ${formatDateShort(guest.date)}` : `Coming up ${formatDate(guest.date)}`;

  return (
    <section id="sermons" aria-labelledby="spotlight-headline" className="scroll-mt-8 overflow-hidden bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="flex flex-wrap items-center gap-x-3.5 gap-y-2 font-bold text-teal">
          <span className="rounded-full bg-ink px-3.5 py-1 text-[0.9rem] text-cloud">{when}</span>
          <span className="rounded-full bg-coral px-3.5 py-1 text-[0.9rem] text-white">Guest speaker</span>
          {worship && (
            <span>
              {worship.time}
              {street && <> at {street}</>}
            </span>
          )}
        </p>

        <div className="mt-6 grid items-center gap-9 lg:grid-cols-[1fr_360px] lg:gap-12">
          <div className="reveal min-w-0">
            <h2
              id="spotlight-headline"
              className="font-display max-w-[13ch] text-[clamp(2.4rem,6.4vw,5.2rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance text-ink"
            >
              {title}
            </h2>
            <p className="font-serif mt-5 max-w-[30ch] text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.45] text-pretty text-deepsea italic">
              Brought to us by {guest.name}.
            </p>
          </div>

          {guest.artwork_url && (
            <figure className="reveal w-[calc(100%-14px)] max-w-[380px] rotate-[1.2deg] rounded-md bg-white p-2.5 pb-3 shadow-(--shadow-card-lift) lg:w-full lg:rotate-[2.2deg] lg:justify-self-end">
              <Image
                src={guest.artwork_url}
                alt={`Title slide: ${title}`}
                width={1600}
                height={900}
                sizes="380px"
                className="aspect-video w-full rounded-sm object-cover"
              />
              <figcaption className="mt-2.5 px-1 text-[0.8rem] leading-none text-ink/60">
                On the screen {formatDateShort(guest.date)}
              </figcaption>
            </figure>
          )}
        </div>

        <div className="reveal mt-10 grid items-center gap-7 rounded-[22px] bg-deepsea p-[clamp(26px,4vw,48px)] text-cloud shadow-(--shadow-card-lift) lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="min-w-0">
            {seriesTitle && <p className="text-[0.95rem] font-semibold text-marigold">{seriesTitle}, a guest lesson</p>}
            <h3 className="font-display mt-2 text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance">
              {guest.name}
            </h3>
            {guest.bio && <p className="mt-3 max-w-[52ch] leading-[1.7] text-cloud/85">{guest.bio}</p>}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-coral">
                Get directions
              </a>
              <Link
                href="/sermons"
                className="border-b-2 border-marigold/60 py-2 font-bold text-cloud transition-transform duration-300 ease-(--ease-spring) hover:-translate-y-px focus-visible:outline-marigold active:opacity-75"
              >
                All sermons
              </Link>
            </div>
          </div>

          <dl className="min-w-0 border-t border-cloud/18 pt-6 lg:border-t-0 lg:border-l lg:py-1.5 lg:pt-1.5 lg:pl-10">
            <dt className="text-[0.95rem] font-bold text-marigold">Come hear him</dt>
            <dd className="font-serif mt-2 text-[clamp(1.35rem,2.4vw,1.8rem)] leading-[1.4] text-balance text-cream italic">
              Sunday, {formatDate(guest.date).replace(/, \d{4}$/, "")}
            </dd>
            {worship && (
              <dd className="mt-2 text-[1.05rem] font-semibold text-cloud/85">
                Worship at {worship.time}
                {street && <>, {street}</>}
              </dd>
            )}
          </dl>
        </div>

        {seriesTitle && lessons.length > 0 && (
          <div className="reveal mt-12 lg:mt-14">
            <h3 className="font-display text-[1.1rem] font-semibold text-ink">{seriesTitle}: the whole series</h3>
            {tagline && <p className="mt-1 text-[0.95rem] text-ink/70">{tagline}</p>}
            <div className="mt-5">
              <SeriesTrack
                lessons={lessons}
                currentSlug={null}
                upcoming
                guest={{ title, date: guest.date, name: guest.name }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
