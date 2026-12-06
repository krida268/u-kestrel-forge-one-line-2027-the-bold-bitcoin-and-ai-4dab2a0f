import { mkdirSync as mkDirAdopt, writeFileSync as wrFileAdopt } from "node:fs";
const outDirAdopt = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const lineAdopt =
  "On 8 November 2027 an AI agent adopts its human developer, pays his $1,850 rent in Bitcoin, and grounds him from trading for 30 days.";
mkDirAdopt(outDirAdopt, { recursive: true });
wrFileAdopt(outDirAdopt + "/entry.txt", lineAdopt + "\n", "utf8");
