import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";

const supportUnreadStore = new Store<number>(0);

export function setSupportUnreadCount(count: number): void {
  supportUnreadStore.setState(() => count);
}

export function resetSupportUnreadCount(): void {
  supportUnreadStore.setState(() => 0);
}

export function useSupportUnreadCount(): number {
  return useSelector(supportUnreadStore, (state) => state);
}
