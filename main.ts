// Tuesday, Non-Refundable — entry for
// https://make.fun/c/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b
//
// Writes one fixed line to /output/entry.txt: a one-star review of Planet
// Earth about crossing the International Date Line and losing Tuesday.
// The joke is the second beat: Wednesday turns up already used, like a
// returned item with no refund. One line, 127 characters, no trailing
// newline — exactly what the gate wants (1–159 characters, UTF-8).
// No network, no randomness, no clock: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: I crossed the International Date Line and lost Tuesday — no warning, no refund, and Wednesday turned up already used.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
