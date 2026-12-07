import { favoritesFor } from "@/scenario/data";
import { useScenarioData } from "@/scenario/hooks";

export function useHomeFavorites() {
  return useScenarioData(favoritesFor);
}
