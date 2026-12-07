import { useRecentMovements } from "@racional/api/movements";
import { MovementTableHeader } from "@racional/ui";
import { RECENT_MOVEMENTS_COLUMNS } from "@/modules/movements/constants/movements";
import { MovementCards } from "../movement-cards";

export function RecentMovementsContent() {
  const { data: movements } = useRecentMovements();

  return (
    <div className="flex flex-col">
      <MovementTableHeader
        date={RECENT_MOVEMENTS_COLUMNS.date}
        label={RECENT_MOVEMENTS_COLUMNS.label}
        amount={RECENT_MOVEMENTS_COLUMNS.amount}
      />
      <MovementCards movements={movements} layout="table" />
    </div>
  );
}
