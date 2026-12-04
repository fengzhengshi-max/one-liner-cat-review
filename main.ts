// one-liner-cat-review: a one-star review of its owner's work-from-home
// setup, written in the voice of a house cat. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one review, roughly 20 words, no more than 130 characters.
const LINE =
  "One star. The human's laptop is warm, but he keeps typing on my bed and calls it 'work'.";

// The gate only accepts 1 to 130 characters: refuse to write an invalid entry.
if (LINE.length > 130 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-130 characters, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
