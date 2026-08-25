# Repository Context

## Goal

This repository demonstrates an agentic software-engineering workflow for bug fixing with Codex. Prioritize correctness, minimal changes, regression safety, and auditable handoffs.

## Tech Stack

- TypeScript
- Node.js
- Vitest
- Example domain: financial/profit calculation

## Repository Areas

- `demo/`: intentionally buggy code used for the live demo.
- `reference-solution/`: expected fixed implementation for the golden case.
- `prompts/`: reusable task prompts.
- `.codex/agents/`: project-scoped Codex subagents.
- `.agents/skills/`: repository-scoped reusable skills.
- `evals/`: golden cases and evaluation criteria.

## Engineering Rules

1. Do not use `any`.
2. Prefer the smallest safe change.
3. Do not change public APIs unless the issue requires it.
4. Do not refactor unrelated code during a bug fix.
5. Preserve existing behavior for unaffected inputs.
6. Every bug fix must include or update a regression test.
7. Never hide `NaN`/`Infinity` only at presentation level when the root cause belongs in domain calculation.
8. Explicitly handle numeric boundary cases.

## Required Bug-Fix Process

For each bug:

1. Delegate investigation to the `bug_analyzer` subagent.
2. Give the analyzer's structured report to the `implementer` subagent.
3. Delegate independent validation to the `reviewer` subagent.
4. If review fails, return actionable findings to `implementer` and repeat review.
5. Stop after at most two repair iterations and finish only when all quality gates pass.

The stages are sequential handoffs, not parallel independent tasks.

## Quality Gates

From `demo/`, run:

```bash
npm test
npm run typecheck
```

## Expected Final Report

Return root cause, files changed, behavior before/after, tests, validation results, and remaining risks.
