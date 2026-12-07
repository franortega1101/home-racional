import { useState } from "react";
import { useParams, useSearch } from "@tanstack/react-router";
import type { MovementType } from "@racional/api/movements";
import { useMovementNavigation } from "@/modules/movements/hooks/use-movement-navigation";

export interface MovementDrawerTarget {
  movementId: string;
  type: MovementType | undefined;
}

function sameTarget(a: MovementDrawerTarget | null, b: MovementDrawerTarget | null): boolean {
  return a?.movementId === b?.movementId && a?.type === b?.type;
}

export function useMovementDrawer() {
  const { movementId } = useParams({ strict: false });
  const { type } = useSearch({ strict: false });
  const { goBack } = useMovementNavigation();

  const current = movementId ? { movementId, type } : null;
  const [shown, setShown] = useState<MovementDrawerTarget | null>(current);
  if (current && !sameTarget(current, shown)) setShown(current);

  return {
    open: current !== null,
    target: shown,
    close: () => void goBack(),
  };
}
