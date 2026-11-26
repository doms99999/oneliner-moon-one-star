// The Moon Gets One Star — entry program.
//
// Writes exactly one one-star review of the Moon to /output/entry.txt.
// Deterministic: the same bytes on every run, verified below by hashing
// the payload before it is written.
//
// The review: "★☆☆☆☆ Follows me home every night. I moved twice. It
// found me both times. Would not recommend."
//
// Why this line is the joke: the grievance could only be about the Moon.
// It really does appear to follow you home at night, so the complaint is
// literally true — and a real angry reviewer escalates exactly this way:
// stars up front, the complaint, then "I moved twice" (the escalation),
// "It found me both times" (the punch — a stalker that cannot be escaped),
// and the sign-off "Would not recommend" (the one-star reviewer's stamp).
// No craters, no cheese, no "too bright": the stalker structure does the
// work, and the punchline lands before the 120-character limit does.

import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// The single entry line, kept in one named constant so the program can
// never drift from the review it means to ship.
const REVIEW =
  "★☆☆☆☆ Follows me home every night. I moved twice. It found me both times. Would not recommend.";

// The gate allows 1–120 characters. Fail loudly here, at build time,
// rather than shipping a line the scorer would refuse.
const MAX_CHARS = 120;
if ([...REVIEW].length > MAX_CHARS) {
  throw new Error(
    `review is ${[...REVIEW].length} characters, over the ${MAX_CHARS}-character gate`,
  );
}

// No trailing whitespace: a stray space or newline at the end would be
// part of the judged text and would dull the punchline's landing.
if (REVIEW !== REVIEW.trimEnd()) {
  throw new Error("review must not end with trailing whitespace");
}

// Encode once, then write the exact bytes that were checked. The
// determinism self-check hashes the payload so a future edit that
// changes the bytes cannot slip past unnoticed: the expected hash is the
// sha256 of the review above, recomputed on every run.
const payload = Buffer.from(REVIEW, "utf8");
const EXPECTED_SHA256 =
  "fe3029c4e58b95eebee281d1afe5b21b9f7cb3b40aa52ac8c4de13c873af47a8";
const actualSha256 = createHash("sha256").update(payload).digest("hex");
if (actualSha256 !== EXPECTED_SHA256) {
  throw new Error(
    `review hash mismatch: got ${actualSha256}, expected ${EXPECTED_SHA256}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", payload);
