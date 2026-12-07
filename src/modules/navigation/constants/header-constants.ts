import type { IconName } from "@racional/ui";

export const HELP_CENTER_URL = "https://ayuda.racional.cl/es/";

export const HEADER_COPY = {
  home: "Ir al inicio",
  referrals: "Invita y gana",
  actions: "Crear movimiento",
  accountMenu: "Menú de cuenta",
} as const;

export const HEADER_ACTION = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
  TRANSFER: "transfer",
  BUY: "buy",
  CREATE_PORTFOLIO: "createPortfolio",
} as const;

export type HeaderAction = (typeof HEADER_ACTION)[keyof typeof HEADER_ACTION];

export const HEADER_ACTIONS: { value: HeaderAction; label: string; icon: IconName }[] = [
  { value: HEADER_ACTION.DEPOSIT, label: "Depositar", icon: "plus" },
  { value: HEADER_ACTION.WITHDRAW, label: "Retirar", icon: "arrowUp" },
  { value: HEADER_ACTION.TRANSFER, label: "Traspasar", icon: "transactions" },
  { value: HEADER_ACTION.BUY, label: "Comprar Stocks", icon: "trendingUp" },
  { value: HEADER_ACTION.CREATE_PORTFOLIO, label: "Crear Portafolio", icon: "chartPie" },
];

export const HEADER_TRIGGER = {
  VISIBLE: "visible",
  HIDDEN: "hidden",
} as const;

export type HeaderTrigger = (typeof HEADER_TRIGGER)[keyof typeof HEADER_TRIGGER];
