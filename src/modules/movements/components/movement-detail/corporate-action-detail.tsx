import { Text } from "@racional/ui";
import type {
  CorporateActionMovementDetail,
  CorporateActionMovementType,
} from "@racional/api/movements";
import { corporateActionHeroImage } from "@/modules/movements/utils/corporate-action-hero-image";
import { MovementDetailHeader } from "./movement-detail-header";
import { MovementDetailSections } from "./movement-detail-sections";
import { MovementEducationalText } from "./movement-educational-text";

interface CorporateActionDetailProps {
  detail: CorporateActionMovementDetail;
  type: CorporateActionMovementType;
}

export function CorporateActionDetail({ detail, type }: CorporateActionDetailProps) {
  const breakdown = (detail.breakdownRows ?? []).map(({ label, value, highlight }) => ({
    title: label,
    value,
    highlight,
  }));
  return (
    <div className="flex flex-col gap-8">
      <MovementDetailHeader title={detail.label} />

      <div className="flex flex-col gap-2">
        <img
          src={corporateActionHeroImage(type)}
          alt=""
          className="mb-4 h-32 w-auto self-center"
        />
        {detail.description ? (
          <Text variant="secondary">{detail.description}</Text>
        ) : null}
      </div>

      {breakdown.length > 0 ? (
        <section className="flex flex-col gap-4">
          <MovementDetailSections groups={[breakdown]} />
        </section>
      ) : null}

      {detail.educationalText ? (
        <MovementEducationalText
          text={detail.educationalText}
          linkText={detail.articleUrlText}
          linkUrl={detail.articleUrl}
        />
      ) : null}
    </div>
  );
}
