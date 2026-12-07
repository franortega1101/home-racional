import { QueryBoundary } from "@/lib/query-boundary";
import { WalletBalanceContent } from "./wallet-balance-content";
import { WalletBalanceError } from "./wallet-balance-error";
import { WalletBalanceSkeleton } from "./wallet-balance-skeleton";

export function WalletBalance() {
  return (
    <QueryBoundary
      fallback={<WalletBalanceSkeleton />}
      errorFallback={WalletBalanceError}
    >
      <WalletBalanceContent />
    </QueryBoundary>
  );
}
