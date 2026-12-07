export const PASSKEY_SIGNING_RESULT = {
  AUTHORIZED: "authorized",
  CANCELLED: "cancelled",
  FAILED: "failed",
  UNSIGNED: "unsigned",
} as const;

export type PasskeySigningResult = (typeof PASSKEY_SIGNING_RESULT)[keyof typeof PASSKEY_SIGNING_RESULT];

export interface PasskeySigningConsequence {
  cancelled: string;
  failed: string;
}

export const PASSKEY_SIGNING_COPY = {
  failedTitle: "Vuelve a confirmar que eres tú",
  failedDescription: "Inténtalo otra vez o haz esta operación desde la app de Racional.",
  failedAction: "Pedir ayuda",
  cancelledTitle: "Cancelaste la confirmación",
  cancelledDescription: "Todo sigue como estaba.",
} as const;
