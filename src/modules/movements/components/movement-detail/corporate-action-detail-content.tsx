import {
  useCorporateActionDetail,
  type CorporateActionMovementType,
} from "@racional/api/movements";
import { CorporateActionDetail } from "./corporate-action-detail";

interface CorporateActionDetailContentProps {
  movementId: string;
  type: CorporateActionMovementType;
}

export function CorporateActionDetailContent({
  movementId,
  type,
}: CorporateActionDetailContentProps) {
  const { data: detail } = useCorporateActionDetail(movementId, type);
  return <CorporateActionDetail detail={detail} type={type} />;
}
