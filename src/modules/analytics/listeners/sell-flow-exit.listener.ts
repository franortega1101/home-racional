import { SELL_FLOW_ROUTES } from "@/modules/analytics/constants/routes";
import type { SellFunnel } from "@/modules/analytics/funnels/sell.funnel";
import type { RouteListener } from "@/modules/analytics/listeners/route-listener";

const inSellFlow = (route: string | null) =>
  route !== null && SELL_FLOW_ROUTES.some((sellRoute) => sellRoute === route);

export function listenSellFlowExit(sell: SellFunnel): RouteListener {
  return ({ from, to }) => {
    if (inSellFlow(from) && !inSellFlow(to)) sell.reset();
  };
}
