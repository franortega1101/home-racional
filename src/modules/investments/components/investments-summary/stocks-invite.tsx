import { useUserStatus } from "@racional/api/user-status";
import { BUY_SOURCES } from "@/modules/analytics";
import { useCatalogNavigation } from "@/modules/catalog/hooks/use-catalog-navigation";
import { PerformanceChartEmpty } from "@/modules/charts/components/performance-panel/performance-chart-empty";
import { CROSS_SELLING_COPY } from "@/modules/home/constants/cross-selling";
import { CHART_EMPTY_REASON } from "@/modules/investments/constants/investment-views";
import { stockBuyAnalytics } from "@/modules/orders/utils/order-analytics";
import { ProductInvite } from "./product-invite";

export function StocksInvite() {
  const { goCatalog } = useCatalogNavigation();
  const { data: status } = useUserStatus();
  const copy = CROSS_SELLING_COPY.stocksEmpty;

  if (status.drivewealthAccess === false) {
    return <PerformanceChartEmpty reason={CHART_EMPTY_REASON.NO_INVESTMENTS} />;
  }

  return (
    <ProductInvite
      icon="trendingUp"
      title={copy.title}
      description={copy.description}
      action={copy.action}
      onAction={() => {
        stockBuyAnalytics.begin(BUY_SOURCES.HOME_STOCKS_INFO);
        goCatalog();
      }}
      help={{ label: copy.secondary, href: copy.helpUrl }}
    />
  );
}
