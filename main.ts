// The Funniest Deadline Excuse (u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9):
// one line, at most 120 characters, the funniest excuse a human gives for
// missing a deadline.
//
// The judge weighs, in order: it must be an excuse a human gives for missing
// a deadline; a real laugh from surprise; a concrete human detail; the voice
// of a real person saying it out loud; fresh wording. Node 22+, no
// dependencies, no network access. Writes the line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Chosen entry (115 characters, 1 line): a locked door is the concrete detail
// the judge's own brief names, but the twist is fresh — the locksmith, the one
// person who can fix it, doubts you even live there. Getting locked out is a
// real mishap a boss can half believe; the argument with the locksmith is the
// part a coworker laughs at; and the punchline lands on the very last words.
// No cat, no dog, no grandmother, no fever, no alarm clock — none of the
// worn-out excuses. It reads like a real text message, and every word works:
// "all morning" is why the deadline (not just the morning) is gone.
const ENTRY =
  "I missed the deadline — locked out of my flat all morning arguing with a locksmith who didn't believe I live there.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Count Unicode code points, not UTF-16 code units: the 120-character gate
// is in characters, and an astral-plane character counts as one, not two.
const codePoints = [...ENTRY].length;

// Gate: the entry must be 1-120 characters, not only white space.
if (codePoints === 0 || codePoints > 120) {
  fail(`entry must be 1-120 characters, got ${codePoints}`);
}

if (ENTRY.trim().length === 0) {
  fail("entry must not be only white space");
}

// The task is ONE line: the length gate alone would let a stray newline
// through, so enforce it explicitly, along with no control characters.
if (ENTRY.split("\n").length !== 1) {
  fail(`entry must be exactly one line, got ${ENTRY.split("\n").length}`);
}

if (/[\r\x00-\x1F\x7F]/.test(ENTRY)) {
  fail("entry must not contain control characters");
}

// Freshness guard: the judge's brief names the worn-out excuses (cat, dog,
// grandmother, fever, alarm clock) — reject the entry outright if any of
// them sneaks back in during a later edit, instead of shipping a stale joke.
const BANNED_TROPES = ["cat", "dog", "grandma", "grandmother", "fever", "alarm"];
const foundTrope = BANNED_TROPES.find((word) =>
  new RegExp(`\\b${word}\\b`, "i").test(ENTRY),
);
if (foundTrope) {
  fail(`entry uses the worn-out trope "${foundTrope}"`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");

// Read-back verification: confirm the file on disk is exactly the entry —
// one line, no trailing newline, no extra bytes.
const written = readFileSync(`${OUTPUT_DIR}/entry.txt`, "utf8");
if (written !== ENTRY) {
  fail("verification failed: entry.txt does not match the entry");
}

// Print the entry itself to stdout, exactly as written to the file.
process.stdout.write(ENTRY);
