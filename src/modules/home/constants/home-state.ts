export const HOME_STATE = {
  ONBOARDING_INCOMPLETE: "onboardingIncomplete",
  FIRST_INVESTMENT: "firstInvestment",
  INVESTED: "invested",
} as const;

export type HomeState = (typeof HOME_STATE)[keyof typeof HOME_STATE];

export const HOME_ERROR_COPY = {
  title: "No pudimos cargar tu inicio",
  description: "Revisa tu conexión e intenta de nuevo.",
  retry: "Reintentar",
} as const;
