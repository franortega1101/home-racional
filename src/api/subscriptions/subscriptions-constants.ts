export const USER_SUBSCRIPTION_QUERY_KEY = ["subscriptions", "me"] as const;
export const SUBSCRIPTION_PLANS_QUERY_KEY = ["subscriptions", "plans"] as const;
export const SUBSCRIPTION_PRICING_QUERY_KEY = ["subscriptions", "pricing"] as const;
export const CARD_SUBSCRIPTION_MUTATION_KEY = ["subscriptions", "card"] as const;

export const SUBSCRIPTION_PLANS_STALE_TIME_MS = 6 * 60 * 60 * 1000;

export const SUBSCRIPTION_PLAN = { FREE: "FREE", PRO: "PRO" } as const;

export const SUBSCRIPTION_FEATURE_CATEGORY_ID = {
  ACCOUNT: "account",
  STOCKS: "stocks",
  PORTFOLIOS: "portfolios",
} as const;

export const SUBSCRIPTION_AGREEMENT_STEP = {
  TERMS_UPDATE: "terms_update",
  PRO_TERMS: "pro_terms",
  NONE: "none",
} as const;

export const SUBSCRIPTION_PERIODICITY = {
  MONTHLY: "monthly",
  YEARLY: "yearly",
  CUSTOM: "custom",
} as const;

export const SUBSCRIPTION_STATUS = {
  ACTIVE: "active",
  CANCELED: "canceled",
  CANCELED_WAITING_EXPIRE: "canceled_waiting_expire",
  CUSTOM: "custom",
  INACTIVE: "inactive",
} as const;

export const SUBSCRIPTION_TYPE = { SUBSCRIPTION: "subscription", SMARTLINK: "smartlink" } as const;

export const SUBSCRIPTION_INTENT_STATUS = {
  PENDING: "pending",
  CREATED: "created",
  VALID: "valid",
  INVALID: "invalid",
} as const;

export const SUBSCRIPTION_EDIT_ACTION = { UNSUBSCRIBE: "unsubscribe", REACTIVATE: "reactivate" } as const;

export const SUBSCRIPTION_EDIT_STATUS = { PENDING: "pending", VALID: "valid", INVALID: "invalid" } as const;

export const PAYMENT_STEP = {
  TOKENIZING: "tokenizing",
  CREATING: "creating",
  CONFIRMING: "confirming",
} as const;

export const PAYMENT_OUTCOME = { SUCCESS: "success", UNCONFIRMED: "unconfirmed" } as const;

export const SUBSCRIPTION_POLL = {
  INITIAL_DELAY_MS: 1_000,
  MAX_DELAY_MS: 5_000,
  TIMEOUT_MS: 60_000,
  CONFIRMATION_TIMEOUT_MS: 180_000,
  UPDATE_ATTEMPTS: 3,
} as const;

export const SUBSCRIPTION_ERROR = {
  EDIT_FAILED: "Error al procesar la suscripción",
  CREATION_FAILED: "Error en la creación de la suscripción",
  CHARGE_REFUSED: "No pudimos cobrar tu tarjeta",
  STATUS_CHECK_FAILED: "Error al verificar el estado de la suscripción",
} as const;

export const SUBSCRIPTION_ERROR_CODE = { INVALID_INTENT_BODY: "INVALID_INTENT_BODY" } as const;
