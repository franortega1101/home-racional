import { createUserFlag, createUserVariantFlag } from "@/modules/feature-flags/create-feature-flag";
import { BANKING_MODE, FLAGS } from "@/modules/feature-flags/flags";

export const bankingMode = createUserVariantFlag(
  FLAGS.bankingMode,
  Object.values(BANKING_MODE),
  BANKING_MODE.HIDDEN,
);

export const breakdownStocksAccount = createUserFlag(FLAGS.breakdownStocksAccount);

export const investmentRestart = createUserFlag(FLAGS.investmentRestart);

export const investWithMoney = createUserFlag(FLAGS.investWithMoney);

export const marketOrderGuards = createUserFlag(FLAGS.marketOrderGuards);

export const proPayWithBankingCard = createUserFlag(FLAGS.proPayWithBankingCard);

export const referralsV2 = createUserFlag(FLAGS.referralsV2);

export const webAgentChat = createUserFlag(FLAGS.webAgentChat);

export const webFeedbackBanner = createUserFlag(FLAGS.webFeedbackBanner);

export const webLivePositions = createUserFlag(FLAGS.webLivePositions);

export const webPositionDetail = createUserFlag(FLAGS.webPositionDetail);

export const webVectorDocuments = createUserFlag(FLAGS.webVectorDocuments);
