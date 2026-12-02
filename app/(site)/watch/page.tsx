import type { Metadata } from "next";
import Link from "next/link";
import { getSermonList } from "@/lib/data";
import { formatDate, formatDateShort } from "@/lib/format";
import { isReleased, seriesLabel } from "@/lib/series";
import { site } from "@/lib/site";
import type { Sermon } from "@/lib/types";
import { watchLink } from "@/lib/video";

export const metadata: Metadata = {
  title: "Watch a sermon",
  description: "Every lesson from the Cisco Church that's on video, newest first — press play and get a feel for a Sunday here.",
};

type Video = { sermon: Sermon; href: string; external: boolean };

const askHref = (slug: string) => `/ask?about=${encodeURIComponent(slug)}`;

function Play({ large = false }: { large?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute bottom-3 left-3 grid place-items-center rounded-full bg-coral ring-4 ring-white/70 text-white shadow-[0_8px_24px_-6px_rgb(201_65_40/0.6)] transition-transform duration-300 ease-(--ease-spring) group-hover:scale-110 group-active:scale-95 ${
        large ? "size-16 sm:bottom-5 sm:left-5 sm:size-20" : "size-12"
      }`}
    >
      <svg viewBox="0 0 24 24" className={large ? "ml-1 size-8 sm:size-9" : "ml-0.5 size-5"} fill="currentColor">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
      </svg>
    </span>
  );
}

function Thumb({ video, large = false }: { video: Video; large?: boolean }) {
  const { sermon, href, external } = video;
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative block aspect-video overflow-hidden rounded-2xl bg-ink shadow-[0_2px_6px_rgb(20_51_60/0.25),0_24px_50px_-24px_rgb(14_118_128/0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marigold"
    >
      {sermon.artwork_url && (
        // eslint-disable-next-line @next/next/no-img-element -- local artwork, sized by its box
        <img
          src={sermon.artwork_url}
          alt=""
          loading={large ? "eager" : "lazy"}
          className="size-full object-cover opacity-90 transition-[transform,opacity] duration-500 ease-(--ease-spring) group-hover:scale-[1.03] group-hover:opacity-100"
        />
      )}
      <Play large={large} />
      <span className="sr-only">Watch “{sermon.title}”</span>
    </Link>
  );
}

const askLink =
  "font-semibold text-teal underline decoration-teal/30 underline-offset-4 transition-colors duration-300 hover:text-deepsea hover:decoration-deepsea active:text-ink";

/**
 * Every sermon that actually has a video — nothing to hunt for, and no lesson
 * listed whose video doesn't exist. Each one invites a question about it.
 */
export default async function WatchPage() {
  const videos: Video[] = (await getSermonList())
    .filter((s) => isReleased(s))
    .map((sermon) => ({ sermon, link: watchLink(sermon) }))
    .filter((v): v is { sermon: Sermon; link: NonNullable<ReturnType<typeof watchLink>> } => v.link !== null)
    .sort((a, b) => b.sermon.sermon_date.localeCompare(a.sermon.sermon_date))
    .map(({ sermon, link }) => ({ sermon, href: link.href, external: link.external }));

  const [newest, ...rest] = videos;

  return (
    <div className="bg-cloud">
      <section className="bg-ink text-cloud">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 lg:pt-20 lg:pb-20">
          <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-balance">Watch a sermon</h1>
          <p className="mt-4 max-w-[48ch] text-[1.12rem] leading-[1.7] text-pretty text-cloud/80">
            Every lesson we have on video, newest first. Press play and get a feel for a Sunday morning here.
          </p>

          {newest ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-12">
              <Thumb video={newest} large />
              <div>
                <p className="text-[0.95rem] font-semibold text-marigold">
                  Newest · {formatDate(newest.sermon.sermon_date)}
                </p>
                <h2 className="font-display mt-3 text-[clamp(1.8rem,3.5vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance">
                  {newest.sermon.title}
                </h2>
                {(newest.sermon.hook ?? newest.sermon.thesis) && (
                  <p className="font-serif mt-3 text-[1.2rem] leading-snug text-cloud/80 italic">
                    {newest.sermon.hook ?? newest.sermon.thesis}
                  </p>
                )}
                <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={newest.href}
                    {...(newest.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="btn-coral"
                  >
                    Watch
                  </Link>
                  <Link
                    href={askHref(newest.sermon.slug)}
                    className="border-b-2 border-marigold/60 py-2 font-bold text-cloud transition-transform duration-300 ease-(--ease-spring) hover:-translate-y-px focus-visible:outline-marigold active:opacity-75"
                  >
                    Ask about this sermon
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-10 text-[1.05rem] text-cloud/75">
              The first videos are on their way. Meanwhile, every lesson is on the{" "}
              <Link href="/sermons" className="font-semibold text-marigold underline underline-offset-4">
                sermons page
              </Link>
              .
            </p>
          )}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <h2 className="font-display text-[1.6rem] font-extrabold tracking-[-0.02em] text-ink">More to watch</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((v) => {
              const series = seriesLabel(v.sermon);
              return (
                <li key={v.sermon.slug}>
                  <Thumb video={v} />
                  <p className="mt-4 text-[0.88rem] text-ink/65">
                    {formatDateShort(v.sermon.sermon_date)}
                    {series ? ` · ${series}` : ""}
                  </p>
                  <h3 className="font-display mt-1 text-[1.25rem] leading-tight font-bold tracking-[-0.01em] text-ink">
                    <Link
                      href={v.href}
                      {...(v.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="transition-colors duration-300 hover:text-teal active:text-deepsea"
                    >
                      {v.sermon.title}
                    </Link>
                  </h3>
                  {(v.sermon.hook ?? v.sermon.thesis) && (
                    <p className="mt-2 text-[0.98rem] leading-[1.6] text-ink/72">{v.sermon.hook ?? v.sermon.thesis}</p>
                  )}
                  <p className="mt-3 flex flex-wrap gap-x-5 text-[0.95rem]">
                    <Link href={`/sermons/${v.sermon.slug}`} className={askLink}>
                      The lesson
                    </Link>
                    <Link href={askHref(v.sermon.slug)} className={askLink}>
                      Ask about it
                    </Link>
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-14">
          <h2 className="font-display text-[1.5rem] font-extrabold tracking-[-0.02em] text-ink">
            Something in a lesson stay with you?
          </h2>
          <p className="mt-2 max-w-[56ch] text-[1.05rem] leading-[1.7] text-ink/78">
            Ask the church assistant about any sermon, or talk it over with Preacher Joe — he’d love to hear from you.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/ask" className="btn-coral">
              Ask a question
            </Link>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className={askLink}>
                Call {site.phone}
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("A question about a sermon")}`} className={askLink}>
                Email the church
              </a>
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
