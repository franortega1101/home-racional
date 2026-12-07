import type { PortfolioSummary } from "@racional/api/portfolios";
import {
  PORTFOLIO_SORT_COLUMN,
  type PortfolioSort,
  type PortfolioSortColumn,
} from "@/modules/portfolios/constants/portfolio-sort";
import { sortRows } from "@/modules/table-sort/utils/sort-rows";

function valueOf(portfolio: PortfolioSummary, column: PortfolioSortColumn): number | undefined {
  switch (column) {
    case PORTFOLIO_SORT_COLUMN.PROGRESS:
      return portfolio.goalProgress;
    case PORTFOLIO_SORT_COLUMN.VALUE:
      return portfolio.totalAmount;
    case PORTFOLIO_SORT_COLUMN.GAIN:
      return portfolio.profitPercentage;
  }
}

export function sortPortfolios(portfolios: PortfolioSummary[], sort: PortfolioSort): PortfolioSummary[] {
  return sortRows(portfolios, sort, valueOf);
}
