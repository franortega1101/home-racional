import { Link } from "@tanstack/react-router";
import type { MovementEstimatedAsset } from "@racional/api/movements";
import { SEARCH_MARKET } from "@racional/api/unified-search";
import { AssetLogo, RowButton, Text } from "@racional/ui";
import { assetLinkSearch } from "@/modules/assets/utils/asset-link";
import {
  ASSET_LOGO_BASE_URL,
  MOVEMENT_PORTFOLIO_COPY,
} from "@/modules/movements/constants/movements";

interface MovementEstimatedAssetRowProps {
  asset: MovementEstimatedAsset;
}

export function MovementEstimatedAssetRow({ asset }: MovementEstimatedAssetRowProps) {
  const caption = asset.sharePriceFormatted
    ? `${asset.assetId}${MOVEMENT_PORTFOLIO_COPY.sharePriceSeparator}${asset.sharePriceFormatted}`
    : asset.assetId;
  return (
    <RowButton
      variant="plain"
      render={
        <Link
          to="/assets/$assetId"
          params={{ assetId: asset.assetId }}
          search={assetLinkSearch(SEARCH_MARKET.CL)}
        />
      }
    >
      <AssetLogo
        assetId={asset.assetId}
        src={asset.displayIcon ?? `${ASSET_LOGO_BASE_URL}/${asset.assetId}.png`}
        size="md"
      />
      <span className="flex min-w-0 flex-1 flex-col">
        <Text as="span" size="small" overflow="truncate">
          {asset.assetName || asset.assetId}
        </Text>
        <Text as="span" size="xsmall" variant="secondary">
          {caption}
        </Text>
      </span>
      <span className="flex shrink-0 flex-col items-end text-right">
        <Text as="span" size="small">
          {asset.amount}
        </Text>
        {asset.sharesLabel ? (
          <Text as="span" size="xsmall" variant="secondary">
            {asset.sharesLabel}
          </Text>
        ) : null}
      </span>
    </RowButton>
  );
}
