import { describe, expect, it } from 'vitest';
import { calculateProfit } from '../src/calculation';

describe('calculateProfit', () => {
  it('calculates normal profit values', () => {
    expect(
      calculateProfit({
        revenue: 1000,
        purchaseAmount: 600,
        expensesAmount: 100,
      }),
    ).toEqual({
      grossProfit: 400,
      profit: 300,
      profitMargin: 40,
      profitMarginAfter: 30,
    });
  });

  it('returns zero margins when revenue is zero', () => {
    const result = calculateProfit({
      revenue: 0,
      purchaseAmount: 0,
      expensesAmount: 0,
    });

    expect(result.profitMargin).toBe(0);
    expect(result.profitMarginAfter).toBe(0);
    expect(Number.isFinite(result.profitMargin)).toBe(true);
    expect(Number.isFinite(result.profitMarginAfter)).toBe(true);
  });
});
