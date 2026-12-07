import { usePortfolioChart } from "@racional/api/portfolios";
import { Sparkline } from "@racional/ui";

export function PortfolioSparkline({ portfolioId }: { portfolioId: string }) {
  const { data: chart } = usePortfolioChart(portfolioId);
  const data = chart?.data.map((point) => point.value) ?? [];

  return <Sparkline data={data} trend="investments" width={80} height={28} />;
}
