import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One system-prompt line for AI coding agents (max 200 chars):
// it closes the broken verification loop — no "done" without real test evidence.
const entry =
  "Before declaring any task done, run the project's own tests and quote the failing output verbatim if they fail; never claim success from code you only read.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
