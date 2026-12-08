import * as fs from "node:fs";
import * as path from "node:path";

// The Office One-Liner Open — v1 entry.
// Writes one short joke about office life to /output/entry.txt.
// The line: a standup that runs long because one coworker's single slide
// eats half the meeting, and the speaker ends up presenting it forever.

// Setup: the question, the numbers, the slide. Punch: the cost lands on
// the speaker — presenting Marcus's slide every Monday, credit included.
const SETUP =
  "Priya asked why our 9 a.m. standup runs 47 minutes, so I said 15 for updates and 32 for Marcus explaining his one slide";
const PUNCH =
  "Marcus thanked me, and now it's my third Monday in a row presenting his slide.";

const LINE = `${SETUP} — ${PUNCH}`;

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text + "\n", "utf8");
}

function main(): void {
  // Gate: the entry must be 1–280 characters of non-whitespace text.
  if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
    throw new Error(`entry length ${LINE.length} is outside the 1-280 gate`);
  }
  writeEntry(LINE);
}

main();
