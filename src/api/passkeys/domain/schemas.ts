import { z } from "zod";
import {
  PASSKEY_ASSERTION_BATCH_MAX,
  PASSKEY_DEVICE_LABEL_MAX_LENGTH,
  PASSKEY_STATUS,
} from "../passkeys-constants";
import {
  assertionCredentialSchema,
  registrationCredentialSchema,
  transportSchema,
} from "@racional/integrations/webauthn/schemas";

type SignedValue = string | number | boolean | null | SignedValue[] | { [key: string]: SignedValue };

const signedValueSchema: z.ZodType<SignedValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(signedValueSchema),
    z.record(z.string(), signedValueSchema),
  ]),
);

export const signedDataSchema = z.record(z.string(), signedValueSchema);

const hintsSchema = z.array(z.enum(["client-device", "security-key", "hybrid"]));

const userVerificationSchema = z.enum([
  "required",
  "preferred",
  "discouraged",
]);

export const credentialDescriptorSchema = z.object({
  id: z.string(),
  type: z.string(),
  transports: z.array(transportSchema).optional(),
});

export const registrationOptionsSchema = z.object({
  challenge: z.string(),
  rp: z.object({ id: z.string().optional(), name: z.string() }),
  user: z.object({ id: z.string(), name: z.string(), displayName: z.string() }),
  pubKeyCredParams: z.array(z.object({ alg: z.number(), type: z.string() })),
  timeout: z.number().optional(),
  attestation: z.enum(["none", "indirect", "direct", "enterprise"]).optional(),
  excludeCredentials: z.array(credentialDescriptorSchema).optional(),
  hints: hintsSchema.optional(),
  authenticatorSelection: z
    .object({
      authenticatorAttachment: z.enum(["platform", "cross-platform"]).optional(),
      residentKey: z.enum(["discouraged", "preferred", "required"]).optional(),
      userVerification: userVerificationSchema.optional(),
      requireResidentKey: z.boolean().optional(),
    })
    .optional(),
});

export const assertionOptionsSchema = z.object({
  challenge: z.string(),
  rpId: z.string().optional(),
  timeout: z.number().optional(),
  userVerification: userVerificationSchema.optional(),
  allowCredentials: z.array(credentialDescriptorSchema).optional(),
  hints: hintsSchema.optional(),
});

export const registrationResultSchema = z.object({
  credentialId: z.string(),
  status: z.string(),
});

export const verifyRegistrationInputSchema = z.object({
  credential: registrationCredentialSchema,
});

export const assertionOptionsInputSchema = z.object({
  signedData: signedDataSchema.optional(),
  signedDataBatch: z
    .array(signedDataSchema)
    .min(1)
    .max(PASSKEY_ASSERTION_BATCH_MAX)
    .optional(),
});

export const passkeySchema = z.object({
  credentialId: z.string(),
  status: z.enum(PASSKEY_STATUS),
  trustMethod: z.string().nullish(),
  deviceLabel: z.string().nullish(),
  registeredAt: z.string().nullish(),
  lastUsedAt: z.string().nullish(),
});

export const passkeyListSchema = z.object({
  passkeys: z.array(passkeySchema),
});

export const verifyAssertionInputSchema = z.object({
  assertion: assertionCredentialSchema,
  signedData: signedDataSchema,
});

export const verifyAssertionResultSchema = z.object({
  valid: z.boolean(),
  reason: z.string(),
});

export const loginVerifyInputSchema = z.object({
  assertion: assertionCredentialSchema,
});

export const loginResultSchema = z.object({
  customToken: z.string().min(1),
});

export const requestPasskeyTrustInputSchema = z.object({
  credentialId: z.string().min(1),
  deviceLabel: z.string().max(PASSKEY_DEVICE_LABEL_MAX_LENGTH).optional(),
});

export const requestPasskeyTrustResultSchema = z.object({
  expiresAt: z.string(),
});
