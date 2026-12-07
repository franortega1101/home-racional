import type { WithdrawalErrorScreen } from "@racional/api/withdrawals";
import { QueryBoundary } from "@/lib/query-boundary";
import { EmptyFallback } from "@/modules/withdraw/components/empty-fallback";
import { WithdrawalErrorBannerContent } from "@/modules/withdraw/components/withdrawal-error-banner-content";

interface WithdrawalErrorBannerProps {
  screen: WithdrawalErrorScreen;
}

export function WithdrawalErrorBanner({ screen }: WithdrawalErrorBannerProps) {
  return (
    <QueryBoundary fallback={null} errorFallback={EmptyFallback}>
      <WithdrawalErrorBannerContent screen={screen} />
    </QueryBoundary>
  );
}
