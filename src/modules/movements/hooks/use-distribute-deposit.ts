import { useCallback } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import type { RecentMovement } from "@racional/api/movements";
import { DISTRIBUTE_PATH } from "@/modules/distribute/constants/distribute";
import { useLegalAgreementsNotice } from "@/modules/legal-agreements-update/hooks/use-legal-agreements-notice";

export function useDistributeDeposit() {
  const navigate = useNavigate();
  const from = useLocation({ select: (location) => location.href });
  const { run: requestNotice } = useLegalAgreementsNotice("purchase");

  return useCallback(
    (movement: RecentMovement) =>
      requestNotice(() =>
        navigate({
          to: DISTRIBUTE_PATH,
          search: { depositId: movement.id, amount: movement.amount, type: movement.type, from },
        }),
      ),
    [navigate, from, requestNotice],
  );
}
