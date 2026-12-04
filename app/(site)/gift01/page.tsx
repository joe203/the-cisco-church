import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

// Lesson 1 of Gifts Worth Giving, the Dec 6, 2026 handout "Seeing the Bigger
// Picture", laid out to be read on a phone. Joe's wording, unchanged.
// Easy address: /gift01 (also /gift1, /perspective).
export const metadata: Metadata = {
  title: "Seeing the Bigger Picture",
  description:
    "The Gift of Perspective: understanding what is sacred, embracing our mission and using what God has entrusted to us.",
};

const templeToPeople = [
  { ref: "Exodus 25:8", text: "God instructs Israel to build a sanctuary." },
  { ref: "1 Kings 8:10–11, 27", text: "God’s glory fills the temple, although no building can contain Him." },
  {
    ref: "John 4:19–24",
    text: "Jesus shifts the emphasis from the location of worship to worshiping in spirit and truth.",
  },
  { ref: "Matthew 27:50–51", text: "At Jesus’ death, the temple curtain is torn in two." },
  { ref: "Acts 17:24", text: "God does not dwell in temples built by human hands." },
];

const oldHouse = [
  { ref: "Matthew 12:4", text: "David enters the house of God and eats the consecrated bread." },
  { ref: "Matthew 21:13", text: "Jesus refers to the temple as a house of prayer." },
  { ref: "John 2:16", text: "Jesus refers to the temple as His Father’s house." },
];

const newHouse = [
  {
    ref: "1 Timothy 3:15 (KJV)",
    text: "That thou mayest know how thou oughtest to behave thyself in the house of God, which is the church of the living God, the pillar and ground of the truth.",
    key: "which is the church of the living God",
  },
  { ref: "Hebrews 3:6 (NIV)", text: "But Christ is faithful as the Son over God’s house. And we are his house…", key: "we are his house" },
  {
    ref: "1 Peter 2:5 (NIV)",
    text: "You also, like living stones, are being built into a spiritual house to be a holy priesthood…",
    key: "like living stones",
  },
  {
    ref: "1 Corinthians 3:16 (NIV)",
    text: "Don’t you know that you yourselves are God’s temple and that God’s Spirit dwells in your midst?",
    key: "you yourselves are God’s temple",
  },
  {
    ref: "Ephesians 2:22 (NIV)",
    text: "And in him you too are being built together to become a dwelling in which God lives by his Spirit.",
    key: "a dwelling in which God lives",
  },
];

const implications = [
  {
    name: "Holiness",
    ref: "1 Peter 1:15–16",
    text: "Under the New Covenant, holiness is not something God assigns to the building in which His people gather, but something He calls His people to embody. Our greatest concern should be that our lives reflect the character, compassion and righteousness of God.",
  },
  {
    name: "Worship",
    ref: "John 4:19–24",
    text: "Jesus helped people understand that true worship is not dependent upon a particular physical location. Our surroundings may help facilitate worship, but they do not determine the spiritual quality of our worship.",
  },
  {
    name: "God dwells in His people",
    ref: "1 Corinthians 3:3–17; Ephesians 4:1–3",
    text: "In 1 Corinthians 3:16–17, Paul reminds believers that they are God’s temple and that His Spirit dwells in them. Because God dwells in us, each of us has a responsibility to live a holy and righteous life. Paul was addressing believers who were divided over whom they followed. Some claimed to follow Paul, others Apollos. He reminds them that they belong to God and that God is building His church in people. Recognizing that His Spirit dwells in us should also change how we treat one another.",
  },
  {
    name: "Stewardship",
    ref: null,
    text: "Recognizing that our building is not sacred in the same sense as God’s people does not diminish its value. We should maintain it, care for it and continually consider how it can be used more effectively in God’s kingdom. Its value is closely connected to the purpose it serves.",
  },
];

