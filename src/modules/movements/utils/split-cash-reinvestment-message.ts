import { CASH_REINVESTMENT_NOTICE_TOKEN } from "@/modules/movements/constants/movements";

interface CashReinvestmentMessageSegments {
  before: string;
  token: string;
  after: string;
}

export function splitCashReinvestmentMessage(message: string): CashReinvestmentMessageSegments {
  const tokenIndex = message.indexOf(CASH_REINVESTMENT_NOTICE_TOKEN);
  if (tokenIndex === -1) return { before: message, token: "", after: "" };
  return {
    before: message.slice(0, tokenIndex),
    token: CASH_REINVESTMENT_NOTICE_TOKEN,
    after: message.slice(tokenIndex + CASH_REINVESTMENT_NOTICE_TOKEN.length),
  };
}
