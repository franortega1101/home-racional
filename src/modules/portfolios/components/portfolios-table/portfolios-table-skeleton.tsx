import { PORTFOLIOS_VISIBLE_LIMIT } from "@/modules/portfolios/constants/portfolios";

const ROWS = Array.from({ length: PORTFOLIOS_VISIBLE_LIMIT }, (_, index) => index);

export function PortfoliosTableSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-3 pt-4">
      {ROWS.map((row) => (
        <div key={row} className="h-12 w-full rounded-xl bg-background-skeletons" />
      ))}
    </div>
  );
}
