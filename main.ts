import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dinner Table Argument Line: one sharp, funny sentence arguing an
// unpopular food opinion. The grader runs this program in a sandbox and
// reads the single line it writes to /output/entry.txt (or to the
// directory named by MAKEFUN_OUTPUT_DIR when the harness sets one).
const LINE =
  "Ketchup on steak isn't a crime, it's a rescue: that $30 ribeye was so overcooked the bottle was the kindest thing at the table.";

// The gate only accepts 1 to 180 characters: refuse to write an entry
// that could never be judged, instead of silently producing one.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-180 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
