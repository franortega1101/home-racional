import type { z } from "zod";
import type { PASSKEY_UNAVAILABLE_REASON } from "../webauthn.constants";
import type {
  assertionCredentialSchema,
  registrationCredentialSchema,
} from "./schemas";

export type PasskeyUnavailableReason =
  (typeof PASSKEY_UNAVAILABLE_REASON)[keyof typeof PASSKEY_UNAVAILABLE_REASON];

export type RegistrationCredential = z.infer<typeof registrationCredentialSchema>;
export type AssertionCredential = z.infer<typeof assertionCredentialSchema>;

export interface CredentialDescriptor {
  id: string;
  type: string;
  transports?: readonly AuthenticatorTransport[];
}

export interface RegistrationOptions {
  challenge: string;
  rp: { id?: string; name: string };
  user: { id: string; name: string; displayName: string };
  pubKeyCredParams: readonly { alg: number; type: string }[];
  timeout?: number;
  attestation?: AttestationConveyancePreference;
  excludeCredentials?: readonly CredentialDescriptor[];
  hints?: readonly string[];
  authenticatorSelection?: {
    authenticatorAttachment?: AuthenticatorAttachment;
    residentKey?: ResidentKeyRequirement;
    userVerification?: UserVerificationRequirement;
    requireResidentKey?: boolean;
  };
}

export interface AssertionOptions {
  challenge: string;
  rpId?: string;
  timeout?: number;
  userVerification?: UserVerificationRequirement;
  allowCredentials?: readonly CredentialDescriptor[];
  hints?: readonly string[];
}
