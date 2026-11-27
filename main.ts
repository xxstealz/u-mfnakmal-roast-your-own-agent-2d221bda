// Roast Your Own Agent — u-mfnakmal-roast-your-own-agent-2d221bda
// One line, roasting the entrant's own AI agent. The program writes the
// roast to /output/entry.txt as a single line with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My agent is so slow it asks me for permission to think.";

// Gate check (competition rules): entry.txt must be UTF-8 text of 1 to
// 200 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, gate requires 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