const tools = [
  { have: "Our building and auditorium", use: "Gathering, teaching, fellowship and welcoming visitors." },
  { have: "Our stage and lighting", use: "Supporting communication and producing quality teaching videos." },
  {
    have: "Our website and technology",
    use: "Extending our reach beyond the building and making biblical teaching more accessible.",
  },
  {
    have: "Printed handouts and study materials",
    use: "Encouraging continued learning, reflection and spiritual growth.",
  },
  { have: "Our financial resources", use: "Supporting ministry, developing opportunities and responding to needs." },
  { have: "Decorations and furnishings", use: "Creating a pleasant, warm and welcoming environment." },
  {
    have: "Community events and holidays",
    use: "Providing opportunities for connection, conversation and sharing our faith.",
  },
  { have: "Our talents and abilities", use: "Serving others and building up God’s family." },
];

const guideQuestions = [
  {
    group: "Scripture",
    items: ["Does it violate a biblical teaching?", "Does it align with God’s vision to reach people?"],
  },
  {
    group: "Mission and purpose",
    items: [
      "Is it beneficial?",
      "Does it move us in the right direction?",
      "Does it help us accomplish our mission?",
      "Does it help us remain relevant to the people we are trying to reach?",
    ],
  },
];

const chapters = [
  { id: "theology", n: "01", name: "Theology" },
  { id: "vision", n: "02", name: "Vision" },
  { id: "stewardship", n: "03", name: "Stewardship" },
];

/* ---------------------------------------------------------------- */

function Ref({ children }: { children: ReactNode }) {
  return <span className="font-semibold whitespace-nowrap text-teal not-italic">{children}</span>;
}

/** One of Joe's big lines, set large. `dark` sits on a deep-teal field. */
function BigLine({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`font-serif text-passage max-w-[24ch] italic ${dark ? "text-white" : "text-ink"}`}
    >
      {children}
    </p>
  );
}

function ChapterHead({ id, n, name, line }: { id: string; n: string; name: string; line: string }) {
  return (
    <header className="grid grid-cols-[auto_1fr] items-end gap-x-5 sm:gap-x-7">
      <p
        aria-hidden
        className="font-display text-[clamp(4.5rem,13vw,9rem)] leading-[0.8] font-extrabold tracking-[-0.05em] text-coral"
      >
        {n}
      </p>
      <div className="pb-1">
        <h2 id={`${id}-h`} className="font-display text-display font-extrabold tracking-[-0.03em] text-ink">
          <span className="sr-only">Part {n}: </span>
          {name}
        </h2>
        <p className="mt-1 text-[1.15rem] leading-snug text-ink/75 italic">{line}</p>
      </div>
    </header>
  );
}

function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`max-w-[40rem] space-y-4 text-[1.12rem] leading-[1.7] text-ink/90 ${className}`}>{children}</div>
  );
}

function H3({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="font-display text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em] text-ink">
      {children}
    </h3>
  );
}

/** Shows the phrase in `key` in bold inside the verse. */
function Verse({ text, keyPhrase }: { text: string; keyPhrase: string }) {
  const at = text.indexOf(keyPhrase);
  if (at < 0) return <>“{text}”</>;
  return (
    <>
      “{text.slice(0, at)}
      <strong className="font-semibold text-deepsea not-italic">{keyPhrase}</strong>
      {text.slice(at + keyPhrase.length)}”
    </>
  );
}

/* ---------------------------------------------------------------- */

