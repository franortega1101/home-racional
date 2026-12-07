import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { useHydrated } from "@tanstack/react-router";
import { createSsrPreference } from "@/lib/ssr-preference";
import { INVESTMENT_VIEW, type InvestmentView } from "@racional/api/investments";
import { DEFAULT_INVESTMENT_VIEW } from "../constants/investment-views";

const STORAGE_KEY = "racional.investment-view";

function isInvestmentView(value: string | null): value is InvestmentView {
  const values: readonly string[] = Object.values(INVESTMENT_VIEW);
  return value != null && values.includes(value);
}

const ssrPreference = createSsrPreference("racional-investment-view");

function viewOrDefault(value: string | null): InvestmentView {
  return isInvestmentView(value) ? value : DEFAULT_INVESTMENT_VIEW;
}

function readStoredView(): InvestmentView {
  if (typeof window === "undefined") return DEFAULT_INVESTMENT_VIEW;
  return viewOrDefault(window.localStorage.getItem(STORAGE_KEY));
}

const investmentViewStore = new Store<InvestmentView>(readStoredView());

if (typeof window !== "undefined") {
  ssrPreference.remember(investmentViewStore.state);
  investmentViewStore.subscribe(() => {
    window.localStorage.setItem(STORAGE_KEY, investmentViewStore.state);
    ssrPreference.remember(investmentViewStore.state);
  });
}

export function setInvestmentView(view: InvestmentView): void {
  investmentViewStore.setState(() => view);
}

export function useInvestmentView(): InvestmentView {
  const view = useSelector(investmentViewStore, (state) => state);
  return useHydrated() ? view : viewOrDefault(ssrPreference.renderedByServer());
}
