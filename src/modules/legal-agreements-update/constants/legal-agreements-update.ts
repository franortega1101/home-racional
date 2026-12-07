import { z } from "zod";
import type { LegalAgreementsNoticeCreativeName } from "@/modules/analytics";

export const LEGAL_AGREEMENTS_UPDATE_APP_ROUTE = "/(subscription)/legal-agreements-update";

export const LEGAL_AGREEMENTS_UPDATE_LINK_SEGMENT = "legal-agreements-update";

export const LEGAL_AGREEMENTS_REVIEW_SEARCH = { terms: "review" } as const;

export const LEGAL_AGREEMENTS_REVIEW_PATH = `/home?terms=${LEGAL_AGREEMENTS_REVIEW_SEARCH.terms}`;

export const legalAgreementsReviewSearchSchema = z.object({
  terms: z.literal(LEGAL_AGREEMENTS_REVIEW_SEARCH.terms).optional().catch(undefined),
});

export const LEGAL_AGREEMENTS_NOTICE_TIMEOUT_MS = 4000;

export const LEGAL_AGREEMENTS_UPDATE_COPY = {
  close: "Cerrar",
} as const;

export const LEGAL_AGREEMENTS_NOTICE_CREATIVE_NAMES = [
  "terms_notice",
  "purchase_blocked",
  "deposit_as_cash",
] as const satisfies readonly LegalAgreementsNoticeCreativeName[];
