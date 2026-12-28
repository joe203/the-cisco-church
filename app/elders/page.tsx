import Link from "next/link";
import { EldersGate } from "@/components/elders/EldersGate";
import { isElder } from "@/lib/elders/access";
import { listElderItems } from "@/lib/elders/items";

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

export default async function EldersPage() {
  if (!(await isElder())) return <EldersGate />;
  const items = await listElderItems();

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-10 pb-24 sm:px-8 lg:pt-16">
      <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-ink">For our elders</h1>
      <p className="mt-4 text-[1.25rem] leading-[1.6] text-ink/80">Only the elders can open this page.</p>

      {items.length ? (
        <ul className="mt-10 space-y-5">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/elders/${item.slug}`}
                className="block rounded-2xl bg-deepsea px-6 py-7 text-white shadow-[var(--shadow-card)] transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:translate-y-0 sm:px-9 sm:py-8"
              >
                <span className="font-display block text-[clamp(1.5rem,2vw+1rem,2.1rem)] leading-[1.15] font-bold tracking-[-0.02em]">
                  {item.title}
                </span>
                <span className="mt-3 block text-[1.1rem] text-white/85">Added {longDate(item.added)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-[1.25rem] text-ink/80">Nothing is posted here yet.</p>
      )}
    </div>
  );
}
