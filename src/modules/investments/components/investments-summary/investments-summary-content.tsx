import { INVESTMENT_VIEW } from "@racional/api/investments";
import { PerformanceChartEmpty } from "@/modules/charts/components/performance-panel/performance-chart-empty";
import { PerformanceChartPanel } from "@/modules/charts/components/performance-panel/performance-chart-panel";
import { usePerformancePanel } from "@/modules/charts/hooks/use-performance-panel";
import { useEffectiveInvestmentView } from "@/modules/investments/hooks/use-effective-investment-view";
import { useInvestmentPeriod } from "@/modules/investments/store/investment-period.store";
import { ViewSelector } from "@/modules/investments/components/view-selector/view-selector";
import { investmentChartPeriods } from "@/modules/investments/utils/investment-chart-periods";
import { signedAmount } from "@/modules/investments/utils/signed-amount";
import { CHART_EMPTY_REASON } from "@/modules/investments/constants/investment-views";
import { INVESTMENT_PERIOD } from "@/modules/investments/constants/investment-periods";
import { PortfoliosInvite } from "./portfolios-invite";
import { StocksCurrencyToggle } from "./stocks-currency-toggle";
import { StocksInvite } from "./stocks-invite";
import { SummaryFigures } from "./summary-figures";

export function InvestmentsSummaryContent() {
  const { summary, effectiveView, summaryView, availableViews } = useEffectiveInvestmentView();
  const selectedPeriod = useInvestmentPeriod();
  const panel = usePerformancePanel();

  const view = summary.views[summaryView];
  const selector = (
    <div className="flex items-center justify-between gap-4">
      <ViewSelector selectedView={effectiveView} availableViews={availableViews} />
      <StocksCurrencyToggle />
    </div>
  );

  if (!view) {
    return (
      <div className="flex flex-1 flex-col gap-4">
        {selector}
        {effectiveView === INVESTMENT_VIEW.PORTFOLIOS ? <PortfoliosInvite /> : null}
        {effectiveView === INVESTMENT_VIEW.STOCKS ? <StocksInvite /> : null}
        {effectiveView === INVESTMENT_VIEW.TOTAL ? (
          <PerformanceChartEmpty reason={CHART_EMPTY_REASON.NO_INVESTMENTS} />
        ) : null}
      </div>
    );
  }

  const gain = view.totals.performance?.[selectedPeriod];
  const isPortfolios = effectiveView === INVESTMENT_VIEW.PORTFOLIOS;
  const showsPercentage = !isPortfolios || selectedPeriod === INVESTMENT_PERIOD.ONE_DAY;
  const hasInvestments =
    !view.restartEmpty &&
    (view.totals.totalAmount > 0 || Object.keys(view.totals.performance ?? {}).length > 0);

  let emptyChart = (
    <PerformanceChartEmpty
      reason={hasInvestments ? CHART_EMPTY_REASON.UNAVAILABLE : CHART_EMPTY_REASON.NO_INVESTMENTS}
    />
  );
  if (!hasInvestments && isPortfolios) emptyChart = <PortfoliosInvite />;
  if (!hasInvestments && effectiveView === INVESTMENT_VIEW.STOCKS) emptyChart = <StocksInvite />;

  return (
    <div className="flex flex-1 flex-col gap-4">
      {selector}
      <SummaryFigures
        totalAmountFormatted={view.totals.totalAmountFormatted}
        toggle={view.totals.totalAmount > 0 ? "shown" : "hidden"}
        gain={
          gain
            ? {
                percentage: gain.percentage,
                amount: gain.amount,
                amountFormatted: signedAmount(gain.amount, gain.amountFormatted),
              }
            : undefined
        }
        percentage={showsPercentage ? "shown" : "hidden"}
        updatedAtLabel={view.updatedAtLabel}
        marketStatus={view.isMarketOpen ? "open" : "closed"}
      />
      {panel && !view.restartEmpty ? (
        <PerformanceChartPanel
          panel={panel}
          periods={investmentChartPeriods(panel.availablePeriods, panel.effectivePeriod)}
        />
      ) : (
        emptyChart
      )}
    </div>
  );
}
