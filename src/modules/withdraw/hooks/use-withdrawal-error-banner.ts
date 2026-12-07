import { useLocation, useNavigate } from "@tanstack/react-router";
import {
  WITHDRAWAL_ERROR_SCREEN,
  useDismissWithdrawalError,
  useWithdrawalErrorStatus,
  type WithdrawalErrorScreen,
} from "@racional/api/withdrawals";
import { WITHDRAW_PATH, WITHDRAW_VIEW } from "@/modules/withdraw/constants/withdraw";

export function useWithdrawalErrorBanner(screen: WithdrawalErrorScreen) {
  const { data } = useWithdrawalErrorStatus();
  const dismissal = useDismissWithdrawalError();
  const navigate = useNavigate();
  const from = useLocation({ select: (current) => current.href });
  const visible = screen === WITHDRAWAL_ERROR_SCREEN.HOME ? data.showInHome : data.showInMovements;

  return {
    banner: visible ? { title: data.title, description: data.description } : null,
    goUpdateBankData: () =>
      navigate({ to: WITHDRAW_PATH, search: { view: WITHDRAW_VIEW.BANK, from } }),
    dismiss: () => dismissal.mutate([screen]),
  };
}
