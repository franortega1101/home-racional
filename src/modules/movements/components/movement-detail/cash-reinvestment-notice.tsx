import { useState } from "react";
import type { MovementCashReinvestmentNotice } from "@racional/api/movements";
import { RowButton, Text } from "@racional/ui";
import { CashReinvestmentInfoModal } from "@/modules/movements/components/movement-detail/cash-reinvestment-info-modal";
import { splitCashReinvestmentMessage } from "@/modules/movements/utils/split-cash-reinvestment-message";

interface CashReinvestmentNoticeProps {
  notice: MovementCashReinvestmentNotice;
}

export function CashReinvestmentNotice({ notice }: CashReinvestmentNoticeProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const segments = splitCashReinvestmentMessage(notice.message);

  return (
    <>
      <RowButton variant="inline" aria-haspopup="dialog" onClick={() => setInfoOpen(true)}>
        <Text as="span" size="xsmall" variant="secondary">
          {segments.before}
          {segments.token ? (
            <Text as="span" size="xsmall" variant="positive" weight="medium">
              {segments.token}
            </Text>
          ) : null}
          {segments.after}
        </Text>
      </RowButton>
      {infoOpen ? <CashReinvestmentInfoModal onClose={() => setInfoOpen(false)} /> : null}
    </>
  );
}
