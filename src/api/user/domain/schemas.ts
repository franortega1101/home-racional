import { z } from "zod";
import { DEFAULT_HOME_PRODUCT_ORDER, HOME_PRODUCT_ORDER_VALUES } from "../user-constants";

export const userProfileSchema = z.object({
  user: z.object({
    personalInfo: z.object({
      names: z.string(),
      lastNames: z.string().optional(),
      rut: z.string().optional(),
    }),
    subscription: z.string().optional(),
    profileId: z.string().optional(),
  }),
});

export const profileSchema = z.object({
  data: z.object({
    profileImage: z.string().optional(),
  }),
});

export const userSettingsSchema = z.object({
  settings: z.object({
    passkeyOfferDismissed: z.boolean().optional().default(false),
    homeProductOrder: z.enum(HOME_PRODUCT_ORDER_VALUES).catch(DEFAULT_HOME_PRODUCT_ORDER),
  }),
});

export const updateHomeProductOrderInputSchema = z.object({
  homeProductOrder: z.enum(HOME_PRODUCT_ORDER_VALUES),
});
