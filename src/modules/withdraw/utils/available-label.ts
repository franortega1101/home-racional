import { Currency, formatCurrency } from "@racional/ui";
import { PORTFOLIO_AMOUNT_COPY } from "@/modules/withdraw/constants/withdraw";

export function availableLabel(available: number, assetId: string | undefined): string {
  const availableFormatted = formatCurrency(available, Currency.CLP);
  return assetId
    ? PORTFOLIO_AMOUNT_COPY.availableIn(availableFormatted, assetId)
    : PORTFOLIO_AMOUNT_COPY.available(availableFormatted);
}
