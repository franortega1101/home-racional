import type { ReactNode } from "react";
import type { Position } from "@racional/api/stocks-positions";
import { Collapsible, ShowMoreButton, Table, Text } from "@racional/ui";
import {
  COMPACT_SORTABLE_COLUMNS,
  FULL_SORTABLE_COLUMNS,
  SHOW_MORE_ACTION,
  SORT_COLUMN,
  type ShowMoreAction,
} from "@/modules/stocks/constants/stock-sort";
import {
  STOCKS_COLUMNS,
  STOCKS_COMPACT_MOBILE_COLUMNS,
  STOCKS_COMPACT_TABLE_COLUMNS,
  STOCKS_COPY,
  STOCKS_DETAIL,
  STOCKS_MOBILE_COLUMNS,
  STOCKS_TABLE_COLUMNS,
  type StocksDetail,
  type StocksPrices,
} from "@/modules/stocks/constants/stocks";
import { type UseStocksTableOptions, useStocksTable } from "@/modules/stocks/hooks/use-stocks-table";
import { useTableColumnWidths } from "@/modules/stocks/hooks/use-table-column-widths";
import { toggleStockSort } from "@/modules/stocks/store/stock-sort.store";
import { ariaSortFor, SortableHeader } from "@/modules/table-sort/components/sortable-header";
import { StockTableRow } from "./stock-table-row";

const SHOW_MORE_LABEL: Record<ShowMoreAction, string> = {
  [SHOW_MORE_ACTION.EXPAND]: STOCKS_COPY.showMore,
  [SHOW_MORE_ACTION.COLLAPSE]: STOCKS_COPY.showLess,
  [SHOW_MORE_ACTION.ALL]: STOCKS_COPY.showAll,
};

const SHOW_MORE_DIRECTION = {
  [SHOW_MORE_ACTION.EXPAND]: "down",
  [SHOW_MORE_ACTION.COLLAPSE]: "up",
  [SHOW_MORE_ACTION.ALL]: "right",
} as const;

interface StocksTableContentProps {
  detail?: StocksDetail;
  prices?: StocksPrices;
  limit?: number;
  select?: (positions: Position[]) => Position[];
  emptyMessage?: ReactNode;
  assetPath?: UseStocksTableOptions["assetPath"];
}

