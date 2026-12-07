import { signedDataSchema } from "../../passkeys/domain/schemas";
import type { SignedData } from "../../passkeys/domain/types";
import { LEGAL_DOCUMENTS_SIGNED_ACTION } from "../legal-documents-constants";
import type { AcceptDocumentItem } from "./types";

export function legalAcceptanceSignedData(documents: readonly AcceptDocumentItem[]): SignedData {
  return signedDataSchema.parse({
    action: LEGAL_DOCUMENTS_SIGNED_ACTION,
    documents: documents.map(({ documentId, version }) => ({ documentId, version })),
  });
}
