export const USER_QUERY_KEY = ["user", "profile"] as const;

export const USER_SETTINGS_QUERY_KEY = ["user", "settings"] as const;

export const PRO_SUBSCRIPTION = "pro";

export const UID_NOT_FOUND_ERROR =
  "uid no encontrado: token de Firebase inválido o ausente";

export const HOME_PRODUCT_ORDER = {
  BY_AMOUNT: "by_amount",
  STOCKS_FIRST: "stocks_first",
  PORTFOLIOS_FIRST: "portfolios_first",
} as const;

export type HomeProductOrder = (typeof HOME_PRODUCT_ORDER)[keyof typeof HOME_PRODUCT_ORDER];

export const HOME_PRODUCT_ORDER_VALUES = [
  HOME_PRODUCT_ORDER.BY_AMOUNT,
  HOME_PRODUCT_ORDER.STOCKS_FIRST,
  HOME_PRODUCT_ORDER.PORTFOLIOS_FIRST,
] as const;

export const DEFAULT_HOME_PRODUCT_ORDER = HOME_PRODUCT_ORDER.BY_AMOUNT;
