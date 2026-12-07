import { usePortfolios } from "@racional/api/portfolios";
import { useDepositEntry } from "@/modules/deposit/hooks/use-deposit-entry";
import { CROSS_SELLING_COPY } from "@/modules/home/constants/cross-selling";
import { useCreatePortfolioNavigation } from "@/modules/portfolios/hooks/use-create-portfolio-navigation";
import { ProductInvite } from "./product-invite";

export function PortfoliosInvite() {
  const { data } = usePortfolios();
  const goToCreate = useCreatePortfolioNavigation();
  const goToDeposit = useDepositEntry();
  const portfolio = data.portfolios.length === 1 ? data.portfolios[0] : undefined;
  const copy = portfolio ? CROSS_SELLING_COPY.portfoliosUnfunded : CROSS_SELLING_COPY.portfoliosEmpty;

  return (
    <ProductInvite
      icon="chartPie"
      title={copy.title}
      description={copy.description}
      action={copy.action}
      onAction={portfolio ? () => void goToDeposit({ portfolioId: portfolio.id }) : goToCreate}
      help={{ label: copy.secondary, href: copy.helpUrl }}
    />
  );
}
