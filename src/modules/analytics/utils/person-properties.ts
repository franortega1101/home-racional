import type { User } from "firebase/auth";
import type { CaptureProperties } from "@racional/integrations/posthog";
import { ANALYTICS_PLATFORM, CURRENT_ENVIRONMENT } from "@/modules/analytics/constants/analytics";
import {
  DARK_MODE_CLASS,
  THEME,
  THEME_PREFERENCE,
  THEME_STORAGE_KEY,
} from "@/modules/theme/constants/theme-constants";

export function buildPersonProperties(user: User): CaptureProperties {
  return {
    email: user.email,
    firebase_uid: user.uid,
    environment: CURRENT_ENVIRONMENT,
    platform: ANALYTICS_PLATFORM,
    locale: navigator.language,
    theme_preference: window.localStorage.getItem(THEME_STORAGE_KEY) ?? THEME_PREFERENCE.SYSTEM,
    color_scheme: document.documentElement.classList.contains(DARK_MODE_CLASS)
      ? THEME.DARK
      : THEME.LIGHT,
  };
}
