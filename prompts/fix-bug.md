# Reusable Prompt — Agentic Bug Fix

## Input

Issue:

`{{issue}}`

## Objective

Fix the issue using the repository's agentic workflow. Do not solve the entire task in one undifferentiated pass.

## Required orchestration

1. Read `AGENTS.md`.
2. Delegate investigation to the `bug_analyzer` subagent.
3. Require a structured analysis containing:
   - reproduction;
   - root cause;
   - affected files;
   - recommended minimal fix;
   - regression risks.
4. Pass the analyzer report to the `implementer` subagent.
5. The implementer must:
   - make the smallest safe code change;
   - add/update regression tests;
   - avoid unrelated refactors.
6. Pass the original issue, analyzer report, and resulting diff to the `reviewer` subagent.
7. The reviewer must run the required quality gates and return `PASS` or `FAIL` with evidence.
8. If review returns `FAIL`, send only the actionable findings back to the implementer, then review again.
9. Stop after at most two repair iterations. If still failing, report the blocker instead of claiming success.

## Final output

Return a concise report with:

- Root cause
- Files changed
- Fix summary
- Tests
- Validation results
- Residual risks

## Constraints

- Do not modify unrelated code.
- Do not suppress symptoms without fixing the domain-level cause.
- Do not claim tests passed unless they were actually executed successfully.
