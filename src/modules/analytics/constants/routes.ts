// Prototipo: sin routeTree generado, las rutas se tipan como string.
export type AppPath = string;

export const ONBOARDING_PATH_PREFIX = "/onboarding";

export const SELL_FLOW_ROUTES: readonly AppPath[] = [
  "/withdraw",
  "/portfolios/$portfolioId",
  "/assets/$assetId",
  "/favorites/$assetId",
  "/positions/$assetId",
];

export const FIRST_INVESTMENT_ROUTE_PREFIXES: readonly string[] = [
  "/home",
  "/portfolios/",
  "/stocks/",
  "/assets/",
  "/deposit",
];
