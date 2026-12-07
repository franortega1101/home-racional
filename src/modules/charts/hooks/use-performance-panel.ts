import { useMemo } from "react";
import { Currency } from "@racional/ui";
import { INVESTMENT_VIEW } from "@racional/api/investments";
import {
  DEFAULT_INVESTMENT_PERIOD,
  INVESTMENT_PERIOD,
  INVESTMENT_PERIOD_ORDER,
} from "@/modules/investments/constants/investment-periods";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { useEffectiveInvestmentView } from "@/modules/investments/hooks/use-effective-investment-view";
import { useInvestmentPeriod } from "@/modules/investments/store/investment-period.store";
import { CHART_TOOLTIP_COPY } from "@/modules/charts/constants/line-chart";
import { toChartData } from "@/modules/charts/utils/to-chart-data";
import { chartValueVisibility } from "@/modules/charts/utils/chart-value-visibility";
import {
  makeDateFormatter,
  makeValueFormatter,
} from "@/modules/charts/utils/formatters";

const INTRADAY_PERIODS = new Set<string>([
  INVESTMENT_PERIOD.ONE_DAY,
  INVESTMENT_PERIOD.ONE_WEEK,
]);

export function usePerformancePanel() {
  const { summary, effectiveView, summaryView } = useEffectiveInvestmentView();
  const selectedPeriod = useInvestmentPeriod();
  const balanceHidden = useBalanceHidden();

  const view = summary.views[summaryView];

  const charts = view?.charts ?? {};
  const isChartsPending = view?.chartsPending === true;
  const availablePeriods = isChartsPending
    ? INVESTMENT_PERIOD_ORDER
    : INVESTMENT_PERIOD_ORDER.filter((period) =>
        period === INVESTMENT_PERIOD.ONE_DAY ? period in charts : (charts[period]?.length ?? 0) > 1,
      );
  const effectivePeriod = [selectedPeriod, DEFAULT_INVESTMENT_PERIOD, ...availablePeriods].find(
    (period) => availablePeriods.includes(period),
  );

  const isUsd = view?.currency === "USD";
  const currency = isUsd ? Currency.USD : Currency.CLP;
  const isStocks = effectiveView === INVESTMENT_VIEW.STOCKS;
  const isDaily = effectivePeriod === INVESTMENT_PERIOD.ONE_DAY;
  const lineColor = isStocks
    ? "var(--color-content-stocks)"
    : "var(--color-chart-investments)";

  const chartData = useMemo(
    () => (effectivePeriod ? toChartData(charts[effectivePeriod] ?? [], isUsd) : []),
    [charts, effectivePeriod, isUsd],
  );
  const formatValue = useMemo(() => makeValueFormatter(currency), [currency]);
  const formatDate = useMemo(
    () =>
      makeDateFormatter(
        effectivePeriod ? INTRADAY_PERIODS.has(effectivePeriod) : false,
      ),
    [effectivePeriod],
  );

  if (!view || !effectivePeriod) return null;

  return {
    chartState: isChartsPending && !(effectivePeriod in charts) ? "loading" : "ready",
    chartData,
    lineColor,
    contributionsStyle: isDaily ? "dashed" : "shown",
    contributionsLabel: isDaily
      ? CHART_TOOLTIP_COPY.previousClose
      : CHART_TOOLTIP_COPY.contributions,
    availablePeriods,
    effectivePeriod,
    formatValue,
    formatDate,
    rangePercent: isDaily ? "simple" : "excluding-contributions",
    ...chartValueVisibility(balanceHidden, currency),
    fullRangePerformance: view.totals.performance?.[effectivePeriod],
  } as const;
}
