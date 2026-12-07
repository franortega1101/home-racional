import { CHART_MARGIN_PX } from "@/modules/charts/constants/line-chart";

export function PerformanceChartSkeleton() {
  return (
    <div className="h-full pt-5">
      <div className="h-full p-[var(--chart-margin)]" style={{ "--chart-margin": `${CHART_MARGIN_PX}px` }}>
        <div className="size-full animate-pulse rounded-xl bg-background-skeletons" />
      </div>
    </div>
  );
}
