import type { z } from "zod";
import type { legalAgreementsUpdateSchema } from "./schemas";

export type LegalAgreementsUpdate = z.infer<typeof legalAgreementsUpdateSchema>;
export type LegalAgreementsUpdateNotices = LegalAgreementsUpdate["notices"];
export type LegalAgreementsUpdateNotice = NonNullable<LegalAgreementsUpdateNotices["purchase"]>;
