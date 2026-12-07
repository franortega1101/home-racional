import { ShowMoreButton } from "@racional/ui";
import {
  STOCKS_COPY,
  TABLE_EXPANSION,
  type TableExpansion,
} from "@/modules/stocks/constants/stocks";

interface TableExpandToggleProps {
  expansion: TableExpansion;
  onToggle: () => void;
}

export function TableExpandToggle({ expansion, onToggle }: TableExpandToggleProps) {
  if (expansion === TABLE_EXPANSION.NONE) return null;

  const expanded = expansion === TABLE_EXPANSION.EXPANDED;

  return (
    <div className="flex justify-center pt-2">
      <ShowMoreButton direction={expanded ? "up" : "down"} onClick={onToggle}>
        {expanded ? STOCKS_COPY.showLess : STOCKS_COPY.showMore}
      </ShowMoreButton>
    </div>
  );
}
