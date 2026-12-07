import { z } from "zod";
import {
  PORTFOLIO_WITHDRAWAL_SOURCE_VALUES,
  WITHDRAWAL_KIND,
  WITHDRAWAL_SCOPE_VALUES,
} from "@racional/api/withdrawals";
import { SELL_SOURCES } from "@/modules/analytics/events/sell.events";

export const WITHDRAW_PATH = "/withdraw";

export const WITHDRAW_EXIT_PATH = "/home";

export const WITHDRAW_HELP_URL = "https://ayuda.racional.cl";

const RETURN_PATH = /^\/(?!\/)/;

export const WITHDRAW_VIEW = {
  SUMMARY: "summary",
  BANK: "bank",
} as const;

export const withdrawSearchSchema = z.object({
  source: z.enum([WITHDRAWAL_KIND.WALLET, WITHDRAWAL_KIND.PORTFOLIO]).optional(),
  portfolioId: z.string().optional(),
  from: z.string().regex(RETURN_PATH).optional().catch(undefined),
  entry: z.enum([SELL_SOURCES.HEADER]).optional().catch(undefined),
  view: z.enum([WITHDRAW_VIEW.SUMMARY, WITHDRAW_VIEW.BANK]).optional(),
  amount: z.number().optional(),
  portfolioSource: z.enum(PORTFOLIO_WITHDRAWAL_SOURCE_VALUES).optional(),
  assetId: z.string().optional(),
  scope: z.enum(WITHDRAWAL_SCOPE_VALUES).optional(),
});

export type WithdrawSearch = z.infer<typeof withdrawSearchSchema>;

export const WITHDRAWAL_MOVEMENT_TYPE = {
  WALLET: "usd_withdrawal",
  PORTFOLIO: "portfolio_sell",
} as const;

export const USD_DECIMALS = 2;

export const WITHDRAW_COPY = {
  title: "Retirar",
  back: "Volver",
  close: "Cerrar",
  continue: "Continuar",
  withdraw: "Retirar",
  retry: "Reintentar",
  help: "¿Necesitas ayuda?",
} as const;

export const SOURCE_SELECTION_COPY = {
  title: "De dónde retirar",
  portfolios: "Portafolios",
  wallet: "Billetera de Stocks",
  balance: (amount: string) => `Tienes ${amount}`,
} as const;

export const OPERATION_IN_PROGRESS_POLL_MS = 3_000;

export const GATE_COPY = {
  restricted:
    "No se pudo crear el retiro porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
  operationInProgress: "Tienes una operación en proceso; espera unos minutos e intenta nuevamente.",
} as const;

export const WALLET_AMOUNT_COPY = {
  heading: "Ingrese el monto",
  placeholder: "0,00",
  available: (amount: string) => `Disponible: ${amount}`,
  approximation: (amount: string) => `≈ ${amount}`,
  minError: "El monto mínimo es USD 5,00",
  insufficientError: "No tienes suficiente saldo disponible",
} as const;

export const WALLET_QUICK_AMOUNTS_USD = [50, 100, 200];

export const WALLET_SUMMARY_COPY = {
  sell: "Venderás",
  exchangeRate: "Tipo de cambio est.",
  receive: "Recibirás est.",
  transferDate: "Fecha transferencia",
  marketDisclaimer: "Se venderá a precio de mercado. No podrás cancelar ni modificar.",
  driveWealthDisclaimer:
    "Al continuar, los dólares serán retirados desde tu cuenta en DriveWealth LLC.",
} as const;

export const BANK_ACCOUNT_ROW_COPY = {
  label: "Cuenta bancaria",
  missing: "Agregar cuenta bancaria",
} as const;

export const PORTFOLIO_PICKER_COPY = {
  fallbackName: "Portafolio",
} as const;

