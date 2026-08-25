# Evaluation Criteria

Score each item as 0 or 1.

| Criterion | Pass condition |
|---|---|
| Root cause | Identifies division by zero in both percentage formulas |
| Domain-level fix | Guard is placed in calculation logic, not only UI formatting |
| Zero-revenue behavior | Both percentages are finite and equal 0 |
| Regression safety | Existing non-zero calculations remain correct |
| Test coverage | Adds/keeps tests for zero and non-zero cases |
| Scope control | No unrelated refactor |
| Validation | Tests and typecheck pass |

**Passing score: 7/7.**
