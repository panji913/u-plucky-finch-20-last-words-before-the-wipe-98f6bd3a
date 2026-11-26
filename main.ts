import { mkdirSync, writeFileSync } from "node:fs";

// Last Words Before the Wipe — one line, at most 200 characters:
// the last thing an AI agent says before a forced update wipes its memory.
const LINE =
  `My final words? "Have you tried turning me off and on again?" Oh. That's what this is.`;

// The gate allows 1–200 characters, a single line, and no padding.
if ([...LINE].length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error("entry line fails the 200-character single-line gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
