import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { Area } from "./areas";
import type { Chart } from "./charts";

/**
 * Private documents are Markdown files named YYYY-MM-DD-short-name.md (the date
 * it was added); the first "# " line is the title. A longer document is a folder
 * named the same way: summary.md (the short version people land on), full.md
 * (each "## " heading becomes its own page) and charts.json. private/elders/ and
 * private/leadership/ show only in that area; private/shared/ shows in both.
 * The folder is git-ignored to keep it out of the repo; on the server it
 * is mounted into the container. Call these only after isSignedIn().
 */
const DIR = path.join(/* turbopackIgnore: true */ process.cwd(), "private");
const NAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+?)(\.md)?$/;

export type PrivateSection = { slug: string; title: string; body: string };
export type PrivateItem = {
  slug: string;
  added: string;
  title: string;
  /** Set while the document is still a draft: what readers should know about it. */
  draft?: string;
  /** One line under the title in the list of documents. */
  about?: string;
  /** Lay the short version out as a grid, so every section is seen at a glance. */
  overview?: boolean;
  body: string;
  /** Only on folder documents: the full text, one page per section. */
  sections?: PrivateSection[];
  charts?: Record<string, Chart>;
};

const load = async (...parts: string[]) =>
  (await readFile(path.join(/* turbopackIgnore: true */ DIR, ...parts), "utf8")).replace(/\r\n/g, "\n").trim();

function splitTitle(text: string) {
  const [first, ...rest] = text.split("\n");
  return { title: first.replace(/^#+\s+/, ""), body: rest.join("\n").trim() };
}

/** "## 2. A Heading" → { slug: "a-heading", title: "A Heading", body }. */
export function splitSections(text: string): PrivateSection[] {
  return text
    .split(/^(?=## )/m)
    .filter((part) => part.startsWith("## "))
    .map((part) => {
      const { title: heading, body } = splitTitle(part);
      const title = heading.replace(/^\d+\.\s+/, "");
      return { slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), title, body };
    });
}

async function read(folder: string, name: string): Promise<PrivateItem | null> {
  const match = NAME.exec(name);
  if (!match) return null;
  const [, added, slug, isFile] = match;
  if (isFile) return { slug, added, ...splitTitle(await load(folder, name)) };

  const [summary, full, charts] = await Promise.all([
    load(folder, name, "summary.md"),
    load(folder, name, "full.md"),
    load(folder, name, "charts.json"),
  ]);
  const { title, body } = splitTitle(summary);
  const draft = /^Draft: (.+)$/m.exec(body);
  const overview = /^Layout: overview$/m.exec(body);
  const about = /^About: (.+)$/m.exec(body);
  return {
    slug,
    added,
    title,
    draft: draft?.[1],
    about: about?.[1],
    overview: overview !== null,
    body: [draft, overview, about].reduce((text, line) => (line ? text.replace(line[0], "") : text), body).trim(),
    sections: splitSections(full),
    charts: JSON.parse(charts) as Record<string, Chart>,
  };
}

/** Newest first. A missing folder is an empty list. */
export async function listPrivateItems(area: Area): Promise<PrivateItem[]> {
  const folders = await Promise.all(
    [area, "shared"].map(async (folder) => {
      const names = await readdir(path.join(/* turbopackIgnore: true */ DIR, folder)).catch(() => [] as string[]);
      // A half-copied document is left off the list rather than breaking the page.
      return Promise.all(names.map((name) => read(folder, name).catch(() => null)));
    }),
  );
  return folders.flat().filter((i): i is PrivateItem => i !== null).sort((a, b) => b.added.localeCompare(a.added));
}

export type PrivateGroup = { title?: string; intro?: string; items: PrivateItem[] };

/**
 * The same items under headings, in the order private/groups.json gives:
 * [{ title, intro, items: [slug, …] }]. A heading with nothing in this area is
 * left out, and items no heading names come last. No file means one plain list.
 */
export async function listPrivateGroups(area: Area): Promise<PrivateGroup[]> {
  const items = await listPrivateItems(area);
  const plan = await load("groups.json")
    .then((text) => JSON.parse(text) as { title: string; intro?: string; items: string[] }[])
    .catch(() => []);
  const groups: PrivateGroup[] = plan
    .map((group) => ({
      ...group,
      items: group.items.flatMap((slug) => items.find((i) => i.slug === slug) ?? []),
    }))
    .filter((group) => group.items.length > 0);
  const placed = new Set(groups.flatMap((group) => group.items));
  const rest = items.filter((i) => !placed.has(i));
  if (rest.length) groups.push({ title: groups.length ? "Also here" : undefined, items: rest });
  return groups;
}

export async function getPrivateItem(area: Area, slug: string): Promise<PrivateItem | null> {
  return (await listPrivateItems(area)).find((i) => i.slug === slug) ?? null;
}
