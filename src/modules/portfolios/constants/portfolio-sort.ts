import { SORT_DIRECTION, type TableSort } from "@/modules/table-sort/constants/table-sort";

export const PORTFOLIO_SORT_COLUMN = {
  PROGRESS: "progress",
  VALUE: "value",
  GAIN: "gain",
} as const;

export type PortfolioSortColumn = (typeof PORTFOLIO_SORT_COLUMN)[keyof typeof PORTFOLIO_SORT_COLUMN];

export type PortfolioSort = TableSort<PortfolioSortColumn>;

export const DEFAULT_PORTFOLIO_SORT: PortfolioSort = {
  column: PORTFOLIO_SORT_COLUMN.VALUE,
  direction: SORT_DIRECTION.DESC,
};
