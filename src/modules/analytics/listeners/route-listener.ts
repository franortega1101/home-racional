export interface RouteChange {
  from: string | null;
  to: string;
  search: URLSearchParams;
}

export type RouteListener = (change: RouteChange) => void;
