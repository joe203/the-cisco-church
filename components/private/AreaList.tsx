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
    <div className="mx-auto w-full max-w-3xl px-5 pt-10 pb-24 sm:px-8 lg:pt-16">
      <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-ink">{AREAS[area].heading}</h1>
      <p className="mt-4 text-[1.25rem] leading-[1.6] text-ink/80">{AREAS[area].note}</p>

      {groups.map((group) => (
        <section key={group.title ?? "all"} className={group.title ? "mt-14" : "mt-10"}>
          {group.title && (
            <h2 className="font-display text-[clamp(1.75rem,2.4vw+1rem,2.5rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-teal">
              {group.title}
            </h2>
          )}
          {group.intro && <p className="mt-3 text-[1.25rem] leading-[1.6] text-ink/80">{group.intro}</p>}
          <ul className="mt-6 space-y-5">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`${AREAS[area].path}/${item.slug}`}
                  className="block rounded-2xl bg-deepsea px-6 py-7 text-white shadow-[var(--shadow-card)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:translate-y-0 sm:px-9 sm:py-8"
                >
                  {item.draft && (
                    <span className="mb-3 inline-block rounded-full bg-marigold px-4 py-0.5 text-[1.05rem] font-bold text-ink">
                      Draft
                    </span>
                  )}
                  <span className="font-display block text-[clamp(1.5rem,2vw+1rem,2.1rem)] leading-[1.15] font-bold tracking-[-0.02em]">
                    {item.title}
                  </span>
                  <span className="mt-3 block text-[1.1rem] text-white/85">Added {longDate(item.added)}</span>
                  {/* The whole panel is the link; this makes it plain that it opens something. */}
                  <span className="btn-coral mt-6 min-h-12 text-[1.15rem]">Open and read</span>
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
