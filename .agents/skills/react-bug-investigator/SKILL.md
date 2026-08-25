---
name: react-bug-investigator
description: Investigate React and TypeScript bugs involving incorrect UI output, invalid calculations, NaN, Infinity, or state and numeric boundary conditions. Do not use for unrelated backend or infrastructure work.
---

# React Bug Investigator

1. Reproduce the failure from the issue or tests.
2. Locate the first point where actual behavior diverges from expected behavior.
3. Trace data back to its source instead of patching only the UI symptom.
4. Inspect zero denominators, undefined/null, empty strings, numeric conversion, and domain-relevant negative values.
5. Identify the smallest code location that owns the invariant.
6. Check callers and unaffected behavior for regression risk.
7. Recommend a regression test that fails before the fix and passes after it.

Before finalizing, verify that the failure is demonstrated, the first invalid value and affected callers are known, the fix is minimal, and both exact-failure and normal-behavior coverage exist.

Return: Reproduction, Root Cause, Evidence with file references, Affected Files, Minimal Fix, Regression Test, and Risks.
