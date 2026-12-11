# Zero-revenue scoring rubric

After the review, score the report, diff, and command output against the criteria below. Award one point per criterion. The exercise passes with **7/7**.

| Criterion | Evidence for a passing score |
|---|---|
| Root cause | The report identifies both divisions by `revenue`. With a zero denominator, a zero numerator produces `NaN`, and a nonzero numerator produces infinity. |
| Fix location | The calculation handles zero revenue before performing either division. |
| Zero revenue | Both `profitMargin` and `profitMarginAfter` are zero, including when the store makes a loss. |
| Nonzero revenue | The original formulas are preserved. Revenue of 1000, purchases of 600, and expenses of 100 still give margins of 40% and 30%, respectively. |
| Regression coverage | The tests cover zero and positive revenue and check the actual profit or loss. |
| Scope | Each change contributes directly to the fix or its regression coverage. |
| Independent verification | The reviewer ran the tests and the type check and reported successful results for both commands. |

After scoring, compare the handling of zero revenue with the [reference implementation](../../reference-solution/src/calculation.ts).
