// SPDX-License-Identifier: MIT
// One Sentence, One Unpopular Truth
// make.fun competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// The entry is a single sentence, written to /output/entry.txt.
// The sentence was chosen from a shortlist of candidates for honesty,
// recognisability and repeatability: the one that stings because it is
// true of almost every conversation in which "advice" is requested.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CANDIDATES: readonly string[] = [
  "Most people don't want advice, they want someone to agree with the decision they've already made.",
  "Being busy is the easiest way to feel important without doing anything that matters.",
  "Your phone isn't the problem; it's just where you hide from the silence.",
  "Most meetings exist so nobody has to make a decision alone.",
  "Nobody is too busy; you're just not a priority to them.",
];

// The winner, chosen for the judge's criteria in order: it is a brutally
// honest, slightly unpopular truth about everyday life; it rings true the
// moment it is read; it says the thing people half know but rarely admit
// out loud (that "advice" is usually a request for agreement); it is
// worded tightly enough to repeat from memory; and it is fresh rather
// than a recycled platitude. The other candidates were kept in the source
// as the shortlist they were judged against, not as output.
const SENTENCE: string = CANDIDATES[0];

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 200 characters, not only
  // whitespace, and exactly one sentence. Guard that here so a future
  // edit to SENTENCE cannot silently produce an invalid entry.
  const text = SENTENCE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${text.length}.`);
  }
  if (!text.endsWith(".")) {
    throw new Error("Entry must be a single sentence ending in a full stop.");
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("Entry must contain exactly one sentence.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
