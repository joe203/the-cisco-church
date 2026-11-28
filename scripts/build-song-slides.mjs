#!/usr/bin/env node
/**
 * Turns the church-slides "print all" PDF (four slides per page, each with a
 * numbered caption underneath) into one image per slide for /songs/<date>, so
 * the song leader can check them on his phone.
 *
 *   node scripts/build-song-slides.mjs <path-to.pdf> <YYYY-MM-DD>
 *
 * Replaces public/songs/ (one set at a time, no archive): slide-01.jpg …, slides.pdf, and
 * slides.json (captions, in order). Needs poppler (pdftoppm, pdftotext) on PATH.
 * <date> is the Sunday it is for. Commit + deploy; the page is theciscochurch.org/songs.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const [pdf, date] = process.argv.slice(2);
if (!pdf || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? "")) {
  process.stderr.write("Usage: node scripts/build-song-slides.mjs <file.pdf> <YYYY-MM-DD>\n");
  process.exit(1);
}

const DPI = 250;
const out = path.join(process.cwd(), "public", "songs");
const tmp = mkdtempSync(path.join(tmpdir(), "songs-"));

// ---- Captions: "12. Blessed Assurance · Verse 1 (2/2)" under each slide ----
function captionsFor(page) {
  const text = execFileSync("pdftotext", ["-f", String(page), "-l", String(page), "-raw", "-enc", "UTF-8", pdf, "-"], {
    encoding: "utf8",
  });
  const found = [];
  const re = /(?:^|\s)(\d{1,3})\.\s+(.+?)(?=\s+\d{1,3}\.\s|\s*$)/gm;
  for (const line of text.split(/\r?\n/)) {
    if (/^Page \d+ of \d+$/.test(line.trim())) continue;
    for (const m of line.matchAll(re)) found.push({ n: Number(m[1]), caption: m[2].trim() });
  }
  return found;
}

// ---- Slide boxes: the longest unbroken run of inked rows (then columns) in
// each quarter of the page is the slide; the caption sits below a white gap. ----
function longestRun(flags) {
  let best = [0, -1];
  let start = -1;
  for (let i = 0; i <= flags.length; i++) {
    if (i < flags.length && flags[i]) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      if (i - 1 - start > best[1] - best[0]) best = [start, i - 1];
      start = -1;
    }
  }
  return best;
}

async function findBox(file, cell) {
  const { data, info } = await sharp(file).extract(cell).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const inked = (x, y) => data[y * w + x] < 235;
  const rows = Array.from({ length: h }, (_, y) => {
    for (let x = 0; x < w; x++) if (inked(x, y)) return true;
    return false;
  });
  const [top, bottom] = longestRun(rows);
  const cols = Array.from({ length: w }, (_, x) => {
    for (let y = top; y <= bottom; y++) if (inked(x, y)) return true;
    return false;
  });
  const [left, right] = longestRun(cols);
  const inset = 3; // drop the thin grey frame drawn around each slide
  return {
    left: cell.left + left + inset,
    top: cell.top + top + inset,
    width: right - left + 1 - inset * 2,
    height: bottom - top + 1 - inset * 2,
  };
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
execFileSync("pdftoppm", ["-r", String(DPI), "-png", pdf, path.join(tmp, "page")]);
const pages = readdirSync(tmp).filter((f) => f.endsWith(".png")).sort();

const slides = [];
for (const [i, name] of pages.entries()) {
  const file = path.join(tmp, name);
  const { width: W, height: H } = await sharp(file).metadata();
  const captions = captionsFor(i + 1);
  // Quarters of the page below the header rule and above the page footer.
  const xs = [Math.round(W * 0.03), Math.round(W * 0.5)];
  const ys = [Math.round(H * 0.1), Math.round(H * 0.485)];
  const cw = Math.round(W * 0.47);
  const ch = Math.round(H * 0.38);
  const cells = ys.flatMap((top) => xs.map((left) => ({ left, top, width: cw, height: ch })));
  for (const [j, { n, caption }] of captions.entries()) {
    const box = await findBox(file, cells[j]);
    const src = `slide-${String(n).padStart(2, "0")}.jpg`;
    const img = await sharp(file).extract(box).resize({ width: 1400, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, src));
    slides.push({ n, caption, src, width: img.width, height: img.height });
  }
}

slides.sort((a, b) => a.n - b.n);
slides.forEach((s, i) => {
  if (s.n !== i + 1) throw new Error(`Slide numbers skip near ${i + 1} — check the captions in the PDF.`);
});

copyFileSync(pdf, path.join(out, "slides.pdf"));
writeFileSync(path.join(out, "slides.json"), JSON.stringify({ date, slides }, null, 2) + "\n");
rmSync(tmp, { recursive: true, force: true });
process.stdout.write(`${slides.length} slides → public/songs/ (for ${date})\n`);
