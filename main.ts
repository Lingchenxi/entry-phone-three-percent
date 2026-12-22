// Phone at three percent, round two rewrite.
// Round one ranked 2622 of 2757, paid places ten.
// Sixteen fresh candidates were written this round.
// Flashlight, jukebox, therapist list won the set.
// Three jobs stack before the dramatic exit.
// Map and tabs angle retired after round one.
// One sentence, one hundred forty characters max.
// The phone narrates its own mistreatment here.
// Dramatic exit lands as the final beat.
// Charger love letter was the runner-up line.
// Specific roles beat generic battery panic.
// Instantly readable on the first pass.
// Revision one: therapist kept as third job.
// Revision two: exit clause locked, no extras.
// Edit one this session: therapist beat confirmed.
// Edit two this session: final line locked for round two.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I'm at 3% because you used me as a flashlight, a jukebox, and a therapist — now I get one dramatic exit.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
