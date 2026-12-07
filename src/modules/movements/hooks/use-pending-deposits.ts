import type { RecentMovement } from "@racional/api/movements";
import { formatCurrency } from "@racional/ui";
import { useDistributeDeposit } from "@/modules/movements/hooks/use-distribute-deposit";

export function usePendingDeposits(movements: RecentMovement[]) {
  const distribute = useDistributeDeposit();

  return {
    deposits: movements
      .filter((movement) => movement.distribution === "pending")
      .map((movement) => ({
        id: movement.id,
        isPrize: movement.isPrize,
        amountFormatted: formatCurrency(movement.amount, movement.currency),
        distribute: () => distribute(movement),
      })),
  };
}
