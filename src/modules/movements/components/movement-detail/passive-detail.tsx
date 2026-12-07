import { Text } from "@racional/ui";
import { MOVEMENT_TYPE, type PassiveMovementDetail } from "@racional/api/movements";
import {
  MOVEMENT_DETAIL_COPY,
  PASSIVE_TITLE_LABEL,
} from "@/modules/movements/constants/movements";
import { passiveHeroImage } from "@/modules/movements/utils/passive-hero-image";
import { CommissionBreakdown } from "./commission-breakdown";
import { MovementDetailHeader } from "./movement-detail-header";
import { MovementEducationalText } from "./movement-educational-text";
import { PassiveBreakdown } from "./passive-breakdown";

export function PassiveDetail({ passive }: { passive: PassiveMovementDetail }) {
  const isCommission = passive.type === MOVEMENT_TYPE.COMMISSION;
  const title = MOVEMENT_DETAIL_COPY.passiveTitle(
    PASSIVE_TITLE_LABEL.get(passive.type) ?? passive.label,
    passive.netAmountFormatted,
  );
  return (
    <div className="flex flex-col gap-8">
      <MovementDetailHeader title={title} />

      <div className="flex flex-col items-center gap-6 text-center">
        <img
          src={passiveHeroImage(passive)}
          alt=""
          className={isCommission ? "h-[235px] w-[360px] max-w-full object-contain" : "size-40"}
        />
        <Text size="small" variant="secondary">
          {passive.description}
        </Text>
      </div>

      {isCommission ? (
        <CommissionBreakdown passive={passive} />
      ) : (
        <PassiveBreakdown passive={passive} />
      )}

      {passive.educationalText ? (
        <MovementEducationalText
          text={passive.educationalText}
          linkText={passive.articleUrlText}
          linkUrl={passive.articleUrl}
        />
      ) : null}
    </div>
  );
}
