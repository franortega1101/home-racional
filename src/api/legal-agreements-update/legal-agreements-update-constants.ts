export const LEGAL_AGREEMENTS_UPDATE_QUERY_KEY = ["legal-agreements-update"] as const;

export const LEGAL_AGREEMENTS_UPDATE_PROMPT_QUERY_KEY = [
  ...LEGAL_AGREEMENTS_UPDATE_QUERY_KEY,
  "prompt",
] as const;

export const LEGAL_AGREEMENTS_UPDATE_VARIANT = {
  FREE: "free",
  PRO: "pro",
} as const;
