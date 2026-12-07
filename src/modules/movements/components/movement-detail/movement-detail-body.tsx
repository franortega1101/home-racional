import type { MovementType } from "@racional/api/movements";
import {
  isCorporateActionMovementType,
  MOVEMENT_DETAIL_COPY,
} from "@/modules/movements/constants/movements";
import { CorporateActionDetailContent } from "./corporate-action-detail-content";
import { MovementDetailContent } from "./movement-detail-content";
import { MovementDetailErrorCard } from "./movement-detail-error-card";

interface MovementDetailBodyProps {
  movementId: string;
  type: MovementType | undefined;
}

export function MovementDetailBody({ movementId, type }: MovementDetailBodyProps) {
  if (type === undefined) {
    return <MovementDetailErrorCard message={MOVEMENT_DETAIL_COPY.invalidType} />;
  }
  if (isCorporateActionMovementType(type)) {
    return <CorporateActionDetailContent movementId={movementId} type={type} />;
  }
  return <MovementDetailContent movementId={movementId} type={type} />;
}
