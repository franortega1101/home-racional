// Reemplazo mínimo de @tanstack/react-query: los datos vienen del escenario (src/scenario/data.ts).
import type { ReactNode } from "react";

export interface QueryClient {
  invalidateQueries(options?: unknown): Promise<void>;
  fetchQuery<T>(options: { queryFn?: () => T | Promise<T>; [key: string]: unknown }): Promise<T>;
  removeQueries(options?: unknown): void;
}

const client: QueryClient = {
  invalidateQueries: () => Promise.resolve(),
  fetchQuery: (options) =>
    options.queryFn ? Promise.resolve(options.queryFn()) : Promise.reject(new Error("sin datos")),
  removeQueries: () => {},
};

export function useQueryClient(): QueryClient {
  return client;
}

export function QueryErrorResetBoundary({ children }: { children: (value: { reset: () => void }) => ReactNode }) {
  return <>{children({ reset: () => {} })}</>;
}
