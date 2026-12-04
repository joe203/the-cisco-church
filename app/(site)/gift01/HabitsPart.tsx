import Link from "next/link";

// Part 2 of /gift01: Handout 02, "Giving the Gift of Perspective".
// Joe's wording, unchanged.

const habits = [
  {
    name: "Ask before assuming",
    body: [
      "We do not always have all the information. Before drawing conclusions about someone’s actions or decisions, take the time to ask questions.",
    ],
    questions: [
      "What led you to that decision?",
      "Is there something I may not be aware of?",
      "Can you help me understand your thinking?",
    ],
    ref: "Proverbs 18:13",
    verse: "Answering before listening leads to foolishness and shame.",
  },
  {
    name: "Understand before criticizing",
    body: [
      "Our perspective is not the only perspective that matters. Others may have information, experiences or responsibilities that we have not considered.",
      "Before criticizing a decision, make an effort to understand the reasons behind it. Speak directly with the people involved rather than forming conclusions through conversations with others.",
    ],
    questions: [],
    ref: "Proverbs 18:17",
    verse: "The first person to present a case may seem right until another perspective is heard.",
  },
  {
    name: "Distinguish biblical truth from personal preference",
    body: ["Not everything we feel strongly about is a biblical requirement. Ask yourself:"],
    questions: [
      "Is this something God has commanded?",
      "Is this my understanding of what Scripture teaches?",
      "Is this a tradition or personal preference?",
      "Could another believer approach this differently without compromising God’s truth?",
    ],
    ref: "Romans 14:1–4",
    verse: "Paul encourages believers to accept one another without quarreling over disputable matters.",
  },
  {
    name: "Be willing to grow",
    body: [
      "Hold your convictions with a willingness to continue learning. Leave yourself room to discover a better understanding.",
      "The fact that we have believed something for many years does not mean we have nothing more to learn about it.",
      "Changing our perspective when we discover a better understanding is not a sign of weakness. It is a sign of growth.",
    ],
    questions: [],
    ref: "Proverbs 19:20",
    verse: "Listen to advice and accept instruction so that you may grow in wisdom.",
  },
  {
    name: "Have conversations that build people up",
    body: [
      "Our conversations can either help people grow or make it more difficult for them to move forward. Before speaking, consider:",
    ],
    questions: [
      "Will my words help someone understand?",
      "Am I encouraging understanding or spreading negativity?",
      "Am I helping resolve a concern or making it larger?",
      "Have I spoken with the people who can actually address it?",
    ],
    ref: "Ephesians 4:29",
    verse: "Use words that build others up according to their needs.",
  },
];

const willing = ["listen.", "explain.", "learn.", "reconsider."];

export function HabitsPart() {
  return (
    <article>
      <header className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem] font-semibold text-ink/80">
            <span className="rounded-full bg-teal px-3.5 py-1 text-white">Gifts Worth Giving</span>
            <span>The Gift of Perspective, December 6, 2026</span>
          </p>
          <h1 className="font-display text-hero mt-6 max-w-[12ch] font-extrabold tracking-[-0.04em] text-ink">
            Giving the gift of perspective
          </h1>
          <p className="mt-4 text-[1.3rem] leading-snug font-semibold text-teal">Five habits worth developing</p>
          <p className="mt-6 max-w-[40rem] text-[1.15rem] leading-[1.7] text-ink/90">
            One of the greatest gifts we can give another person is to help them see something they have not yet
            learned to see.{" "}
            <strong className="font-bold text-ink">
              But to give that gift effectively, we must also be willing to receive it.
            </strong>
          </p>
        </div>
      </header>

      <ol className="mx-auto max-w-6xl px-5 py-6 sm:px-8 lg:py-10">
        {habits.map((h, i) => (
          <li
            key={h.name}
            className="grid gap-x-10 gap-y-4 border-b border-ink/10 py-10 last:border-b-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-14"
          >
            <div className="flex items-start gap-4 sm:gap-6">
              <span
                aria-hidden
                className="font-display w-[1.1ch] flex-none text-[clamp(3.75rem,9vw,6.5rem)] leading-[0.8] font-extrabold tracking-[-0.05em] text-coral"
              >
                {i + 1}
              </span>
              <h2 className="font-display pt-1 text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-ink">
                <span className="sr-only">Habit {i + 1}: </span>
                {h.name}
              </h2>
            </div>

            <div className="max-w-[40rem]">
              <div className="space-y-3 text-[1.12rem] leading-[1.7] text-ink/90">
                {h.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {h.questions.length > 0 && (
                <ul className="mt-5 space-y-2.5 rounded-2xl bg-sand px-5 py-5 sm:px-6">
                  {h.questions.map((q) => (
                    <li
                      key={q}
                      className="font-display flex gap-3 text-[1.15rem] leading-snug font-bold tracking-[-0.01em] text-ink"
                    >
                      <span aria-hidden className="mt-[0.5em] h-2 w-2 flex-none rounded-full bg-teal" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-5 border-l-4 border-teal/40 pl-4 text-[1.02rem] leading-[1.6] text-ink/80">
                <span className="font-bold text-teal">{h.ref}</span> {h.verse}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <section aria-labelledby="every-day-h" className="bg-deepsea text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 id="every-day-h" className="font-display text-display font-extrabold tracking-[-0.03em]">
            A gift we can give every day
          </h2>
          <ul className="mt-8 space-y-1">
            {willing.map((w) => (
              <li
                key={w}
                className="font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-[1.15] font-bold tracking-[-0.02em] text-white/80"
              >
                Be willing to <span className="text-white">{w}</span>
              </li>
            ))}
            <li className="font-display pt-3 text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-marigold">
              Above all, be willing to love.
            </li>
          </ul>
          <p className="font-serif mt-12 max-w-[26ch] text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.3] text-white italic">
            We don’t have to share the same perspective to share the same love for one another.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/gift01?part=share" className="btn-coral">
              Tell us your thoughts
            </Link>
            <Link href="/gift01" className="link-under text-[1.05rem] font-bold text-white">
              Back to Seeing the bigger picture
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
