import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny single-line rejected Olympic sport: flamekeeping.
// Athletes guard a small flame outdoors; the wind is the opponent.
const line =
  "Flamekeeping: one candle, four hours, open air — the wind has beaten every Olympian since 1896.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
