import { SegmentedControl } from "@racional/ui";
import type { PerformancePeriods } from "@/modules/charts/domain/performance-panel";

export function PeriodTabs<T extends string>({ periods }: { periods: PerformancePeriods<T> }) {
  return (
    <div className="px-4">
      <SegmentedControl options={periods.options} value={periods.value} onChange={periods.onChange} />
    </div>
  );
}
