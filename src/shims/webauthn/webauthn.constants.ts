export const PASSKEY_UNAVAILABLE_REASON = {
  NO_BROWSER_SUPPORT: "no_browser_support",
  NO_AUTHENTICATOR: "no_authenticator",
} as const;

export const WEBAUTHN_ERROR = {
  ALREADY_REGISTERED: "InvalidStateError",
} as const;

export const LOCAL_CREDENTIALS_STORAGE_KEY = "racional.passkeys.local-credentials";

export const AUTHENTICATOR_ATTACHMENT = {
  CROSS_PLATFORM: "cross-platform",
} as const;
