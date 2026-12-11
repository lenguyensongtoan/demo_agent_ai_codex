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

For the live exercise, investigate and edit `demo/`. Use `reference-solution/` and the expected evaluation output for comparison after review.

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

1. Give the issue to `bug_analyzer`. Ask for reproduction steps, the root cause with file references, a minimal fix, regression coverage and risks.
2. Pass the issue and analysis to `implementer` to make the fix and add or update a regression test.
3. Give the original issue, analysis and resulting diff to `reviewer`. Require an independent PASS or FAIL backed by the actual results of both quality gates.
4. On FAIL, send the actionable findings to `implementer` and return the updated diff to `reviewer`.
5. Allow at most two repair iterations after the first review. If the gates still fail, report the blocker. Report success only after both gates pass.

The stages are sequential handoffs, not parallel independent tasks.

## Quality Gates

On a fresh checkout, install dependencies with `npm ci` from `demo/`. The initial zero-revenue test failures reproduce the exercise. For each proposed fix, run both gates from that directory:

```bash
npm test
npm run typecheck
```

## Expected Final Report

Return root cause, files changed, behavior before/after, tests, validation results, and remaining risks.
