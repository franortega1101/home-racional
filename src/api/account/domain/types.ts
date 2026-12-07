import type { z } from "zod";
import type {
  accountFinancialDataSchema,
  accountPersonalInfoSchema,
  accountPreferencesSchema,
  accountResponseSchema,
  updatePreferencesInputSchema,
} from "./schemas";

export type AccountInfo = z.infer<typeof accountResponseSchema>["user"];
export type AccountPersonalInfo = z.infer<typeof accountPersonalInfoSchema>;
export type AccountPreferences = z.infer<typeof accountPreferencesSchema>;
export type AccountFinancialData = z.infer<typeof accountFinancialDataSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesInputSchema>;
