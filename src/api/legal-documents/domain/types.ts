import type { z } from "zod";
import type {
  acceptDocumentItemSchema,
  acceptLegalDocumentsInputSchema,
  acceptLegalDocumentsResultSchema,
  legalDocumentLinksSchema,
  legalDocumentSchema,
  legalDocumentsSchema,
  userContractsSchema,
} from "./schemas";

export type LegalDocument = z.infer<typeof legalDocumentSchema>;
export type LegalDocuments = z.infer<typeof legalDocumentsSchema>;
export type AcceptDocumentItem = z.infer<typeof acceptDocumentItemSchema>;
export type AcceptLegalDocumentsInput = z.infer<typeof acceptLegalDocumentsInputSchema>;
export type AcceptLegalDocumentsResult = z.infer<typeof acceptLegalDocumentsResultSchema>;
export type LegalDocumentLinks = z.infer<typeof legalDocumentLinksSchema>;
export type UserContracts = z.infer<typeof userContractsSchema>;
export type UserContractSection = UserContracts["sections"][number];
