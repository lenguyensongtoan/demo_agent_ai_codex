export type ProfitInput = {
  revenue: number;
  purchaseAmount: number;
  expensesAmount: number;
};

export type ProfitResult = {
  grossProfit: number;
  profit: number;
  profitMargin: number;
  profitMarginAfter: number;
};

export const calculateProfit = ({
  revenue,
  purchaseAmount,
  expensesAmount,
}: ProfitInput): ProfitResult => {
  const grossProfit = revenue - purchaseAmount;
  const profit = grossProfit - expensesAmount;

  const profitMargin = (grossProfit / revenue) * 100;
  const profitMarginAfter = (profit / revenue) * 100;

  return {
    grossProfit,
    profit,
    profitMargin,
    profitMarginAfter,
  };
};
