import { useMovementDrawer } from "@/modules/movements/hooks/use-movement-drawer";
import { MovementDetailDrawer } from "./movement-detail-drawer";

export function MovementDrawer() {
  const { open, target, close } = useMovementDrawer();

  return <MovementDetailDrawer state={open ? "open" : "closed"} target={target} onClose={close} />;
}
