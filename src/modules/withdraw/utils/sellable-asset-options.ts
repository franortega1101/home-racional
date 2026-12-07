import type { PortfolioDetail } from "@racional/api/portfolios";
import type { PortfolioAvailability } from "@racional/api/withdrawals";
import { Currency, formatCurrency } from "@racional/ui";
import { sellableAssets } from "@/modules/withdraw/utils/portfolio-breakdown";
import { assetAvailableFor } from "@/modules/withdraw/utils/validate-portfolio-amount";

export interface SellableAssetOption {
  assetId: string;
  assetName?: string;
  displayIcon?: string;
  name: string;
  availableFormatted: string;
}

export function sellableAssetOptions(
  portfolio: PortfolioDetail,
  availability: PortfolioAvailability,
): SellableAssetOption[] {
  return sellableAssets(portfolio).map((asset) => ({
    assetId: asset.assetId,
    assetName: asset.assetName,
    displayIcon: asset.displayIcon,
    name: asset.assetName ? `${asset.assetName} (${asset.assetId})` : asset.assetId,
    availableFormatted: formatCurrency(assetAvailableFor(availability, asset.assetId), Currency.CLP),
  }));
}
