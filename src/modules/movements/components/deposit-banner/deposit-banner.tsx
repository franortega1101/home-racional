import { QueryBoundary } from "@/lib/query-boundary";
import { DepositBannerContent } from "./deposit-banner-content";

export function DepositBanner() {
  return (
    <QueryBoundary fallback={null}>
      <DepositBannerContent />
    </QueryBoundary>
  );
}
