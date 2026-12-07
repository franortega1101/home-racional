import { useMemo } from "react";
import { portfolioChartFor, portfolioDetailFor, portfoliosFor, tipsFor } from "@/scenario/data";
import { mockMutation, useLoadGate, useScenarioData } from "@/scenario/hooks";

export function usePortfolios() {
  useLoadGate();
  return useScenarioData(() => ({ portfolios: portfoliosFor() }));
}

const refetch = () => Promise.resolve();

export function usePortfolioChart(portfolioId: string, period?: string) {
  return useMemo(
    () => ({ data: portfolioChartFor(portfolioId, period), isError: false, isFetching: false, refetch }),
    [portfolioId, period],
  );
}

// --- Detalle ---

export function usePortfolioDetail(portfolioId: string) {
  return useMemo(() => ({ data: portfolioDetailFor(portfolioId) }), [portfolioId]);
}

const TIPS = { data: tipsFor() };

export function usePortfolioTips() {
  return TIPS;
}

export function portfolioDetailQueryOptions(portfolioId: string) {
  return { queryKey: ["portfolio-detail", portfolioId] as const, queryFn: () => Promise.resolve(portfolioDetailFor(portfolioId)) };
}

export function useUpdatePortfolio() {
  return mockMutation();
}

export function useDeletePortfolio() {
  return mockMutation();
}

export function useArchivePortfolio() {
  return mockMutation();
}

export function useTotalCashExcessFormatted() {
  return "$0";
}
