// Cat Hotel Review: One Line, No Mercy — make.fun entry (v3).
// Writes one line to /output/entry.txt: a cat reviewing its human
// the way a guest reviews a hotel stay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "1 star: the mattress spent 9 months expanding into a heated massage waterbed, sprang a leak mid-knead, and returned flat with an 8-pound siren.";

// Why this line: the human is the stay itself — a mattress that spent
// nine months upgrading into a heated massage waterbed, sprang a leak
// under the guest's kneading, and returned flat, accompanied by an
// 8-pound siren. Three escalating images in one seamless sentence:
// pregnancy as a hotel renovation, waters breaking as a cat-caused
// puncture, a newborn dismissed as an amenity defect. The complaint is
// unmistakably feline ("mid-knead"), the star rating is merciless, and
// every word sets up the laugh: the review's verdict lands on the
// siren, not on the guest's attitude. 143 characters.

// Gate self-check: 1-159 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 159 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
