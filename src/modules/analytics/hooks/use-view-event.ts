import { useEffect, useRef } from "react";

export function useViewEvent(key: string | null, emit: () => void): void {
  const lastKey = useRef<string | null>(null);
  const emitRef = useRef(emit);

  useEffect(() => {
    emitRef.current = emit;
  });

  useEffect(() => {
    if (!key || lastKey.current === key) return;
    const handle = window.setTimeout(() => {
      lastKey.current = key;
      emitRef.current();
    }, 0);
    return () => window.clearTimeout(handle);
  }, [key]);
}
