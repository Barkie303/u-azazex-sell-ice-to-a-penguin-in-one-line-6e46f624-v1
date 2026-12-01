// Sell Ice to a Penguin in One Line — entry program.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. The judge reads that one line exactly as written
// and ranks the funniest, most convincing, most original pitch highest.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. One line, aimed at a penguin with a real problem: a tight
// huddle's centre can hit sauna heat, so a pocket glacier is personal
// air-conditioning, status included, with a melt-back guarantee to close.
const ENTRY =
  "Sweating mid-huddle at 37 degrees while everyone else shivers? Tuck our pocket glacier under your belly, stay centre-stage all night, and let the neighbours waddle out first. Melt-back guarantee!";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

// Count characters the way a reader counts them: Unicode code points.
function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const count = charCount(text);
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters; gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // UTF-8 round-trip: encoding then strictly decoding must give the text back.
  const bytes = new TextEncoder().encode(text);
  const back = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (back !== text) {
    throw new Error("entry does not survive a UTF-8 round-trip");
  }
}

function main(): void {
  validate(ENTRY);
  // The harness collects /output/entry.txt; ENTRY_OUTPUT_DIR lets local
  // test runs write somewhere isolated instead.
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Write the line exactly: no trailing newline, so the file the judge
  // reads is byte-for-byte the pitch and nothing else.
  writeFileSync(outPath, ENTRY, "utf8");
  const bytes = new TextEncoder().encode(ENTRY).length;
  console.log(`wrote ${outPath}: ${charCount(ENTRY)} characters, ${bytes} bytes`);
}

main();
