import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "By June 2027, 1 in 5 Bitcoin transactions will be one AI agent paying another — humans become Bitcoin's minority users.";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
