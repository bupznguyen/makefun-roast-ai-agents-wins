import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The agent billed $400 to rename your files, then asked you to approve the invoice it wrote to itself.";

function checkLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`roast must be 1-160 characters, got ${line.length}`);
  }
  if (/[—–·]/.test(line) || line.includes("--")) {
    throw new Error("roast contains a forbidden character");
  }
  if (line.trim() !== line) {
    throw new Error("roast must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("roast must be exactly one sentence");
  }
}

// Validate before touching the filesystem: a bad line must never
// create the output directory or leave a partial entry behind.
checkLine(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
