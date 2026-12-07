import type { ReactNode } from "react";
import type { PortfolioSummary } from "@racional/api/portfolios";
import { Currency, formatCurrency, GrowthBadge, Table, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { PortfolioAvatar } from "@/modules/portfolios/components/portfolio-avatar/portfolio-avatar";
import { PORTFOLIOS_COPY } from "@/modules/portfolios/constants/portfolios";
import { PortfolioSparkline } from "./portfolio-sparkline";

interface PortfolioTableRowProps {
  portfolio: PortfolioSummary;
  revealIndex?: number;
  onOpen: () => void;
  // Prototipo Test B: control antes del avatar (chevron para expandir).
  leading?: ReactNode;
}

export function PortfolioTableRow({ portfolio, revealIndex, onOpen, leading }: PortfolioTableRowProps) {
  const hidden = useBalanceHidden();
  const isPositive = portfolio.profitPercentage >= 0;
  const isEmpty = portfolio.totalAmount === 0 && portfolio.profitAmount === 0;
  const noData = (
    <Text as="span" size="small" variant="tertiary">
      {PORTFOLIOS_COPY.noData}
    </Text>
  );

  return (
    <Table.Row interaction="clickable" revealIndex={revealIndex} onClick={onOpen}>
      <Table.Cell>
        <div className="flex min-w-0 items-center gap-3.5">
          {leading}
          <PortfolioAvatar portfolio={portfolio} />
          <Text as="span" size="small" overflow="truncate">
            {portfolio.portfolioName ?? PORTFOLIOS_COPY.fallbackName}
          </Text>
        </div>
      </Table.Cell>
      <Table.Cell align="right" wrap="nowrap" mobile="hidden">
        {portfolio.goalProgress === undefined ? (
          noData
        ) : (
          <Text as="span" size="small">
            {formatPercent(portfolio.goalProgress)}
          </Text>
        )}
      </Table.Cell>
      <Table.Cell align="right" wrap="nowrap">
        <div className="flex flex-col items-end gap-1">
          <Text as="span" size="small">
            {hidden ? MASKED_AMOUNT : formatCurrency(portfolio.totalAmount, Currency.CLP)}
          </Text>
          {isEmpty ? null : (
            <span className="flex md:hidden">
              <GrowthBadge
                direction={isPositive ? "up" : "down"}
                frame="plain"
                size="small"
                value={formatPercent(portfolio.profitPercentage)}
              />
            </span>
          )}
        </div>
      </Table.Cell>
      <Table.Cell align="right" mobile="hidden">
        {isEmpty ? (
          noData
        ) : (
          <div className="flex justify-end">
            <PortfolioSparkline portfolioId={portfolio.id} />
          </div>
        )}
      </Table.Cell>
      <Table.Cell align="right" wrap="nowrap" mobile="hidden">
        {isEmpty ? (
          noData
        ) : (
          <div className="flex flex-col items-end gap-1">
            <GrowthBadge
              direction={isPositive ? "up" : "down"}
              frame="plain"
              value={formatPercent(portfolio.profitPercentage)}
            />
            <Text as="span" size="xsmall" variant="tertiary">
              {hidden ? MASKED_AMOUNT : `${isPositive ? "+" : ""}${portfolio.profitAmountFormatted}`}
            </Text>
          </div>
        )}
      </Table.Cell>
    </Table.Row>
  );
}
