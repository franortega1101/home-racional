import { MIN_TRANSFER_CLP, SELL_OPTION, type SellOption } from "@racional/api/transfers";
import { AMOUNT_COPY } from "@/modules/transfer/constants/transfer";
import { outflowRules, type OutflowRules } from "@/modules/withdraw/utils/validate-portfolio-amount";

export function transferAmountRules(available: number, sellOption: SellOption): OutflowRules {
  return outflowRules({
    available,
    minimum: MIN_TRANSFER_CLP,
    fixedMinimum: sellOption === SELL_OPTION.CASH_EXCESS,
    copy: { minError: AMOUNT_COPY.minError, exceedsError: AMOUNT_COPY.insufficientError },
  });
}
