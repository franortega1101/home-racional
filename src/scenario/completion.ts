// Misión de Useberry: al llegar a ciertos lugares, tras unos segundos, se redirige a la pantalla de
// completitud (public/completado.html), que es el mismo link para los tres prototipos.
import { scenarioStore } from "./store";

export const COMPLETION = {
  DETAIL: { delayMs: 2000 },
  EXPAND: { delayMs: 1000 },
} as const;

type Completion = (typeof COMPLETION)[keyof typeof COMPLETION];

export function scheduleCompletion({ delayMs }: Completion): () => void {
  const timer = window.setTimeout(() => {
    try {
      window.sessionStorage.setItem("completado.clave", scenarioStore.state.prototipo ?? "");
    } catch {
      // Sin storage: el botón de volver irá a Control.
    }
    window.location.assign(new URL("completado.html", window.location.href).toString());
  }, delayMs);
  return () => window.clearTimeout(timer);
}
