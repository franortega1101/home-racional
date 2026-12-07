import { QueryBoundary } from "@/lib/query-boundary";
import { RecentMovementsContent } from "./recent-movements-content";
import { RecentMovementsError } from "./recent-movements-error";
import { RecentMovementsSkeleton } from "./recent-movements-skeleton";

export function RecentMovementsList() {
  return (
    <QueryBoundary
      fallback={<RecentMovementsSkeleton />}
      errorFallback={RecentMovementsError}
    >
      <RecentMovementsContent />
    </QueryBoundary>
  );
}
