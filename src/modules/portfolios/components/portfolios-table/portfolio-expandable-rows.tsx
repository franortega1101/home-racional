// Prototipo Test B: la fila del control, expandible. El chevron despliega los activos del portafolio
// (con logos); cualquier otro lugar de la fila lleva al detalle, igual que en el control.
import { useEffect, useState } from "react";
import type { PortfolioSummary } from "@racional/api/portfolios";
import { usePortfolioDetail } from "@racional/api/portfolios";
import { IconButton, Table, Text } from "@racional/ui";
import { formatPercent } from "@/lib/format";
import { MASKED_AMOUNT } from "@/modules/balance-visibility/constants/balance-visibility.constants";
import { useBalanceHidden } from "@/modules/balance-visibility/store/balance-visibility.store";
import { AssetAvatar } from "@/modules/portfolios/components/asset-avatar/asset-avatar";
import { BenefitPills } from "@/modules/portfolios/composition/components/benefit-pills";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";
import { POSITIONS_TABLE_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { positionsTableRowsFor } from "@/modules/portfolios/detail/utils/positions-table";
import { assetDisplayName } from "@/modules/portfolios/utils/asset-display-name";
import { COMPLETION, scheduleCompletion, TARGET_PORTFOLIO_ID } from "@/scenario/completion";
import { PortfolioTableRow } from "./portfolio-table-row";

function PositionsSubTable({ portfolioId }: { portfolioId: string }) {
  const hidden = useBalanceHidden();
  const { data: detail } = usePortfolioDetail(portfolioId);
  const rows = positionsTableRowsFor(detail);

  return (
    <Table columns={["auto", "22%", "22%"]} spacing="comfortable">
      <Table.Head>
        <tr>
          <Table.HeaderCell tone="subtle">{POSITIONS_TABLE_COPY.asset}</Table.HeaderCell>
          <Table.HeaderCell tone="subtle" align="right">
            {POSITIONS_TABLE_COPY.distribution}
          </Table.HeaderCell>
          <Table.HeaderCell tone="subtle" align="right">
            {POSITIONS_TABLE_COPY.value}
          </Table.HeaderCell>
        </tr>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.assetId}>
            <Table.Cell fit="fill">
              <div className="flex min-h-10 items-center gap-3.5">
                <AssetAvatar assetId={row.assetId} src={row.displayIcon} size="sm" />
                <div className="flex min-w-0 flex-col gap-1">
                  <Text as="span" size="small" overflow="truncate">
                    {assetDisplayName(row)}
                  </Text>
                  <div className="flex min-w-0 items-center gap-1.5 overflow-hidden">
                    <Text as="span" size="xsmall" variant="tertiary">
                      {row.assetId === CASH_ASSET_ID ? POSITIONS_TABLE_COPY.cashCaption : row.assetId}
                    </Text>
                    <BenefitPills benefits={row.benefits} />
                  </div>
                </div>
              </div>
            </Table.Cell>
            <Table.Cell align="right" wrap="nowrap">
              <Text as="span" size="small">
                {formatPercent(row.percentage ?? row.targetPercentage)}
              </Text>
            </Table.Cell>
            <Table.Cell align="right" wrap="nowrap">
              <Text as="span" size="small">
                {hidden ? MASKED_AMOUNT : row.amountFormatted}
              </Text>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

interface PortfolioExpandableRowsProps {
  portfolio: PortfolioSummary;
  revealIndex?: number;
  onOpen: () => void;
}

export function PortfolioExpandableRows({ portfolio, revealIndex, onOpen }: PortfolioExpandableRowsProps) {
  const [open, setOpen] = useState(false);
  const name = portfolio.portfolioName ?? "";

  // Misión de Useberry (Test B): desplegar los activos de Retiro también lleva a la pantalla de completitud.
  useEffect(() => {
    if (!open || portfolio.id !== TARGET_PORTFOLIO_ID) return;
    return scheduleCompletion(COMPLETION.EXPAND);
  }, [open, portfolio.id]);

  return (
    <>
      <PortfolioTableRow
        portfolio={portfolio}
        revealIndex={revealIndex}
        onOpen={onOpen}
        leading={
          <IconButton
            variant="ghost"
            size="sm"
            icon={open ? "chevronUp" : "chevronDown"}
            iconSize="sm"
            aria-expanded={open}
            aria-label={name}
            onClick={(event) => {
              // El chevron solo expande: no debe llevar al detalle.
              event.stopPropagation();
              setOpen((value) => !value);
            }}
          />
        }
      />
      {open ? (
        <tr>
          <td colSpan={5} className="px-0 pb-3">
            {/* Misma forma que Card (rounded-2xl, padding compact) pero con fondo secundario y sin borde. */}
            <div className="rounded-2xl bg-background-secondary p-4">
              <PositionsSubTable portfolioId={portfolio.id} />
            </div>
          </td>
        </tr>
      ) : null}
    </>
  );
}
