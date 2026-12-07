export const FLAG_SCOPE = {
  USER: "user",
} as const;

type FlagScope = (typeof FLAG_SCOPE)[keyof typeof FLAG_SCOPE];

export interface FlagDefinition {
  key: string;
  scope: FlagScope;
}

export const FLAGS = {
  bankingMode: { key: "banking-mode", scope: FLAG_SCOPE.USER },
  breakdownStocksAccount: { key: "breakdown-stocks-account", scope: FLAG_SCOPE.USER },
  investmentRestart: { key: "investment-restart", scope: FLAG_SCOPE.USER },
  investWithMoney: { key: "invest-with-money", scope: FLAG_SCOPE.USER },
  marketOrderGuards: { key: "market-order-guards", scope: FLAG_SCOPE.USER },
  proPayWithBankingCard: { key: "pro-pay-with-banking-card", scope: FLAG_SCOPE.USER },
  referralsV2: { key: "referrals-v2", scope: FLAG_SCOPE.USER },
  webAgentChat: { key: "web-agent-chat", scope: FLAG_SCOPE.USER },
  webFeedbackBanner: { key: "web-feedback-banner", scope: FLAG_SCOPE.USER },
  webLivePositions: { key: "web-live-positions", scope: FLAG_SCOPE.USER },
  webPositionDetail: { key: "web-position-detail", scope: FLAG_SCOPE.USER },
  webVectorDocuments: { key: "vector-documents", scope: FLAG_SCOPE.USER },
} as const satisfies Record<string, FlagDefinition>;

export const BANKING_MODE = {
  HIDDEN: "hidden",
  DEMO: "demo",
  WAITLIST: "waitlist",
  LIVE: "live",
} as const;

export const FLAGS_RELOAD_TIMEOUT_MS = 8_000;
