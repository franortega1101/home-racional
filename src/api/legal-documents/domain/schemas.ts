import { z } from "zod";
import { verifyAssertionInputSchema } from "../../passkeys/domain/schemas";

export const legalDocumentSchema = z.object({
  documentId: z.string(),
  category: z.string(),
  documentType: z.string(),
  version: z.string(),
  title: z.string(),
  contentUrl: z.string().nullish(),
  isRequired: z.boolean(),
  isActive: z.boolean(),
  requiresUserData: z.boolean(),
  isAccepted: z.boolean(),
  isEligible: z.boolean(),
  description: z.string().nullish(),
  acceptedAt: z.string().nullish(),
  eligibilityReason: z.string().nullish(),
});

export const legalDocumentsSchema = z.object({
  documents: z.array(legalDocumentSchema),
  hasPendingRequired: z.boolean(),
});

export const acceptDocumentItemSchema = z.object({
  documentId: z.string().min(1),
  documentType: z.string().min(1),
  version: z.string().min(1),
  userAgent: z.string().optional(),
  metadata: z.record(z.string(), z.string()).optional(),
});

export const acceptLegalDocumentsInputSchema = z.object({
  documents: z.array(acceptDocumentItemSchema).min(1),
  passkey: verifyAssertionInputSchema.optional(),
});

export const acceptLegalDocumentsResultSchema = z.object({
  acceptedCount: z.number(),
  acceptances: z.array(
    z.object({
      documentId: z.string(),
      version: z.string(),
      acceptedAt: z.string(),
    }),
  ),
});

const optionalUrl = z.string().nullish();

export const legalDocumentLinksSchema = z.object({
  drivewealth: z
    .object({
      all: optionalUrl,
      cashManagement: optionalUrl,
      customerAccount: optionalUrl,
      extendedHours: optionalUrl,
      nasdaq: optionalUrl,
      nyse: optionalUrl,
      termsOfUse: optionalUrl,
      trading: optionalUrl,
      stocksBoostInfo: optionalUrl,
      stocksBoostTerms: optionalUrl,
      w8: optionalUrl,
      w9: optionalUrl,
      privacyPolicy: optionalUrl,
      disclosures: optionalUrl,
    })
    .partial(),
  racional: z
    .object({
      termsAndConditions: optionalUrl,
      referralTermsUrl: optionalUrl,
    })
    .partial(),
  securityLending: z
    .object({
      salaryMin: z.number().nullish(),
      salaryMinFormatted: z.string().nullish(),
      stocksInvestmentsMin: z.number().nullish(),
      stocksInvestmentsMinFormatted: z.string().nullish(),
      agreementUrl: optionalUrl,
      articleUrl: optionalUrl,
      disclosureUrl: optionalUrl,
    })
    .partial(),
});

export const EMPTY_LEGAL_DOCUMENT_LINKS: z.infer<typeof legalDocumentLinksSchema> = {
  drivewealth: {},
  racional: {},
  securityLending: {},
};

export const userContractsSchema = z.object({
  sections: z.array(
    z.object({
      title: z.string(),
      documents: z.array(
        z.object({
          documentId: z.string(),
          category: z.string(),
          title: z.string(),
          contentUrl: z.string(),
          expiresAt: z.string().nullish(),
        }),
      ),
    }),
  ),
});
