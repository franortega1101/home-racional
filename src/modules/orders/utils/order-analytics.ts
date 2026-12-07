import { ORDER_TYPE, type OrderType } from "@racional/api/orders";
import { Currency } from "@racional/ui";
import {
  BUY_SOURCES,
  createFlowRun,
  itemCategoryOf,
  track,
  type EventParamsOf,
  type StockBuyEntryPoint,
  type StockSellEntryPoint,
} from "@/modules/analytics";
import { ORDER_SIDE, type OrderAsset, type OrderSide } from "@/modules/orders/constants/orders";

type BuySource = (typeof BUY_SOURCES)[keyof typeof BUY_SOURCES];

type PaymentType = "buying_power" | "khipu" | "banking_balance";

export function stockBuyPaymentType(hasDeposit: boolean, paidWithMoney: boolean): PaymentType {
  if (paidWithMoney) return "banking_balance";
  return hasDeposit ? "khipu" : "buying_power";
}

type StockOrderErrorCode = EventParamsOf<"stock_sell_fail">["error_code"];

type SellOrderType = Exclude<OrderType, typeof ORDER_TYPE.RECURRING>;

const ENTRY_POINT_BY_BUY_SOURCE = {
  home_wallet: "home_wallet",
  home_wallet_home: "home",
  home_stocks_info: "home_stocks_info",
  asset_detail: "asset_page",
  asset_ranking: "asset_ranking",
  first_investment: "first_investment",
} as const satisfies Record<BuySource, StockBuyEntryPoint>;

const SELL_ORDER_TYPE_PARAM = {
  [ORDER_TYPE.MARKET]: "market",
  [ORDER_TYPE.LIMIT]: "limit",
  [ORDER_TYPE.STOP]: "stop",
  [ORDER_TYPE.MARKET_IF_TOUCHED]: "market_if_touched",
} as const satisfies Record<SellOrderType, string>;

const BUY_ORDER_TYPE_PARAM = {
  ...SELL_ORDER_TYPE_PARAM,
  [ORDER_TYPE.RECURRING]: "recurring",
} as const satisfies Record<OrderType, string>;

function stockOrder<T extends string>(asset: OrderAsset, orderType: T, amountUSD: number) {
  return {
    item_id: asset.ticker,
    item_category: itemCategoryOf(asset.assetType),
    order_type: orderType,
    value: amountUSD,
    currency: Currency.USD,
  };
}

type StockOrder<T extends string> = ReturnType<typeof stockOrder<T>>;

type BuyOrderParam = (typeof BUY_ORDER_TYPE_PARAM)[OrderType];

type SellOrderParam = (typeof SELL_ORDER_TYPE_PARAM)[SellOrderType];

function isSellOrderType(orderType: OrderType): orderType is SellOrderType {
  return orderType !== ORDER_TYPE.RECURRING;
}

const ORDER_ROUTES = [
  "/stocks/",
  "/stocks/$market",
  "/assets/$assetId",
  "/favorites/$assetId",
  "/positions/$assetId",
] as const;

const buyRun = createFlowRun<StockBuyEntryPoint, StockOrder<BuyOrderParam> & { payment_type: PaymentType }>(
  ORDER_ROUTES,
);

const sellRun = createFlowRun<StockSellEntryPoint, StockOrder<SellOrderParam>>(ORDER_ROUTES);

export const stockBuyAnalytics = {
  begin: (source: BuySource, itemId?: string) => {
    const entryPoint = ENTRY_POINT_BY_BUY_SOURCE[source];
    buyRun.begin(entryPoint);
    track("stock_buy_begin", { entry_point: entryPoint, item_id: itemId });
  },
  ensureBegin: (source: BuySource, itemId: string) => {
    if (buyRun.entryPoint()) return;
    stockBuyAnalytics.begin(source, itemId);
  },
  order: (asset: OrderAsset, orderType: OrderType, amountUSD: number, paymentType: PaymentType) => {
    buyRun.ensure("asset_page");
    buyRun.setContext({
      ...stockOrder(asset, BUY_ORDER_TYPE_PARAM[orderType], amountUSD),
      payment_type: paymentType,
    });
  },
  complete: (transactionId: string) => {
    const entryPoint = buyRun.entryPoint();
    const order = buyRun.context();
    if (!entryPoint || !order) return;
    track("stock_buy_complete", { ...order, entry_point: entryPoint, transaction_id: transactionId });
    buyRun.clear();
  },
  fail: (errorCode: StockOrderErrorCode) => {
    const entryPoint = buyRun.entryPoint();
    const order = buyRun.context();
    if (!entryPoint || !order) return;
    track("stock_buy_fail", { ...order, entry_point: entryPoint, error_code: errorCode });
  },
};

export const stockSellAnalytics = {
  begin: (itemId: string) => {
    sellRun.begin("asset_page");
    track("stock_sell_begin", { entry_point: "asset_page", item_id: itemId });
  },
  ensureBegin: (itemId: string) => {
    if (sellRun.entryPoint()) return;
    stockSellAnalytics.begin(itemId);
  },
  order: (asset: OrderAsset, orderType: OrderType, amountUSD: number) => {
    if (!isSellOrderType(orderType)) return;
    sellRun.ensure("asset_page");
    sellRun.setContext(stockOrder(asset, SELL_ORDER_TYPE_PARAM[orderType], amountUSD));
  },
  complete: (transactionId: string) => {
    const entryPoint = sellRun.entryPoint();
    const order = sellRun.context();
    if (!entryPoint || !order) return;
    track("stock_sell_complete", { ...order, entry_point: entryPoint, transaction_id: transactionId });
    sellRun.clear();
  },
  fail: (errorCode: StockOrderErrorCode) => {
    const entryPoint = sellRun.entryPoint();
    const order = sellRun.context();
    if (!entryPoint || !order) return;
    track("stock_sell_fail", { ...order, entry_point: entryPoint, error_code: errorCode });
  },
};

export function ensureOrderBegin(side: OrderSide, itemId: string): void {
  if (side === ORDER_SIDE.SELL) {
    stockSellAnalytics.ensureBegin(itemId);
    return;
  }
  stockBuyAnalytics.ensureBegin(BUY_SOURCES.ASSET_DETAIL, itemId);
}
