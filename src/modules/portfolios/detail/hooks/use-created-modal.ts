import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { DEPOSIT_SOURCES } from "@/modules/analytics";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { PORTFOLIO_CREATED_SEARCH } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { portfolioDetailPath } from "@/modules/portfolios/detail/utils/portfolio-detail-path";

const MODAL_STATE = { OPEN: "open", CLOSED: "closed" } as const;

export type CreatedModalState = (typeof MODAL_STATE)[keyof typeof MODAL_STATE];

export function useCreatedModal(portfolioId: string, created: string | undefined) {
  const navigate = useNavigate();
  const goToDeposit = useDepositEntry(DEPOSIT_SOURCES.PORTFOLIO_CREATED);
  const [dismissed, setDismissed] = useState(false);
  const state: CreatedModalState =
    created === PORTFOLIO_CREATED_SEARCH && !dismissed ? MODAL_STATE.OPEN : MODAL_STATE.CLOSED;

  const dismiss = () => {
    setDismissed(true);
    return navigate({
      to: "/portfolios/$portfolioId",
      params: { portfolioId },
      search: {},
      replace: true,
    });
  };

  return {
    state,
    close: () => void dismiss(),
    deposit: () =>
      void dismiss().then(() => goToDeposit({ portfolioId }, portfolioDetailPath(portfolioId))),
  };
}
