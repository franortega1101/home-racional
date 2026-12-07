import { Card } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { InvestmentsSummaryContent } from "./investments-summary-content";
import { InvestmentsSummaryError } from "./investments-summary-error";
import { InvestmentsSummarySkeleton } from "./investments-summary-skeleton";

export function InvestmentsSummary() {
  return (
    <Card>
      <QueryBoundary
        fallback={<InvestmentsSummarySkeleton />}
        errorFallback={InvestmentsSummaryError}
      >
        <InvestmentsSummaryContent />
      </QueryBoundary>
    </Card>
  );
}
