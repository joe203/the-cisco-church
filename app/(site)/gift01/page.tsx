import type { Metadata } from "next";
import Link from "next/link";
import { HabitsPart } from "./HabitsPart";
import { SeeingPart } from "./SeeingPart";
import { SharePart } from "./SharePart";

// The Gift of Perspective (Dec 6, 2026): Joe's three handouts at one easy
// address, switched by the tabs at the top. /gift01, ?part=habits, ?part=share.
// Also reached from /gift1, /perspective (next.config.ts).

const parts = [
  {
    id: "lesson",
    n: "1",
    tab: "The bigger picture",
    title: "Seeing the Bigger Picture",
    description:
      "The Gift of Perspective: understanding what is sacred, embracing our mission and using what God has entrusted to us.",
  },
  {
    id: "habits",
    n: "2",
    tab: "Five habits",
    title: "Giving the Gift of Perspective",
    description: "Five habits worth developing, from The Gift of Perspective.",
  },
  {
    id: "share",
    n: "3",
    tab: "Tell us your thoughts",
    title: "We Want to Hear From You",
    description: "An invitation to share your perspective with the leadership of The Cisco Church.",
  },
] as const;

type PartId = (typeof parts)[number]["id"];
type Props = { searchParams: Promise<{ part?: string | string[] }> };

async function currentPart(searchParams: Props["searchParams"]): Promise<PartId> {
  const raw = (await searchParams).part;
  const want = Array.isArray(raw) ? raw[0] : raw;
  return parts.find((p) => p.id === want)?.id ?? "lesson";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const id = await currentPart(searchParams);
  const part = parts.find((p) => p.id === id)!;
  return { title: part.title, description: part.description, robots: { index: false, follow: false } };
}

export default async function Gift01Page({ searchParams }: Props) {
  const active = await currentPart(searchParams);

  return (
    <>
      <nav aria-label="The Gift of Perspective handouts" className="bg-sand pt-6 sm:pt-8">
        <ol className="mx-auto grid max-w-6xl grid-cols-3 gap-2 px-3 sm:gap-3 sm:px-8">
          {parts.map((p) => {
            const on = p.id === active;
            return (
              <li key={p.id}>
                <Link
                  href={p.id === "lesson" ? "/gift01" : `/gift01?part=${p.id}`}
                  aria-current={on ? "page" : undefined}
                  className={`part-tab flex h-full flex-col gap-0.5 rounded-2xl px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-2.5 sm:px-5 sm:py-3.5 ${
                    on
                      ? "bg-teal text-white shadow-[var(--shadow-card)]"
                      : "bg-white/70 text-ink ring-1 ring-ink/10"
                  }`}
                >
                  <span className={`font-display text-[1.35rem] leading-none font-extrabold ${on ? "text-marigold" : "text-coral"}`}>
                    {p.n}
                  </span>
                  <span className="text-[0.95rem] leading-tight font-bold sm:text-[1.02rem]">{p.tab}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      {active === "lesson" && <SeeingPart />}
      {active === "habits" && <HabitsPart />}
      {active === "share" && <SharePart />}
    </>
  );
}
