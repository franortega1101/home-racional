import { Store } from "@tanstack/store";
import { useSelector } from "@tanstack/react-store";
import { useHydrated } from "@tanstack/react-router";
import { createSsrPreference } from "@/lib/ssr-preference";
import {
  DEFAULT_INVESTMENT_PERIOD,
  INVESTMENT_PERIOD,
  type InvestmentPeriod,
} from "../constants/investment-periods";

const STORAGE_KEY = "racional.investment-period";

function isInvestmentPeriod(value: string | null): value is InvestmentPeriod {
  const values: readonly string[] = Object.values(INVESTMENT_PERIOD);
  return value != null && values.includes(value);
}

const ssrPreference = createSsrPreference("racional-investment-period");

function periodOrDefault(value: string | null): InvestmentPeriod {
  return isInvestmentPeriod(value) ? value : DEFAULT_INVESTMENT_PERIOD;
}

function readStoredPeriod(): InvestmentPeriod {
  if (typeof window === "undefined") return DEFAULT_INVESTMENT_PERIOD;
  return periodOrDefault(window.localStorage.getItem(STORAGE_KEY));
}

const investmentPeriodStore = new Store<InvestmentPeriod>(
  readStoredPeriod(),
);

if (typeof window !== "undefined") {
  ssrPreference.remember(investmentPeriodStore.state);
  investmentPeriodStore.subscribe(() => {
    window.localStorage.setItem(STORAGE_KEY, investmentPeriodStore.state);
    ssrPreference.remember(investmentPeriodStore.state);
  });
}

export function setInvestmentPeriod(period: InvestmentPeriod): void {
  investmentPeriodStore.setState(() => period);
}

export function useInvestmentPeriod(): InvestmentPeriod {
  const period = useSelector(investmentPeriodStore, (state) => state);
  return useHydrated() ? period : periodOrDefault(ssrPreference.renderedByServer());
}
