import type { FallbackProps } from "react-error-boundary";
import { TextLink } from "@racional/ui";
import { MOVEMENT_DETAIL_COPY } from "@/modules/movements/constants/movements";
import { movementDetailErrorMessage } from "@/modules/movements/utils/movement-detail-error-message";
import { MovementDetailErrorCard } from "./movement-detail-error-card";

export function MovementDetailError({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <MovementDetailErrorCard
      message={
        error instanceof Error
          ? movementDetailErrorMessage(error)
          : MOVEMENT_DETAIL_COPY.errorBody
      }
    >
      <TextLink onClick={resetErrorBoundary}>
        {MOVEMENT_DETAIL_COPY.retry}
      </TextLink>
    </MovementDetailErrorCard>
  );
}
