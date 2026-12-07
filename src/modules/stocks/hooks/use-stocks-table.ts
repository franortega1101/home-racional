import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  type Position,
  useLiveStockPositions,
  useStockPositions,
} from "@racional/api/stocks-positions";
import { SEARCH_MARKET } from "@racional/api/unified-search";
import {
  DEFAULT_STOCK_SORT,
  SHOW_MORE_ACTION,
  type ShowMoreAction,
  type SortColumn,
} from "@/modules/stocks/constants/stock-sort";
import { STOCKS_PRICES, type StocksPrices } from "@/modules/stocks/constants/stocks";
import { useStockSort } from "@/modules/stocks/store/stock-sort.store";
import { sortPositions } from "@/modules/stocks/utils/sort-positions";
import { useItemList } from "@/modules/analytics";

export interface UseStocksTableOptions {
  prices?: StocksPrices;
  limit?: number;
  select?: (positions: Position[]) => Position[];
  sortableColumns: readonly SortColumn[];
  assetPath?: "/assets/$assetId" | "/positions/$assetId";
}

export function useStocksTable({
  prices = STOCKS_PRICES.LOADED,
  limit,
  select,
  sortableColumns,
  assetPath = "/assets/$assetId",
}: UseStocksTableOptions) {
  const live = prices === STOCKS_PRICES.LIVE;
  const { data: loaded } = useStockPositions();
  const { data: livePositions } = useLiveStockPositions(live);
  const positions = live
    ? loaded.map((position) => ({ ...position, ...livePositions.get(position.assetId) }))
    : loaded;
  const storedSort = useStockSort();
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const sort = sortableColumns.includes(storedSort.column) ? storedSort : DEFAULT_STOCK_SORT;
  const sorted = sortPositions(positions, sort);
  const all = select ? select(sorted) : sorted;
  const rows = limit === undefined ? all : all.slice(0, limit);
  const extraRows = limit === undefined ? [] : all.slice(limit, limit * 2);
  const selectItem = useItemList(
    "positions",
    all.map((position) => position.assetId),
  );

  let showMoreAction: ShowMoreAction | null = null;
  if (limit !== undefined && all.length > limit) {
    if (!expanded) showMoreAction = SHOW_MORE_ACTION.EXPAND;
    else showMoreAction = all.length > limit * 2 ? SHOW_MORE_ACTION.ALL : SHOW_MORE_ACTION.COLLAPSE;
  }

  function onShowMore(): void {
    if (showMoreAction === SHOW_MORE_ACTION.ALL) {
      void navigate({ to: "/positions" });
      return;
    }
    setExpanded(showMoreAction === SHOW_MORE_ACTION.EXPAND);
  }

  return {
    rows,
    extraRows,
    expanded,
    sort,
    showMoreAction,
    onShowMore,
    goToAsset: (assetId: string) => {
      selectItem(assetId);
      void navigate({
        to: assetPath,
        params: { assetId },
        search: { market: SEARCH_MARKET.US },
      });
    },
  };
}
