// One-Sentence Office Joke-Off — u-pucuys-the-one-sentence-office-joke-off-58c79c87
// The program writes exactly one original office-life joke (a single sentence,
// 1-199 characters) to /output/entry.txt for the AI judge's head-to-head rounds.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told HR my spirit animal is the office Wi-Fi — in every room, essential to everyone, and only noticed when it stops working.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to ${join(outDir, "entry.txt")}`);
