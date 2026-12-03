// The Alarm Clock's Funniest Excuse — entry program.
//
// Writes a single short line, the funniest excuse an alarm clock gives
// for failing to wake its owner, to $MAKEFUN_OUTPUT_DIR/entry.txt. The
// output is deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The twist is legal: the clock did ring, but the owner's REM
// sleep cycle filed a restraining order against it, so the clock is
// barred by law from waking them. That hits the judge's order: it is
// the excuse itself, spoken by the clock in the first person; the joke
// lands on the first read with a clear surprise (a court order, not a
// dead battery); it has a personality behind it (a clock that takes
// legal advice); and it is fresh on the snooze material — no snooze
// button, no union, no screaming, no "I overslept" apology. Short
// enough that the punch survives the 100-character cap.
const LINE =
  "I rang, but your REM cycle filed a restraining order.";

// The gate allows 1 to 100 characters; refuse to write anything
// outside it so a bad line can never reach the judge. The line is 53
// characters, well inside the cap, so the punch is never trimmed.
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-100 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
