# Golden Case Input

When revenue is zero, the calculation returns invalid percentage values.

Expected domain behavior:

- `profitMargin` must not be `NaN` or `Infinity`.
- `profitMarginAfter` must not be `NaN` or `Infinity`.
- For this demo, when `revenue === 0`, both percentage values should be `0`.
- Non-zero revenue calculations must retain their existing formulas.
