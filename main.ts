// Baccarat Rouge 540 at Home: One DIY Recipe — make.fun entry
// Writes a single original inspired-by perfume formula to /output/entry.txt.
// The recipe is a fixed string: no timestamps, no randomness, no network,
// so every run produces byte-identical output.
//
// Formula (20 mL, 15% EDP): 3.00 g aromatic concentrate in 17 mL perfumer's
// alcohol. Saffron steep first, base dissolved warm next (ambroxan, oakmoss,
// fir balsam, sugar cane), heart next (cedarwood, amberwood, ambergris),
// jasmine + saffron tincture last, 28-day maceration, coffee-filter, 48 h rest.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `BACCARAT ROUGE 540 AT HOME: 20 mL 15% EDP, 9 notes, 28-day maceration. Buy the nine + alcohol from a perfumery supplier.

BLEND 3.00 g: saffron 0.15 (5%), jasmine abs. 0.45 (15%), amberwood 0.60 (20%), ambergris accord 0.30 (10%), fir balsam 0.45 (15%), cedarwood 0.45 (15%), ambroxan 0.30 (10%), oakmoss abs. 0.15 (5%), sugar cane 0.15 (5%).

1. Steep saffron in 2 mL alcohol 24 h; it goes gold.
2. Warm 15 mL alcohol to 40C; dissolve ambroxan, oakmoss, fir balsam, sugar cane; stir clear, 10 min.
3. Add cedarwood, amberwood, ambergris; swirl 30 s.
4. Jasmine, then saffron tincture last; cap at once.
5. Macerate 28 days dark, 18-22C; shake daily week 1, weekly after.
6. Coffee-filter into amber spray bottle; rest 48 h.

WEAR: 2 sprays, wrists + neck, never rub. Patch-test 24 h. Store cool and dark; alcohol flammable, no flame. Use atranol-free oakmoss.

Day 7 it smells like sugar water; day 28 the saffron turns amber - that is the settle test.
`;

// Gate (bounty rules): /output/entry.txt must be UTF-8 text of 1–1000
// characters, and all nine public notes must be named in the recipe.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe length ${RECIPE.length} outside gate 1-1000`);
}
const NOTES = [
  "saffron", "jasmine", "amberwood", "ambergris", "fir balsam",
  "cedarwood", "sugar cane", "ambroxan", "oakmoss",
];
for (const note of NOTES) {
  if (!RECIPE.toLowerCase().includes(note)) {
    throw new Error(`recipe is missing public note: ${note}`);
  }
}

// The grader runs the program in a sandbox where /output exists.
// OUTPUT_DIR is only a local-test override; it defaults to /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, RECIPE, "utf8");

// Read-back verification: confirm what landed on disk is exactly the recipe.
const written = readFileSync(outFile, "utf8");
if (written !== RECIPE) {
  throw new Error(`read-back mismatch: ${outFile}`);
}

console.log(`wrote ${outFile} (${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
console.log(`verified ${outFile} (${Buffer.byteLength(written, "utf8")} bytes)`);
