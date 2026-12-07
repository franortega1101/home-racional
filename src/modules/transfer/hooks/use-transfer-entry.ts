import { useNavigate } from "@tanstack/react-router";
import { useFlowFrom } from "@/hooks/use-flow-from";
import {
  TRANSFER_EXIT_PATH,
  TRANSFER_PATH,
  type TransferSearch,
} from "@/modules/transfer/constants/transfer";
import { useLegalAgreementsNotice } from "@/modules/legal-agreements-update/hooks/use-legal-agreements-notice";

export function useTransferEntry() {
  const navigate = useNavigate();
  const { from } = useFlowFrom(TRANSFER_PATH, TRANSFER_EXIT_PATH);
  const transferNotice = useLegalAgreementsNotice("transfer");

  return (target: Omit<TransferSearch, "from"> = {}) =>
    transferNotice.run(() => navigate({ to: TRANSFER_PATH, search: { ...target, from } }));
}
