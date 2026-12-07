import { z } from "zod";

export const transportSchema = z.enum(["ble", "hybrid", "internal", "nfc", "usb"]);

export const registrationCredentialSchema = z.object({
  id: z.string(),
  rawId: z.string(),
  type: z.string(),
  clientExtensionResults: z.record(z.string(), z.boolean()),
  authenticatorAttachment: z.string().optional(),
  response: z.object({
    clientDataJSON: z.string(),
    attestationObject: z.string(),
    transports: z.array(transportSchema).optional(),
  }),
});

export const assertionCredentialSchema = z.object({
  id: z.string(),
  rawId: z.string(),
  type: z.string(),
  clientExtensionResults: z.record(z.string(), z.boolean()),
  authenticatorAttachment: z.string().optional(),
  response: z.object({
    clientDataJSON: z.string(),
    authenticatorData: z.string(),
    signature: z.string(),
    userHandle: z.string().nullable().optional(),
  }),
});
