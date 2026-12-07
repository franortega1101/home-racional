import { usePortfolios } from "@racional/api/portfolios";
import { CtaCard } from "@/modules/home/components/cta-card";
import { CROSS_SELLING_COPY, CROSS_SELLING_PRODUCT } from "@/modules/home/constants/cross-selling";
import { dismissCrossSelling, useCrossSellingDismissed } from "@/modules/home/store/cross-selling.store";
import { PortfoliosTable } from "@/modules/portfolios/components/portfolios-table/portfolios-table";
import { useCreatePortfolioNavigation } from "@/modules/portfolios/hooks/use-create-portfolio-navigation";

export function PortfoliosCrossSellContent() {
  const { data } = usePortfolios();
  const goToCreate = useCreatePortfolioNavigation();
  const dismissed = useCrossSellingDismissed(CROSS_SELLING_PRODUCT.PORTFOLIOS);
  const copy = CROSS_SELLING_COPY.portfoliosEmpty;

  if (data.portfolios.length > 0) return <PortfoliosTable />;
  if (dismissed) return null;

  return (
    <CtaCard
      title={copy.title}
      description={copy.description}
      action={copy.action}
      onAction={goToCreate}
      secondary={{ label: copy.secondary, href: copy.helpUrl }}
      onClose={() => dismissCrossSelling(CROSS_SELLING_PRODUCT.PORTFOLIOS)}
    />
  );
}
