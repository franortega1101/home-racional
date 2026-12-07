import { useMemo } from "react";
import { quotesFor } from "@/scenario/data";
import { usePortfolioIdFromRoute } from "@/scenario/route";

export function useAssetQuotesByTicker(_tickers: string[]) {
  const portfolioId = usePortfolioIdFromRoute();
  return useMemo(() => ({ data: quotesFor(portfolioId ?? "") }), [portfolioId]);
}

export function useAssetLogo(_assetId: string) {
  return { logo: undefined as string | undefined, isPending: false };
}
