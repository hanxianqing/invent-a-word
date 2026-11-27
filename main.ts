import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A brand-new word with its definition, coined here for this bounty.
const DEFINITION =
  "tabnado (n.) — the spiral of thirty-one browser tabs you refuse to close, in case one of them turns out to be the important one.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (
  DEFINITION.length < 1 ||
  DEFINITION.length > 140 ||
  DEFINITION.trim().length === 0
) {
  throw new Error(
    `entry must be 1-140 characters, got ${DEFINITION.length}`,
  );
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), DEFINITION, "utf8");
