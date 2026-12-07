import { Banner } from "@racional/ui";
import type { MovementFailure } from "@racional/api/movements";
import {
  DEFAULT_PORTFOLIO_FAILURE_TONE,
  PORTFOLIO_FAILURE_ACTION_LABEL,
  PORTFOLIO_FAILURE_TONE,
} from "@/modules/movements/constants/movements";
import { useMovementFailure } from "@/modules/movements/hooks/use-movement-failure";

interface PortfolioMovementFailureProps {
  failure: MovementFailure;
  assetId: string;
}

export function PortfolioMovementFailure({ failure, assetId }: PortfolioMovementFailureProps) {
  const { label, run } = useMovementFailure(failure, assetId, PORTFOLIO_FAILURE_ACTION_LABEL);

  return (
    <div role="alert">
      <Banner
        variant="alert"
        tone={PORTFOLIO_FAILURE_TONE.get(failure.kind) ?? DEFAULT_PORTFOLIO_FAILURE_TONE}
        title={failure.title}
        description={failure.message}
        actionLabel={label}
        onAction={run}
      />
    </div>
  );
}
