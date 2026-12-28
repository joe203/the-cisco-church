import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { Area } from "./areas";

/**
 * Private documents are Markdown files named YYYY-MM-DD-short-name.md (the date
 * it was added); the first "# " line is the title. private/elders/ and
 * private/leadership/ show only in that area; private/shared/ shows in both.
 * The folder is git-ignored because the GitHub repo is public; on the server it
 * is mounted into the container. Call these only after isSignedIn().
 */
const DIR = path.join(/* turbopackIgnore: true */ process.cwd(), "private");
const FILE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/;

export type PrivateItem = { slug: string; added: string; title: string; body: string };

async function read(folder: string, file: string): Promise<PrivateItem | null> {
  const match = FILE.exec(file);
  if (!match) return null;
  const text = (await readFile(path.join(/* turbopackIgnore: true */ DIR, folder, file), "utf8")).replace(/\r\n/g, "\n").trim();
  const [first, ...rest] = text.split("\n");
  return {
    slug: match[2],
    added: match[1],
    title: first.replace(/^#\s+/, ""),
    body: rest.join("\n").trim(),
  };
}

/** Newest first. A missing folder is an empty list. */
export async function listPrivateItems(area: Area): Promise<PrivateItem[]> {
  const folders = await Promise.all(
    [area, "shared"].map(async (folder) => {
      const files = await readdir(path.join(/* turbopackIgnore: true */ DIR, folder)).catch(() => [] as string[]);
      return Promise.all(files.map((file) => read(folder, file)));
    }),
  );
  return folders.flat().filter((i): i is PrivateItem => i !== null).sort((a, b) => b.added.localeCompare(a.added));
}

export async function getPrivateItem(area: Area, slug: string): Promise<PrivateItem | null> {
  return (await listPrivateItems(area)).find((i) => i.slug === slug) ?? null;
}
