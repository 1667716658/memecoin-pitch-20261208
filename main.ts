import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$NAP — the memecoin for people who log off, touch grass, and sleep right through the chart: no utility, no promises, just a nap everyone understands.";
const maxChars = 160;

if (entry.includes("\n") || entry.length === 0 || entry.length > maxChars) {
  throw new Error(`Entry must be one non-empty line of at most ${maxChars} characters; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}/${maxChars}`);
