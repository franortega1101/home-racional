import { Fragment } from "react";
import { INVESTMENT_VIEW } from "@racional/api/investments";
import { cn, Layout } from "@racional/ui";
import { PAGE_WIDTH_CLASS } from "@/lib/page-width";
import { FavoritesHomeCard } from "@/modules/favorites/components/favorites-home-card/favorites-home-card";
import { HomeAlerts } from "@/modules/home/components/home-alerts";
import { PortfoliosCrossSell } from "@/modules/home/components/portfolios-cross-sell";
import { StocksEmptyState } from "@/modules/home/components/stocks-empty-state";
import { PromoBanners } from "@/modules/banners/components/promo-banners";
import { useHomeSections } from "@/modules/home/states/invested/hooks/use-home-sections";
import { usePortfoliosFirst } from "@/modules/home/states/invested/hooks/use-portfolios-first";
import { InvestmentsSummary } from "@/modules/investments/components/investments-summary/investments-summary";
import { SummaryOverview } from "@/modules/investments/components/summary-overview/summary-overview";
import { DepositBanner } from "@/modules/movements/components/deposit-banner/deposit-banner";
import { InProgressMovements } from "@/modules/movements/components/in-progress-movements/in-progress-movements";
import { RecentMovements } from "@/modules/movements/components/recent-movements/recent-movements";
import { PortfoliosTable } from "@/modules/portfolios/components/portfolios-table/portfolios-table";
import { StocksTable } from "@/modules/stocks/components/stocks-table/stocks-table";
import { WalletHome } from "@/modules/wallet/components/wallet-home/wallet-home";

export function InvestedHome() {
  const sections = useHomeSections();
  const portfoliosFirst = usePortfoliosFirst();
  const stocksSection = sections.stocks && <StocksTable key={INVESTMENT_VIEW.STOCKS} />;
  const portfoliosSection = sections.portfolios && (
    <Fragment key={INVESTMENT_VIEW.PORTFOLIOS}>
      <PortfoliosTable />
      <PromoBanners />
    </Fragment>
  );

  return (
    <Layout.Main>
      <Layout.Content>
        <div className={PAGE_WIDTH_CLASS.container}>
          <div className={cn(PAGE_WIDTH_CLASS.widthWide, "flex flex-col gap-6 pt-6")}>
            <HomeAlerts />
            <DepositBanner />
            <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <InvestmentsSummary />
              <div className="flex flex-col gap-6 md:max-lg:grid md:max-lg:auto-cols-fr md:max-lg:grid-flow-col">
                {sections.wallet && <WalletHome />}
                <SummaryOverview />
              </div>
            </div>
            {sections.inProgress && <InProgressMovements />}
            {sections.portfoliosLast ? stocksSection : null}
            {!sections.portfoliosLast && (portfoliosFirst ? [portfoliosSection, stocksSection] : [stocksSection, portfoliosSection])}
            <div className="grid gap-6 lg:grid-cols-2">
              <RecentMovements />
              <FavoritesHomeCard />
            </div>
            {sections.portfoliosLast ? <PortfoliosCrossSell /> : null}
            {sections.portfoliosLast ? <PromoBanners /> : null}
            {sections.stocksEmpty ? <StocksEmptyState /> : null}
          </div>
        </div>
      </Layout.Content>
    </Layout.Main>
  );
}
