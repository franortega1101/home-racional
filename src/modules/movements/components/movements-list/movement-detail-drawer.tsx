import { Drawer, DRAWER_BACKDROP, DRAWER_PLACEMENT, DRAWER_SIZE } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import { MOVEMENT_DETAIL_COPY } from "@/modules/movements/constants/movements";
import { MovementDetailCloseProvider } from "@/modules/movements/context/movement-detail-close-context";
import type { MovementDrawerTarget } from "@/modules/movements/hooks/use-movement-drawer";
import { MovementDetailBody } from "../movement-detail/movement-detail-body";
import { MovementDetailError } from "../movement-detail/movement-detail-error";
import { MovementDetailSkeleton } from "../movement-detail/movement-detail-skeleton";

interface MovementDetailDrawerProps {
  state: "open" | "closed";
  target: MovementDrawerTarget | null;
  onClose: () => void;
}

export function MovementDetailDrawer({ state, target, onClose }: MovementDetailDrawerProps) {
  return (
    <Drawer
      open={state === "open"}
      size={DRAWER_SIZE.LARGE}
      placement={DRAWER_PLACEMENT.BELOW_HEADER}
      backdrop={DRAWER_BACKDROP.CLEAR}
      title={MOVEMENT_DETAIL_COPY.drawerTitle}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      {target ? (
        <div className="flex flex-col px-4 py-4 sm:px-6 sm:py-5">
          <MovementDetailCloseProvider onClose={onClose}>
            <QueryBoundary
              key={`${target.movementId}-${target.type}`}
              fallback={<MovementDetailSkeleton />}
              errorFallback={MovementDetailError}
            >
              <MovementDetailBody movementId={target.movementId} type={target.type} />
            </QueryBoundary>
          </MovementDetailCloseProvider>
        </div>
      ) : null}
    </Drawer>
  );
}