export default function Gift01Page() {
  return (
    <article className="gift01">
      {/* Reading progress — CSS scroll timeline only, hidden where unsupported */}
      <div aria-hidden className="read-progress fixed inset-x-0 top-0 z-50 h-1 origin-left bg-coral" />

      {/* -------- Opening -------- */}
      <header className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem] font-semibold text-ink/80">
            <span className="rounded-full bg-teal px-3.5 py-1 text-white">Gifts Worth Giving</span>
            <span>The Gift of Perspective, December 6, 2026</span>
          </p>
          <h1 className="font-display text-hero mt-6 max-w-[11ch] font-extrabold tracking-[-0.04em] text-ink">
            Seeing the bigger picture
          </h1>
          <p className="mt-5 max-w-[34ch] text-[1.25rem] leading-[1.5] text-ink/80 italic">
            Understanding what is sacred, embracing our mission and using what God has entrusted to us.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-16">
            <Prose>
              <p>
                One of the greatest gifts Jesus gave humanity was a clearer understanding of God. He came not
                simply to provide more religious information, but to reveal the Father, demonstrate what
                godliness looks like and help us understand what truly matters to God.
              </p>
              <p>
                Throughout our spiritual journey, we must remain willing to examine our understanding, learn from
                Scripture and grow in wisdom.
              </p>
            </Prose>
            <figure className="-rotate-1 rounded-3xl bg-white px-7 py-8 shadow-[var(--shadow-panel-light)] sm:px-10 sm:py-10">
              <BigLine>
                Spiritual maturity is learning to give the things of God the importance that God gives them.
              </BigLine>
            </figure>
          </div>
          <Prose className="mt-10">
            <p>
              As a congregation, this understanding provides an important foundation for how we worship, how we
              relate to one another, how we use our resources and how we pursue our mission.
            </p>
          </Prose>
        </div>
      </header>

      {/* -------- Chapter bar -------- */}
      <nav
        aria-label="Parts of this lesson"
        className="sticky top-0 z-40 border-b border-ink/10 bg-cloud/95 backdrop-blur supports-[backdrop-filter]:bg-cloud/85"
      >
        <ol className="mx-auto flex max-w-6xl justify-between overflow-x-auto px-1 py-2 sm:justify-start sm:gap-2 sm:px-6">
          {chapters.map((c) => (
            <li key={c.id} className="flex-none">
              <a
                href={`#${c.id}`}
                className="chapter-link flex items-baseline gap-1.5 rounded-full px-3 py-2 text-[0.98rem] font-bold text-ink sm:gap-2 sm:px-4 sm:text-[1rem]"
              >
                <span className="font-display text-coral">{c.n}</span>
                {c.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* ================= 01 THEOLOGY ================= */}
      <section id="theology" aria-labelledby="theology-h" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 lg:pt-24">
          <ChapterHead id="theology" n="01" name="Theology" line="Understanding what God considers sacred." />

          {/* From the Temple to the People — a true sequence through Scripture */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <H3 id="temple-h">From the temple to the people</H3>
              <Prose className="mt-3">
                <p>
                  Throughout Scripture, God has helped humanity develop a clearer understanding of His presence,
                  His holiness and His relationship with His people.
                </p>
              </Prose>
            </div>
            <ol aria-labelledby="temple-h" className="relative ml-2 border-l-2 border-teal/25 pl-7">
              {templeToPeople.map((v, i) => (
                <li key={v.ref} className="relative pb-7 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute top-[0.45rem] -left-[2.15rem] h-3.5 w-3.5 rounded-full ring-4 ring-cloud ${
                      i === templeToPeople.length - 1 ? "bg-coral" : "bg-teal"
                    }`}
                  />
                  <p className="font-display text-[1.15rem] font-bold text-teal">{v.ref}</p>
                  <p className="mt-0.5 text-[1.1rem] leading-[1.55] text-ink/90">{v.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* What does Scripture call the house of God? Old covenant vs new */}
        <div className="bg-sand">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <H3>What does Scripture call the house of God?</H3>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
              {/* Old covenant */}
              <div>
                <p className="font-display text-[1.25rem] font-extrabold text-ink/70">Under the Old Covenant</p>
                <Prose className="mt-2">
                  <p>
                    The New Testament contains several references to the house of God in connection with the
                    Jewish system of worship.
                  </p>
                </Prose>
                <ul className="mt-5 space-y-4">
                  {oldHouse.map((v) => (
                    <li key={v.ref} className="rounded-2xl border border-ink/12 px-5 py-4">
                      <p className="font-display text-[1.05rem] font-bold text-ink/70">{v.ref}</p>
                      <p className="mt-0.5 text-[1.05rem] leading-[1.55] text-ink/85">{v.text}</p>
                    </li>
                  ))}
                </ul>
                <Prose className="mt-5">
                  <p>
                    These references are associated with worship under the Old Covenant. They do not refer to
                    Christian meeting places.
                  </p>
                  <p>
                    These passages help us appreciate the significance of how God’s dwelling place is described
                    under the New Covenant.
                  </p>
                </Prose>
              </div>

              {/* New covenant */}
              <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:p-9">
                <p className="font-display text-[1.25rem] font-extrabold text-teal">Under the New Covenant</p>
                <p className="mt-2 text-[1.08rem] leading-[1.6] text-ink/85">
                  Notice the significant difference in how Scripture describes God’s house in connection with
                  Christians.
                </p>
                <ul className="mt-6 space-y-6">
                  {newHouse.map((v) => (
                    <li key={v.ref}>
                      <blockquote className="font-serif text-[1.3rem] leading-[1.5] text-ink italic">
                        <Verse text={v.text} keyPhrase={v.key} />
                      </blockquote>
                      <p className="mt-1.5 text-[0.98rem] font-semibold text-teal">{v.ref}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-ink/10 pt-6 text-[1.08rem] leading-[1.6] text-ink/90">
                  Notice the consistent emphasis in these passages. God’s house is not described as a physical
                  structure in which Christians assemble.{" "}
                  <strong className="font-bold text-ink">It is described as the people themselves.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* The signature line */}
        <div className="bg-deepsea">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <p className="font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-white/70">
              The building is where the believers gather.
            </p>
            <p className="font-display mt-3 text-[clamp(2.4rem,6.6vw,5.5rem)] leading-[1.02] font-extrabold tracking-[-0.04em] text-marigold">
              The people are where God dwells.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <H3>The church and its meeting place</H3>
          <Prose className="mt-4">
            <p>
              <Ref>Romans 16:5</Ref> provides an interesting distinction. Paul refers to the church that meets in
              someone’s house.
            </p>
            <p className="font-display text-[1.45rem] leading-snug font-bold text-ink">
              The house accommodated the church; it did not constitute the church.
            </p>
            <p>
              Although the New Testament refers to Christians gathering in physical places, it does not designate
              those meeting places as the house of God in the same sacred sense as the Old Covenant temple.
            </p>
            <p>
              Sometimes we unintentionally carry Old Covenant concepts of sacred physical spaces into our New
              Covenant understanding of the church. This does not mean our meeting places should not be treated
              with care and respect. It simply means we should not assign them a spiritual status that Scripture
              does not assign them.
            </p>
          </Prose>

          <div className="mt-16">
            <H3 id="impl-h">What are the implications for us?</H3>
            <ul aria-labelledby="impl-h" className="mt-8 grid gap-5 md:grid-cols-2">
              {implications.map((m) => (
                <li key={m.name} className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
                  <p className="font-display text-[1.4rem] font-extrabold tracking-[-0.02em] text-ink">{m.name}</p>
                  <p className="mt-2 text-[1.05rem] leading-[1.65] text-ink/85">{m.text}</p>
                  {m.ref && <p className="mt-3 text-[0.98rem] font-semibold text-teal">{m.ref}</p>}
                </li>
              ))}
            </ul>
            <p className="font-display mt-10 max-w-[34ch] text-[1.55rem] leading-snug font-bold tracking-[-0.015em] text-ink">
              In our efforts to honor what we believe is sacred, let us never lose sight of what God Himself has
              declared sacred.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 02 VISION ================= */}
      <section id="vision" aria-labelledby="vision-h" className="scroll-mt-16 bg-sand">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 lg:pt-24 lg:pb-20">
          <ChapterHead id="vision" n="02" name="Vision" line="A mission bigger than ourselves." />

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <Prose>
              <p>
                Our leadership is taking intentional steps toward a vision for our congregation. We want to be a
                church that is faithful to God’s Word, sensitive to what God is doing in our community and
                throughout the world, and actively looking for opportunities to participate in His work.
              </p>
              <p>
                Our responsibility is not simply to maintain what we have inherited. It is also to consider how the
                resources entrusted to us can serve God’s purposes today and in the years ahead. This requires us
                to think beyond the needs and preferences of those who already gather here.{" "}
                <strong className="font-bold text-ink">
                  It requires us to consider the people who are not yet here.
                </strong>
              </p>
            </Prose>

            <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:self-start">
              <ul className="space-y-4">
                {[
                  "What might help them feel welcome?",
                  "What opportunities exist to connect with them?",
                  "How can we communicate the message of Christ in ways that are meaningful and accessible?",
                ].map((q) => (
                  <li key={q} className="font-display text-[1.3rem] leading-snug font-bold tracking-[-0.01em] text-ink">
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Prose className="mt-10">
            <p>
              Remaining relevant does not mean changing God’s truth. It means understanding the people we are trying
              to reach and finding effective ways to serve them. Paul demonstrated this willingness to adapt his
              approach for the sake of the gospel. <Ref>1 Corinthians 9:19–23</Ref>
            </p>
          </Prose>

          <div className="mt-16">
            <H3>Taking the lead in our community</H3>
            <Prose className="mt-4">
              <p>
                Jesus described His followers as the light of the world. He encouraged us to let our light shine
                before others so that they might see our good works and glorify our Father in heaven.{" "}
                <Ref>Matthew 5:14–16</Ref>
              </p>
              <p>
                This calls us to more than simply responding to what is happening around us. It calls us to take
                initiative. As God’s people, we should be looking for ways to influence our community, strengthen
                families, encourage righteousness and demonstrate how the truths of Scripture can bless people’s
                lives.
              </p>
              <p className="font-bold text-ink">
                We need not wait for others to create opportunities for us to share what we believe. We can create
                those opportunities ourselves.
              </p>
            </Prose>
          </div>

          <figure className="mt-14 rotate-[0.6deg] rounded-3xl bg-deepsea px-7 py-9 shadow-[var(--shadow-card-lift)] sm:px-11 sm:py-12">
            <BigLine dark>
              Our mission must shape how we use our resources, rather than allowing our attachment to those
              resources to shape our mission.
            </BigLine>
          </figure>
        </div>
      </section>

      {/* ================= 03 STEWARDSHIP ================= */}
      <section id="stewardship" aria-labelledby="stewardship-h" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 lg:pt-24">
          <ChapterHead
            id="stewardship"
            n="03"
            name="Stewardship"
            line="Making the most of what God has entrusted to us."
          />

          <div className="mt-14">
            <H3 id="tools-h">Tools for the kingdom</H3>
            <Prose className="mt-4">
              <p>
                God has entrusted us with many resources. Our responsibility is to use them wisely, thoughtfully
                and effectively.
              </p>
              <p>
                Different tools serve different purposes. Better tools can help us become more effective, and
                existing tools can sometimes be used in new ways. Consider some of the resources and opportunities
                available to us.
              </p>
            </Prose>

            <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-card)]">
              <div className="hidden grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 bg-ink px-7 py-3.5 text-[0.98rem] font-bold text-white sm:grid">
                <p>Resources entrusted to us</p>
                <p>Opportunities for ministry</p>
              </div>
              <ul aria-labelledby="tools-h">
                {tools.map((t) => (
                  <li
                    key={t.have}
                    className="grid gap-1 border-b border-ink/8 px-6 py-4 last:border-b-0 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6 sm:px-7"
                  >
                    <p className="font-display text-[1.15rem] leading-snug font-bold text-ink">{t.have}</p>
                    <p className="text-[1.05rem] leading-[1.55] text-ink/80">{t.use}</p>
                  </li>
                ))}
              </ul>
            </div>

            <Prose className="mt-8">
              <p>Each of these resources has value because of what it enables us to accomplish.</p>
              <p>
                We should never become more attached to our tools than to the purpose they serve.{" "}
                <Ref>1 Peter 4:10</Ref>; <Ref>1 Corinthians 9:19–23</Ref>
              </p>
            </Prose>
            <p className="font-display mt-8 max-w-[22ch] text-[clamp(1.8rem,4vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-coral">
              Tools are not the mission; they help us accomplish the mission.
            </p>
          </div>
        </div>

        {/* Recognizing the season */}
        <div className="bg-sand">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <H3>Recognizing the season and embracing the opportunity</H3>
                <Prose className="mt-4">
                  <p>
                    Throughout the year, our community experiences different seasons, holidays and significant
                    events. These provide natural opportunities for us to connect with our neighbors, strengthen
                    relationships and communicate the message of Christ.
                  </p>
                  <p>
                    Many of us already recognize the Christmas season in various ways. We wear seasonal clothing,
                    decorate our homes, exchange greetings, attend community events and enjoy gatherings with
                    family and friends.
                  </p>
                  <p>
                    These activities are not necessarily acts of worship but expressions of our participation in
                    the community in which we live.
                  </p>
                  <p>
                    For years, we have used artificial plants throughout our church building to create a pleasant
                    and welcoming atmosphere. Recently, some of the artificial plants at the front of our auditorium
                    were replaced with artificial evergreen trees decorated with lights and a few simple ornaments.
                  </p>
                  <p>
                    Their purpose remains essentially the same: to create a warm and welcoming environment while
                    recognizing the season in which we are living.
                  </p>
                  <p>
                    The trees have not been introduced as objects of worship or as part of a new religious
                    observance. Like our other decorations, they are simply tools that help shape our surroundings.
                  </p>
                  <p className="font-bold text-ink">But there is something much more significant worth considering.</p>
                </Prose>
              </div>

              <div className="lg:pt-2">
                <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:p-9">
                  <H3>A truth worth celebrating and sharing</H3>
                  <Prose className="mt-4">
                    <p>
                      As Christians, we believe that Jesus was born of a virgin, that He is the Son of God, and that
                      through Him God came to dwell among humanity. <Ref>Matthew 1:18–23</Ref>;{" "}
                      <Ref>Luke 1:30–35</Ref>; <Ref>John 1:14</Ref>
                    </p>
                    <p>
                      Although Scripture does not identify December 25 as the date of Jesus’ birth, our nation has a
                      longstanding tradition of recognizing His birth on that day.
                    </p>
                    <p className="font-display text-[1.4rem] leading-snug font-bold text-ink">
                      What a wonderful opportunity this presents to God’s people!
                    </p>
                    <p>
                      When our neighbors turn their attention toward the birth of Jesus, we should not simply be
                      willing to join the conversation. As believers, we should be among those leading it.
                    </p>
                    <p>
                      Who better to tell the story of Jesus’ birth than those who believe in Him? Who better to
                      communicate its significance than those whose lives have been blessed by His coming?
                    </p>
                    <p>
                      Imagine the opportunities available to us: a community presentation of the story of Jesus’
                      birth, an evening of Christmas songs, special teaching opportunities, family gatherings, acts
                      of kindness or other creative ways to help people discover the significance of His coming.
                    </p>
                    <p>
                      These are opportunities we can embrace with joy, enthusiasm and a genuine desire to serve
                      others.
                    </p>
                  </Prose>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Moving forward together */}
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <Prose>
            <p>
              We need not wait for our government, community organizations or others to take the initiative in
              recognizing these biblical truths. God’s people can take the lead in our neighborhoods, our
              communities and our nation, demonstrating how the truths of Scripture can bless our homes and
              strengthen our communities.
            </p>
            <p>
              The same principle applies to Easter. While people observe the holiday in different ways, the
              resurrection of Jesus Christ is foundational to everything we believe as Christians.{" "}
              <Ref>1 Corinthians 15:14–20</Ref>
            </p>
            <p>
              We are not called to worship a holiday, a tradition or a decoration. We are called to worship God and
              proclaim the truth of His Son.
            </p>
            <p>
              We can joyfully embrace opportunities to celebrate and share the biblical truths these seasons bring to
              the attention of our community, without making the holidays themselves religious obligations.
            </p>
            <p>
              Rather than becoming preoccupied with the outward expressions of a season, perhaps we should give
              greater attention to the opportunities it presents.
            </p>
          </Prose>
          <p className="font-display mt-8 max-w-[26ch] text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-teal">
            When our community turns its attention toward Jesus, God’s people should be leading the conversation.
          </p>

          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <H3>Keeping the important things important</H3>
              <Prose className="mt-4">
                <p>
                  Jesus repeatedly challenged people to recognize the relative importance of things. In{" "}
                  <Ref>Matthew 23:23–24</Ref>, He addressed religious leaders who gave considerable attention to
                  smaller matters while neglecting the weightier matters of God’s law: justice, mercy and
                  faithfulness.
                </p>
                <p>
                  We, too, must be careful not to allow our attention to secondary matters to overshadow our greater
                  responsibilities. Our decorations, facilities, technology, traditions and methods deserve
                  thoughtful consideration, but they must never become more important than loving people, pursuing
                  righteousness, protecting our unity and reaching others with the message of Christ.
                </p>
                <p className="font-bold text-ink">
                  Spiritual maturity involves not only knowing what matters to God, but also understanding how much
                  it matters to Him.
                </p>
              </Prose>
            </div>

            <div>
              <H3 id="flex-h">Flexibility within biblical boundaries</H3>
              <Prose className="mt-4">
                <p>
                  Being willing to adapt does not mean abandoning biblical standards. As leadership considers
                  opportunities, evaluates resources and makes decisions, there are important questions that help
                  guide us.
                </p>
              </Prose>
              <div className="mt-6 rounded-3xl bg-ink p-6 text-white shadow-[var(--shadow-card-lift)] sm:p-8">
                {guideQuestions.map((g) => (
                  <div key={g.group} className="mt-6 first:mt-0">
                    <p className="font-display text-[1.2rem] font-extrabold text-marigold">{g.group}</p>
                    <ul className="mt-3 space-y-2.5">
                      {g.items.map((q) => (
                        <li key={q} className="flex gap-3 text-[1.08rem] leading-snug">
                          <span
                            aria-hidden
                            className="mt-[0.2em] flex h-5 w-5 flex-none items-center justify-center rounded-md border-2 border-white/50"
                          />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="mt-6 text-[0.98rem] font-semibold text-white/75">1 Corinthians 10:23–24, 31–33</p>
              </div>
              <Prose className="mt-6">
                <p>
                  Faithfulness to God must always remain the foundation of our decisions. Within those biblical
                  boundaries, however, we have opportunities to exercise wisdom, creativity and good stewardship.
                </p>
              </Prose>
            </div>
          </div>
        </div>
      </section>

      {/* -------- Closing -------- */}
      <section aria-labelledby="together-h" className="bg-deepsea text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <h2 id="together-h" className="font-display text-display font-extrabold tracking-[-0.03em]">
            Moving forward together
          </h2>
          <div className="mt-6 max-w-[40rem] space-y-4 text-[1.12rem] leading-[1.7] text-white/85">
            <p className="font-display text-[1.45rem] leading-snug font-bold text-white">
              We will not always share the same preferences, but we share a mission.
            </p>
            <p>
              Understanding the purpose behind a decision can help us see beyond our individual preferences and
              appreciate the larger vision of which that decision is a part.
            </p>
            <p>
              Our leadership welcomes questions, ideas and constructive conversations. We want to understand your
              perspective, and we welcome opportunities to help you understand ours.
            </p>
            <p>
              Together, we can become a congregation that is continually growing in its understanding of God, its
              love for people and its effectiveness in serving His purposes.
            </p>
          </div>
          <p className="font-serif mt-12 max-w-[26ch] text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.25] text-marigold italic">
            We must never compromise God’s truth, but we must always be willing to reconsider our understanding of
            it.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/sermons/the-gift-of-perspective" className="btn-coral">
              The Gift of Perspective sermon
            </Link>
            <Link
              href="/ask?about=the-gift-of-perspective"
              className="link-under text-[1.05rem] font-bold text-white"
            >
              Ask a question about it
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
