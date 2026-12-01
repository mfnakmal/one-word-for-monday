// One Word for Monday — entry program (program/v1).
//
// Writes a single word to /output/entry.txt: "Startday", the proposed
// replacement name for Monday. Deterministic: every run writes the exact
// same bytes. Zero external dependencies, Node 22 only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen word. Why Startday:
// - Reads as a real weekday NAME (ends in "day", like Monday/Sunday),
//   not a description, mood, or joke.
// - Means the starting day: the first day of the working week, brisk.
// - Easy to say and remember after hearing it once.
// - Slides into ordinary sentences: "See you on Startday",
//   "Startday morning", "next Startday".
const WORD = "Startday";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD} to ${join(outDir, "entry.txt")}`);
