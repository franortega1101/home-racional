import type { Position } from "@racional/api/stocks-positions";
import { SORT_COLUMN, type SortColumn, type StockSort } from "@/modules/stocks/constants/stock-sort";
import { sortRows } from "@/modules/table-sort/utils/sort-rows";

function valueOf(position: Position, column: SortColumn): number {
  switch (column) {
    case SORT_COLUMN.PRICE:
      return position.sharePriceOriginalCurrency;
    case SORT_COLUMN.DISTRIBUTION:
      return position.weight;
    case SORT_COLUMN.VALUE:
      return position.amountUSD;
    case SORT_COLUMN.COST:
      return position.amountUSD - position.unrealizedPL;
    case SORT_COLUMN.DAY_GAIN:
      return position.unrealizedDayPLPercent;
    case SORT_COLUMN.GAIN:
      return position.unrealizedPLPercent;
  }
}

export function sortPositions(positions: Position[], sort: StockSort): Position[] {
  return sortRows(positions, sort, valueOf);
}
