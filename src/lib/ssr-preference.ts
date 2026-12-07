import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

const MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

const readCookie = createIsomorphicFn()
  .server((name: string) => getCookie(name) ?? null)
  .client((name: string) => {
    const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${name}=`));
    return entry ? entry.slice(name.length + 1) : null;
  });

export function createSsrPreference(name: string) {
  const sentToServer = typeof document === "undefined" ? null : readCookie(name);
  return {
    renderedByServer: () => (typeof document === "undefined" ? readCookie(name) : sentToServer),
    remember(value: string): void {
      if (typeof document === "undefined") return;
      document.cookie = `${name}=${value}; Path=/; Max-Age=${MAX_AGE_SECONDS}; SameSite=Lax`;
    },
  };
}
