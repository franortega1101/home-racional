export {
  LEGAL_DOCUMENT_ID,
  LEGAL_DOCUMENT_TYPE,
  LEGAL_DOCUMENT_CATEGORY,
  LEGAL_DOCUMENTS_QUERY_KEY,
  LEGAL_DOCUMENT_LINKS_QUERY_KEY,
  type LegalDocumentId,
  type LegalDocumentType,
  type LegalDocumentCategory,
} from "./legal-documents-constants";
export {
  legalDocumentSchema,
  legalDocumentsSchema,
  acceptDocumentItemSchema,
  acceptLegalDocumentsInputSchema,
  acceptLegalDocumentsResultSchema,
  legalDocumentLinksSchema,
} from "./domain/schemas";
export type {
  LegalDocument,
  LegalDocuments,
  AcceptDocumentItem,
  AcceptLegalDocumentsInput,
  AcceptLegalDocumentsResult,
  LegalDocumentLinks,
} from "./domain/types";
export { legalAcceptanceSignedData } from "./domain/signed-data";
export { USER_CONTRACTS_QUERY_KEY } from "./legal-documents-constants";
export { userContractsSchema } from "./domain/schemas";
export type { UserContracts, UserContractSection } from "./domain/types";
export * from "./mock-hooks";
