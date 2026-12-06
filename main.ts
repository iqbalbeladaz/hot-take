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
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("entry.txt does not match the entry text");
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-199 gate`);
}
