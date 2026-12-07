import { useNavigate } from "@tanstack/react-router";
import type { CreationSearch } from "@/modules/portfolios/creation/constants/creation";

export function useCreatePortfolioNavigation(search?: Pick<CreationSearch, "entry" | "entryPoint">) {
  const navigate = useNavigate();
  return () => void navigate({ to: "/portfolios/new", search });
}
