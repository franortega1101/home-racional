import type { RefObject } from "react";
import { Collapsible, Table } from "@racional/ui";
import { PORTFOLIO_SORT_COLUMN } from "@/modules/portfolios/constants/portfolio-sort";
import {
  PORTFOLIOS_COLUMNS,
  PORTFOLIOS_MOBILE_COLUMNS,
  PORTFOLIOS_TABLE_COLUMNS,
} from "@/modules/portfolios/constants/portfolios";
import { usePortfoliosTable } from "@/modules/portfolios/hooks/use-portfolios-table";
import { togglePortfolioSort } from "@/modules/portfolios/store/portfolio-sort.store";
import { TableExpandToggle } from "@/modules/stocks/components/stocks-table/table-expand-toggle";
import { ariaSortFor, SortableHeader } from "@/modules/table-sort/components/sortable-header";
import { PortfolioExpandableRows } from "./portfolio-expandable-rows";
import { PortfolioTableRow } from "./portfolio-table-row";
import { PortfoliosEmptyState } from "./portfolios-empty-state";

export function PortfoliosTableContent({
  cardRef,
  expandable = false,
}: {
  cardRef: RefObject<HTMLElement | null>;
  // Prototipo Test B: cada fila se expande con los activos del portafolio.
  expandable?: boolean;
}) {
  const Row = expandable ? PortfolioExpandableRows : PortfolioTableRow;
  const {
    visible,
    extra,
    expanded,
    expansion,
    sort,
    toggleExpanded,
    onCollapseSettled,
    goToPortfolio,
  } = usePortfoliosTable(cardRef);

  if (visible.length === 0) return <PortfoliosEmptyState />;

  return (
    <div className="flex flex-col pt-4">
      <Table columns={PORTFOLIOS_TABLE_COLUMNS} mobileColumns={PORTFOLIOS_MOBILE_COLUMNS} spacing="comfortable">
        <Table.Head>
          <tr>
            <Table.HeaderCell tone="subtle">{PORTFOLIOS_COLUMNS.portfolios}</Table.HeaderCell>
            <Table.HeaderCell tone="subtle" align="right" mobile="hidden" aria-sort={ariaSortFor(sort, PORTFOLIO_SORT_COLUMN.PROGRESS)}>
              <SortableHeader
                label={PORTFOLIOS_COLUMNS.progress}
                column={PORTFOLIO_SORT_COLUMN.PROGRESS}
                sort={sort}
                onSort={togglePortfolioSort}
              />
            </Table.HeaderCell>
            <Table.HeaderCell tone="subtle" align="right" aria-sort={ariaSortFor(sort, PORTFOLIO_SORT_COLUMN.VALUE)}>
              <SortableHeader
                label={PORTFOLIOS_COLUMNS.value}
                column={PORTFOLIO_SORT_COLUMN.VALUE}
                sort={sort}
                onSort={togglePortfolioSort}
              />
            </Table.HeaderCell>
            <Table.HeaderCell tone="subtle" align="right" mobile="hidden">{PORTFOLIOS_COLUMNS.evolution}</Table.HeaderCell>
            <Table.HeaderCell tone="subtle" align="right" mobile="hidden" aria-sort={ariaSortFor(sort, PORTFOLIO_SORT_COLUMN.GAIN)}>
              <SortableHeader
                label={PORTFOLIOS_COLUMNS.performance}
                column={PORTFOLIO_SORT_COLUMN.GAIN}
                sort={sort}
                onSort={togglePortfolioSort}
              />
            </Table.HeaderCell>
          </tr>
        </Table.Head>
        <Table.Body>
          {visible.map((portfolio) => (
            <Row
              key={portfolio.id}
              portfolio={portfolio}
              onOpen={() => goToPortfolio(portfolio.id)}
            />
          ))}
        </Table.Body>
      </Table>
      <Collapsible open={expanded}>
        <Collapsible.Content onAnimationEnd={onCollapseSettled}>
          <Table columns={PORTFOLIOS_TABLE_COLUMNS} mobileColumns={PORTFOLIOS_MOBILE_COLUMNS} spacing="comfortable">
            <Table.Body>
              {extra.map((portfolio, index) => (
                <Row
                  key={portfolio.id}
                  portfolio={portfolio}
                  revealIndex={index}
                  onOpen={() => goToPortfolio(portfolio.id)}
                />
              ))}
            </Table.Body>
          </Table>
        </Collapsible.Content>
      </Collapsible>
      <TableExpandToggle expansion={expansion} onToggle={toggleExpanded} />
    </div>
  );
}
