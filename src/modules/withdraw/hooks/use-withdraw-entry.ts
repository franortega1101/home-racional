import { useNavigate } from "@tanstack/react-router";
import { useFlowFrom } from "@/hooks/use-flow-from";
import {
  WITHDRAW_EXIT_PATH,
  WITHDRAW_PATH,
  type WithdrawSearch,
} from "@/modules/withdraw/constants/withdraw";

export function useWithdrawEntry() {
  const navigate = useNavigate();
  const { from } = useFlowFrom(WITHDRAW_PATH, WITHDRAW_EXIT_PATH);

  return (target: Omit<WithdrawSearch, "from"> = {}) =>
    navigate({ to: WITHDRAW_PATH, search: { ...target, from } });
}
