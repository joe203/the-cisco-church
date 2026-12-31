import Link from "next/link";
import type { ReactNode } from "react";
import { splitSections, type PrivateItem, type PrivateSection } from "@/lib/private/items";
import { ChartFigure } from "./ChartFigure";
import { Block, inline } from "./Document";

/**
 * A longer private document: a short version to scan, with links to a page for
 * each section. Beyond the usual Markdown it understands two one-line markers,
 * [[chart:name]] and [[more:section|Link text]] (also /other-document,
 * /other-document/section or an https address), and shows a paragraph that is
 * all bold as a key statement. A summary heading ending in {band} sits on the
 * dark band that holds the statements to remember. A "Layout: overview" line in
 * the summary sets its sections side by side, so the whole document shows at a glance.
 */
const MORE = /^\[\[more:(https:\/\/[^\s|]+|\/?[a-z0-9-]+(?:\/[a-z0-9-]+)?)\|(.+)\]\]$/;

function MoreLink({ target, base, children }: { target: string; base: string; children: ReactNode }) {
  if (target.startsWith("https://")) {
    return (
      <a href={target} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  // "/name" is another document in the same area; a bare name is a section of this one.
  const href = target.startsWith("/") ? base.slice(0, base.lastIndexOf("/")) + target : `${base}/${target}`;
  return <Link href={href}>{children}</Link>;
}

type Parts = { item: PrivateItem; base: string; heading?: "h2" | "h3" };

function Blocks({ text, item, base, heading = "h3" }: Parts & { text: string }) {
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i): ReactNode => {
      const chart = /^\[\[chart:([a-z0-9-]+)\]\]$/.exec(block);
      if (chart) {
        const data = item.charts?.[chart[1]];
        return data ? <ChartFigure key={i} chart={data} /> : null;
      }
      const more = MORE.exec(block);
      if (more) {
        return (
          <p key={i} className="guide-more">
            <MoreLink target={more[1]} base={base}>
              {more[2]}
            </MoreLink>
          </p>
        );
      }
      const statement = /^\*\*([^*]+[^*:])\*\*$/.exec(block);
      if (statement) {
        const isQuestion = statement[1].endsWith("?");
        return (
          <p key={i} className={isQuestion ? "guide-question" : "guide-statement"}>
            {statement[1]}
          </p>
        );
      }
      if (/^\*Sources?:/.test(block)) {
        return (
          <p key={i} className="guide-source">
            {inline(block.slice(1, -1))}
          </p>
        );
      }
      return <Block key={i} text={block} heading={heading} />;
    });
}

function DraftNote({ children }: { children: ReactNode }) {
  return (
    <p className="guide-draft">
      <strong>Draft</strong>
      <span>{children}</span>
    </p>
  );
}

export function GuideSummary({ item, base }: Parts) {
  const intro = item.body.split(/^## /m)[0];
  const bands: { band: boolean; sections: PrivateSection[] }[] = [];
  for (const section of splitSections(item.body)) {
    const band = section.title.endsWith("{band}");
    const entry = { ...section, title: section.title.replace(/\s*\{band\}$/, "") };
    const current = bands.at(-1);
    if (current?.band === band) current.sections.push(entry);
    else bands.push({ band, sections: [entry] });
  }

  return (
    <article className={item.overview ? "private-doc guide guide-overview" : "private-doc guide"}>
      <header className="guide-column">
        <h1>{item.title}</h1>
        {item.draft && <DraftNote>{item.draft}</DraftNote>}
        <Blocks text={intro} item={item} base={base} />
      </header>
      {bands.map(({ band, sections }, i) => (
        <div key={i} className={band ? "guide-band" : undefined}>
          <div className="guide-column">
            {sections.map((section) => (
              <section key={section.title} className={section.body.includes("[[chart:") ? "is-wide" : undefined}>
                <h2>{section.title}</h2>
                <Blocks text={section.body} item={item} base={base} />
              </section>
            ))}
          </div>
        </div>
      ))}
    </article>
  );
}

export function GuideSection({ item, base, section }: Parts & { section: PrivateSection }) {
  const sections = item.sections ?? [];
  const next = sections[sections.indexOf(section) + 1];
  return (
    <article className="private-doc guide guide-page">
      <nav className="guide-contents" aria-label={`In “${item.title}”`}>
        <Link href={base}>Overview</Link>
        <ul>
          {sections.map((s) => (
            <li key={s.slug}>
              <Link href={`${base}/${s.slug}`} aria-current={s === section ? "page" : undefined}>
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="guide-text">
        <h1>{section.title}</h1>
        {item.draft && <DraftNote>{item.draft}</DraftNote>}
        <Blocks text={section.body} item={item} base={base} heading="h2" />
        <nav className="guide-next" aria-label="Keep reading">
          {next && (
            <Link href={`${base}/${next.slug}`} className="btn-coral">
              Next: {next.title}
            </Link>
          )}
          <Link href={base} className="btn-teal">
            Back to “{item.title}”
          </Link>
        </nav>
      </div>
    </article>
  );
}
