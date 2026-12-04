// The Easiest Bounty in the World — one word, written to the entry file.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR and defaults to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// The whole entry is a single beautiful word.
const entry = "Apricity";

if (entry.length === 0) {
  throw new Error("entry text is empty");
}
if (entry.length > MAX_CHARS) {
  throw new Error(`entry text is ${entry.length} characters, over the ${MAX_CHARS} limit`);
}
if (entry.includes("\n")) {
  throw new Error("entry text must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

// Read the file back and confirm it matches byte for byte.
const written = readFileSync(entryPath, "utf8");
if (written !== entry) {
  throw new Error("read-back check failed: file contents differ from entry text");
}

console.log(`Wrote ${entry.length} characters to ${entryPath}`);
