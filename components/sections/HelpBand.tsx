import Link from "next/link";

/**
 * The church assistant, offered on the homepage. Each button opens /ask with
 * that quick answer already showing (built from site data — no AI, instant).
 */
const QUICK = [
  { q: "first-visit", label: "What’s a first visit like?" },
  { q: "video", label: "Watch a sermon" },
  { q: "coming-up", label: "What’s coming up?" },
  { q: "contact", label: "How do I reach someone?" },
];

export function HelpBand() {
  return (
    <section className="bg-cloud text-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16 lg:py-16">
        <div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,2.9rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance">
            We’re here to help.
          </h2>
          <p className="mt-3 max-w-[40ch] text-[1.08rem] leading-[1.7] text-ink/78">
            New here, or catching up on a lesson? Tap a question for a quick answer — or ask the church assistant
            your own.
          </p>
          <Link
            href="/ask"
            className="mt-5 inline-block font-semibold text-coral underline decoration-coral/35 underline-offset-4 transition-colors duration-300 hover:text-clay hover:decoration-clay active:text-clay"
          >
            Ask your own question
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {QUICK.map((item) => (
            <li key={item.q}>
              <Link
                href={`/ask?q=${item.q}`}
                className="flex h-full items-center rounded-2xl bg-white px-5 py-4 font-display text-[1.08rem] leading-snug font-semibold text-ink shadow-card ring-1 ring-ink/8 transition-[transform,box-shadow] duration-300 ease-(--ease-spring) hover:-translate-y-0.5 hover:text-deepsea hover:ring-teal/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal active:translate-y-0 active:scale-[0.98]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
