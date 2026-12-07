import { useState, type AnimationEvent, type RefObject } from "react";
import { useNavigate } from "@tanstack/react-router";
import { usePortfolios } from "@racional/api/portfolios";
import { PORTFOLIOS_VISIBLE_LIMIT } from "@/modules/portfolios/constants/portfolios";
import { usePortfolioSort } from "@/modules/portfolios/store/portfolio-sort.store";
import { sortPortfolios } from "@/modules/portfolios/utils/sort-portfolios";
import { TABLE_EXPANSION, type TableExpansion } from "@/modules/stocks/constants/stocks";

export function usePortfoliosTable(cardRef: RefObject<HTMLElement | null>) {
  const { data } = usePortfolios();
  const sort = usePortfolioSort();
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const sorted = sortPortfolios(data.portfolios, sort);
  const visible = sorted.slice(0, PORTFOLIOS_VISIBLE_LIMIT);
  const extra = sorted.slice(PORTFOLIOS_VISIBLE_LIMIT);

  let expansion: TableExpansion = TABLE_EXPANSION.NONE;
  if (extra.length > 0) {
    expansion = expanded ? TABLE_EXPANSION.EXPANDED : TABLE_EXPANSION.COLLAPSED;
  }

  function toggleExpanded(): void {
    setExpanded((value) => !value);
  }

  function onCollapseSettled(event: AnimationEvent<HTMLElement>): void {
    if (event.target !== event.currentTarget || expanded) return;
    cardRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  return {
    visible,
    extra,
    expanded,
    expansion,
    sort,
    toggleExpanded,
    onCollapseSettled,
    goToPortfolio: (portfolioId: string) =>
      void navigate({ to: "/portfolios/$portfolioId", params: { portfolioId } }),
  };
}
