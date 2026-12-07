import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  portfolioDetailQueryOptions,
  useArchivePortfolio,
  useDeletePortfolio,
  useUpdatePortfolio,
  type PortfolioDetail,
  type UpdatePortfolioInput,
} from "@racional/api/portfolios";
import { track } from "@/modules/analytics";
import { apiErrorMessage } from "@/modules/errors/utils/api-error-message";
import {
  ARCHIVE_FEEDBACK,
  DELETE_FEEDBACK,
  PORTFOLIO_MENU_OPTION,
  type MutationFeedback,
  type PortfolioMenuOption,
} from "@/modules/portfolios/detail/constants/portfolio-detail";
import { TOAST_TONE } from "@/modules/toast/constants/toast";
import { showToast } from "@/modules/toast/store/toast.store";
import { portfolioAnalytics } from "@/modules/portfolios/utils/portfolio-analytics";

export function usePortfolioMenu(portfolio: PortfolioDetail) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState<PortfolioMenuOption>(PORTFOLIO_MENU_OPTION.IDLE);
  const [error, setError] = useState<string | null>(null);
  const update = useUpdatePortfolio();
  const archive = useArchivePortfolio();
  const remove = useDeletePortfolio();

  function select(option: PortfolioMenuOption): void {
    if (option === PORTFOLIO_MENU_OPTION.EDIT_STRATEGY) {
      void navigate({ to: "/portfolios/$portfolioId/strategy", params: { portfolioId: portfolio.id } });
      return;
    }
    setOpen(option);
  }

  function openGoal(): void {
    setOpen(portfolio.goalAmount ? PORTFOLIO_MENU_OPTION.GOAL_SUMMARY : PORTFOLIO_MENU_OPTION.EDIT_GOAL);
  }

  function close(): void {
    setOpen(PORTFOLIO_MENU_OPTION.IDLE);
    setError(null);
  }

  function fail(feedback: MutationFeedback) {
    return (cause: Error) => setError(apiErrorMessage(cause, feedback.byCode, feedback.fallback));
  }

  function save(changes: Omit<UpdatePortfolioInput, "portfolioId">, feedback: MutationFeedback): void {
    setError(null);
    const field = changes.goalAmount === undefined ? "name" : "goal";
    update.mutate(
      { portfolioId: portfolio.id, ...changes },
      {
        onSuccess: () => {
          portfolioAnalytics.editComplete(portfolio.id, field);
          close();
          showToast({ title: feedback.success, tone: TOAST_TONE.POSITIVE });
        },
        onError: (cause: Error) => {
          portfolioAnalytics.editFail(portfolio.id, field);
          fail(feedback)(cause);
        },
      },
    );
  }

  function confirmRemoval(): void {
    if (open !== PORTFOLIO_MENU_OPTION.ARCHIVE && open !== PORTFOLIO_MENU_OPTION.DELETE) return;
    const removal =
      open === PORTFOLIO_MENU_OPTION.ARCHIVE
        ? { mutation: archive, feedback: ARCHIVE_FEEDBACK }
        : { mutation: remove, feedback: DELETE_FEEDBACK };
    setError(null);
    const isArchive = open === PORTFOLIO_MENU_OPTION.ARCHIVE;
    removal.mutation.mutate(portfolio.id, {
      onSuccess: async () => {
        track(isArchive ? "portfolio_archive_complete" : "portfolio_delete_complete", {
          portfolio_id: portfolio.id,
        });
        showToast({ title: removal.feedback.success, tone: TOAST_TONE.POSITIVE });
        await navigate({ to: "/home" });
        queryClient.removeQueries({ queryKey: portfolioDetailQueryOptions(portfolio.id).queryKey });
      },
      onError: (cause: Error) => {
        track(isArchive ? "portfolio_archive_fail" : "portfolio_delete_fail", {
          portfolio_id: portfolio.id,
          error_code: "unknown",
        });
        fail(removal.feedback)(cause);
      },
    });
  }

  return {
    open,
    select,
    openGoal,
    close,
    save,
    confirmRemoval,
    error,
    isSaving: update.isPending || archive.isPending || remove.isPending,
  };
}
