import { useMemo } from "react";
import { portfolioChartFor, portfoliosFor } from "@/scenario/data";
import { useLoadGate, useScenarioData } from "@/scenario/hooks";

export function usePortfolios() {
  useLoadGate();
  return useScenarioData(() => ({ portfolios: portfoliosFor() }));
}

const refetch = () => Promise.resolve();

export function usePortfolioChart(portfolioId: string, _period?: string) {
  return useMemo(
    () => ({ data: portfolioChartFor(portfolioId), isError: false, isFetching: false, refetch }),
    [portfolioId],
  );
}
