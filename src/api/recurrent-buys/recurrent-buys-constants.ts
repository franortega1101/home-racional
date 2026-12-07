export const RECURRENT_BUYS_QUERY_KEY = ["recurrent-buys"] as const;

export const RECURRENT_BUYS_LIST_QUERY_KEY = [...RECURRENT_BUYS_QUERY_KEY, "list"] as const;

export const recurrentBuyQueryKey = (id: string) =>
  [...RECURRENT_BUYS_QUERY_KEY, "detail", id] as const;

export const RECURRENT_BUY_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
} as const;
