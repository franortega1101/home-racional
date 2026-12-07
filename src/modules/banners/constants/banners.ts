// Prototipo: las imágenes de public/ de racional web se importan desde src/static.
import staticAsset6 from "@/static/pro-alert-badge.webp";
import { BANNER_ID } from "@racional/api/banners";

export const PRO_BANNER_BADGE = staticAsset6;

export const PROMO_BANNERS_LABEL = "Promociones";

export const SUBSCRIPTION_BANNER_ID_PREFIXES: string[] = [
  BANNER_ID.SUBSCRIPTION_PREFIX,
  BANNER_ID.ACTIVATE_SUBSCRIPTION_PREFIX,
];
