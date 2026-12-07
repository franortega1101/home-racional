import { FIRST_INVESTMENT_ROUTE_PREFIXES } from "@/modules/analytics/constants/routes";
import type { FirstInvestmentFunnel } from "@/modules/analytics/funnels/first-investment.funnel";
import type { RouteListener } from "@/modules/analytics/listeners/route-listener";

export function listenFirstInvestmentAbandonment(firstInvestment: FirstInvestmentFunnel): RouteListener {
  return ({ to }) => {
    const inFlow = FIRST_INVESTMENT_ROUTE_PREFIXES.some((prefix) => to.startsWith(prefix));
    if (!inFlow) firstInvestment.abandon();
  };
}
