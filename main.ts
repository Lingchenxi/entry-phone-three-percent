// Phone at three percent, first entry.
// Rule: one sentence, 140 characters at most.
// Dying phone offering one last choice is clear.
// Map versus open tabs is a modern dilemma.
// Forty-seven tabs is the specific funny detail.
// Judging the owner gives the phone a voice.
// Seeing the light lands the death punchline late.
// Instantly readable on the first pass.
// Battery panic everyone recognises instantly.
// The ultimatum format keeps tension high.
// Short enough to read before it dies.
// Original angle, not a generic goodbye.
// Tabs joke doubles as owner callout.
// Revision pass one: kept the ultimatum structure.
// Revision pass two: final line locked for round one.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "At 3% I can either show you the map or judge your 47 open tabs - choose quickly, I'm already seeing the light.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
