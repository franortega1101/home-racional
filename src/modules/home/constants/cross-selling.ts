// Prototipo: las imágenes de public/ de racional web se importan desde src/static.
import staticAsset2 from "@/static/home/portfolio-cta.webp";
export const CROSS_SELLING_COPY = {
  stocksEmpty: {
    title: "Compra tu Stock favorita",
    description: "Invierte en empresas como Apple, Tesla y Amazon, directo en EE.UU.",
    action: "Comprar Stocks",
    secondary: "Cómo funciona",
    helpUrl: "https://ayuda.racional.cl/es/articles/5671548-como-funciona-racional-stocks",
  },
  portfoliosEmpty: {
    title: "Tu primer Portafolio te espera",
    description:
      "Diversifica tu plata combinando varias inversiones. Es la forma más fácil de invertir.",
    action: "Crear Portafolio",
    secondary: "Cómo funciona",
    helpUrl: "https://ayuda.racional.cl/es/articles/5671759-como-funciona-racional-portafolios",
  },
  portfoliosUnfunded: {
    title: "Tu Portafolio está listo",
    description: "Deposita para empezar a invertir en él.",
    action: "Depositar",
    secondary: "Cómo funciona",
    helpUrl: "https://ayuda.racional.cl/es/articles/5671759-como-funciona-racional-portafolios",
  },
  close: "Cerrar",
} as const;

export const CROSS_SELLING_PRODUCT = {
  STOCKS: "stocks",
  PORTFOLIOS: "portfolios",
} as const;

export type CrossSellingProduct =
  (typeof CROSS_SELLING_PRODUCT)[keyof typeof CROSS_SELLING_PRODUCT];

export const CROSS_SELLING_IMAGE = {
  portfolios: staticAsset2,
} as const;
