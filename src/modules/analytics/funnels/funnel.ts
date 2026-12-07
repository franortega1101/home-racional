import type { Analytics } from "@/modules/analytics/client/analytics";
import type { Resettable } from "@/modules/analytics/client/resettable";

type Step = { step: string };
type Idle = { step: "idle" };

export const IDLE: Idle = { step: "idle" };

export function isStep<T extends Step, S extends T["step"]>(
  state: T,
  ...steps: S[]
): state is Extract<T, { step: S }> {
  return steps.some((step) => step === state.step);
}

export abstract class Funnel<TState extends Step> implements Resettable {
  protected state: TState | Idle = IDLE;

  constructor(protected readonly analytics: Analytics) {
    analytics.register(this);
  }

  reset(): void {
    this.state = IDLE;
  }
}
