import { z } from "zod";
import { SELL_OPTION, SELL_OPTION_VALUES, type SellOption } from "@racional/api/transfers";
import { WITHDRAWAL_SCOPE_VALUES } from "@racional/api/withdrawals";

export const TRANSFER_PATH = "/transfer";

export const TRANSFER_EXIT_PATH = "/home";

export const TRANSFER_HELP_URL = "https://ayuda.racional.cl";

const RETURN_PATH = /^\/(?!\/)/;

export const TRANSFER_SOURCE = {
  PORTFOLIO: "portfolio",
  WALLET: "wallet",
} as const;

export const TRANSFER_DESTINATION = {
  PORTFOLIO: "portfolio",
  WALLET: "wallet",
  LOW_RISK: "low_risk",
} as const;

export type TransferDestination = (typeof TRANSFER_DESTINATION)[keyof typeof TRANSFER_DESTINATION];

export const TRANSFER_VIEW = {
  DESTINATION: "destination",
  SUMMARY: "summary",
} as const;

export const transferSearchSchema = z.object({
  source: z.enum([TRANSFER_SOURCE.PORTFOLIO, TRANSFER_SOURCE.WALLET]).optional(),
  portfolioId: z.string().optional(),
  sellOption: z.enum(SELL_OPTION_VALUES).optional(),
  assetId: z.string().optional(),
  amount: z.number().optional(),
  scope: z.enum(WITHDRAWAL_SCOPE_VALUES).optional(),
  view: z.enum([TRANSFER_VIEW.DESTINATION, TRANSFER_VIEW.SUMMARY]).optional(),
  destination: z
    .enum([TRANSFER_DESTINATION.PORTFOLIO, TRANSFER_DESTINATION.WALLET, TRANSFER_DESTINATION.LOW_RISK])
    .optional(),
  destinationPortfolioId: z.string().optional(),
  from: z.string().regex(RETURN_PATH).optional().catch(undefined),
});

export type TransferSearch = z.infer<typeof transferSearchSchema>;

export const TRANSFER_MOVEMENT_TYPE = {
  [TRANSFER_SOURCE.PORTFOLIO]: "portfolio_sell",
  [TRANSFER_SOURCE.WALLET]: "usd_sell",
} as const;

export const USD_ASSET_ID = "USD";

export const USD_DECIMALS = 2;

export const TRANSFER_COPY = {
  title: "Traspasar",
  back: "Volver",
  close: "Cerrar",
  continue: "Continuar",
  retry: "Reintentar",
  help: "¿Necesitas ayuda?",
  total: "Total",
  home: "Volver al inicio",
  loadError: "No pudimos cargar la información. Por favor, inténtalo nuevamente.",
  restricted: "No se pudo crear la orden porque tu cuenta está restringida",
  fallbackPortfolioName: "Portafolio",
  walletName: "Billetera",
  usdName: "Dólares",
} as const;

export const SOURCE_COPY = {
  title: "De dónde traspasar",
  portfolios: "Portafolios",
  wallet: "Billetera de Stocks",
  balance: (amount: string) => `Tienes ${amount}`,
} as const;

export const AMOUNT_COPY = {
  heading: "Ingrese el monto",
  placeholderUsd: "0,00",
  available: (amount: string) => `Tienes: ${amount}`,
  clpApproximation: (amount: string) => `≈ ${amount}`,
  minError: (amount: string) => `El monto mínimo es ${amount}`,
  insufficientError: "No tienes suficiente saldo disponible",
  sellTitle: "De dónde traspasar",
} as const;

export const SELL_OPTION_COPY: Record<SellOption, { title: string; subtitle: (count: number) => string }> = {
  [SELL_OPTION.ALL_ASSETS]: {
    title: "De todo el Portafolio",
    subtitle: () => "Proporcional de todas tus inversiones.",
  },
  [SELL_OPTION.ONE_ASSET]: {
    title: "De una acción del Portafolio",
    subtitle: (count) => `Elige una de tus ${count} inversiones.`,
  },
  [SELL_OPTION.CASH_EXCESS]: {
    title: "De la caja del Portafolio",
    subtitle: () => "Usa tu exceso de caja sin vender inversiones.",
  },
};

export const QUICK_AMOUNTS_CLP = [5000, 10000, 20000];

export const QUICK_AMOUNTS_USD = [50, 100, 200];

export const DESTINATION_COPY = {
  title: "A dónde traspasar",
  wallet: { title: "Traspasar a Billetera", subtitle: "Compra dólares e invierte en Stocks" },
  portfolio: {
    title: "Destinarlo a un Portafolio",
    subtitle: (count: number) => `Elige una de tus ${count} inversiones`,
  },
  lowRisk: {
    title: "Mantenerlo en Portafolio Bajo riesgo",
    subtitle: "Previene pérdidas y genera ingresos",
  },
  portfolioListTitle: "Portafolio destino",
  emptyPortfolios: "No hay Portafolios disponibles como destino",
  lowRiskError: "No pudimos preparar tu Portafolio Bajo riesgo. Por favor intenta nuevamente.",
} as const;

export const SUMMARY_COPY = {
  detailTitle: "Detalle traspaso",
  source: "Portafolio origen",
  sourceWallet: "Origen",
  destination: "Portafolio destino",
  destinationWallet: "Destino",
  amount: "Monto a traspasar",
  sellOption: "Tipo de venta",
  sellSection: "Fondos estimados a vender",
  sellSectionWallet: "Dólares a traspasar",
  buySection: "Fondos estimados a comprar",
  buySectionWallet: "Dólares estimados a comprar",
  previewError: "No se pudo cargar el desglose. Intenta de nuevo más tarde.",
  tickerWithPrice: (ticker: string, price: string) => `${ticker} | ${price}`,
  sharesApprox: (shares: number) => `${shares} ${shares === 1 ? "cuota" : "cuotas"} aprox.`,
  disclaimer: (source: string, destination: string) =>
    `El monto exacto puede variar según el precio de venta al momento de ejecutar. Se enviará la orden de compra de ${destination} cuando se complete la venta de ${source}.`,
  disclaimerToWallet: (source: string) =>
    `El monto en dólares puede variar según el tipo de cambio al momento de la compra. Se enviará la orden de compra de dólares cuando se complete la venta de ${source}.`,
  disclaimerFromWallet: (destination: string) =>
    `El monto exacto en pesos puede variar según el tipo de cambio al momento de ejecutar. Se enviará la orden de compra de ${destination} cuando se complete la venta de dólares.`,
} as const;

export const SUCCESS_COPY = {
  title: "¡Traspaso creado!",
  description: (amount: string, destination: string) =>
    `Te avisaremos cuando tus ${amount} se hayan enviado a tu ${destination}.`,
  details: "Ver detalle",
} as const;

export const ERROR_COPY = {
  title: "No pudimos crear tu traspaso",
  description: "No se pudo crear tu traspaso. Por favor intenta nuevamente.",
} as const;
