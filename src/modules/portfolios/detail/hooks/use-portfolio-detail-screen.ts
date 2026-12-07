import { usePortfolioDetail } from "@racional/api/portfolios";
import { useCreatedModal } from "@/modules/portfolios/detail/hooks/use-created-modal";
import { usePortfolioMenu } from "@/modules/portfolios/detail/hooks/use-portfolio-menu";
import { usePortfolioOperations } from "@/modules/portfolios/operations/hooks/use-portfolio-operations";

export function usePortfolioDetailScreen(portfolioId: string, created: string | undefined) {
  const { data: portfolio } = usePortfolioDetail(portfolioId);
  const createdModal = useCreatedModal(portfolioId, created);
  const menu = usePortfolioMenu(portfolio);
  const operations = usePortfolioOperations();
  return { portfolio, createdModal, menu, operations };
}
