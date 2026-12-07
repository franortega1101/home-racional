import type { z } from "zod";
import type {
  dividendReinvestmentFeatureSchema,
  extendedHoursFeatureSchema,
  updateCashReinvestmentInputSchema,
  updateDividendReinvestmentInputSchema,
  updateExtendedHoursInputSchema,
  updateFpslInputSchema,
  userFeaturesSchema,
} from "./schemas";

export type ExtendedHoursFeature = z.infer<typeof extendedHoursFeatureSchema>;

export type DividendReinvestmentFeature = z.infer<typeof dividendReinvestmentFeatureSchema>;

export type UserFeatures = z.infer<typeof userFeaturesSchema>;

export type UpdateExtendedHoursInput = z.infer<typeof updateExtendedHoursInputSchema>;

export type UpdateFpslInput = z.infer<typeof updateFpslInputSchema>;

export type UpdateCashReinvestmentInput = z.infer<typeof updateCashReinvestmentInputSchema>;

export type UpdateDividendReinvestmentInput = z.infer<typeof updateDividendReinvestmentInputSchema>;
