import { useMemo } from "react";
import type { LiveStockPositionsPayload } from "./domain/types";
import { stockPositionsFor } from "@/scenario/data";
import { useScenarioData } from "@/scenario/hooks";

export function useStockPositions() {
  return useScenarioData(stockPositionsFor);
}

type LivePosition = LiveStockPositionsPayload["positions"][number];

// En racional web hace polling a precios en vivo; en el prototipo los precios no cambian.
export function useLiveStockPositions(_enabled: boolean) {
  return useMemo(() => ({ data: new Map<string, LivePosition>() }), []);
}
