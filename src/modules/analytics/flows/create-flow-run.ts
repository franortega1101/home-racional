import type { AppPath } from "@/modules/analytics/constants/routes";

export interface FlowRun<EntryPoint extends string, Context> {
  begin: (entryPoint: EntryPoint) => void;
  ensure: (entryPoint: EntryPoint) => EntryPoint;
  entryPoint: () => EntryPoint | null;
  setContext: (context: Context) => void;
  context: () => Context | null;
  clear: () => void;
}

interface ScopedRun {
  routes: readonly AppPath[];
  clear: () => void;
}

const scopedRuns: ScopedRun[] = [];

export function clearFlowRunsOutside(route: string): void {
  for (const run of scopedRuns) {
    if (!run.routes.some((scope) => scope === route)) run.clear();
  }
}

export function createFlowRun<EntryPoint extends string, Context>(
  routes: readonly AppPath[],
): FlowRun<EntryPoint, Context> {
  let entryPoint: EntryPoint | null = null;
  let context: Context | null = null;
  const clear = () => {
    entryPoint = null;
    context = null;
  };
  scopedRuns.push({ routes, clear });

  return {
    begin: (next) => {
      entryPoint = next;
      context = null;
    },
    ensure: (fallback) => {
      entryPoint ??= fallback;
      return entryPoint;
    },
    entryPoint: () => entryPoint,
    setContext: (next) => {
      context = next;
    },
    context: () => context,
    clear,
  };
}
