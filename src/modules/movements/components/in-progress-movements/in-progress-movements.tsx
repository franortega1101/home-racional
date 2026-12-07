import { QueryBoundary } from "@/lib/query-boundary";
import { InProgressMovementsContent } from "./in-progress-movements-content";

export function InProgressMovements() {
  return (
    <QueryBoundary fallback={null}>
      <InProgressMovementsContent />
    </QueryBoundary>
  );
}
