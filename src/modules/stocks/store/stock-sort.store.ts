import { DEFAULT_STOCK_SORT, SORT_COLUMN } from "@/modules/stocks/constants/stock-sort";
import { createSortStore } from "@/modules/table-sort/store/create-sort-store";

const stockSortStore = createSortStore({
  storageKey: "racional.stock-sort",
  columns: SORT_COLUMN,
  defaultSort: DEFAULT_STOCK_SORT,
});

export const toggleStockSort = stockSortStore.toggleSort;

export const useStockSort = stockSortStore.useSort;
