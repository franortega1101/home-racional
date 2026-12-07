import { legalAgreementsUpdateFor } from "@/scenario/data";
import { LEGAL_AGREEMENTS_UPDATE_QUERY_KEY } from "./legal-agreements-update-constants";

export const legalAgreementsUpdateQueryOptions = {
  queryKey: LEGAL_AGREEMENTS_UPDATE_QUERY_KEY,
  queryFn: legalAgreementsUpdateFor,
};
