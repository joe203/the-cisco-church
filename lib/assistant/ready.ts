import { expectations } from "@/components/sections/Welcome";
import { getSermonSpotlight } from "@/lib/data";
import { datedEvents, firstSunday, ladiesBibleStudy, wednesdayEvening } from "@/lib/events";
import { formatDate } from "@/lib/format";
import { comingSunday, guestSpotlight, todayInCisco } from "@/lib/series";
import { guestSundays, site } from "@/lib/site";
import type { AssistantReply } from "./answer";
import { getKnowledge, normalize, type SermonCard } from "./knowledge";

/**
 * Quick answers: the questions people ask most, answered straight from the
 * site's own data (lib/site.ts, lib/events.ts, the sermons) — no AI involved.
 * They are built with the page, so tapping one shows the answer instantly, and
 * a typed question that clearly means one of them gets the same answer
 * (matchReady). Only questions these can't answer go to the model.
 */

export type ReadyTopic = { id: string; question: string; reply: AssistantReply };

const reply = (r: Partial<AssistantReply> & { answer: string }): AssistantReply => ({
  sermons: [],
  excerpts: [],
  links: [],
  visit: false,
  contact: false,
  need: "none",
  ...r,
});

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const list = (items: readonly string[]) =>
  items.length <= 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;

function whenAndWhere(): ReadyTopic {
  const sunday = site.services.filter((s) => s.day === "Sunday");
  const other = site.services.filter((s) => s.day !== "Sunday");
  const parts = [
    `On Sundays, ${list(sunday.map((s) => `${s.label.toLowerCase()} is at ${s.time}`))}.`,
    ...other.map((s) => `${s.label} is at ${s.time}: ${lowerFirst(s.note.split(". ")[0].replace(/\.$/, ""))}.`),
    `You’d be welcome at any of them.`,
  ];
  return {
    id: "when-where",
    question: "When and where do you meet?",
    reply: reply({ answer: parts.join(" "), visit: true }),
  };
}

function firstVisit(): ReadyTopic {
  return {
    id: "first-visit",
    question: "What’s a first visit like?",
    reply: reply({
      answer: expectations.map((e) => `${e.term}: ${lowerFirst(e.detail)}`).join("\n"),
      visit: true,
    }),
  };
}

async function thisSunday(cards: Map<string, SermonCard>): Promise<ReadyTopic | null> {
  const spot = await getSermonSpotlight();
  const card = spot && cards.get(spot.sermon.slug);
  if (!spot || !card) return null;
  const { sermon, upcoming } = spot;
  const guest = guestSpotlight(guestSundays);
  const preacher = sermon.speaker?.name ? sermon.speaker.name.replace(/^Joe Cabrera$/, "Preacher Joe") : "Preacher Joe";
  const guestLine =
    guest && (!upcoming || guest.date < sermon.sermon_date)
      ? `This Sunday, ${formatDate(guest.date)}, our guest speaker is ${guest.name}${guest.title ? `, with a lesson called “${guest.title}”` : ""}. ${guest.bio ?? guest.note} `
      : "";
  const lead = upcoming
    ? `${guestLine ? "Then on" : "On"} ${formatDate(sermon.sermon_date)}, ${preacher} preaches “${sermon.title}.”`
    : `${guestLine}The most recent lesson is “${sermon.title}” from ${formatDate(sermon.sermon_date)}.`;
  const hook = sermon.hook ? ` It takes up the question: ${sermon.hook}` : sermon.teaser ? ` ${sermon.teaser}` : "";
  const thisWeek = guestLine !== "" || (upcoming && sermon.sermon_date === comingSunday());
  return {
    id: "this-sunday",
    question: thisWeek ? "What’s happening this Sunday?" : upcoming ? "What’s the next lesson?" : "What was the latest lesson?",
    reply: reply({ answer: `${upcoming ? guestLine : ""}${lead}${hook}`, sermons: [card], links: [{ label: "All sermons", href: "/sermons" }] }),
  };
}

function withVideo(cards: SermonCard[]): ReadyTopic | null {
  const videos = cards.filter((c) => c.released && c.watch);
  if (videos.length === 0) return null;
  const answer =
    videos.length === 1
      ? "One lesson is on video so far — here it is. Press Watch to start."
      : `${videos.length} lessons are on video so far — here they are, newest first. The video page has them all in one place.`;
  return {
    id: "video",
    question: "Which sermons can I watch?",
    reply: reply({ answer, sermons: videos, links: [{ label: "All the videos", href: "/watch" }] }),
  };
}

