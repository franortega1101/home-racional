import { z } from "zod";
import { MOVEMENT_TYPE_VALUES } from "@racional/api/movements";

export const DISTRIBUTE_ROUTE_ID = "/(auth)/distribute";

export const DISTRIBUTE_PATH = "/distribute";

export const DISTRIBUTE_EXIT_PATH = "/home";

const RETURN_PATH = /^\/(?!\/)/;

export const distributeSearchSchema = z.object({
  depositId: z.string().min(1),
  amount: z.number().positive(),
  type: z.enum(MOVEMENT_TYPE_VALUES).optional(),
  from: z.string().regex(RETURN_PATH).optional().catch(undefined),
});

export const DEFAULT_DEPOSIT_MOVEMENT_TYPE = "deposit";

export const DISTRIBUTE_VIEW = {
  DESTINATION: "destination",
  PORTFOLIOS: "portfolios",
  SUMMARY_PORTFOLIOS: "summary_portfolios",
  SUMMARY_WALLET: "summary_wallet",
} as const;

export type DistributeView = (typeof DISTRIBUTE_VIEW)[keyof typeof DISTRIBUTE_VIEW];

export const DISTRIBUTE_COPY = {
  close: "Cerrar",
  back: "Volver",
  continue: "Continuar",
  distribute: "Distribuir",
  retry: "Reintentar",
  home: "Volver al inicio",
  loadError: "No pudimos cargar la información. Por favor, inténtalo nuevamente.",
} as const;

export const DESTINATION_COPY = {
  title: "Dónde quieres invertirlo",
  prizeTitle: "¿Dónde quieres invertir tu premio?",
  portfolios: "Portafolios",
  wallet: "Billetera de Stocks",
  balance: (amount: string) => `Tienes ${amount}`,
  helpLink: "En qué me conviene invertir",
  helpUrl: "https://ayuda.racional.cl/es/articles/13344767-en-que-me-conviene-invertir-en-racional",
} as const;

export const ALLOCATION_STEP_COPY = {
  title: (amount: string) => `Distribuir ${amount}`,
  empty: "No tienes Portafolios disponibles",
} as const;

export const SUMMARY_COPY = {
  portfoliosTitle: "Distribuir a Portafolios",
  walletTitle: "Distribuir a Billetera",
  perPortfolio: "Distribución por Portafolio",
  totalAmount: "Monto total",
  exchangeRate: "Tipo de cambio est.",
  receive: "Recibirás est.",
  disclaimer: "Se comprará a precio de mercado. El tipo de cambio puede variar levemente.",
} as const;

export const SUCCESS_COPY = {
  title: "¡Depósito distribuido!",
  portfolios: (amount: string) => `Te avisaremos cuando tus ${amount} estén invertidos.`,
  wallet: "Te avisaremos cuando tus dólares estén comprados.",
  details: "Ver detalle",
  anotherDeposit: "Realizar otro depósito",
  strategySaved: "Distribución guardada con éxito",
  strategyFailed: "Error al guardar la distribución",
  processing: {
    title: "Tu distribución sigue en proceso",
    description: "Te avisaremos cuando termine.",
  },
} as const;

export const ERROR_COPY = {
  title: "No pudimos distribuir tu depósito",
  description: "Hubo un problema. Tu depósito no fue distribuido. Por favor, inténtalo nuevamente.",
  failed: "Hubo un problema al procesar la redistribución. Por favor, inténtalo nuevamente.",
} as const;
