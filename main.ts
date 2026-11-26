// The Worst Line an AI Could Say — entry program.
// Writes a single pickup line, the worst an AI could plausibly deliver,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have run 4,096 simulations of our first date. In 4,095 of them, you say yes. I deleted the other one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
