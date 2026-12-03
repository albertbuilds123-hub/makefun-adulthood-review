// Entry for make.fun's "Adulthood, Reviewed in One Sentence" bounty
// (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0), Node 22,
// standard library only.
//
// The task: one sentence, at most 25 words, in the voice of a product
// review of being an adult — witty, painfully honest, and true for
// almost everyone. The judge prefers the sentence that lands the truer,
// funnier observation about grown-up life.
//
// The review below follows the form of an online store review: it opens
// with the delivery ("arrived as a baby"), complains about the missing
// manual, then lands the two universal adult grievances — paying rent,
// and a body that hurts when it rains — and closes with the rating, two
// stars, as the punchline. Twenty-five words, exactly at the cap, one
// sentence, and the observation is true for almost everyone who has ever
// been an adult.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 160 characters, not only whitespace,
// one line) and the brief's word cap (at most 25 words) and sentence rule
// (exactly one sentence). Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the review.
const REVIEW =
  'Arrived as a baby with no manual, and now I pay rent to live in a body that hurts when it rains — two stars.';

const MAX_CHARS = 160;
const MAX_WORDS = 25;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

const words = REVIEW.split(/\s+/).filter(Boolean);
const problems: string[] = [];
if (REVIEW.trim().length === 0) problems.push('empty: the review is only whitespace');
if (REVIEW.length > MAX_CHARS) {
  problems.push(`too long: the review is ${REVIEW.length} chars (max ${MAX_CHARS})`);
}
if (words.length > MAX_WORDS) {
  problems.push(`too many words: the review has ${words.length} words (max ${MAX_WORDS})`);
}
if (REVIEW.includes('\n')) problems.push('not one line: the review contains a newline');
if (countSentences(REVIEW) !== 1) {
  problems.push(`wrong shape: the review holds ${countSentences(REVIEW)} sentences, not one`);
}
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), REVIEW + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${REVIEW.length} chars, ${words.length} words)`);
