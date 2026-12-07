import { attributionSearchSchema } from "./attribution";

export function currentPageLocation(): string {
  const search = Object.fromEntries(new URLSearchParams(window.location.search));
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(attributionSearchSchema.parse(search))) {
    if (value !== undefined) query.set(name, String(value));
  }
  const queryString = query.toString();
  return `${window.location.origin}${window.location.pathname}${queryString ? `?${queryString}` : ""}`;
}
