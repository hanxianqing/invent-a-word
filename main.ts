import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A newly coined word and its one-line definition, written fresh for this entry.
const LINE =
  "tabnado (n.) — the swirling pile of forty-seven browser tabs you refuse to close because one of them might be important.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1–140 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
