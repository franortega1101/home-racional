import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import type { ProGateEntryPoint } from "@/modules/analytics";
import type { ProUpsellCopy } from "@/modules/subscription/constants/pro-gate";

interface ProUpsell {
  copy: ProUpsellCopy;
  entryPoint: ProGateEntryPoint;
}

const proUpsellStore = new Store<ProUpsell | null>(null);

export function showProUpsell(copy: ProUpsellCopy, entryPoint: ProGateEntryPoint): void {
  proUpsellStore.setState(() => ({ copy, entryPoint }));
}

export function closeProUpsell(): void {
  proUpsellStore.setState(() => null);
}

export function useProUpsell(): ProUpsell | null {
  return useSelector(proUpsellStore, (state) => state);
}
