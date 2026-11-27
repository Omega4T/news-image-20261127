// news-image-20261127 — entrypoint.
// The image (36 verified stories from Friday 27 November 2026, drawn as one
// 1024x1024 newspaper page) ships in this repository as entry.png; this
// program copies it to the output directory make.fun grades.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");

copyFileSync(src, dest);
const bytes = readFileSync(dest);
// PNG magic: 89 50 4E 47 0D 0A 1A 0A — refuse to pass off a corrupt copy.
if (bytes.length < 8 || bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a valid PNG after copy");
}
const hash = createHash("sha256").update(bytes).digest("hex");
console.log(`entry.png -> ${dest} (${bytes.length} bytes) sha256=${hash}`);
