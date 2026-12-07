import { z } from "zod";

export const extendedHoursFeatureSchema = z.object({
  enabled: z.boolean(),
  agreementAccepted: z.boolean(),
});

const dividendReinvestmentBoostStepSchema = z.object({
  title: z.string(),
  description: z.string(),
  highlights: z.array(z.string()),
  noticeTitle: z.string(),
  noticeBody: z.string(),
  termsNotice: z.string().nullable(),
  confirmLabel: z.string(),
  learnMoreLabel: z.string(),
  learnMoreUrl: z.string(),
});

export const dividendReinvestmentFeatureSchema = z.object({
  enabled: z.boolean(),
  content: z.object({
    title: z.string(),
    description: z.string(),
    badge: z.string(),
    learnMoreUrl: z.string(),
    disabledToast: z.string(),
  }),
  activation: z
    .object({
      title: z.string(),
      description: z.string(),
      boostNote: z.string(),
      termsNotice: z.string().nullable(),
      confirmLabel: z.string(),
      dismissLabel: z.string(),
      successToast: z.string(),
      boostStep: dividendReinvestmentBoostStepSchema.nullable(),
    })
    .nullable(),
});

export const userFeaturesSchema = z.object({
  extendedHours: extendedHoursFeatureSchema,
  fpsl: z
    .object({ enrolled: z.boolean(), agreementAccepted: z.boolean() })
    .optional(),
  cashReinvestment: z.object({ enabled: z.boolean() }).optional(),
  dividendReinvestment: dividendReinvestmentFeatureSchema.optional(),
});

export const updateExtendedHoursInputSchema = z.object({
  enabled: z.boolean(),
});

export const updateFpslInputSchema = z.object({
  enabled: z.boolean(),
});

export const updateCashReinvestmentInputSchema = z.object({
  enabled: z.boolean(),
});

export const updateDividendReinvestmentInputSchema = z.object({
  enabled: z.boolean(),
});
