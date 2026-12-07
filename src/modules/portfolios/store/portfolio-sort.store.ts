import {
  DEFAULT_PORTFOLIO_SORT,
  PORTFOLIO_SORT_COLUMN,
} from "@/modules/portfolios/constants/portfolio-sort";
import { createSortStore } from "@/modules/table-sort/store/create-sort-store";

const portfolioSortStore = createSortStore({
  storageKey: "racional.portfolio-sort",
  columns: PORTFOLIO_SORT_COLUMN,
  defaultSort: DEFAULT_PORTFOLIO_SORT,
});

export const togglePortfolioSort = portfolioSortStore.toggleSort;

export const usePortfolioSort = portfolioSortStore.useSort;
