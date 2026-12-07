import { z } from "zod";

export const accountPersonalInfoSchema = z.object({
  names: z.string().nullish(),
  lastNames: z.string().nullish(),
  nickName: z.string().nullish(),
  nationality: z.string().nullish(),
  rut: z.string().nullish(),
  rutFormatted: z.string().nullish(),
});

export const accountPreferencesSchema = z.object({
  homeGraphPeriod: z.string().nullish(),
  showTransferInstructions: z.boolean().nullish(),
  keepHomeInCLP: z.boolean().nullish(),
  resetOnTotalWithdrawal: z.boolean().nullish(),
  resetOnTotalWithdrawalAvailable: z.boolean().nullish(),
});

export const accountFinancialDataSchema = z.object({
  bankName: z.string().nullish(),
  accountTypeName: z.string().nullish(),
  accountNumber: z.string().nullish(),
});

export const accountResponseSchema = z.object({
  user: z.object({
    personalInfo: accountPersonalInfoSchema,
    preferences: accountPreferencesSchema.nullish(),
    subscription: z.string().nullish(),
    profileId: z.string().nullish(),
    upgradeButtonText: z.string().nullish(),
    financialData: accountFinancialDataSchema.nullish(),
  }),
});

export const updatePreferencesInputSchema = z.object({
  showTransferInstructions: z.boolean().optional(),
  keepHomeInCLP: z.boolean().optional(),
  resetOnTotalWithdrawal: z.boolean().optional(),
});
