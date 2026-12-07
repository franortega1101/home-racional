import { useLocation, useNavigate } from "@tanstack/react-router";
import type { MovementType } from "@racional/api/movements";
import { DISTRIBUTE_PATH } from "@/modules/distribute/constants/distribute";
import { digitsOnly, parseAmount } from "@/modules/withdraw/utils/amount-input";
import { useLegalAgreementsNotice } from "@/modules/legal-agreements-update/hooks/use-legal-agreements-notice";

export function useRedistributeDeposit(movementType: MovementType) {
  const navigate = useNavigate();
  const from = useLocation({ select: (location) => location.href });
  const { run: requestNotice } = useLegalAgreementsNotice("purchase");

  return (movementId: string, amountFormatted: string) =>
    requestNotice(() =>
      navigate({
        to: DISTRIBUTE_PATH,
        search: {
          depositId: movementId,
          amount: parseAmount(digitsOnly(amountFormatted)),
          type: movementType,
          from,
        },
      }),
    );
}
