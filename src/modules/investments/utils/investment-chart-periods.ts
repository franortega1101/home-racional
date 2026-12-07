import type { PerformancePeriods } from "@/modules/charts/domain/performance-panel";
import {
  INVESTMENT_PERIOD_LABELS,
  type InvestmentPeriod,
} from "@/modules/investments/constants/investment-periods";
import { setInvestmentPeriod } from "@/modules/investments/store/investment-period.store";

export function investmentChartPeriods(
  available: readonly InvestmentPeriod[],
  selected: InvestmentPeriod,
): PerformancePeriods<InvestmentPeriod> {
  return {
    options: available.map((period) => ({ value: period, label: INVESTMENT_PERIOD_LABELS[period] })),
    value: selected,
    onChange: setInvestmentPeriod,
  };
}
