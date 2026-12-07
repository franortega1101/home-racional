// Prototipo Test A: la sección de portafolios como cards (wireframe de baja fidelidad).
// Piezas reales del control: PortfolioAvatar, GrowthBadge, PortfolioSparkline, formatCurrency.
// "N activos" es copy del wireframe (no existe en el código): [provisional], N sale de la composición real.
import { useEffect, useRef, useState } from "react";
import { usePortfolios, type PortfolioSummary } from "@racional/api/portfolios";
import { Currency, formatCurrency, GrowthBadge, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { PortfolioAvatar } from "@/modules/portfolios/components/portfolio-avatar/portfolio-avatar";
import { PORTFOLIOS_COPY } from "@/modules/portfolios/constants/portfolios";
import { usePortfoliosTable } from "@/modules/portfolios/hooks/use-portfolios-table";
import { assetCountFor } from "@/scenario/data";
import { PortfolioSparkline } from "./portfolio-sparkline";
import { PortfoliosEmptyState } from "./portfolios-empty-state";

// El sparkline tiene ancho fijo: se ajusta al ancho de la card para que no se salga en pantallas más angostas.
function FullWidthSparkline({ portfolioId }: { portfolioId: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setWidth(Math.floor(element.clientWidth)));
    observer.observe(element);
    setWidth(Math.floor(element.clientWidth));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full">
      {width > 0 ? <PortfolioSparkline portfolioId={portfolioId} width={width} height={64} /> : <div style={{ height: 64 }} />}
    </div>
  );
}

function assetsLabel(count: number): string {
  return `${count} ${count === 1 ? "activo" : "activos"}`;
}

function PortfolioCard({ portfolio, onOpen }: { portfolio: PortfolioSummary; onOpen: () => void }) {
  const hidden = useBalanceHidden();
  const isPositive = portfolio.profitPercentage >= 0;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      className="flex cursor-pointer flex-col gap-4 rounded-2xl border border-border-primary p-5 transition-colors hover:bg-background-secondary"
    >
      <div className="flex items-center gap-3.5">
        <PortfolioAvatar portfolio={portfolio} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <Text as="span" size="small" overflow="truncate">
            {portfolio.portfolioName ?? PORTFOLIOS_COPY.fallbackName}
          </Text>
          <Text as="span" size="xsmall" variant="tertiary">
            {assetsLabel(assetCountFor(portfolio.id))}
          </Text>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <Text as="span" size="large">
          {hidden ? MASKED_AMOUNT : formatCurrency(portfolio.totalAmount, Currency.CLP)}
        </Text>
        <div className="flex items-center gap-2">
          <Text as="span" size="xsmall" variant="tertiary">
            {hidden ? MASKED_AMOUNT : `${isPositive ? "+" : ""}${portfolio.profitAmountFormatted}`}
          </Text>
          <Text as="span" size="xsmall" variant="tertiary">
            ·
          </Text>
          <GrowthBadge
            direction={isPositive ? "up" : "down"}
            frame="plain"
            size="small"
            value={formatPercent(portfolio.profitPercentage)}
          />
        </div>
      </div>
      <FullWidthSparkline portfolioId={portfolio.id} />
    </div>
  );
}

export function PortfoliosCards() {
  const { data } = usePortfolios();
  const { goToPortfolio } = usePortfoliosTable({ current: null });

  if (data.portfolios.length === 0) return <PortfoliosEmptyState />;

  return (
    <div className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-3">
      {data.portfolios.map((portfolio) => (
        <PortfolioCard key={portfolio.id} portfolio={portfolio} onOpen={() => goToPortfolio(portfolio.id)} />
      ))}
    </div>
  );
}
