import { Link } from "@tanstack/react-router";
import { Button, Card, Heading, Icon } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { CATALOG_MARKET_SLUG } from "@/modules/catalog/constants/catalog";
import { useCatalogFrom } from "@/modules/catalog/hooks/use-catalog-navigation";
import { webLivePositions } from "@/modules/feature-flags/gates";
import { STOCKS_COPY, STOCKS_PRICES, STOCKS_VISIBLE_LIMIT } from "@/modules/stocks/constants/stocks";
import { StocksTableContent } from "./stocks-table-content";
import { StocksTableError } from "./stocks-table-error";
import { StocksTableSkeleton } from "./stocks-table-skeleton";

export function StocksTable() {
  const from = useCatalogFrom();
  const live = webLivePositions.useIsEnabled();
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <Heading as="h3">
          <Link to="/positions" className="transition-opacity hover:opacity-70">
            {STOCKS_COPY.title}
          </Link>
        </Heading>
        <Button
            variant="secondary"
            size="small"
            render={
              <Link to="/stocks/$market" params={{ market: CATALOG_MARKET_SLUG.US }} search={{ from }} />
            }
          >
            <Icon name="plus" size="sm" />
            {STOCKS_COPY.buy}
          </Button>
      </div>
      <QueryBoundary fallback={<StocksTableSkeleton />} errorFallback={StocksTableError}>
        <StocksTableContent
          prices={live ? STOCKS_PRICES.LIVE : STOCKS_PRICES.LOADED}
          limit={STOCKS_VISIBLE_LIMIT}
          assetPath="/positions/$assetId"
        />
      </QueryBoundary>
    </Card>
  );
}
