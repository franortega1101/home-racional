import { BUY_SOURCES } from "@/modules/analytics";
import { CtaCard } from "@/modules/home/components/cta-card";
import { CROSS_SELLING_COPY, CROSS_SELLING_PRODUCT } from "@/modules/home/constants/cross-selling";
import { dismissCrossSelling, useCrossSellingDismissed } from "@/modules/home/store/cross-selling.store";
import { useCatalogNavigation } from "@/modules/catalog/hooks/use-catalog-navigation";
import { stockBuyAnalytics } from "@/modules/orders/utils/order-analytics";

export function StocksEmptyState() {
  const copy = CROSS_SELLING_COPY.stocksEmpty;
  const { goCatalog } = useCatalogNavigation();
  const dismissed = useCrossSellingDismissed(CROSS_SELLING_PRODUCT.STOCKS);
  if (dismissed) return null;

  return (
    <CtaCard
      title={copy.title}
      description={copy.description}
      action={copy.action}
      onAction={() => {
        stockBuyAnalytics.begin(BUY_SOURCES.HOME_STOCKS_INFO);
        goCatalog();
      }}
      secondary={{ label: copy.secondary, href: copy.helpUrl }}
      onClose={() => dismissCrossSelling(CROSS_SELLING_PRODUCT.STOCKS)}
    />
  );
}
