// Prototipo: las imágenes de public/ de racional web se importan desde src/static.
import staticAsset4 from "@/static/onboarding/boost.webp";
export const BOOST_IMAGE = staticAsset4;
export const BOOST_TITLE = "Activar Boost";
export const BOOST_MODAL_DESCRIPTION =
  "Gana intereses prestando tus acciones a través del programa de Préstamo de Valores. Si hay demanda por tus acciones, recibirás intereses en tu Billetera automáticamente.";

export const BOOST_COPY = {
  confirm: "Confirmar",
  learnMore: "Conocer más sobre Boost",
  footerPrefix: "Al confirmar aceptas los ",
  terms: "Términos y Condiciones",
  footerMiddle: " y ",
  risks: "Riesgos Asociados",
  error: "No pudimos activar Boost. Intenta de nuevo.",
} as const;

export const BOOST_MODAL = { OPEN: "open", CLOSED: "closed" } as const;
export type BoostModalState = (typeof BOOST_MODAL)[keyof typeof BOOST_MODAL];
