export interface ProUpsellCopy {
  title: string;
  subtitle: string;
}

export const PRO_REQUIRED_ERROR_CODE = "PRO_SUBSCRIPTION_REQUIRED";

export const PRO_UPSELL_SUBTITLE =
  "Puedes suscribirte mensual o anualmente, y cancelar tu suscripción cuando quieras";

export const PRO_UPSELL_COPY = {
  cta: "Conocer Pro",
  generic: {
    title: "Esta funcionalidad es exclusiva de Racional Pro",
    subtitle: PRO_UPSELL_SUBTITLE,
  },
  extendedHours: {
    title: "Conviértete en Pro para operar en Horario Extendido",
    subtitle: PRO_UPSELL_SUBTITLE,
  },
} as const;
