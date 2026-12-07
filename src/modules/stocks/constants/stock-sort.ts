import { SORT_DIRECTION, type TableSort } from "@/modules/table-sort/constants/table-sort";

export const SORT_COLUMN = {
  DISTRIBUTION: "distribution",
  PRICE: "price",
  VALUE: "value",
  COST: "cost",
  DAY_GAIN: "dayGain",
  GAIN: "gain",
} as const;

export type SortColumn = (typeof SORT_COLUMN)[keyof typeof SORT_COLUMN];

export type StockSort = TableSort<SortColumn>;

export const DEFAULT_STOCK_SORT: StockSort = {
  column: SORT_COLUMN.GAIN,
  direction: SORT_DIRECTION.DESC,
};

export const SHOW_MORE_ACTION = {
  EXPAND: "expand",
  COLLAPSE: "collapse",
  ALL: "all",
} as const;

export type ShowMoreAction = (typeof SHOW_MORE_ACTION)[keyof typeof SHOW_MORE_ACTION];

export const FULL_SORTABLE_COLUMNS: readonly SortColumn[] = [
  SORT_COLUMN.DISTRIBUTION,
  SORT_COLUMN.PRICE,
  SORT_COLUMN.VALUE,
  SORT_COLUMN.COST,
  SORT_COLUMN.DAY_GAIN,
  SORT_COLUMN.GAIN,
];

export const COMPACT_SORTABLE_COLUMNS: readonly SortColumn[] = [SORT_COLUMN.PRICE, SORT_COLUMN.GAIN];
