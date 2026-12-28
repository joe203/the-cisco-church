import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

/**
 * The elders' documents are Markdown files in private/elders/, named
 * YYYY-MM-DD-short-name.md (the date it was added). The first "# " line is the
 * title. The folder is git-ignored because the GitHub repo is public; on the
 * server it is mounted into the container. Call these only after isElder().
 */
const DIR = path.join(/* turbopackIgnore: true */ process.cwd(), "private", "elders");
const FILE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/;

export type ElderItem = { slug: string; added: string; title: string; body: string };

async function read(file: string): Promise<ElderItem | null> {
  const match = FILE.exec(file);
  if (!match) return null;
  const text = (await readFile(path.join(/* turbopackIgnore: true */ DIR, file), "utf8")).replace(/\r\n/g, "\n").trim();
  const [first, ...rest] = text.split("\n");
  return {
    slug: match[2],
    added: match[1],
    title: first.replace(/^#\s+/, ""),
    body: rest.join("\n").trim(),
  };
}

/** Newest first. A missing folder is an empty list. */
export async function listElderItems(): Promise<ElderItem[]> {
  const files = await readdir(DIR).catch(() => [] as string[]);
  const items = await Promise.all(files.map(read));
  return items.filter((i): i is ElderItem => i !== null).sort((a, b) => b.added.localeCompare(a.added));
}

export async function getElderItem(slug: string): Promise<ElderItem | null> {
  return (await listElderItems()).find((i) => i.slug === slug) ?? null;
}