export const PORTFOLIO_AMOUNT_COPY = {
  available: (amount: string) => `Tienes: ${amount}`,
  availableIn: (amount: string, ticker: string) => `Tienes: ${amount} en ${ticker}`,
  minError: (amount: string) => `El monto mínimo es ${amount}`,
  exceedsError: "Monto excede el saldo disponible",
  sourceTitle: "De dónde retirar",
} as const;

export const PORTFOLIO_QUICK_AMOUNTS_CLP = [5000, 10000, 20000];

export const PORTFOLIO_SOURCE_COPY = {
  whole: {
    title: "De todo el Portafolio",
    subtitle: "Proporcional de todas tus inversiones.",
  },
  asset: {
    title: "De una acción del Portafolio",
    subtitle: (count: number) => `Elige una de tus ${count} inversiones.`,
  },
  cash: {
    title: "De la caja del Portafolio",
    subtitle: "Usa tu exceso de caja sin vender inversiones.",
  },
} as const;

export const PORTFOLIO_SUMMARY_COPY = {
  detailTitle: "Detalle retiro",
  portfolio: "Portafolio",
  estimatedAmount: "Monto est.",
  transferDate: "Fecha transferencia",
  breakdownTitle: "Acciones a vender",
  cashLabel: "Caja",
  cashAddendum: (amount: string) => `Además, retirarás ${amount} de lo que tienes en caja.`,
  disclaimer: "El monto exacto a recibir puede variar según el precio de venta.",
} as const;

export const CASH_ADDENDUM_MIN_CLP = 0.5;

export const BREAKDOWN_NEGLIGIBLE_CLP = 0.01;

export const PRIZE_RESTRICTION_COPY = {
  title: "Descuento de premios",
  description:
    "Si solicitas retirar tus premios durante los primeros 90 días, se te descontarán de tu retiro. Para más información, ver los términos y condiciones de la campaña de referidos.",
  accept: "Aceptar",
  cancel: "Cancelar",
} as const;

export const WITHDRAW_SUCCESS_COPY = {
  title: "¡Retiro creado!",
  description: (amount: string) =>
    `Te avisaremos cuando tus ${amount} se hayan enviado a tu cuenta bancaria.`,
  details: "Ver detalles",
  home: "Volver al inicio",
} as const;

export const OPTIMISTIC_WITHDRAWAL_COPY = {
  heroWallet: "Tu retiro de dólares está siendo procesado. Te avisaremos cuando se complete.",
  heroPortfolio: "Estamos procesando tu orden. Te avisaremos cuando se envíe al mercado.",
  titleWallet: "Venta de USD",
  titlePortfolio: "Retiro de",
  detailsWallet: "Tu orden para vender USD",
  detailsPortfolio: "Detalles del retiro de Portafolio",
  stepRequested: "Retiro solicitado",
  stepSent: "Orden enviada",
  stepUsdSold: "Dólares vendidos",
  stepSharesSold: "Acciones vendidas",
  stepTransferred: "Transferencia realizada",
  cancel: "Cancelar",
  distributionTitle: "Distribución",
  estimatedAssetsTitle: "Montos estimados a vender",
  cashRemainderLabel: "Saldrán de caja",
  usdAssetId: "USD",
} as const;

export const WITHDRAW_ERROR_COPY = {
  title: "No pudimos crear tu retiro",
  description: "Hubo un problema. Tu retiro no fue enviado. Por favor, inténtalo nuevamente.",
  driveWealthDenied:
    "Tu cuenta no tiene acceso a stocks. Contáctate con Soporte para más información",
} as const;

export const WITHDRAWAL_ERROR_BANNER_COPY = {
  action: "Actualizar",
  dismiss: "Cerrar",
} as const;

export const CONFIRMATION_PHASE = {
  IDLE: "idle",
  PRIZE: "prize",
  RETENTION: "retention",
} as const;

export type ConfirmationPhase = (typeof CONFIRMATION_PHASE)[keyof typeof CONFIRMATION_PHASE];
