import type { PortfolioDetail } from "@racional/api/portfolios";
import { EditGoalModal } from "@/modules/portfolios/detail/components/edit-goal-modal";
import { EditNameModal } from "@/modules/portfolios/detail/components/edit-name-modal";
import { GoalSummaryModal } from "@/modules/portfolios/detail/components/goal-summary-modal";
import { RemovalModal } from "@/modules/portfolios/detail/components/removal-modal";
import {
  EDIT_GOAL_FEEDBACK,
  EDIT_NAME_FEEDBACK,
  PORTFOLIO_DETAIL_COPY,
  PORTFOLIO_MENU_OPTION,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import type { usePortfolioMenu } from "@/modules/portfolios/detail/hooks/use-portfolio-menu";

export interface PortfolioMenuModalsProps {
  portfolio: PortfolioDetail;
  menu: ReturnType<typeof usePortfolioMenu>;
}

export function PortfolioMenuModals({ portfolio, menu }: PortfolioMenuModalsProps) {
  const saving = menu.isSaving ? "loading" : "idle";

  switch (menu.open) {
    case PORTFOLIO_MENU_OPTION.EDIT_NAME:
      return (
        <EditNameModal
          state="open"
          initialName={portfolio.portfolioName ?? PORTFOLIO_DETAIL_COPY.fallbackName}
          saving={saving}
          error={menu.error}
          onClose={menu.close}
          onSave={(portfolioName) => menu.save({ portfolioName }, EDIT_NAME_FEEDBACK)}
        />
      );
    case PORTFOLIO_MENU_OPTION.EDIT_GOAL:
    case PORTFOLIO_MENU_OPTION.CREATE_GOAL:
      return (
        <EditGoalModal
          state="open"
          initialGoal={portfolio.goalAmount ?? null}
          currentValue={portfolio.totalAmount}
          totalAmountFormatted={portfolio.totalAmountFormatted}
          saving={saving}
          error={menu.error}
          onClose={menu.close}
          onSave={(goalAmount) => menu.save({ goalAmount }, EDIT_GOAL_FEEDBACK)}
        />
      );
    case PORTFOLIO_MENU_OPTION.GOAL_SUMMARY:
      return (
        <GoalSummaryModal
          portfolio={portfolio}
          state="open"
          onClose={menu.close}
          onEditGoal={() => menu.select(PORTFOLIO_MENU_OPTION.EDIT_GOAL)}
        />
      );
    case PORTFOLIO_MENU_OPTION.ARCHIVE:
    case PORTFOLIO_MENU_OPTION.DELETE:
      return (
        <RemovalModal
          variant={menu.open}
          state="open"
          saving={saving}
          error={menu.error}
          onClose={menu.close}
          onConfirm={menu.confirmRemoval}
        />
      );
    default:
      return null;
  }
}
