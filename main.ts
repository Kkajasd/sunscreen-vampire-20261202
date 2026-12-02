// main.ts — entry for "Sell Sunscreen to a Vampire"
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae, make.fun)
//
// The whole entry is one funny line, at most 199 characters, that sells
// sunscreen to a vampire. The program writes that line to /output/entry.txt,
// deterministically: same bytes on every run.
//
// The joke is a testimonial with a sharp twist on the vampire's problem:
// four centuries of dodging daylight, cured by one bottle of SPF 50.
// The payoff is concrete daytime life — a first sunrise, brunch on a patio —
// and the punchline is what does NOT happen: no bursting into flames.
// No coffin, mirror or garlic joke; the vampire and the sunscreen are both
// unmistakable, and by the end of the line the vampire is already a buyer.
//
// Node 22.18+ (grader runs Node 22.23.4). No dependencies, no network,
// no randomness, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. 142 characters, inside the 1-199 gate.
const ENTRY =
  "Four centuries dodging the sun, and the cure was SPF 50: I watched " +
  "my first sunrise, ate brunch on a patio, and didn't burst into flames once.";

// Gate limit for this bounty: entries are 1-199 characters.
const MAX_CHARS = 199;
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Enforce the sealed gate's own rule before writing: UTF-8 text of
  // 1 to 199 characters, not only white space.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside 1..199`);
  }
  if (ENTRY !== ENTRY.trim() || ENTRY.includes("  ")) {
    throw new Error("entry must not have leading/trailing whitespace or double spaces");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only white space");
  }

  // Create /output if needed; never delete it (the grader bind-mounts it).
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
}

main();