function handouts(cards: SermonCard[]): ReadyTopic | null {
  const latest = cards.find((c) => c.released && c.handouts.length > 0);
  if (!latest) return null;
  return {
    id: "handouts",
    question: "Where are the printable handouts?",
    reply: reply({
      answer: `Every lesson’s handouts are on the Downloads page, ready to print. The newest are for “${latest.title}.”`,
      sermons: [latest],
      links: [
        ...(latest.online ? [{ label: `Read “${latest.title}” handouts online`, href: latest.online }] : []),
        { label: "Downloads", href: "/downloads" },
      ],
    }),
  };
}

function comingUp(today: string): ReadyTopic {
  const next = datedEvents.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0];
  const weekly = `Ladies Bible study meets Mondays at ${ladiesBibleStudy.time}. On Wednesdays: ${lowerFirst(wednesdayEvening.body)} On the ${lowerFirst(firstSunday.rhythm)}, we share a potluck meal after worship.`;
  const answer = next ? `Next up: ${next.title}, ${formatDate(next.date)}${next.time ? ` at ${next.time}` : ""}. ${weekly}` : weekly;
  return {
    id: "coming-up",
    question: "What’s coming up?",
    reply: reply({ answer, links: [{ label: "Events", href: "/events" }, { label: "This week’s bulletin", href: "/bulletin" }] }),
  };
}

function reachSomeone(): ReadyTopic {
  return {
    id: "contact",
    question: "How do I reach someone?",
    reply: reply({
      answer: `The church office is the quickest way to reach Preacher Joe, our elders (${list(site.people.elders)}), or ${site.people.secretary}, our church secretary. Prayer requests are welcome too.`,
      contact: true,
    }),
  };
}

/**
 * The quick answer for one sermon (the /ask?about=<slug> page, opened from
 * /watch): what it has, straight from site data.
 */
export async function getAboutTopic(slug: string): Promise<{ card: SermonCard; topic: ReadyTopic } | null> {
  const card = (await getKnowledge()).cards.get(slug);
  if (!card) return null;
  const has = [card.watch && "the video", card.slides && "the slides", ...card.handouts.map((h) => h.toLowerCase())].filter(
    (x): x is string => Boolean(x),
  );
  const answer = !card.released
    ? `“${card.title}” hasn’t been preached yet — its slides, handouts and video appear here once it has.`
    : has.length
      ? `“${card.title}” has ${list(has)}. Ask anything about it below — and if it raised a question you’d like to talk over, Preacher Joe would love to hear from you.`
      : `“${card.title}” has its lesson page with the main points. Ask anything about it below.`;
  return {
    card,
    topic: {
      id: `about-${slug}`,
      question: `What’s available for “${card.title}”?`,
      reply: reply({ answer, sermons: [card], links: card.online ? [{ label: "Read the handouts online", href: card.online }] : [] }),
    },
  };
}

/** The quick answers, in the order they're offered. Built fresh on each page visit. */
export async function getReadyTopics(): Promise<ReadyTopic[]> {
  const today = todayInCisco();
  const knowledge = await getKnowledge();
  const cards = [...knowledge.cards.values()];
  const topics = [
    whenAndWhere(),
    firstVisit(),
    await thisSunday(knowledge.cards),
    withVideo(cards),
    handouts(cards),
    comingUp(today),
    reachSomeone(),
  ];
  return topics.filter((t): t is ReadyTopic => t !== null);
}

/** Words that mean the question is about sermons — never short-circuit those. */
const SERMON_WORDS = /\b(sermon|sermons|lesson|lessons|preach|preached|preaching|taught|teach|series|bible|scripture|verse)\b/;

const PATTERNS: [id: string, re: RegExp][] = [
  ["contact", /\b(phone|phone number|email|e mail|contact|call the (office|church))\b/],
  ["when-where", /\b(address|directions|located|location|where are you|where is the church|service times?|worship times?|what time is (church|worship|service|services))\b/],
];

/**
 * A typed question that clearly means one of the quick answers — the exact
 * wording, or a short question like "what's your address?" — gets that answer
 * without asking the model. Anything longer or about sermons goes to the model.
 */
export function matchReady(question: string, topics: ReadyTopic[]): ReadyTopic | null {
  const q = normalize(question);
  const exact = topics.find((t) => normalize(t.question) === q);
  if (exact) return exact;
  if (q.split(" ").length > 8 || SERMON_WORDS.test(q)) return null;
  for (const [id, re] of PATTERNS) {
    if (re.test(q)) return topics.find((t) => t.id === id) ?? null;
  }
  return null;
}
