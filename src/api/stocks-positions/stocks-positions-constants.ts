export const STOCK_POSITIONS_QUERY_KEY = ["positions", "stocks"] as const;

export const STOCK_POSITIONS_STALE_TIME_MS = 2 * 60 * 1000;

export const LIVE_STOCK_POSITIONS_QUERY_KEY = [...STOCK_POSITIONS_QUERY_KEY, "live"] as const;

export const LIVE_STOCK_POSITIONS_POLL_MS = 20 * 1000;

export const USD_ASSET_ID = "USD";

export const positionDetailQueryKey = (assetId: string) =>
  [...STOCK_POSITIONS_QUERY_KEY, "detail", assetId] as const;
