import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StaffHeader } from "@/components/staff/StaffHeader";
import { getStaff } from "@/lib/supabase/auth";
import { getServiceClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Questions" };
export const dynamic = "force-dynamic";

type Row = {
  id: string;
  question: string;
  answer: string;
  sermon_slugs: string[];
  outcome: string;
  follow_up: boolean;
  metadata: { need?: string; about?: string } | null;
  created_at: string;
};

/** The kind of help the assistant judged a question to need (lib/assistant/answer.ts). */
const NEED: Record<string, string> = {
  belief: "About what we believe",
  study: "Wants to study / be baptized",
  prayer: "Prayer request",
  pastoral: "Personal / pastoral",
  practical: "Practical help",
  crisis: "Possible crisis",
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Chicago",
  });

const OUTCOME: Record<string, string> = {
  unavailable: "Couldn’t answer (system)",
  refused: "Declined",
};

/** How many of these were asked in the last 7 days. */
function lastWeek(rows: Row[]): number {
  const since = Date.now() - 7 * 86_400_000;
  return rows.filter((r) => new Date(r.created_at).getTime() >= since).length;
}

/** What people ask the church assistant (/ask), newest first. Admins only. */
export default async function QuestionsPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const beliefOnly = (await searchParams).show === "belief";
  const staff = await getStaff();
  if (!staff) redirect("/staff/login");
  if (staff.role !== "admin") redirect("/staff");

  const db = getServiceClient();
  const { data, error } = db
    ? await db
        .from("cisco_assistant_questions")
        .select("id, question, answer, sermon_slugs, outcome, follow_up, metadata, created_at")
        .order("created_at", { ascending: false })
        .limit(500)
    : { data: null, error: true };
  const all = (data as Row[] | null) ?? [];
  const beliefCount = all.filter((r) => r.metadata?.need === "belief").length;
  const rows = beliefOnly ? all.filter((r) => r.metadata?.need === "belief") : all;
  const week = lastWeek(rows);

  return (
    <>
      <StaffHeader staff={staff} />
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <h1 className="font-display text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.03em]">Questions</h1>
        <p className="mt-2 max-w-[60ch] text-ink/72">
          What people ask the church assistant at <span className="font-semibold">theciscochurch.org/ask</span>, newest
          first. Nothing about who asked is kept.{" "}
          {rows.length > 0 && (
            <span className="font-semibold text-ink">
              {week} in the last 7 days{rows.length >= 500 ? "" : `, ${rows.length} in all`}.
            </span>
          )}
        </p>

        <p className="mt-6 flex flex-wrap gap-2.5 text-[0.95rem]">
          {[
            { href: "/staff/questions", label: "All questions", on: !beliefOnly },
            { href: "/staff/questions?show=belief", label: `About what we believe (${beliefCount})`, on: beliefOnly },
          ].map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={tab.on ? "page" : undefined}
              className={`rounded-full px-4 py-2 font-semibold transition-colors duration-300 active:opacity-80 ${
                tab.on ? "bg-ink text-cloud" : "bg-white text-teal shadow-panel-light hover:text-deepsea"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </p>
        {beliefOnly && (
          <p className="mt-3 max-w-[60ch] text-[0.95rem] text-ink/70">
            Questions about what we believe — ideas for short videos. Once a video is made, the assistant can point
            people to it.
          </p>
        )}

        {error && !data ? (
          <p className="mt-10 text-clay">The questions couldn’t be loaded just now. Try again in a minute.</p>
        ) : rows.length === 0 ? (
          <p className="mt-10 text-ink/70">No questions yet. They’ll show up here as people use the assistant.</p>
        ) : (
          <ol className="mt-10 space-y-4">
            {rows.map((r) => (
              <li key={r.id} className="rounded-2xl bg-white p-5 shadow-panel-light sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-display text-[1.15rem] leading-snug font-bold text-ink">{r.question}</p>
                  <p className="text-[0.85rem] whitespace-nowrap text-ink/60">
                    {when(r.created_at)}
                    {r.follow_up ? " · follow-up" : ""}
                  </p>
                </div>
                {r.metadata?.need && NEED[r.metadata.need] && (
                  <p className={`mt-2 text-[0.9rem] font-semibold ${r.metadata.need === "crisis" ? "text-clay" : "text-deepsea"}`}>
                    {NEED[r.metadata.need]}
                    {r.metadata.about ? ` · asked about ${r.metadata.about.replace(/-/g, " ")}` : ""}
                  </p>
                )}
                {r.outcome === "ready" && (
                  <p className="mt-2 text-[0.9rem] font-semibold text-teal">Quick answer (no AI)</p>
                )}
                {OUTCOME[r.outcome] && (
                  <p className="mt-2 text-[0.9rem] font-semibold text-clay">{OUTCOME[r.outcome]}</p>
                )}
                {r.answer && (
                  <details className="mt-2 text-[0.95rem] text-ink/75">
                    <summary className="cursor-pointer font-semibold text-teal transition-colors duration-300 hover:text-deepsea">
                      What it answered
                    </summary>
                    <p className="mt-2 leading-[1.7]">{r.answer}</p>
                  </details>
                )}
                {r.sermon_slugs.length > 0 && (
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.9rem]">
                    {r.sermon_slugs.map((slug) => (
                      <Link
                        key={slug}
                        href={`/sermons/${slug}`}
                        className="text-teal underline decoration-teal/30 underline-offset-4 transition-colors duration-300 hover:text-deepsea active:text-ink"
                      >
                        {slug.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </main>
    </>
  );
}
