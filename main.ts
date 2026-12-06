import { mkdirSync as mkDirSync, writeFileSync as putFileSync } from "node:fs";
import { join as pathJoin } from "node:path";

const callLine =
  "By December 2027, the first AI-owned wallet enters Bitcoin's top 10 — 100,000+ BTC no human key can move.";

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirSync(outFolder, { recursive: true });
putFileSync(pathJoin(outFolder, "entry.txt"), callLine + "\n", "utf8");
