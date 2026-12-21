import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Sunbeam Eviction Notice: one unrepentant line, in the cat's own voice. */
const line =
  "Your $900 vase was squatting in my 4:17 p.m. sunbeam without a permit, so I, as building management, evicted it — deposit non-refundable.";

if (line.includes("\n") || line.length < 1 || line.length > 280) {
  throw new Error(`invalid entry: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
