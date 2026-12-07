export interface HomeSectionsInput {
  stocksBlocked: boolean;
  hasStocksMoney: boolean;
  hasPortfoliosMoney: boolean;
  hasPendingMovements: boolean;
}

export interface HomeSections {
  inProgress: boolean;
  wallet: boolean;
  stocks: boolean;
  stocksEmpty: boolean;
  portfolios: boolean;
  portfoliosLast: boolean;
}

export function homeSectionsFor({
  stocksBlocked,
  hasStocksMoney,
  hasPortfoliosMoney,
  hasPendingMovements,
}: HomeSectionsInput): HomeSections {
  const stocksEmpty = !hasStocksMoney && !hasPendingMovements;

  return {
    inProgress: !hasStocksMoney && !hasPortfoliosMoney && hasPendingMovements,
    wallet: !stocksBlocked || hasStocksMoney,
    stocks: !stocksEmpty,
    stocksEmpty: stocksEmpty && !stocksBlocked,
    portfolios: true,
    portfoliosLast: hasStocksMoney && !hasPortfoliosMoney,
  };
}
