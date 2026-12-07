import { useScenario } from "./store";

// Portafolio del detalle que se está mostrando (null en el home).
export function usePortfolioIdFromRoute(): string | null {
  return useScenario((state) => state.portafolio);
}
