import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Put the phone down — the life you scroll past is the one you are living.";

// Gate: the sealed scorer accepts UTF-8 text of 1 to 80 characters only.
if (TEXT.length < 1 || TEXT.length > 80 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-80 characters, got ${TEXT.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
