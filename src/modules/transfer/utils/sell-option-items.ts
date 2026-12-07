import { SELL_OPTION, SELL_OPTION_VALUES, type SellOption } from "@racional/api/transfers";
import type { PortfolioAvailability } from "@racional/api/withdrawals";
import { SELL_OPTION_COPY } from "@/modules/transfer/constants/transfer";

export interface SellOptionItem {
  value: SellOption;
  title: string;
  subtitle: string;
}

export function sellOptionItems(availability: PortfolioAvailability, assetCount: number): SellOptionItem[] {
  return SELL_OPTION_VALUES.filter(
    (value) => value !== SELL_OPTION.CASH_EXCESS || availability.availableCashExcess > 0,
  ).map((value) => ({
    value,
    title: SELL_OPTION_COPY[value].title,
    subtitle: SELL_OPTION_COPY[value].subtitle(assetCount),
  }));
}
