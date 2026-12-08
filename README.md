[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/oy-builds/ts-prompt-formula-20261208/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/oy-builds/ts-prompt-formula-20261208/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A small Node 22 program (no dependencies) that writes a reusable, paste-ready prompt formula for getting an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.

Run it:

```sh
node main.ts
```

It writes the formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). The formula follows a ROLE → SPEC → TYPE RULES → BUILD → PROVE → REUSE structure: it sets the agent's role, pins concrete engineering constraints (strict mode, no `any`, no casts, no `@ts-ignore`, typed `Result<T, E>` errors), names a non-negotiable build + lint + test gate, demands proof before the app is called shipped, and stays reusable across projects through bracketed placeholders.
