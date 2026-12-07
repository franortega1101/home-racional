import { Card, Heading } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { SUMMARY_OVERVIEW_COPY } from "@/modules/investments/constants/summary-overview";
import { SummaryOverviewContent } from "./summary-overview-content";
import { SummaryOverviewSkeleton } from "./summary-overview-skeleton";

export function SummaryOverview() {
  return (
    <Card height="fill">
      <Heading as="h3">
        {SUMMARY_OVERVIEW_COPY.title}
      </Heading>
      <QueryBoundary fallback={<SummaryOverviewSkeleton />}>
        <SummaryOverviewContent />
      </QueryBoundary>
    </Card>
  );
}
