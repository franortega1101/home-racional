import type { IconName } from "@racional/ui";
import { FLOW_SOURCE_ICON } from "@/modules/portfolios/constants/portfolios";

export const DISTRIBUTION_VIEW = {
  CURRENT: "current",
  MODE: "mode",
  PORTFOLIOS: "portfolios",
} as const;

export type DistributionView = (typeof DISTRIBUTION_VIEW)[keyof typeof DISTRIBUTION_VIEW];

export const DISTRIBUTION_VIEW_VALUES = [
  DISTRIBUTION_VIEW.CURRENT,
  DISTRIBUTION_VIEW.MODE,
  DISTRIBUTION_VIEW.PORTFOLIOS,
] as const;

export const DISTRIBUTION_MODE = {
  WALLET: "wallet",
  PORTFOLIOS: "portfolios",
  MANUAL: "manual",
} as const;

export type DistributionMode = (typeof DISTRIBUTION_MODE)[keyof typeof DISTRIBUTION_MODE];

export const DISTRIBUTION_MODE_ICON: Record<DistributionMode, IconName> = {
  [DISTRIBUTION_MODE.WALLET]: FLOW_SOURCE_ICON.wallet,
  [DISTRIBUTION_MODE.PORTFOLIOS]: FLOW_SOURCE_ICON.portfolios,
  [DISTRIBUTION_MODE.MANUAL]: "coinsHand",
};

export const STRATEGY_MATCH_TOLERANCE = 0.1;

export const SAVE_DISTRIBUTION_COPY = {
  portfolios: "Quiero invertir los próximos depósitos en Portafolios, de acuerdo a esta distribución.",
  wallet: "Quiero invertir mis próximos depósitos en la Billetera",
} as const;

export const DISTRIBUTION_ROW_COPY = {
  title: "Distribución de depósitos",
  description: "Decide dónde invertir tus próximos depósitos",
} as const;

export const DISTRIBUTION_MODE_LABEL: Record<DistributionMode, string> = {
  [DISTRIBUTION_MODE.WALLET]: "Billetera",
  [DISTRIBUTION_MODE.PORTFOLIOS]: "Portafolios",
  [DISTRIBUTION_MODE.MANUAL]: "Manual",
};

export const DISTRIBUTION_HELP_URL =
  "https://ayuda.racional.cl/es/articles/6180165-como-hago-para-que-un-deposito-vaya-automaticamente-a-stocks-portafolios";

export const CURRENT_DISTRIBUTION_COPY = {
  title: "Distribución Automática",
  walletTitle: "Billetera de Stocks",
  walletCurrent: "Actualmente cada depósito se repartirá en la Billetera de Stocks.",
  walletOrder:
    "Con tus próximos depósitos se creará una orden para comprar dólares a precio de mercado por el monto de cada depósito",
  walletRate: (rate: string) => `Actualmente, el dólar del mercado está a CLP ${rate} aprox.`,
  walletDisclaimer: "Los dólares serán distribuidos automáticamente en tu cuenta de DriveWealth LLC.",
  portfoliosTitle: "Portafolios",
  portfoliosCurrent: "Actualmente cada depósito se repartirá en tus Portafolios.",
  learnMore: "Aprende cómo funciona",
  fallbackName: "Portafolio",
  deposit: "Depositar",
  edit: "Editar distribución",
} as const;

export const DISTRIBUTION_MODE_COPY = {
  title: "Distribución de depósitos",
  footnote:
    "Ésta será la regla por defecto para tus próximos depósitos. Puedes editarla cuando quieras",
  portfolios: "Portafolios",
  wallet: "Stocks",
  manual: "Distribuir manualmente",
  manualSubtitle: "Te preguntaremos cada vez",
} as const;

export const DISTRIBUTION_EDITOR_COPY = {
  title: "Distribución de depósitos",
  save: "Guardar distribución",
  empty: "No tienes Portafolios disponibles",
} as const;

export const DISTRIBUTION_CONFIRMATION_COPY: Record<
  DistributionMode,
  { title: string; description: string }
> = {
  [DISTRIBUTION_MODE.WALLET]: {
    title: "Distribuir a Billetera",
    description:
      "Tus próximos depósitos se usarán para comprar dólares automáticamente a precio de mercado.",
  },
  [DISTRIBUTION_MODE.PORTFOLIOS]: {
    title: "Distribuir a Portafolios",
    description:
      "Tus próximos depósitos se invertirán automáticamente según la distribución que definiste.",
  },
  [DISTRIBUTION_MODE.MANUAL]: {
    title: "Distribuir manualmente",
    description: "Se eliminará tu distribución actual. Te preguntaremos cada vez que deposites.",
  },
};

export const DISTRIBUTION_ACTION_COPY = {
  confirm: "Confirmar",
  cancel: "Cancelar",
  retry: "Reintentar",
} as const;

export const DISTRIBUTION_TOAST_COPY = {
  saved: "Distribución guardada exitosamente",
  saveError: "Error al guardar distribución",
  deleted: "Se ha eliminado tu distribución de depósitos",
  deleteError: "Error al eliminar distribución",
} as const;
