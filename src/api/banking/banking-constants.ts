export const BANKING_STALE_TIME_MS = 30_000;

export const ACTIVATION_STATE = {
  NOT_STARTED: "NOT_STARTED",
  AWAITING_SESSION: "AWAITING_SESSION",
  PROVISIONING: "PROVISIONING",
  AWAITING_PROVISION: "AWAITING_PROVISION",
  KYC_IN_REVIEW: "KYC_IN_REVIEW",
  ACTIVE: "ACTIVE",
  FAILED: "FAILED",
} as const;

export const PROFILE_FIELD = {
  ADDRESS: "address",
  STREET_NUMBER: "streetNumber",
  COUNTY: "county",
  REGION: "region",
  PHONE: "phone",
  WORKER_TYPE: "workerType",
} as const;

export type ProfileField = (typeof PROFILE_FIELD)[keyof typeof PROFILE_FIELD];

export const MONEY_LEGAL_DOCUMENT_ID = {
  POMELO_CARD_TERMS: "pomelo-card-terms",
  MONEY_TERMS: "racional-money-terms",
  MONEY_PRIVACY_POLICY: "racional-money-privacy-policy",
  MONEY_TEF_MANDATE: "racional-money-tef-mandate",
  MONEY_ISSUER_ANNEX: "racional-money-issuer-annex",
} as const;

export type MoneyLegalDocumentId = (typeof MONEY_LEGAL_DOCUMENT_ID)[keyof typeof MONEY_LEGAL_DOCUMENT_ID];

export const ACTIVITY_ENTRY_TYPE = {
  CREDIT: "CREDIT",
  DEBIT: "DEBIT",
} as const;

export const ACTIVITY_TYPE = {
  CARD_PURCHASE: "CARD_PURCHASE",
  P2P_IN: "P2P_IN",
  P2P_OUT: "P2P_OUT",
  MANUAL_MOVEMENT: "MANUAL_MOVEMENT",
  BANK_TRANSFER_IN: "BANK_TRANSFER_IN",
  BANK_TRANSFER_OUT: "BANK_TRANSFER_OUT",
} as const;

export const SAVINGS_RANGE = {
  THIS_MONTH: "this-month",
  LAST_MONTH: "last-month",
  THREE_MONTHS: "three-months",
  SIX_MONTHS: "six-months",
  THIS_YEAR: "this-year",
  ALL: "all",
} as const;

export type SavingsRange = (typeof SAVINGS_RANGE)[keyof typeof SAVINGS_RANGE];

export const ACTIVITY_HISTORY_MAX_PAGES = 20;

export const CARD_STATUS = {
  ACTIVE: "ACTIVE",
  BLOCKED: "BLOCKED",
  DISABLED: "DISABLED",
  EMBOSSED: "EMBOSSED",
} as const;

export const CARD_TYPE = {
  PHYSICAL: "PHYSICAL",
  VIRTUAL: "VIRTUAL",
} as const;

export const CARD_PROVIDER = {
  VISA: "VISA",
  MASTERCARD: "MASTERCARD",
} as const;

export const CARD_PRODUCT_TYPE = {
  PREPAID: "PREPAID",
  DEBIT: "DEBIT",
  CREDIT: "CREDIT",
} as const;

export const CARD_DESIGN = {
  ROSE: "rose",
  WHITE: "white",
  BLACK: "black",
  GOLD: "gold",
} as const;

export const CARD_TEXT_TONE = {
  LIGHT: "light",
  DARK: "dark",
} as const;

export const ACCOUNT_STATUS = {
  ACTIVE: "ACTIVE",
  FROZEN: "FROZEN",
  DEBIT_ONLY: "DEBIT_ONLY",
  DISABLED: "DISABLED",
  DELETED: "DELETED",
} as const;

export const BANKING_DEMO_PARAMS = { demo: "true" } as const;

export const CONTACT_ACCOUNT_KIND = {
  RACIONAL: "racional",
  BANK: "bank",
} as const;

export const EXTERNAL_ACCOUNT_TYPE = {
  VISTA: "TRAN",
  CORRIENTE: "CACC",
  SUELDO: "SLRY",
  AHORRO: "SVGS",
} as const;

export const TRANSFER_FAILURE_STATUSES: ReadonlySet<string> = new Set([
  "failed",
  "rejected",
  "declined",
  "error",
]);

