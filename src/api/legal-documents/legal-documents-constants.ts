export const LEGAL_DOCUMENT_ID = {
  RACIONAL_MANDATE: "racional-mandate",
  RACIONAL_TERMS: "racional-terms",
  RACIONAL_FEE_SCHEDULE: "racional-fee-schedule",
  VECTOR_CAPITAL_CONTRACT: "vector-capital-contract",
  DRIVEWEALTH_TERMS: "drivewealth-terms",
  DRIVEWEALTH_PRIVACY_POLICY: "drivewealth-privacy-policy",
  DRIVEWEALTH_W8BEN: "drivewealth-w8ben",
  DRIVEWEALTH_W9: "drivewealth-w9",
  DRIVEWEALTH_FPSL_TERMS: "drivewealth-fpsl-terms",
  DRIVEWEALTH_FPSL_DISCLOSURE: "drivewealth-fpsl-disclosure",
  DRIVEWEALTH_MARGIN_DISCLOSURE: "drivewealth-margin-disclosure",
} as const;

export type LegalDocumentId =
  (typeof LEGAL_DOCUMENT_ID)[keyof typeof LEGAL_DOCUMENT_ID];

export const LEGAL_DOCUMENT_TYPE = {
  RACIONAL_MANDATE: "RACIONAL_MANDATE",
  RACIONAL_TERMS: "RACIONAL_TERMS",
  RACIONAL_FEE_SCHEDULE: "RACIONAL_FEE_SCHEDULE",
  VECTOR_CAPITAL_CONTRACT: "VECTOR_CAPITAL_CONTRACT",
  DRIVEWEALTH_TERMS: "DRIVEWEALTH_TERMS",
  DRIVEWEALTH_PRIVACY_POLICY: "DRIVEWEALTH_PRIVACY_POLICY",
  DRIVEWEALTH_W8BEN: "DRIVEWEALTH_W8BEN",
  DRIVEWEALTH_W9: "DRIVEWEALTH_W9",
  DRIVEWEALTH_FPSL_TERMS: "DRIVEWEALTH_FPSL_TERMS",
  DRIVEWEALTH_FPSL_DISCLOSURE: "DRIVEWEALTH_FPSL_DISCLOSURE",
  DRIVEWEALTH_MARGIN_DISCLOSURE: "DRIVEWEALTH_MARGIN_DISCLOSURE",
} as const;

export type LegalDocumentType =
  (typeof LEGAL_DOCUMENT_TYPE)[keyof typeof LEGAL_DOCUMENT_TYPE];

export const LEGAL_DOCUMENT_CATEGORY = {
  VECTOR_CAPITAL: "VECTOR_CAPITAL",
  DRIVEWEALTH: "DRIVEWEALTH",
  RACIONAL: "RACIONAL",
} as const;

export type LegalDocumentCategory =
  (typeof LEGAL_DOCUMENT_CATEGORY)[keyof typeof LEGAL_DOCUMENT_CATEGORY];

export const LEGAL_DOCUMENTS_SIGNED_ACTION = "legal_documents_acceptance";

export const LEGAL_DOCUMENTS_QUERY_KEY = ["legal-documents"] as const;

export const LEGAL_DOCUMENT_LINKS_QUERY_KEY = [
  "legal-documents",
  "links",
] as const;

export const LEGAL_DOCUMENT_LINKS_STALE_TIME_MS = 60 * 60_000;

export const USER_CONTRACTS_QUERY_KEY = ["legal-documents", "contracts"] as const;
