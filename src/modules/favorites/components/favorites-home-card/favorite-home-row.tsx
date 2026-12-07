import { marketForCurrency } from "@racional/api/unified-search";
import { Link } from "@tanstack/react-router";
import { AssetLogo, GrowthBadge, Sparkline, Text, toCurrency } from "@racional/ui";
import type { FavoriteCard } from "@racional/api/favorites";
import { formatQuotePrice } from "@/modules/assets/utils/market-format";
import { hasPriceData } from "@/modules/favorites/utils/favorite-price";
import { formatFavoritePercent } from "@/modules/favorites/utils/format-favorite";

export function FavoriteHomeRow({ favorite }: { favorite: FavoriteCard }) {
  const isPositive = favorite.performance.percentage >= 0;
  const sparklineData = favorite.chart.map((point) => point.amount);

  return (
    <Link
      to="/assets/$assetId"
      params={{ assetId: favorite.assetId }}
      search={{ market: marketForCurrency(favorite.currency) }}
      className="-mx-2 flex h-16 items-center gap-3 rounded-lg px-2 hover:bg-background-secondary"
    >
      <AssetLogo assetId={favorite.assetId} src={favorite.displayIcon} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Text as="span" size="small" overflow="truncate">
          {favorite.assetId}
        </Text>
        <Text as="span" size="xsmall" variant="tertiary" overflow="truncate">
          {favorite.assetName}
        </Text>
      </div>
      <Sparkline
        data={sparklineData}
        trend={isPositive ? "positive" : "negative"}
        width={64}
        height={24}
      />
      {hasPriceData(favorite) && (
        <div className="flex shrink-0 flex-col items-end gap-1">
          <Text as="span" size="small">
            {formatQuotePrice(favorite.price, toCurrency(favorite.currency))}
          </Text>
          <GrowthBadge
            direction={isPositive ? "up" : "down"}
            size="small"
            value={formatFavoritePercent(favorite.performance.percentage)}
          />
        </div>
      )}
    </Link>
  );
}
