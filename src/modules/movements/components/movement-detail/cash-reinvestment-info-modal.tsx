import { useTotalCashExcessFormatted } from "@racional/api/portfolios";
import { Button, Heading, Modal, Text } from "@racional/ui";
import { CASH_REINVESTMENT_INFO_COPY } from "@/modules/movements/constants/movements";
import { AssetAvatar } from "@/modules/portfolios/components/asset-avatar/asset-avatar";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";

interface CashReinvestmentInfoModalProps {
  onClose: () => void;
}

export function CashReinvestmentInfoModal({ onClose }: CashReinvestmentInfoModalProps) {
  const totalCashExcess = useTotalCashExcessFormatted();
  return (
    <Modal
      open
      heading="hidden"
      title={CASH_REINVESTMENT_INFO_COPY.title}
      closeLabel={CASH_REINVESTMENT_INFO_COPY.close}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <div className="flex flex-col items-center gap-4 overflow-y-auto px-6 pb-6 text-center">
        <AssetAvatar assetId={CASH_ASSET_ID} size="xl" />
        <Heading as="h3" size="small">
          {CASH_REINVESTMENT_INFO_COPY.title}
        </Heading>
        <div className="flex flex-col gap-3 px-4 text-left">
          <Text size="small" variant="secondary">
            {CASH_REINVESTMENT_INFO_COPY.body}
          </Text>
          {totalCashExcess ? (
            <Text size="small" variant="secondary">
              {CASH_REINVESTMENT_INFO_COPY.cashExcessAmount(totalCashExcess)}
            </Text>
          ) : null}
          <Text size="small" variant="secondary">
            {CASH_REINVESTMENT_INFO_COPY.cashExcessDefinition}
          </Text>
        </div>
        <Button variant="secondary" width="full" onClick={onClose}>
          {CASH_REINVESTMENT_INFO_COPY.understood}
        </Button>
      </div>
    </Modal>
  );
}
