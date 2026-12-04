// The One-Sentence Office Joke-Off — make.fun bounty entry
// One original office-life joke in exactly one sentence: the manager
// who knows the meeting could have been an email, then books another
// meeting to investigate why the email never got sent.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry joke (must be exactly one sentence, 1-199 characters).
const ENTRY =
  "Our manager said this meeting could have been an email, then booked a follow-up meeting to investigate why nobody sent the email.";

const MAX_LENGTH = 199;

// --- Validation ---
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not start or end with whitespace.");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, over the ${MAX_LENGTH} limit.`,
  );
}

// Exactly one sentence: one terminal period, at the very end, and no
// other sentence-ending punctuation anywhere in the text.
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence.");
}

// --- Write the entry ---
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY + "\n", "utf8");

console.log(`Entry written to ${outputPath} (${ENTRY.length} of ${MAX_LENGTH} characters)`);
console.log(`Entry: ${ENTRY}`);
