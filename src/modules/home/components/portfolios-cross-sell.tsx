import { QueryBoundary } from "@/lib/query-boundary";
import { PortfoliosCrossSellContent } from "./portfolios-cross-sell-content";

export function PortfoliosCrossSell() {
  return (
    <QueryBoundary fallback={null}>
      <PortfoliosCrossSellContent />
    </QueryBoundary>
  );
}
