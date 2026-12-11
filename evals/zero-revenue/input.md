# Incorrect profit margins when revenue is zero

The profit calculation returns invalid percentages when revenue is zero.

- When `revenue === 0`, both `profitMargin` and `profitMarginAfter` must be `0`. Currently they can be `NaN` or infinite.
- When revenue is nonzero, preserve the existing formulas for both margins.
