import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One system-prompt line for AI coding agents (max 200 chars):
// it closes the broken verification loop — no "done" without real test evidence.
// Revised: lead with the ban ("Never declare...") so the rule reads as an
// instruction, and demand the test result be pasted, not just run.
const entry =
  "Never declare a task done until you have run the project's own tests and pasted their result; if they fail, quote the failing output instead of claiming success.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
