export const WALLET_VIEW = {
  buyingPowerLabel: "Poder de Compra",
  errorMessage: "No pudimos cargar tu billetera.",
  retry: "Reintentar",
} as const;

export const WALLET_ACTIONS_COPY = {
  deposit: "Depositar",
  buy: "Comprar",
  transfer: "Traspasar",
  withdraw: "Retirar",
} as const;

export const STOCKS_ACCOUNT_COPY = {
  title: "Cuenta Stocks",
  shares: "Acciones",
  withdrawalPower: "Poder de retiro",
  cashInTransit: "Dólares en tránsito",
  cashInTransitInfoLabel: "Qué son los dólares en tránsito",
  cashInTransitHelpUrl:
    "https://ayuda.racional.cl/es/articles/6022790-que-son-los-dolares-en-transito-a-mi-billetera",
  errorMessage: "No pudimos cargar tu cuenta de stocks.",
  seeMore: "Ver más",
  seeLess: "Ver menos",
} as const;

export const EARNINGS_COPY = {
  title: "Ganancias recibidas",
  subtitle: "Desde el inicio",
  boostInterests: "Intereses Boost",
  dividends: "Dividendos",
  disclaimer: (investedAmountFormatted: string) =>
    `Tienes ${investedAmountFormatted} en acciones que te pueden entregar intereses por Boost y dividendos.`,
  errorMessage: "No pudimos cargar tus ganancias.",
  learnMore: "Conocer más",
  articleUrl: "https://ayuda.racional.cl/es/collections/13206939-ganancias-y-dividendos",
} as const;

export const CASH_IN_TRANSIT_PREFIX = "USD";

export const CASH_IN_TRANSIT_EMPTY = "0,00";

export const WALLET_IMAGES = {
  buyingPower: "/wallet/thunder-usa-icon.svg",
  boostInterests: "/wallet/boost.svg",
  dividends: "/wallet/dividends.svg",
} as const;
