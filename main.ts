// One-Shot TypeScript Prompt Formula — writes the reusable formula to entry.txt.
// Node 22, no dependencies. Output dir: $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `ONE-SHOT TYPESCRIPT FORMULA — paste as-is, fill the brackets:
ROLE: You are a senior TypeScript engineer. Ship [APP] — [WHAT IT DOES] for [USER] — in one pass, zero bugs.
SPEC: One command, npm run dev, starts it. Stack: [STACK]. Files live in src/, one job per file, no file over 200 lines.
TYPE RULES: strict mode on; every function typed; no any, no as-casts, no @ts-ignore, no non-null !. Unknown inputs get runtime validation at the boundary; errors are typed Result<T, E>, never thrown strings.
BUILD: Implement [FEATURES] end to end. GATE (non-negotiable): npm run build, npm run lint, npm test — all three pass with zero warnings.
PROVE: Before saying done, show: (1) build + lint + test output, (2) one test per feature including the failure case, (3) what you deliberately did NOT build. Any red gate: fix it, re-run all three, never ship red.
REUSE: Same formula for any app — only the brackets change.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} chars to ${join(outDir, "entry.txt")}`);
