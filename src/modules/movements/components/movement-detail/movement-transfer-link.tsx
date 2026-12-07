import type { StockMovementDetail } from "@racional/api/movements";
import { TextLink } from "@racional/ui";
import { useMovementNavigation } from "@/modules/movements/hooks/use-movement-navigation";
import { pairedTransferLink } from "@/modules/movements/utils/paired-transfer-link";

interface MovementTransferLinkProps {
  order: StockMovementDetail;
}

export function MovementTransferLink({ order }: MovementTransferLinkProps) {
  const { goToMovementDetail } = useMovementNavigation();
  const link = pairedTransferLink(order);
  if (!link) {
    return null;
  }
  return (
    <>
      {" "}
      <TextLink size="small" onClick={() => void goToMovementDetail(link.movementId, link.type)}>
        {link.label}
      </TextLink>
    </>
  );
}
