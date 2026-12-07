import { SELL_OPTION, type SellOption } from "@racional/api/transfers";
import type { PortfolioAvailability } from "@racional/api/withdrawals";
import { assetAvailableFor } from "@/modules/withdraw/utils/validate-portfolio-amount";

export function transferAvailableFor(
  availability: PortfolioAvailability,
  sellOption: SellOption,
  assetId: string | undefined,
): number {
  switch (sellOption) {
    case SELL_OPTION.ONE_ASSET:
      return assetAvailableFor(availability, assetId);
    case SELL_OPTION.CASH_EXCESS:
      return availability.availableCashExcess;
    default:
      return availability.availableForTransfer ?? availability.availableForWithdrawal;
  }
}

