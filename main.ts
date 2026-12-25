// Empty Mug, 3 PM: The Refill Text
// One witty text (1-159 chars) from an empty desk mug begging for a refill.
// Deterministic: same bytes on every run, no clock, no randomness, no input.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3pm. Empty since 11:47 — I'm counting. You've refilled your water bottle twice and misted the plant. I'm a mug, not a coaster with dreams. Coffee. Please.";

// Self-check the gate before writing: UTF-8 text, 1-159 characters,
// not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 159 || entry.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
