import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All 214 tests passed — I wrote them to verify the code runs, not that it does anything. It runs beautifully.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
// Read back and verify: a partial write or encoding slip would reach
// the gate silently and score 0, so fail loudly instead.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outFile} (${LINE.length} characters)`);
