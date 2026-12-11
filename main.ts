import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname: string = dirname(fileURLToPath(import.meta.url));

const REVIEW: string =
  "★1/5: He raids the fridge at 3am, eats MY cheese, then blames ME for it. Still, I supervise every raid. Would steal again.";

const outDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
  console.error("Review must be a single non-empty line");
  process.exit(1);
}

if (REVIEW.length > 198) {
  console.error(`Review must be at most 198 chars, got ${REVIEW.length}`);
  process.exit(1);
}

const content: string = REVIEW + "\n";
const byteLength: number = Buffer.byteLength(content, "utf8");
if (byteLength < 1 || byteLength > 199) {
  console.error(`Output must be 1-199 bytes, got ${byteLength}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), content, "utf8");
console.log(`Wrote entry.txt (${byteLength} bytes)`);
void __dirname;
