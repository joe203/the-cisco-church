import type { Metadata } from "next";
import { Assistant } from "@/components/assistant/Assistant";
import { getAboutTopic, getReadyTopics } from "@/lib/assistant/ready";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Church assistant",
  description: "We’re here to help you find what you need at the Cisco Church — Sundays, sermons, events, and how to reach us.",
};

type Search = { about?: string | string[]; q?: string | string[] };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function AskPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const aboutSlug = one(params.about);
  const about = aboutSlug ? await getAboutTopic(aboutSlug) : null;
  const general = await getReadyTopics();
  // Asking about one sermon: its own quick answer, then just the videos and how to reach someone.
  const topics = about
    ? [about.topic, ...general.filter((t) => t.id === "video" || t.id === "contact")]
    : general;
  const start = topics.find((t) => t.id === one(params.q)) ?? null;
  return (
    <div className="bg-cloud">
      <div className="mx-auto max-w-3xl px-5 pt-14 pb-20 sm:px-8 lg:pt-20">
        <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-balance text-ink">
          We’re here to help.
        </h1>
        <p className="mt-4 max-w-[50ch] text-[1.12rem] leading-[1.7] text-pretty text-ink/80">
          Planning a first visit, catching up on a lesson, or finding your place at the Cisco Church — we want you to
          get what you need, quickly. Tap a question below, or ask your own.
        </p>

        <Assistant
          topics={topics}
          about={about?.card ?? null}
          start={start}
          visit={{
            times: site.services.map((s) => ({ day: s.day, time: s.time, label: s.label })),
            address: site.address ?? site.addressFallback,
            mapUrl: site.mapUrl,
          }}
          contact={{ phone: site.phone, email: site.email }}
        />
      </div>
    </div>
  );
}
