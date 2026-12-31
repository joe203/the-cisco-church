import Link from "next/link";
import { isSignedIn } from "@/lib/private/access";
import { AREAS, type Area } from "@/lib/private/areas";
import { listPrivateGroups } from "@/lib/private/items";
import { AreaGate } from "./AreaGate";

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

/** The list of items, or the sign-in screen. */
export async function AreaList({ area }: { area: Area }) {
  if (!(await isSignedIn(area))) return <AreaGate area={area} />;
  const groups = await listPrivateGroups(area);

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pt-8 pb-16 sm:px-8 lg:pt-10">
      <h1 className="font-display text-[clamp(1.9rem,2vw+1.2rem,2.75rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-ink">{AREAS[area].heading}</h1>
      <p className="mt-2 text-[1.125rem] leading-[1.55] text-ink/80">{AREAS[area].note}</p>

      {groups.map((group) => (
        <section key={group.title ?? "all"} className={group.title ? "mt-10" : "mt-8"}>
          {group.title && (
            <h2 className="font-display text-[clamp(1.4rem,0.6vw+1.2rem,1.6rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-teal">
              {group.title}
            </h2>
          )}
          {group.intro && <p className="mt-1 text-[1.125rem] leading-[1.55] text-ink/80">{group.intro}</p>}
          <ul className="mt-4 space-y-4">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`${AREAS[area].path}/${item.slug}`}
                  className="block rounded-2xl bg-deepsea px-6 py-5 text-white shadow-[var(--shadow-card)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:translate-y-0 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-7"
                >
                  <span className="block">
                    <span className="font-display block text-[clamp(1.35rem,0.6vw+1.15rem,1.6rem)] leading-[1.2] font-bold tracking-[-0.02em]">
                      {item.title}
                    </span>
                    {item.about && <span className="mt-1.5 block text-[1.125rem] leading-[1.5]">{item.about}</span>}
                    <span className="mt-2 flex flex-wrap items-center gap-3 text-[1.0625rem] text-white/85">
                      {item.draft && (
                        <span className="rounded-full bg-marigold px-3 font-bold text-ink">Draft</span>
                      )}
                      Added {longDate(item.added)}
                    </span>
                  </span>
                  {/* The whole panel is the link; this makes it plain that it opens something. */}
                  <span className="btn-coral mt-4 min-h-12 shrink-0 text-[1.1rem] sm:mt-0">Open and read</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {groups.length === 0 && <p className="mt-10 text-[1.25rem] text-ink/80">Nothing is posted here yet.</p>}
    </div>
  );
}
