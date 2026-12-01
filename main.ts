// Cat Hotel Review: One Line, No Mercy — make.fun entry (v2).
// Writes one line to /output/entry.txt: a cat reviewing its human
// the way a guest reviews a hotel stay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Complained my sun spot went cold at noon. Staff offered their laptop as a fix. I accepted. They want it back. Checkout is when I say it is.";

// Why this line: the complaint starts feline (a sun spot gone cold),
// staff solve it with their warm laptop, and the fix becomes a
// hostage — the cat now sets checkout time. The human-as-staff
// reaction is the second beat the previous entry lacked: complaint,
// remedy, escalation, verdict. No stock material: no knocked glass,
// no 3am feeding, no cardboard box. 139 characters.

// Gate self-check: 1-159 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
