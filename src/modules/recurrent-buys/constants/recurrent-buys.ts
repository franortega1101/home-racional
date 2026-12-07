import type { RecurrentBuy } from "@racional/api/recurrent-buys";

export const RECURRENT_BUYS_PATH = "/recurrent-buys";

export const RECURRENT_BUYS_SKELETON_ROWS = 5;

export const RECURRENT_BUY_DETAIL_SKELETON_ROWS = 4;

export const RECURRENT_BUYS_COPY = {
  listTitle: "Inversiones recurrentes",
  listSubtitle: "Consulta las compras programadas en tus Stocks.",
  listCardTitle: "Tus inversiones recurrentes",
  viewDetail: "Ver detalle",
  howTitle: "Cómo se ejecutan",
  howBody: "Las compras se realizan según la frecuencia configurada y el poder de compra disponible.",
  howHint: "Revisa el detalle de cada inversión para administrar su programación.",
  backToFeatures: "Volver a funcionalidades",
  detailSubtitle: "Consulta el monto y la programación de esta inversión.",
  beforeTitle: "Antes de cambiar",
  beforeBody: "Editar o eliminar esta programación afecta las futuras compras recurrentes.",
  beforeHint: "Las inversiones que ya tienes se mantienen.",
  backToList: "Volver a recurrentes",
  editTitle: "Editar inversión recurrente",
  editSubtitle: "Cambia el monto, la fecha de inicio o la frecuencia.",
  scheduleTitle: "Programación",
  summaryTitle: "Resumen",
  summaryHint:
    "Revisa la fecha de inicio y mantén poder de compra disponible para las próximas ejecuciones.",
  status: "Estado",
  assetTitle: (recurrentBuy: RecurrentBuy) => `${recurrentBuy.assetId} · ${recurrentBuy.assetName}`,
  rowDetail: (recurrentBuy: RecurrentBuy) =>
    `${recurrentBuy.amountFormatted} · ${recurrentBuy.frequencyLabel}`,
  listError: "No pudimos cargar tus compras recurrentes",
  emptyTitle: "Sin compras recurrentes",
  emptySubtitle: "Crea tu primera compra recurrente para invertir automáticamente",
  rowLabel: (recurrentBuy: RecurrentBuy) =>
    `Compra recurrente ${recurrentBuy.assetName} ${recurrentBuy.amountFormatted} ${recurrentBuy.frequencyLabel}`,
  detailTitle: "Detalle de inversión recurrente",
  detailsCardTitle: "Detalles de la orden",
  amount: "Monto",
  amountField: "Monto en USD",
  amountPlaceholder: "5",
  amountCurrency: "USD",
  frequency: "Frecuencia",
  startDate: "Inicio",
  created: "Creada",
  startDateField: "Fecha de inicio",
  frequencyQuestion: "¿Con qué frecuencia quieres invertir?",
  edit: "Editar",
  delete: "Eliminar",
  save: "Guardar cambios",
  saving: "Guardando...",
  cancel: "Cancelar",
  retry: "Reintentar",
  deleteTitle: "Eliminar compra recurrente",
  deleteMessage: (assetName: string) =>
    `¿Estás seguro de que quieres eliminar la compra recurrente de ${assetName}?`,
  errorTitle: "Error",
  deleteError: "No pudimos eliminar la compra recurrente",
  saveError: "No pudimos guardar los cambios",
  invalidAmountTitle: "Monto inválido",
  invalidAmount: "El monto mínimo es $5 USD",
  defaultError: "Ocurrió un error inesperado",
  restricted:
    "No se pudo crear la orden porque tu cuenta está restringida, para resolver esto contáctate con Soporte",
} as const;

export const RECURRENT_BUY_ERROR_CODE_COPY: ReadonlyMap<string, string> = new Map([
  ["RECURRENT_ORDER_NOT_FOUND", "No encontramos esta compra recurrente"],
  ["RECURRENT_ORDER_ACCESS_FORBIDDEN", "No tienes permiso para editar esta compra"],
  ["AMOUNT_BELOW_MINIMUM", "El monto debe ser al menos $5 USD"],
]);
