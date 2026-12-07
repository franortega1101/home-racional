import type { UserFeatures } from "../domain/types";

export function withFpsl(features: UserFeatures, enabled: boolean): UserFeatures {
  return {
    ...features,
    fpsl: features.fpsl && { ...features.fpsl, enrolled: enabled },
    dividendReinvestment:
      features.dividendReinvestment && !enabled
        ? { ...features.dividendReinvestment, enabled: false }
        : features.dividendReinvestment,
  };
}

export function withDividendReinvestment(features: UserFeatures, enabled: boolean): UserFeatures {
  return {
    ...features,
    fpsl:
      features.fpsl && enabled
        ? { ...features.fpsl, enrolled: true, agreementAccepted: true }
        : features.fpsl,
    dividendReinvestment: features.dividendReinvestment && {
      ...features.dividendReinvestment,
      enabled,
    },
  };
}