export const IDEMPOTENCY_KEY_HEADER = "Idempotency-Key";

export const BANKING_SIGNED_ACTION = {
  ACTIVATION: "banking_activation",
  ACCOUNT_STATUS: "banking_account_status",
  CARD_SECURE_DATA_TOKEN: "banking_card_secure_data_token",
  CARD_STATUS: "banking_card_status",
  P2P_TRANSFER: "banking_p2p_transfer",
  MONEY_OUT_TRANSFER: "banking_money_out_transfer",
  INVESTMENT_FUNDING: "banking_investment_funding",
  CONTACT_CREATE: "banking_contact_create",
  CONTACT_UPDATE: "banking_contact_update",
  CONTACT_BANK_ACCOUNT_UPDATE: "banking_contact_bank_account_update",
  CONTACT_BANK_ACCOUNT_DELETE: "banking_contact_bank_account_delete",
} as const;

export const POMELO_SECURE_DATA_PARAMS = {
  FIELD_LIST: "pan,expiration,code",
  LOCALE: "es",
  LAYOUT: "list",
  STYLES_VERSION: "7",
} as const;

export const POMELO_CARD_STYLESHEET = {
  light: "card-white.css",
  dark: "card-black.css",
} as const;

export const BANKING_QUERY_KEY = ["banking"] as const;

export const BANKING_ACTIVATION_STATUS_QUERY_KEY = [...BANKING_QUERY_KEY, "activation-status"] as const;

export const BANKING_REQUIREMENTS_QUERY_KEY = [...BANKING_QUERY_KEY, "requirements"] as const;

export const BANKING_LEGAL_DOCUMENTS_QUERY_KEY = [...BANKING_QUERY_KEY, "legal-documents"] as const;

export const LEGAL_DOCUMENT_VERSION_OUTDATED_CODE = "LEGAL_DOCUMENT_VERSION_OUTDATED";

export const STATEMENT_NOT_FOUND_CODE = "STATEMENT_NOT_FOUND";

export const BANKING_PRIMARY_ACCOUNT_QUERY_KEY = [...BANKING_QUERY_KEY, "primary-account"] as const;

export const BANKING_DASHBOARD_QUERY_KEY = [...BANKING_QUERY_KEY, "dashboard"] as const;

export const BANKING_DEPOSIT_ACCOUNT_QUERY_KEY = [...BANKING_QUERY_KEY, "deposit-account"] as const;

export const BANKING_CONTACTS_QUERY_KEY = [...BANKING_QUERY_KEY, "contacts"] as const;

export const BANKING_WAITLIST_QUERY_KEY = [...BANKING_QUERY_KEY, "waitlist"] as const;

export const BANKING_WAITLIST_RANKING_QUERY_KEY = [...BANKING_WAITLIST_QUERY_KEY, "ranking"] as const;

export const WAITLIST_RANKING_PAGE_SIZE = 50;

export const WAITLIST_STALE_TIME_MS = 60_000;

export interface BankingActivitiesFilter {
  type?: (typeof ACTIVITY_TYPE)[keyof typeof ACTIVITY_TYPE];
  entryType?: (typeof ACTIVITY_ENTRY_TYPE)[keyof typeof ACTIVITY_ENTRY_TYPE];
  createdFrom?: string;
  createdUntil?: string;
}

export function bankingActivitiesQueryKey(accountId: string, filter: BankingActivitiesFilter) {
  return [...BANKING_QUERY_KEY, "activities", accountId, filter] as const;
}

export function bankingActivityQueryKey(accountId: string, activityId: string) {
  return [...BANKING_QUERY_KEY, "activity", accountId, activityId] as const;
}

export function bankingStatementsQueryKey(accountId: string) {
  return [...BANKING_QUERY_KEY, "statements", accountId] as const;
}

export function bankingSavingsAnalyticsQueryKey(accountId: string) {
  return [...BANKING_QUERY_KEY, "savings-analytics", accountId] as const;
}

export function bankingSavingsEntityQueryKey(accountId: string, entityId: string, range: SavingsRange) {
  return [...BANKING_QUERY_KEY, "savings-entity", accountId, entityId, range] as const;
}

export function bankingActivityHistoryQueryKey(accountId: string, filter: BankingActivitiesFilter) {
  return [...BANKING_QUERY_KEY, "activity-history", accountId, filter] as const;
}
