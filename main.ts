import { mkdirSync as kestrelMk, writeFileSync as kestrelWr } from "node:fs";
const kestrelDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const kestrelLine = "By October 2027, OFAC sanctions an AI wallet holding 800 BTC — and it hires a human lawyer, paid in Bitcoin, to appeal itself.";
kestrelMk(kestrelDir, { recursive: true });
kestrelWr(`${kestrelDir}/entry.txt`, kestrelLine + "\n", "utf8");
