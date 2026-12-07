// Utilidades compartidas por los hooks simulados de src/api/*/mock-hooks.ts.
import { useMemo } from "react";
import { LOAD, useScenario, type ScenarioState } from "./store";

const NEVER = new Promise<never>(() => {});

export class ScenarioLoadError extends Error {
  constructor() {
    super("Error simulado desde el menú de escenarios");
  }
}

// Igual que useSuspenseQuery: con "cargando" suspende (muestra el skeleton) y con "error"
// lanza (muestra el estado de error del QueryBoundary).
export function useLoadGate(): void {
  const load = useScenario((state) => state.load);
  if (load === LOAD.LOADING) throw NEVER;
  if (load === LOAD.ERROR) throw new ScenarioLoadError();
}

// Igual que React Query, cada hook devuelve la misma referencia mientras el escenario no cambie.
export function useScenarioData<T>(build: (state: ScenarioState) => T, deps: readonly unknown[] = []) {
  const state = useScenario((s) => s);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => ({ data: build(state) }), [state, ...deps]);
}

const idle = () => {};

// Mutaciones: no hacen nada en el prototipo.
export function mockMutation() {
  return {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mutate: (_input?: unknown, options?: { onSuccess?: (result: any) => void; onError?: (error: Error) => void }) => options?.onSuccess?.(undefined),
    mutateAsync: () => Promise.resolve(),
    isPending: false,
    isSuccess: false,
    isError: false,
    reset: idle,
  };
}
