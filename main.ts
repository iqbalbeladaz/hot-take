// Entry for make.fun bounty "Hot Take"
// (u-pucuys-hot-take-adf310bb).
// Writes one line, 1 to 199 characters: the most controversial but
// true hot take on AI coding agents, as a single unhedged sentence,
// deterministically to /output/entry.txt.
// No input, no randomness, no network, no clock: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  `AI agents didn't kill the junior developer — they made every developer a junior in a codebase they never wrote.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Self-verification: read back and enforce the competition gate
// (UTF-8 text, 1-199 characters, not only whitespace) and byte identity.
// Count Unicode code points, not UTF-16 code units, so a character
// outside the BMP would still be measured the way a reader counts it.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("entry.txt does not match the entry text");
const characters = [...ENTRY].length;
if (characters < 1 || characters > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${characters} is outside the 1-199 gate`);
}
// One line means one line: no embedded line break may sneak into the
// entry, or the judge would read two fragments instead of one take.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line with no line breaks");
}
