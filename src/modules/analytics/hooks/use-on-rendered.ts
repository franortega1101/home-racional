import { useCallback } from "react";

export function useOnRendered(key: string, onRendered: () => void) {
  return useCallback(
    (node: Element | null) => {
      if (node) onRendered();
    },
    [key],
  );
}
