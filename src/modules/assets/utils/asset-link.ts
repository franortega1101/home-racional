import { SEARCH_MARKET } from "@racional/api/unified-search";

export interface AssetLinkSearch {
  market: string;
}

export function assetLinkSearch(market?: string): AssetLinkSearch {
  return { market: market ?? SEARCH_MARKET.US };
}
