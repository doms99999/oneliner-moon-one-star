// The Moon Gets One Star — entry program.
//
// Writes exactly one one-star review of the Moon to /output/entry.txt.
// Deterministic: the same bytes on every run.
//
// The review: "★☆☆☆☆ Follows me home every night. I moved twice. It
// found me both times. Would not recommend."
// The grievance could only be about the Moon — it really does appear to
// follow you home — written the way a real angry reviewer writes: stars,
// complaint, escalation ("I moved twice"), punch ("It found me both
// times"), and the reviewer sign-off ("Would not recommend"). No craters,
// no cheese, no "too bright": the stalker structure does the work.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★☆☆☆☆ Follows me home every night. I moved twice. It found me both times. Would not recommend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
