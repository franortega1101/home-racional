import { useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";

export function useSectionNavigation() {
  const navigate = useNavigate();
  const goToMovements = useCallback(
    () => navigate({ to: "/movements" }),
    [navigate],
  );
  const goToReads = useCallback(() => navigate({ to: "/reads" }), [navigate]);
  const goToFavorites = useCallback(
    () => navigate({ to: "/favorites" }),
    [navigate],
  );
  const goToDiscover = useCallback(
    () => navigate({ to: "/discover" }),
    [navigate],
  );
  const goToThemes = useCallback(() => navigate({ to: "/themes" }), [navigate]);
  return { goToMovements, goToReads, goToFavorites, goToDiscover, goToThemes };
}
