import { useNavigate } from "@tanstack/react-router";
import { useFlowFrom } from "@/hooks/use-flow-from";
import { depositSourceForPath, type DepositSource } from "@/modules/analytics";
import {
  DEPOSIT_EXIT_PATH,
  DEPOSIT_PATH,
  type DepositSearch,
} from "@/modules/deposit/constants/deposit";
import { depositAccountType, depositAnalytics } from "@/modules/deposit/utils/deposit-analytics";
import { useLegalAgreementsNotice } from "@/modules/legal-agreements-update/hooks/use-legal-agreements-notice";

export function useDepositEntry(source?: DepositSource) {
  const navigate = useNavigate();
  const { pathname, from } = useFlowFrom(DEPOSIT_PATH, DEPOSIT_EXIT_PATH);
  const depositNotice = useLegalAgreementsNotice("deposit");

  return (target: Omit<DepositSearch, "from"> = {}, exitTo = from) =>
    depositNotice.run(() => {
      const entrySource = source ?? depositSourceForPath(pathname);
      depositAnalytics.begin(entrySource, depositAccountType(target));
      return navigate({ to: DEPOSIT_PATH, search: { ...target, from: exitTo } });
    });
}
