import { useLegalDocumentLinks } from "@racional/api/legal-documents";

export function useBoostLinks() {
  const { data } = useLegalDocumentLinks();

  return {
    termsUrl: data.drivewealth.stocksBoostTerms ?? undefined,
    risksUrl: data.securityLending.disclosureUrl ?? undefined,
    learnMoreUrl:
      data.securityLending.articleUrl ?? data.drivewealth.stocksBoostInfo ?? undefined,
  };
}
