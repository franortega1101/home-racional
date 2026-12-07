import type { z } from "zod";
import type { AssertionCredential } from "@racional/integrations/webauthn";
import type {
  PASSKEY_AUTHORIZATION_OUTCOME,
  PASSKEY_LOGIN_OUTCOME,
  PASSKEY_STATUS,
} from "../passkeys-constants";
import type {
  assertionOptionsInputSchema,
  passkeyListSchema,
  passkeySchema,
  verifyAssertionInputSchema,
  verifyAssertionResultSchema,
  loginVerifyInputSchema,
  loginResultSchema,
  registrationResultSchema,
  signedDataSchema,
  verifyRegistrationInputSchema,
  requestPasskeyTrustInputSchema,
  requestPasskeyTrustResultSchema,
} from "./schemas";

export type SignedData = z.infer<typeof signedDataSchema>;
export type Passkey = z.infer<typeof passkeySchema>;
export type PasskeyList = z.infer<typeof passkeyListSchema>;
export type VerifyAssertionInput = z.infer<typeof verifyAssertionInputSchema>;
export type VerifyAssertionResult = z.infer<typeof verifyAssertionResultSchema>;
export type LoginVerifyInput = z.infer<typeof loginVerifyInputSchema>;
export type LoginResult = z.infer<typeof loginResultSchema>;

export type PasskeyLoginToken =
  | { outcome: typeof PASSKEY_LOGIN_OUTCOME.TOKEN; customToken: string }
  | { outcome: typeof PASSKEY_LOGIN_OUTCOME.DISMISSED }
  | { outcome: typeof PASSKEY_LOGIN_OUTCOME.UNSUPPORTED }
  | { outcome: typeof PASSKEY_LOGIN_OUTCOME.FAILED };
export type PasskeyStatus = (typeof PASSKEY_STATUS)[keyof typeof PASSKEY_STATUS];
export type RegistrationResult = z.infer<typeof registrationResultSchema>;
export type VerifyRegistrationInput = z.infer<typeof verifyRegistrationInputSchema>;
export type AssertionOptionsInput = z.infer<typeof assertionOptionsInputSchema>;
export type RequestPasskeyTrustInput = z.infer<typeof requestPasskeyTrustInputSchema>;
export type RequestPasskeyTrustResult = z.infer<typeof requestPasskeyTrustResultSchema>;

export interface PasskeyAuthorizationEnvelope {
  assertion: AssertionCredential;
  signedData: SignedData;
}

export type PasskeyAuthorizationOutcome =
  (typeof PASSKEY_AUTHORIZATION_OUTCOME)[keyof typeof PASSKEY_AUTHORIZATION_OUTCOME];

export type PasskeyAuthorization =
  | {
      outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.AUTHORIZED;
      envelopes: PasskeyAuthorizationEnvelope[];
    }
  | { outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.DISMISSED }
  | { outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.NO_CREDENTIAL }
  | {
      outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.NEEDS_IDENTITY_VERIFICATION;
      credentialId: string;
    }
  | { outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.ALREADY_ON_DEVICE }
  | { outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.UNSUPPORTED_DEVICE }
  | { outcome: typeof PASSKEY_AUTHORIZATION_OUTCOME.FAILED };

export type PasskeyEnrollment = Exclude<
  PasskeyAuthorization,
  {
    outcome:
      | typeof PASSKEY_AUTHORIZATION_OUTCOME.AUTHORIZED
      | typeof PASSKEY_AUTHORIZATION_OUTCOME.NO_CREDENTIAL;
  }
>;
