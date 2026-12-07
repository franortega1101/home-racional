export const DEPOSIT_BANNER_COPY = {
  single: {
    title: (amount: string) => `Invertir ${amount}`,
    description: "Elige dónde invertir tu depósito",
    action: "Invertir",
  },
  prize: {
    title: (amount: string) => `¡Ganaste ${amount}!`,
    description: "Elige en qué quieres invertir tu premio de referido",
    action: "Invertir premio",
  },
  multipleTitle: (count: number) => `Tienes ${count} depósitos por distribuir`,
  close: "Cerrar",
} as const;
