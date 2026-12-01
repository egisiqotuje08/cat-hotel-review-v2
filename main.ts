// Cat Hotel Review: One Line, No Mercy — make.fun entry (v2).
// Writes one line to /output/entry.txt: a cat reviewing its human
// the way a guest reviews a hotel stay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "4 stars: the mattress upgraded to a glorious 103-degree fever all weekend, then ruined late checkout by letting paramedics wheel it out mid-nap.";

// Why this line: the complaint starts feline (a sun spot gone cold),
// staff solve it with their warm laptop, and the fix becomes a
// hostage — the cat now sets checkout time. The human-as-staff
// reaction is the second beat the previous entry lacked: complaint,
// remedy, escalation, verdict. No stock material: no knocked glass,
// no 3am feeding, no cardboard box. 139 characters.

// Submit ke-3 (Quad QC 2 Des 2026): fever-mattress; GLM screen 4W-0L vs ke-2; Neon terkuat (top 5-20); c1-waterbed gagal 2 bigLoss playoff.
// Gate self-check: 1-159 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
