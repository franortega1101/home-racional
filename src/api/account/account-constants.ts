export const ACCOUNT_QUERY_KEY = ["account", "info"] as const;

export const ACCOUNT_SUBSCRIPTION = {
  PRO: "pro",
  FREE: "free",
} as const;

export const ACCOUNT_PREFERENCES_MUTATION_KEY = ["account", "preferences"] as const;

export const PREFERENCES_RETRY = {
  count: 2,
  baseDelayMs: 1_000,
  maxDelayMs: 5_000,
} as const;
