import { useState } from "react";
import {
  WITHDRAWAL_SCOPE,
  withdrawalScopeFor,
  type WithdrawalScope,
} from "@racional/api/withdrawals";

export function useTotalSelection(initialScope?: WithdrawalScope) {
  const [selected, setSelected] = useState(initialScope === WITHDRAWAL_SCOPE.TOTAL);

  return {
    scope: withdrawalScopeFor(selected),
    select: () => setSelected(true),
    clear: () => setSelected(false),
  };
}
