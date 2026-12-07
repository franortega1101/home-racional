export const PASSKEY_AUTHORIZATION_OUTCOME = {
  AUTHORIZED: "authorized",
  DISMISSED: "dismissed",
  NO_CREDENTIAL: "no_credential",
  NEEDS_IDENTITY_VERIFICATION: "needs_identity_verification",
  ALREADY_ON_DEVICE: "already_on_device",
  UNSUPPORTED_DEVICE: "unsupported_device",
  FAILED: "failed",
} as const;

export const PASSKEY_LOGIN_OUTCOME = {
  TOKEN: "token",
  DISMISSED: "dismissed",
  UNSUPPORTED: "unsupported",
  FAILED: "failed",
} as const;

export const CLIENT_IP_HEADER = "x-client-ip";

export const PASSKEY_ASSERTION_HEADER = "X-Passkey-Assertion";

export const PASSKEY_ACCESS_QUERY_KEY = ["passkeys", "access"] as const;

export const PASSKEY_PURPOSE = {
  LOGIN: "login",
} as const;

export const PASSKEY_STATUS = {
  REGISTERED: "registered",
  TRUSTED: "trusted",
  REVOKED: "revoked",
} as const;

export const PASSKEY_DEVICE_LABEL_MAX_LENGTH = 80;

export const PASSKEY_ASSERTION_BATCH_MAX = 5;
