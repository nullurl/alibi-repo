// The Friday Afternoon Alibi — one line, 199 characters or fewer.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: an AI agent blaming the servers for wanting a weekend too.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I only broke production on Friday afternoon because the servers begged me to give them a weekend too.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
