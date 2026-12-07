import { HOME_PRODUCT_ORDER, type HomeProductOrder } from "@racional/api/user";

interface ShouldShowPortfoliosFirstInput {
  homeProductOrder: HomeProductOrder | undefined;
  stocksAmountCLP: number;
  portfoliosAmountCLP: number;
}

export function shouldShowPortfoliosFirst({
  homeProductOrder,
  stocksAmountCLP,
  portfoliosAmountCLP,
}: ShouldShowPortfoliosFirstInput): boolean {
  if (homeProductOrder === HOME_PRODUCT_ORDER.PORTFOLIOS_FIRST) return true;
  if (homeProductOrder === HOME_PRODUCT_ORDER.STOCKS_FIRST) return false;
  return portfoliosAmountCLP > stocksAmountCLP;
}
