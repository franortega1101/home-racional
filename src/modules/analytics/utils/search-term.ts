const SEARCH_TERM_MAX_LENGTH = 30;

const OTHER_SEARCH_TERM = "(other)";

export function normalizeSearchTerm(raw: string): string | null {
  const term = raw.trim().toLowerCase().replace(/\s+/g, " ");
  return term ? term.slice(0, SEARCH_TERM_MAX_LENGTH) : null;
}

export function allowedSearchTerm(term: string, assetLabels: readonly string[]): string {
  return assetLabels.some((label) => label.toLowerCase().includes(term)) ? term : OTHER_SEARCH_TERM;
}
