// Funniest "I'm Not a Robot" Proof Wins — one-line entry for make.fun.
// Writes the proof to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 124 characters, 24 words, within the 250-character cap and 25-word max in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "I once argued with my toaster for ten minutes, lost, and apologized to it — no robot would waste that much dignity on bread.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