export function StocksTableContent({
  detail = STOCKS_DETAIL.FULL,
  prices,
  limit,
  select,
  emptyMessage = STOCKS_COPY.empty,
  assetPath,
}: StocksTableContentProps) {
  const isFull = detail === STOCKS_DETAIL.FULL;
  const columns = isFull ? STOCKS_TABLE_COLUMNS : STOCKS_COMPACT_TABLE_COLUMNS;
  const mobileColumns = isFull ? STOCKS_MOBILE_COLUMNS : STOCKS_COMPACT_MOBILE_COLUMNS;
  const layout = isFull ? "auto" : "fixed";
  const measured = useTableColumnWidths();
  const { rows, extraRows, expanded, sort, showMoreAction, onShowMore, goToAsset } = useStocksTable({
    prices,
    limit,
    select,
    assetPath,
    sortableColumns: isFull ? FULL_SORTABLE_COLUMNS : COMPACT_SORTABLE_COLUMNS,
  });

  if (rows.length === 0) {
    return (
      <div className="pt-4">
        <Text as="p" size="small" variant="secondary">
          {emptyMessage}
        </Text>
      </div>
    );
  }

  return (
    <div className="flex flex-col pt-4">
      <Table
        ref={measured.ref}
        columns={columns}
        mobileColumns={mobileColumns}
        spacing="comfortable"
        layout={layout}
      >
        <Table.Head>
          <tr>
            <Table.HeaderCell tone="subtle" fit={isFull ? "fill" : "content"}>
              {STOCKS_COLUMNS.tickerName}
            </Table.HeaderCell>
            {isFull ? (
              <Table.HeaderCell
              tone="subtle"
              align="right"
              mobile="hidden"
              aria-sort={ariaSortFor(sort, SORT_COLUMN.DISTRIBUTION)}
            >
                <SortableHeader
                  label={STOCKS_COLUMNS.distribution}
                  column={SORT_COLUMN.DISTRIBUTION}
                  sort={sort}
                  onSort={toggleStockSort}
                />
              </Table.HeaderCell>
            ) : null}
            <Table.HeaderCell
              tone="subtle"
              align="right"
              mobile="hidden"
              aria-sort={ariaSortFor(sort, SORT_COLUMN.PRICE)}
            >
              <SortableHeader
                label={STOCKS_COLUMNS.price}
                column={SORT_COLUMN.PRICE}
                sort={sort}
                onSort={toggleStockSort}
              />
            </Table.HeaderCell>
            {isFull ? (
              <>
                <Table.HeaderCell tone="subtle" align="right" aria-sort={ariaSortFor(sort, SORT_COLUMN.VALUE)}>
                  <SortableHeader
                    label={STOCKS_COLUMNS.value}
                    column={SORT_COLUMN.VALUE}
                    sort={sort}
                    onSort={toggleStockSort}
                  />
                </Table.HeaderCell>
                <Table.HeaderCell
              tone="subtle"
              align="right"
              mobile="hidden"
              aria-sort={ariaSortFor(sort, SORT_COLUMN.COST)}
            >
                  <SortableHeader
                    label={STOCKS_COLUMNS.cost}
                    column={SORT_COLUMN.COST}
                    sort={sort}
                    onSort={toggleStockSort}
                  />
                </Table.HeaderCell>
                <Table.HeaderCell
              tone="subtle"
              align="right"
              mobile="hidden"
              aria-sort={ariaSortFor(sort, SORT_COLUMN.DAY_GAIN)}
            >
                  <SortableHeader
                    label={STOCKS_COLUMNS.gainDay}
                    column={SORT_COLUMN.DAY_GAIN}
                    sort={sort}
                    onSort={toggleStockSort}
                  />
                </Table.HeaderCell>
              </>
            ) : null}
            <Table.HeaderCell
              tone="subtle"
              align="right"
              mobile={isFull ? "hidden" : "visible"}
              aria-sort={ariaSortFor(sort, SORT_COLUMN.GAIN)}
            >
              <SortableHeader
                label={STOCKS_COLUMNS.gainTotal}
                column={SORT_COLUMN.GAIN}
                sort={sort}
                onSort={toggleStockSort}
              />
            </Table.HeaderCell>
          </tr>
        </Table.Head>
        <Table.Body>
          {rows.map((position) => (
            <StockTableRow
              key={position.assetId}
              position={position}
              detail={detail}
              layout={layout}
              onOpen={() => goToAsset(position.assetId)}
            />
          ))}
        </Table.Body>
      </Table>
      {extraRows.length > 0 ? (
        <Collapsible open={expanded}>
          <Collapsible.Content>
            <Table
              columns={measured.widths ?? columns}
              mobileColumns={mobileColumns}
              spacing="comfortable"
              layout={measured.widths ? "fixed" : layout}
            >
              <Table.Body>
                {extraRows.map((position, index) => (
                  <StockTableRow
                    key={position.assetId}
                    position={position}
                    detail={detail}
                    layout={measured.widths ? "fixed" : layout}
                    revealIndex={index}
                    onOpen={() => goToAsset(position.assetId)}
                  />
                ))}
              </Table.Body>
            </Table>
          </Collapsible.Content>
        </Collapsible>
      ) : null}
      {showMoreAction ? (
        <div className="flex justify-center pt-2">
          <ShowMoreButton direction={SHOW_MORE_DIRECTION[showMoreAction]} onClick={onShowMore}>
            {SHOW_MORE_LABEL[showMoreAction]}
          </ShowMoreButton>
        </div>
      ) : null}
    </div>
  );
}
