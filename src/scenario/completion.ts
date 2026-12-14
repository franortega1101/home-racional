// Misión de Useberry: al llegar a ciertos lugares, tras unos segundos, hay un cambio de página real a la
// pantalla final de la versión (`<versión>/listo/`). Useberry no reconoce como término un link con `#`.

// Solo el Portafolio objetivo de la misión completa la tarea. Abrir o desplegar otro no redirige.
// Abierto como archivo (file://) el navegador no resuelve `carpeta/` a su index.html: hay que nombrarlo.
export function pagePath(folder: string): string {
  return window.location.protocol === "file:" ? `${folder}index.html` : folder;
}

export const TARGET_PORTFOLIO_ID = "portafolio-retiro";

export const COMPLETION = {
  DETAIL: { delayMs: 2000 },
  EXPAND: { delayMs: 1000 },
} as const;

type Completion = (typeof COMPLETION)[keyof typeof COMPLETION];

export function scheduleCompletion({ delayMs }: Completion): () => void {
  const timer = window.setTimeout(() => {
    window.location.assign(new URL(pagePath("listo/"), window.location.href.split("#")[0]).toString());
  }, delayMs);
  return () => window.clearTimeout(timer);
}
