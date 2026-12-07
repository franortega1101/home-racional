import { AsyncLocalStorage } from "node:async_hooks";
import { BANKING_DEMO_PARAMS } from "../banking-constants";

const demoStorage = new AsyncLocalStorage<boolean>();

export function runWithBankingDemo<T>(enabled: boolean, fn: () => T): T {
  return demoStorage.run(enabled, fn);
}

export function demoParams(): Partial<typeof BANKING_DEMO_PARAMS> {
  return demoStorage.getStore() ? BANKING_DEMO_PARAMS : {};
}
