import type { z } from "zod";
import type {
  profileSchema,
  updateHomeProductOrderInputSchema,
  userProfileSchema,
  userSettingsSchema,
} from "./schemas";

export type UserProfileResponse = z.infer<typeof userProfileSchema>;
export type ProfileResponse = z.infer<typeof profileSchema>;
export type UserSettings = z.infer<typeof userSettingsSchema>["settings"];
export type UpdateHomeProductOrderInput = z.infer<typeof updateHomeProductOrderInputSchema>;

export interface UserCore {
  firstName: string;
  initials: string;
  isPro: boolean;
  profileId: string | null;
  rut: string | null;
}

export interface UserProfile {
  firstName: string;
  initials: string;
  isPro: boolean;
  avatarUrl: string | null;
  profileId: string | null;
  rut: string | null;
}
