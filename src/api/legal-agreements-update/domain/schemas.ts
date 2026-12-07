import { z } from "zod";
import { subscriptionAgreementSchema } from "../../subscriptions/domain/schemas";
import { LEGAL_AGREEMENTS_UPDATE_VARIANT } from "../legal-agreements-update-constants";

const legalAgreementsUpdateNoticeSchema = z.object({
  id: z.string(),
  title: z.string(),
  message: z.string(),
  acceptLabel: z.string(),
  dismissLabel: z.string().nullable(),
  blocking: z.boolean(),
  successMessage: z.string(),
});

const optionalNoticeSchema = legalAgreementsUpdateNoticeSchema.nullable().catch(null);

const legalAgreementsUpdateNoticesSchema = z.object({
  purchase: optionalNoticeSchema,
  deposit: optionalNoticeSchema,
  transfer: optionalNoticeSchema,
});

export const legalAgreementsUpdateSchema = z.object({
  shouldPrompt: z.boolean(),
  variant: z.enum(LEGAL_AGREEMENTS_UPDATE_VARIANT).nullable(),
  agreement: subscriptionAgreementSchema.nullable(),
  successMessage: z.string().nullable(),
  notices: legalAgreementsUpdateNoticesSchema.default({
    purchase: null,
    deposit: null,
    transfer: null,
  }),
});
