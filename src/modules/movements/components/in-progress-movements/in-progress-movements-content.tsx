import { useLivePendingMovements } from "@/modules/movements/hooks/use-live-movements";
import { Card, Heading } from "@racional/ui";
import { IN_PROGRESS_MOVEMENTS_TITLE } from "@/modules/movements/constants/movements";
import { MovementCards } from "../movement-cards";

export function InProgressMovementsContent() {
  const movements = useLivePendingMovements();

  if (movements.length === 0) return null;

  return (
    <Card>
      <Heading as="h3">
        {IN_PROGRESS_MOVEMENTS_TITLE}
      </Heading>
      <div className="pt-2">
        <MovementCards movements={movements} />
      </div>
    </Card>
  );
}
