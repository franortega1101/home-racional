import {
  INVESTMENT_VIEW,
  type InvestmentSummary,
  type InvestmentView,
} from "@racional/api/investments";

export interface ResolvedInvestmentViews {
  availableViews: InvestmentView[];
  effectiveView: InvestmentView;
  summaryView: InvestmentView;
  hasStocksMoney: boolean;
  hasPortfoliosMoney: boolean;
}

export interface ResolveInvestmentViewsOptions {
  hasPortfolios: boolean;
  keepHomeInCLP: boolean;
}

const ALL_VIEWS: InvestmentView[] = [
  INVESTMENT_VIEW.TOTAL,
  INVESTMENT_VIEW.STOCKS,
  INVESTMENT_VIEW.PORTFOLIOS,
];

const PRODUCT_VIEWS: InvestmentView[] = [
  INVESTMENT_VIEW.STOCKS,
  INVESTMENT_VIEW.PORTFOLIOS,
];

function hasMoney(summary: InvestmentSummary, view: InvestmentView): boolean {
  return (summary.views[view]?.totals.totalAmount ?? 0) > 0;
}

function defaultViewFor(
  hasStocksMoney: boolean,
  hasPortfoliosMoney: boolean,
  hasPortfolios: boolean,
): InvestmentView {
  if (hasStocksMoney && hasPortfoliosMoney) return INVESTMENT_VIEW.TOTAL;
  if (hasStocksMoney) return INVESTMENT_VIEW.STOCKS;
  if (hasPortfoliosMoney || hasPortfolios) return INVESTMENT_VIEW.PORTFOLIOS;
  return INVESTMENT_VIEW.STOCKS;
}

export function canKeepHomeInCLP(summary: InvestmentSummary): boolean {
  return hasMoney(summary, INVESTMENT_VIEW.STOCKS) && !hasMoney(summary, INVESTMENT_VIEW.PORTFOLIOS);
}

export function canToggleStocksCurrency(summary: InvestmentSummary, effectiveView: InvestmentView): boolean {
  return (
    effectiveView === INVESTMENT_VIEW.STOCKS &&
    canKeepHomeInCLP(summary) &&
    hasMoney(summary, INVESTMENT_VIEW.TOTAL)
  );
}

export function resolveInvestmentViews(
  summary: InvestmentSummary,
  selectedView: InvestmentView,
  { hasPortfolios, keepHomeInCLP }: ResolveInvestmentViewsOptions,
): ResolvedInvestmentViews {
  const hasStocksMoney = hasMoney(summary, INVESTMENT_VIEW.STOCKS);
  const hasPortfoliosMoney = hasMoney(summary, INVESTMENT_VIEW.PORTFOLIOS);
  const availableViews = hasStocksMoney && hasPortfoliosMoney ? ALL_VIEWS : PRODUCT_VIEWS;
  const defaultView = defaultViewFor(hasStocksMoney, hasPortfoliosMoney, hasPortfolios);
  const fallbackView = availableViews.includes(defaultView)
    ? defaultView
    : (availableViews[0] ?? defaultView);
  const effectiveView = availableViews.includes(selectedView)
    ? selectedView
    : fallbackView;
  const stocksInCLP =
    keepHomeInCLP &&
    effectiveView === INVESTMENT_VIEW.STOCKS &&
    hasStocksMoney &&
    !hasPortfoliosMoney &&
    hasMoney(summary, INVESTMENT_VIEW.TOTAL);
  const summaryView = stocksInCLP ? INVESTMENT_VIEW.TOTAL : effectiveView;

  return { availableViews, effectiveView, summaryView, hasStocksMoney, hasPortfoliosMoney };
}
