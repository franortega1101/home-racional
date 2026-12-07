import { createContext, use, type ReactNode } from "react";

const MovementDetailCloseContext = createContext<(() => void) | null>(null);

export function MovementDetailCloseProvider({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  return <MovementDetailCloseContext value={onClose}>{children}</MovementDetailCloseContext>;
}

export function useMovementDetailClose(): () => void {
  const close = use(MovementDetailCloseContext);
  if (!close) {
    throw new Error("useMovementDetailClose must be used within MovementDetailCloseProvider");
  }
  return close;
}
