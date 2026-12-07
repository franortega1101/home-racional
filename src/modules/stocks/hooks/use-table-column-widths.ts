import { useEffect, useRef, useState } from "react";

type ColumnPx = `${number}px`;

export function useTableColumnWidths() {
  const ref = useRef<HTMLTableElement>(null);
  const [widths, setWidths] = useState<ColumnPx[] | null>(null);

  useEffect(() => {
    const table = ref.current;
    if (!table) return;
    const measure = () =>
      setWidths(
        Array.from(table.querySelectorAll("thead th"), (cell) => `${cell.getBoundingClientRect().width}px` as const),
      );
    const observer = new ResizeObserver(measure);
    observer.observe(table);
    return () => observer.disconnect();
  }, []);

  return { ref, widths };
}
