# Golden Case Expected Result

## Root cause

Both percentage calculations divide by `revenue`. When `revenue` is `0`, the computation yields an invalid/non-finite percentage (`NaN` for `0/0`, `Infinity` or `-Infinity` for non-zero/0).

## Expected fix

Guard the zero denominator in the calculation function before calculating percentages.

Conceptually:

```ts
const profitMargin = revenue === 0 ? 0 : (grossProfit / revenue) * 100;
const profitMarginAfter = revenue === 0 ? 0 : (profit / revenue) * 100;
```

## Expected regression coverage

- revenue = 0 → both percentage values are 0.
- normal non-zero revenue → formulas remain unchanged.
