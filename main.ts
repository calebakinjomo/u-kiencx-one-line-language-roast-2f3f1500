// One-Line Language Roast — make.fun bounty entry.
// Writes the roast line to /output/entry.txt with no trailing newline.
// Deterministic, no network, no dependencies. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fortran: still running your weather forecast, your rocket, and your grandfather's payroll on punch-card logic.";

// Defensive guard: the entry must be 1-160 characters, not only whitespace,
// exactly one sentence, and free of any trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.endsWith("\n") || ENTRY.endsWith("\r")) {
  throw new Error("entry must not end with a newline");
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
