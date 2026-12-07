import type { MovementsListParams } from "./movements-constants";
import { pendingMovementsFor, recentMovementsFor } from "@/scenario/data";
import { useScenarioData } from "@/scenario/hooks";

export function useRecentMovements() {
  return useScenarioData(recentMovementsFor);
}

export function usePendingMovements(_refetchInterval?: number) {
  return useScenarioData(pendingMovementsFor);
}

const noop = () => Promise.resolve();

export function useMovementsInfinite(_params: MovementsListParams, _refetchInterval?: number) {
  const { data } = useScenarioData(recentMovementsFor);
  return { data, fetchNextPage: noop, hasNextPage: false, isFetchingNextPage: false, isFetchNextPageError: false };
}
