import { cn, Icon, Text, type TextProps } from "@racional/ui";
import type { MovementDetailStep } from "@racional/api/movements";
import { MOVEMENT_DETAIL_COPY } from "@/modules/movements/constants/movements";

type StepStatus = "done" | "current" | "failed" | "pending";

interface StepTrailing {
  text: string;
  variant: TextProps["variant"];
}

const INDICATOR_CLASS: Record<StepStatus, string> = {
  done: "border-content-positive bg-content-positive text-content-inverse-primary",
  current: "border-content-brand",
  failed: "border-background-tertiary bg-background-tertiary text-content-primary",
  pending: "border-border-strong",
};

function currentStepIndex(steps: MovementDetailStep[]): number {
  const index = steps.findIndex((step) => !step.finished);
  const step = steps[index];
  return step && !step.failed && !step.underReview ? index : -1;
}

function stepStatus(step: MovementDetailStep, index: number, current: number): StepStatus {
  if (step.failed) return "failed";
  if (index === current) return "current";
  return step.finished ? "done" : "pending";
}

function connectorReached(steps: MovementDetailStep[], index: number, current: number): boolean {
  if (steps[index]?.failed) return false;
  const next = steps[index + 1];
  return index + 1 === current || (next?.finished === true && !next.failed);
}

function stepTrailing(
  step: MovementDetailStep,
  status: StepStatus,
  firstFailed: boolean,
): StepTrailing | null {
  if (firstFailed) return { text: MOVEMENT_DETAIL_COPY.stepFailed, variant: "negative" };
  if (step.underReview) return { text: MOVEMENT_DETAIL_COPY.stepUnderReview, variant: "warning" };
  if (step.date && !step.failed) return { text: step.date, variant: "secondary" };
  if (status === "current") return { text: MOVEMENT_DETAIL_COPY.stepInProgress, variant: "secondary" };
  return null;
}

export function MovementProgress({ steps }: { steps: MovementDetailStep[] }) {
  const current = currentStepIndex(steps);
  const firstFailedIndex = steps.findIndex((step) => step.failed);
  return (
    <ol className="flex flex-col">
      {steps.map((step, index) => {
        const status = stepStatus(step, index, current);
        const trailing = stepTrailing(step, status, index === firstFailedIndex);
        const last = index === steps.length - 1;
        return (
          <li key={`${step.type}-${index}`} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                  INDICATOR_CLASS[status],
                )}
              >
                {status === "done" ? <Icon name="check" size="xs" /> : null}
                {status === "failed" ? <Icon name="close" size="xs" /> : null}
              </span>
              {last ? null : (
                <span
                  className={cn(
                    "min-h-4 w-0.5 flex-1",
                    connectorReached(steps, index, current) ? "bg-content-positive" : "bg-border-strong",
                  )}
                />
              )}
            </div>
            <div
              className={cn(
                "flex flex-1 items-start justify-between gap-4",
                last ? "pb-0" : "pb-4",
              )}
            >
              <Text as="span" size="small" variant={status === "pending" ? "tertiary" : "secondary"}>
                {step.label}
              </Text>
              {trailing ? (
                <Text as="span" size="small" variant={trailing.variant}>
                  {trailing.text}
                </Text>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
