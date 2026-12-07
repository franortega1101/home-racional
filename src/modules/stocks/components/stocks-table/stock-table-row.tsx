import type { Position } from "@racional/api/stocks-positions";
import { AssetLogo, Currency, formatCurrency, GrowthBadge, Icon, Table, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import {
  STOCKS_COPY,
  STOCKS_DETAIL,
  STOCKS_DISTRIBUTION_MIN_CHARS,
  type StocksDetail,
} from "@/modules/stocks/constants/stocks";
import { usePositionFlash } from "@/modules/stocks/hooks/use-position-flash";
import { StockTrailingCell } from "./stock-trailing-cell";

interface StockTableRowProps {
  position: Position;
  detail?: StocksDetail;
  layout?: "auto" | "fixed";
  revealIndex?: number;
  onOpen: () => void;
}

export function StockTableRow({
  position,
  detail = STOCKS_DETAIL.FULL,
  layout = "fixed",
  revealIndex,
  onOpen,
}: StockTableRowProps) {
  const hidden = useBalanceHidden();
  const mask = (value: string) => (hidden ? MASKED_AMOUNT : value);
  const cost = position.amountUSD - position.unrealizedPL;
  const dayUp = position.unrealizedDayPLPercent >= 0;
  const { flash, clearFlash } = usePositionFlash(position);

  return (
    <Table.Row interaction="clickable" revealIndex={revealIndex} onClick={onOpen}>
      <Table.Cell fit={layout === "auto" ? "fill" : "content"}>
        <div className="flex items-center gap-3.5">
          <span className="relative shrink-0">
            <AssetLogo assetId={position.assetId} src={position.displayIcon} size="sm" />
            {position.hasActiveRecurrentBuy ? (
              <span
                role="img"
                aria-label={STOCKS_COPY.recurringBuy}
                className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-background-secondary"
              >
                <Icon name="recurring" size="xs" />
              </span>
            ) : null}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <Text as="span" size="small">
              {position.assetId}
            </Text>
            <Text as="span" size="xsmall" variant="tertiary" overflow="truncate">
              {position.name ?? position.assetId}
            </Text>
          </div>
        </div>
      </Table.Cell>
      {detail === STOCKS_DETAIL.FULL ? (
        <Table.Cell align="right" wrap="nowrap" mobile="hidden">
          <GrowthBadge
            direction="none"
            tone="info"
            value={formatPercent(position.weight)}
            progressPercent={position.weight}
            minChars={STOCKS_DISTRIBUTION_MIN_CHARS}
          />
        </Table.Cell>
      ) : null}
      <Table.Cell
        align="right"
        wrap="nowrap"
        mobile="hidden"
        flash={flash}
        onAnimationEnd={clearFlash}
      >
        <div className="flex flex-col gap-1">
          <span data-flash className="text-content-primary">
            <Text as="span" size="small" variant="inherit">
              {formatCurrency(position.sharePriceOriginalCurrency, Currency.USD)}
            </Text>
          </span>
          <Text as="span" size="xsmall" variant={dayUp ? "positiveMuted" : "negative"}>
            {formatPercent(position.unrealizedDayPLPercent, { sign: "always" })}
          </Text>
        </div>
      </Table.Cell>
      {detail === STOCKS_DETAIL.FULL ? (
        <>
          <Table.Cell
            align="right"
            wrap="nowrap"
          >
            <div className="flex flex-col gap-1">
              <Text as="span" size="small">
                {mask(position.amountUSDFormatted)}
              </Text>
              <span className="max-md:hidden">
                <Text as="span" size="xsmall" variant="tertiary">
                  {mask(`${position.amountOfSharesFormatted} ${STOCKS_COPY.shares}`)}
                </Text>
              </span>
              <span className="flex justify-end md:hidden">
                <GrowthBadge
                  direction={position.unrealizedPL >= 0 ? "up" : "down"}
                  size="small"
                  value={formatPercent(position.unrealizedPLPercent)}
                />
              </span>
            </div>
          </Table.Cell>
          <Table.Cell align="right" wrap="nowrap" mobile="hidden">
            <div className="flex flex-col gap-1">
              <Text as="span" size="small">
                {mask(formatCurrency(cost, Currency.USD))}
              </Text>
              {position.avgCost === undefined ? null : (
                <Text as="span" size="xsmall" variant="tertiary">
                  {mask(formatCurrency(position.avgCost, Currency.USD))}
                  {STOCKS_COPY.perShare}
                </Text>
              )}
            </div>
          </Table.Cell>
          <Table.Cell
            align="right"
            wrap="nowrap"
            mobile="hidden"
          >
            <div className="flex flex-col items-end gap-1">
              <GrowthBadge
                direction={dayUp ? "up" : "down"}
                frame="plain"
                value={formatPercent(position.unrealizedDayPLPercent)}
              />
              <Text as="span" size="xsmall" variant="tertiary">
                {mask(`${position.unrealizedDayPL >= 0 ? "+" : ""}${formatCurrency(position.unrealizedDayPL, Currency.USD)}`)}
              </Text>
            </div>
          </Table.Cell>
        </>
      ) : null}
      <Table.Cell
        align="right"
        wrap="nowrap"
        mobile={detail === STOCKS_DETAIL.FULL ? "hidden" : "visible"}
      >
        <StockTrailingCell position={position} mask={mask} />
      </Table.Cell>
    </Table.Row>
  );
}
