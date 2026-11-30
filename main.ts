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

// Validate the entry before anything is written: every gate the bounty
// sets lives in one place, so a later edit cannot silently drop one.
// The checks run in the order a reader would sanity-check the line:
// shape first (length, one line, no control characters), then content
// (not blank, no leading or trailing space, none of the worn-out tropes).
const BANNED_TROPES = ["cat", "dog", "grandma", "grandmother", "fever", "alarm"];

function validateEntry(entry: string): void {
  // Count Unicode code points, not UTF-16 code units: the 120-character
  // gate is in characters, and an astral-plane character counts as one.
  const codePoints = [...entry].length;

  // Length gate: 1-120 characters, and not only white space.
  if (codePoints < 1 || codePoints > 120) {
    fail(`entry must be 1-120 characters, got ${codePoints}`);
  }

  if (entry.trim().length === 0) {
    fail("entry must not be only white space");
  }

  // A stray space at either end would survive the length gate and land
  // in the graded line, so reject it instead of trimming it away.
  if (entry !== entry.trim()) {
    fail("entry must not start or end with white space");
  }

  // The task is ONE line: the length gate alone would let a stray
  // newline through, so enforce it explicitly, along with no control
  // characters.
  if (entry.split("\n").length !== 1) {
    fail(`entry must be exactly one line, got ${entry.split("\n").length}`);
  }

  if (/[\r\x00-\x1F\x7F]/.test(entry)) {
    fail("entry must not contain control characters");
  }

  // Freshness guard: the judge's brief names the worn-out excuses (cat,
  // dog, grandmother, fever, alarm clock) — reject the entry outright if
  // any of them sneaks back in during a later edit, instead of shipping
  // a stale joke.
  const foundTrope = BANNED_TROPES.find((word) =>
    new RegExp(`\\b${word}\\b`, "i").test(entry),
  );
  if (foundTrope) {
    fail(`entry uses the worn-out trope "${foundTrope}"`);
  }
}

validateEntry(ENTRY);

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
