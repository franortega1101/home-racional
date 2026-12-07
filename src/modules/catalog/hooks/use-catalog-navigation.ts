import { useCallback } from "react";
import { useLocation, useNavigate, useSearch } from "@tanstack/react-router";
import { CATALOG_EXIT_PATH } from "@/modules/catalog/constants/catalog";

export function useCatalogFrom(): string {
  return useLocation({ select: (location) => location.href });
}

export function useCatalogNavigation() {
  const navigate = useNavigate();
  const from = useCatalogFrom();
  const search = useSearch({ strict: false });
  const origin = search.from;

  const goCatalog = useCallback(() => void navigate({ to: "/stocks", search: { from } }), [navigate, from]);
  const goBack = useCallback(() => {
    if (origin) {
      void navigate({ href: origin });
      return;
    }
    void navigate({ to: CATALOG_EXIT_PATH });
  }, [navigate, origin]);

  return { goCatalog, goBack };
}
