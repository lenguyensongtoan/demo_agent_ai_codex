import { describe, expect, it } from 'vitest';
import { calculateProfit } from '../src/calculation';

describe('calculateProfit', () => {
  it('calculates profit and margins for positive revenue', () => {
    const result = calculateProfit({
      revenue: 1000,
      purchaseAmount: 600,
      expensesAmount: 100,
    });

    expect(result).toEqual({
      grossProfit: 400,
      profit: 300,
      profitMargin: 40,
      profitMarginAfter: 30,
    });
  });

  it.each([
    { purchaseAmount: 0, expensesAmount: 0, grossProfit: 0, profit: 0 },
    { purchaseAmount: 0, expensesAmount: 50, grossProfit: 0, profit: -50 },
    { purchaseAmount: 150, expensesAmount: 50, grossProfit: -150, profit: -200 },
  ])('returns zero margins at zero revenue with purchases $purchaseAmount and expenses $expensesAmount', ({
    purchaseAmount, expensesAmount, grossProfit, profit,
  }) => {
    const result = calculateProfit({ revenue: 0, purchaseAmount, expensesAmount });

    expect(result).toEqual({ grossProfit, profit, profitMargin: 0, profitMarginAfter: 0 });
  });
});
