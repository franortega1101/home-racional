import { LineChart } from "@/modules/charts/components/line-chart/line-chart";
import type { PerformancePanel, PerformancePeriods } from "@/modules/charts/domain/performance-panel";
import { CHART_HEIGHT_CLASS } from "@/modules/charts/constants/chart-height";
import { PERFORMANCE_CHART_ARIA_LABEL } from "@/modules/investments/constants/investment-views";
import { PerformanceChartSkeleton } from "@/modules/charts/components/performance-panel/performance-chart-skeleton";
import { PeriodTabs } from "@/modules/charts/components/performance-panel/period-tabs";

interface PerformanceChartPanelProps<T extends string> {
  panel: PerformancePanel;
  periods: PerformancePeriods<T>;
  ariaLabel?: string;
}

export function PerformanceChartPanel<T extends string>({
  panel,
  periods,
  ariaLabel = PERFORMANCE_CHART_ARIA_LABEL,
}: PerformanceChartPanelProps<T>) {
  return (
    <div className="@container flex flex-1 flex-col justify-end gap-2">
      <div className={CHART_HEIGHT_CLASS.summary}>
      {panel.chartState === "loading" ? (
        <PerformanceChartSkeleton />
      ) : (
        <LineChart
          data={panel.chartData}
          lineColor={panel.lineColor}
          valueLabel={panel.valueLabel}
          area="gradient"
          height="container"
          ariaLabel={ariaLabel}
          formatValue={panel.formatValue}
          axisCurrency={panel.axisCurrency}
          formatDate={panel.formatDate}
          contributions={panel.contributionsStyle}
          contributionsLabel={panel.contributionsLabel}
          tooltip={panel.tooltip}
          selection="enabled"
          rangePercent={panel.rangePercent}
          rangeValues={panel.rangeValues}
          fullRangePerformance={panel.fullRangePerformance}
        />
      )}
      </div>
      <PeriodTabs periods={periods} />
    </div>
  );
}
