import { Button, Text, textLinkVariants } from "@racional/ui";
import { CROSS_SELLING_COPY, CROSS_SELLING_IMAGE } from "@/modules/home/constants/cross-selling";
import { useCreatePortfolioNavigation } from "@/modules/portfolios/hooks/use-create-portfolio-navigation";

export function PortfoliosEmptyState() {
  const goToCreate = useCreatePortfolioNavigation();
  const copy = CROSS_SELLING_COPY.portfoliosEmpty;

  return (
    <div className="flex flex-col items-center gap-3 px-6 py-8 text-center">
      <img src={CROSS_SELLING_IMAGE.portfolios} alt="" height={48} className="h-12 w-auto" />
      <div className="flex flex-col gap-1">
        <Text as="p" size="medium" weight="medium">
          {copy.title}
        </Text>
        <Text size="small" variant="secondary">
          {copy.description}
        </Text>
      </div>
      <Button variant="secondary" size="small" onClick={goToCreate}>
        {copy.action}
      </Button>
      <a
        href={copy.helpUrl}
        target="_blank"
        rel="noreferrer"
        className={textLinkVariants({ size: "small", variant: "secondary" })}
      >
        {copy.secondary}
      </a>
    </div>
  );
}
