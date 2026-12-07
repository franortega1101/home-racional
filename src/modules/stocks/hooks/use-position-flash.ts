import { useState } from "react";
import type { Position } from "@racional/api/stocks-positions";
import type { TableCellProps } from "@racional/ui";

type Flash = NonNullable<TableCellProps["flash"]>;

const CENTS = 100;

function shownPrice(position: Position): number {
  return Math.round(position.sharePriceOriginalCurrency * CENTS);
}

export function usePositionFlash(position: Position) {
  const price = shownPrice(position);
  const [previousPrice, setPreviousPrice] = useState(price);
  const [flash, setFlash] = useState<Flash>("none");

  if (price !== previousPrice) {
    setPreviousPrice(price);
    setFlash(price > previousPrice ? "positive" : "negative");
  }

  return { flash, clearFlash: () => setFlash("none") };
}
