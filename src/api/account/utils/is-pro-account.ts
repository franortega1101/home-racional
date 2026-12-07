import { ACCOUNT_SUBSCRIPTION } from "../account-constants";
import type { AccountInfo } from "../domain/types";

export function isProAccount(account: AccountInfo): boolean {
  return account.subscription === ACCOUNT_SUBSCRIPTION.PRO;
}
