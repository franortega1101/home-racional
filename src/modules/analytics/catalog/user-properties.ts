export const USER_PROPERTIES = {
  account_stage: ["registered", "onboarded", "kyc_approved", "funded"],
  subscription_plan: ["free", "pro"],
  stocks_account_status: ["none", "open", "pending", "open_no_new_trades", "closed", "pending_closed"],
  banking_mode: ["hidden", "demo", "waitlist", "live"],
} as const satisfies Record<string, readonly string[]>;

export type UserPropertyName = keyof typeof USER_PROPERTIES;

export type UserPropertyValue<N extends UserPropertyName> = (typeof USER_PROPERTIES)[N][number];

export const USER_PROPERTY_NAMES = Object.keys(USER_PROPERTIES).filter(
  (name): name is UserPropertyName => name in USER_PROPERTIES,
);
