import { ClientOnly, Outlet } from "@tanstack/react-router";
import { Layout, Sidebar, SIDEBAR_COLLAPSIBLE, SIDEBAR_VARIANT } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { MovementDrawer } from "@/modules/movements/components/movements-list/movement-drawer";
import { PortfolioDetailContent } from "@/modules/portfolios/detail/components/portfolio-detail-content";
import { PortfolioDetailError } from "@/modules/portfolios/detail/components/portfolio-detail-error";
import { PortfolioDetailSkeleton } from "@/modules/portfolios/detail/components/portfolio-detail-skeleton";
import { PortfoliosListPanel } from "@/modules/portfolios/detail/components/portfolios-list-panel";
import { PositionsListSkeleton } from "@/modules/stocks/components/position-page/positions-list-skeleton";

export interface PortfolioDetailViewProps {
  portfolioId: string;
  created: string | undefined;
}

export function PortfolioDetailView({ portfolioId, created }: PortfolioDetailViewProps) {
  return (
    <Layout.Main>
      <div className="flex min-h-0 flex-1">
        <Sidebar collapsible={SIDEBAR_COLLAPSIBLE.NONE} variant={SIDEBAR_VARIANT.PANEL} data-selected>
          <Sidebar.Content>
            <ClientOnly fallback={<PositionsListSkeleton />}>
              <QueryBoundary fallback={<PositionsListSkeleton />}>
                <PortfoliosListPanel selectedId={portfolioId} />
              </QueryBoundary>
            </ClientOnly>
          </Sidebar.Content>
        </Sidebar>
        <section className="flex min-w-0 flex-1 flex-col">
          <Layout.Content>
            <ClientOnly fallback={<PortfolioDetailSkeleton />}>
              <QueryBoundary
                key={portfolioId}
                fallback={<PortfolioDetailSkeleton />}
                errorFallback={PortfolioDetailError}
              >
                <PortfolioDetailContent portfolioId={portfolioId} created={created} />
              </QueryBoundary>
            </ClientOnly>
          </Layout.Content>
        </section>
      </div>
      <Outlet />
      <MovementDrawer />
    </Layout.Main>
  );
}
