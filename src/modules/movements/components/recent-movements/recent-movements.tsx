import { Button, Card, Heading } from "@racional/ui";
import { useSectionNavigation } from "@/hooks/use-section-navigation";
import {
  RECENT_MOVEMENTS_TITLE,
  RECENT_MOVEMENTS_VIEW_ALL_LABEL,
} from "@/modules/movements/constants/movements";
import { RecentMovementsList } from "./recent-movements-list";

export function RecentMovements() {
  const { goToMovements } = useSectionNavigation();
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <Heading as="h3">
          {RECENT_MOVEMENTS_TITLE}
        </Heading>
        <Button variant="ghost" size="small" onClick={goToMovements}>
          {RECENT_MOVEMENTS_VIEW_ALL_LABEL}
        </Button>
      </div>
      <div className="pt-2">
        <RecentMovementsList />
      </div>
    </Card>
  );
}
