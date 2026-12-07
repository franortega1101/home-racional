// Prototipo: las imágenes de public/ de racional web se importan desde src/static.
import staticAsset13 from "@/static/orders/buy-recurring.webp";
import { ORDER_PERIODICITY, ORDER_TYPE, type OrderType } from "@racional/api/orders";
import { PRO_UPSELL_SUBTITLE, type ProUpsellCopy } from "@/modules/subscription/constants/pro-gate";

export const ORDER_SIDE = {
  BUY: "buy",
  SELL: "sell",
} as const;
export type OrderSide = (typeof ORDER_SIDE)[keyof typeof ORDER_SIDE];

export const ORDER_INTENT = {
  BUY: "buy",
  SELL: "sell",
  RECURRING: "recurring",
} as const;
export const ORDER_INTENT_VALUES = [
  ORDER_INTENT.BUY,
  ORDER_INTENT.SELL,
  ORDER_INTENT.RECURRING,
] as const;
export type OrderIntent = (typeof ORDER_INTENT)[keyof typeof ORDER_INTENT];

export interface OrderExecution {
  side: OrderSide;
  orderType: OrderType;
}

export function intentToOrder(intent: OrderIntent): OrderExecution {
  switch (intent) {
    case ORDER_INTENT.SELL:
      return { side: ORDER_SIDE.SELL, orderType: ORDER_TYPE.MARKET };
    case ORDER_INTENT.RECURRING:
      return { side: ORDER_SIDE.BUY, orderType: ORDER_TYPE.RECURRING };
    default:
      return { side: ORDER_SIDE.BUY, orderType: ORDER_TYPE.MARKET };
  }
}

export interface OrderAsset {
  assetId: string;
  name: string;
  ticker: string;
  logo?: string;
  price: number;
  priceLabel: string;
  currency: string;
  extendedHoursEnabled: boolean;
  assetType?: string;
}

export const AMOUNT_UNIT = {
  USD: "usd",
  SHARES: "shares",
} as const;
export type AmountUnit = (typeof AMOUNT_UNIT)[keyof typeof AMOUNT_UNIT];

export interface MarketValues {
  amount: string;
  unit: AmountUnit;
}

export const AMOUNT_DECIMALS = {
  [AMOUNT_UNIT.USD]: 2,
  [AMOUNT_UNIT.SHARES]: 8,
} as const;


export const MOVEMENT_TYPE_BY_SIDE = {
  buy: "stock_buy",
  sell: "stock_sell",
} as const;

export interface OrderTypeOption {
  value: OrderType;
  label: string;
  description: string;
  isPro: boolean;
  buyOnly: boolean;
}

export const ORDER_TYPES: OrderTypeOption[] = [
  {
    value: ORDER_TYPE.MARKET,
    label: "Mercado",
    description: "Al mejor precio disponible en el mercado.",
    isPro: false,
    buyOnly: false,
  },
  {
    value: ORDER_TYPE.RECURRING,
    label: "Recurrente",
    description: "Invierte automáticamente con la frecuencia que quieras.",
    isPro: true,
    buyOnly: true,
  },
  {
    value: ORDER_TYPE.LIMIT,
    label: "Límite",
    description: "Ejecuta solo a un precio que definas o mejor.",
    isPro: true,
    buyOnly: false,
  },
  {
    value: ORDER_TYPE.STOP,
    label: "Stop",
    description: "Se activa cuando el precio cruza un nivel.",
    isPro: true,
    buyOnly: false,
  },
  {
    value: ORDER_TYPE.MARKET_IF_TOUCHED,
    label: "MIT",
    description: "Ejecuta a mercado al tocar un precio objetivo.",
    isPro: true,
    buyOnly: false,
  },
];

export function orderTypeLabel(orderType: OrderType): string {
  return ORDER_TYPES.find((option) => option.value === orderType)?.label ?? "";
}

export const EXTENDED_HOURS_ORDER_TYPES: readonly OrderType[] = [
  ORDER_TYPE.MARKET,
  ORDER_TYPE.LIMIT,
];

export const ORDER_VIEW = {
  AMOUNT: "amount",
  REVIEW: "review",
} as const;

export const ORDER_PAYMENT_METHOD = {
  BUYING_POWER: "buying_power",
  MONEY: "money",
  KHIPU: "khipu",
} as const;

export type OrderPaymentMethod = (typeof ORDER_PAYMENT_METHOD)[keyof typeof ORDER_PAYMENT_METHOD];

export const ORDER_PAYMENT_COPY = {
  title: "Forma de pago",
  buyingPower: "Poder de compra",
  money: "Money",
  moneyBalance: "Saldo Money",
  bankTransfer: "Ver datos para transferir",
  bankTransferSubtitle: "Copia y pega en tu banco.",
  khipu: "Depositar desde mi banco",
  khipuSubtitle: "Transferir por Khipu.",
  available: (amount: string) => `Tienes ${amount}`,
  moneyEstimate: (clp: string, shares: string) => `Estimado ${clp} · ${shares} acciones`,
  moneyEstimateClp: (clp: string) => `Estimado ${clp}`,
  payApprox: "Pagarás aprox.",
  pay: "Pagarás",
  fxRate: "Tipo de cambio",
  orderType: "Tipo orden",
  confirm: "Confirmar",
  successAction: "Compra creada de",
  successConnector: "en",
  successBody:
    "Te avisaremos cuando tu compra esté completada. Tu orden se ejecutará con tu saldo de Money App.",
  passkeyAction: (amount: string, ticker: string) => `Comprar ${amount} en ${ticker}`,
} as const;

export const SUBMISSION_PHASE = {
  IDLE: "idle",
  SUBMITTING: "submitting",
  KHIPU: "khipu",
  SUCCESS: "success",
  ERROR: "error",
} as const;
export type SubmissionPhase = (typeof SUBMISSION_PHASE)[keyof typeof SUBMISSION_PHASE];

export const ORDER_VALIDATION = {
  MIN_AMOUNT: "min_amount",
  MIN_POSITION_AMOUNT: "min_position_amount",
  INSUFFICIENT_FUNDS: "insufficient_funds",
  OVER_AVAILABLE: "over_available",
  OVER_POSITION: "over_position",
  INSUFFICIENT_SHARES: "insufficient_shares",
  MIN_SHARES_BUY: "min_shares_buy",
  MIN_SHARES_SELL: "min_shares_sell",
  INTEGER_SHARES: "integer_shares",
  PRICE_ABOVE_MARKET: "price_above_market",
  PRICE_BELOW_MARKET: "price_below_market",
  PRICE_MUST_BE_GTE_MARKET: "price_must_be_gte_market",
  PRICE_MUST_BE_LT_MARKET: "price_must_be_lt_market",
  PRICE_MUST_BE_GT_MARKET: "price_must_be_gt_market",
  PRICE_UNAVAILABLE: "price_unavailable",
  PRICE_UNAVAILABLE_USE_BALANCE: "price_unavailable_use_balance",
  REQUIRED: "required",
} as const;
export type OrderValidationCode = (typeof ORDER_VALIDATION)[keyof typeof ORDER_VALIDATION];

export const ORDER_VALIDATION_COPY: ReadonlyMap<OrderValidationCode, string> = new Map([
  [ORDER_VALIDATION.MIN_AMOUNT, "Ingresa al menos USD 5,00"],
  [ORDER_VALIDATION.MIN_POSITION_AMOUNT, "El monto mínimo es USD 5,00"],
  [ORDER_VALIDATION.INSUFFICIENT_FUNDS, "No tienes suficientes dólares"],
  [ORDER_VALIDATION.OVER_AVAILABLE, "Monto mayor al disponible"],
  [ORDER_VALIDATION.OVER_POSITION, "Monto excede el valor de tu posición"],
  [ORDER_VALIDATION.INSUFFICIENT_SHARES, "No tienes suficientes acciones"],
  [ORDER_VALIDATION.MIN_SHARES_BUY, "Debes comprar al menos 1 acción"],
  [ORDER_VALIDATION.MIN_SHARES_SELL, "Debes vender al menos 1 acción"],
  [ORDER_VALIDATION.INTEGER_SHARES, "Ingresa un número entero de acciones"],
  [ORDER_VALIDATION.PRICE_ABOVE_MARKET, "Precio ingresado es mayor al actual"],
  [ORDER_VALIDATION.PRICE_BELOW_MARKET, "Precio ingresado es menor al actual"],
  [ORDER_VALIDATION.PRICE_MUST_BE_GTE_MARKET, "Precio debe ser mayor o igual al actual"],
  [ORDER_VALIDATION.PRICE_MUST_BE_LT_MARKET, "Precio debe ser menor al actual"],
  [ORDER_VALIDATION.PRICE_MUST_BE_GT_MARKET, "Precio debe ser mayor al actual"],
  [ORDER_VALIDATION.PRICE_UNAVAILABLE, "No pudimos obtener el precio"],
  [
    ORDER_VALIDATION.PRICE_UNAVAILABLE_USE_BALANCE,
    "No tenemos el precio de esta acción en este momento. Usa tus dólares disponibles.",
  ],
  [ORDER_VALIDATION.REQUIRED, "Requerido"],
]);

export const ORDERS_COPY = {
  buy: "Comprar",
  sell: "Vender",
  orderType: "Tipo de orden",
  marketPrice: "Precio de mercado",
  estimatedTotal: "Total estimado",
  amountLabel: "Monto",
  unitLabelBuy: "Comprar en",
  unitLabelSell: "Vender en",
  unitShares: "Acciones",
  sharesPrefix: "#",
  available: "Disponible",
  shortfall: "Te faltan",
  max: "Máx",
  buyingPower: "Poder de Compra",
  estimatedShares: "Acciones est.",
  estimatedAmount: "Monto est.",
  estimatedPrice: "Precio est.",
  nearFullPosition:
    "La orden se enviará por cantidad de acciones y el monto final puede variar según el precio de ejecución.",
  commission: "Comisión",
  orderTotal: "Total de la orden",
  khipuDeposit: "Depósito con Khipu",
  continueCta: "Continuar",
  reviewBuy: "Revisar compra",
  reviewSell: "Revisar venta",
  sharesSuffix: "acciones",
  editOrder: "Editar orden",
  close: "Cerrar",
  done: "Listo",
  back: "Volver",
  retry: "Reintentar",
  creating: "Estamos creando la orden",
  successBuy: "¡Compra creada!",
  successSell: "¡Venta creada!",
  createRecurring: "Crear compra recurrente",
  viewRecurring: "Ver compras recurrentes",
  viewDetails: "Ver detalles",
  createdDisclaimer: "Tu orden será ejecutada por DriveWealth LLC, miembro de FINRA.",
  notActivated: "Activa tu cuenta para comenzar a invertir.",
  restricted: "Tu cuenta está restringida. Para resolver esto contáctate con Soporte.",
  marketClosed: "El mercado está cerrado. Tu orden se enviará en la próxima apertura.",
  extendedHoursClosed:
    "El horario extendido terminó. Confirma de nuevo para enviarla como orden normal.",
  extendedHoursSwitch: "Ejecutar orden instantáneamente en Horario Extendido.",
  schedule: "Horario",
  scheduleExtended: "Extendido",
  scheduleRegular: "Mercado",
  emptyValue: "—",
  pricePending: (currency: string) => `${currency} —`,
  disclaimerBuy:
    "Al continuar, los dólares serán enviados y la orden ejecutada en tu cuenta de DriveWealth LLC.",
  disclaimerSell: "Al confirmar, tu orden será enviada a DriveWealth LLC para su ejecución.",
  depositTooSmall: "El depósito mínimo con Khipu es CLP 5.000",
  limitPrice: "Precio Límite",
  stopPrice: "Precio Stop",
  activationPrice: "Precio de Activación",
  quantity: "Número de acciones",
  frequency: "Frecuencia",
  startDate: "Fecha de inicio",
  nextPurchase: "Próxima compra",
  currentPrice: "Precio actual:",
  availablePrefix: "Disponible:",
  paymentMethod: "Forma de pago",
  paymentBuyingPower: "Poder de Compra",
  startDatePlaceholder: "Elegir",
  panelError: "No pudimos cargar la información para operar.",
  loadError: "No pudimos cargar la información.",
  cancel: "Cancelar",
} as const;

export const OPTIMISTIC_ORDER_COPY = {
  heroBuy: (amount: string, name: string, ticker: string) =>
    `Estamos enviando tu orden de ${amount} en acciones de ${name} (${ticker}).`,
  heroSell: (amount: string, name: string, ticker: string) =>
    `Estamos enviando tu orden de venta de ${amount} en acciones de ${name} (${ticker}).`,
  heroSellShares: (shares: string, name: string, ticker: string) =>
    `Estamos enviando tu orden de venta de ${shares} acciones de ${name} (${ticker}).`,
  titleBuy: "Compra",
  titleSell: "Venta",
  details: "Detalle",
  validity: "Vigencia",
  validityUntilCancelled: "Hasta cancelar",
  paymentMethod: "Forma de pago",
  buyingPower: "Poder de Compra",
  stepSent: "Orden enviada",
  stepBought: "Acciones compradas",
  stepSold: "Acciones vendidas",
} as const;

export const PERIODICITY_LABELS = {
  daily: "Diaria",
  weekly: "Semanal",
  monthly: "Mensual",
} as const;

const WEEKDAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"] as const;

export const PERIODICITY_OPTIONS = [
  {
    value: ORDER_PERIODICITY.MONTHLY,
    label: PERIODICITY_LABELS.monthly,
    describe: (date: Date) => `El día ${date.getDate()} de cada mes`,
  },
  {
    value: ORDER_PERIODICITY.WEEKLY,
    label: PERIODICITY_LABELS.weekly,
    describe: (date: Date) => `Los ${WEEKDAYS[date.getDay()]} de cada semana`,
  },
  {
    value: ORDER_PERIODICITY.DAILY,
    label: PERIODICITY_LABELS.daily,
    describe: () => "Todos los días hábiles bursátiles de EEUU",
  },
] as const;

export const RECURRING_UPSELL: ProUpsellCopy = {
  title: "Conviértete en Pro para acceder a inversiones recurrentes",
  subtitle: PRO_UPSELL_SUBTITLE,
};

export const ORDER_SIDE_TABS = [
  { value: ORDER_SIDE.BUY, label: ORDERS_COPY.buy },
  { value: ORDER_SIDE.SELL, label: ORDERS_COPY.sell },
];

export type OrderSideTabs = typeof ORDER_SIDE_TABS;

export function upsellForOrderType(orderType: OrderType): ProUpsellCopy {
  return {
    title: `Conviértete en Pro para acceder a órdenes ${orderTypeLabel(orderType)}`,
    subtitle: PRO_UPSELL_SUBTITLE,
  };
}

export function upsellForTransactionLimit(maxTrades: number): ProUpsellCopy {
  return {
    title: `Llegaste a tus ${maxTrades} transacciones del mes`,
    subtitle: `Tu plan Racional Free incluye hasta ${maxTrades} transacciones de acciones al mes. No te cobramos comisión por ninguna. Puedes seguir vendiendo cuando quieras, y volver a comprar el próximo mes o pasarte a Racional Pro para operar sin límite mensual.`,
  };
}

export const EXTENDED_HOURS_COPY = {
  title: "Horario extendido",
  bodyPrefix: "Al continuar, estarás aceptando los ",
  termsLink: "Términos y Condiciones de Horario Extendido",
  bodyMiddle: (preOpen: string, preClose: string, postOpen: string, postClose: string) =>
    `, y podrás comprar y vender entre las ${preOpen}-${preClose} y ${postOpen}-${postClose}, según la hora actual de Santiago. Ten en cuenta que estos horarios pueden traer riesgos, como menor liquidez y mayor volatilidad que en horario normal. `,
  learnMoreLink: "Conocer más",
  bodySuffix: ".",
  accept: "Aceptar",
  enabledToast: "Activaste el Horario Extendido",
  error: "No pudimos activar el Horario Extendido. Inténtalo nuevamente.",
  termsUrl: "https://legal.drivewealth.com/extended-hours-trading-disclosures",
  learnMoreUrl: "https://ayuda.racional.cl/es/articles/7834650-que-es-el-horario-extendido",
} as const;

export interface ExtendedHoursAgreement {
  agreementOpen: boolean;
  closeAgreement: () => void;
  accept: () => void;
  accepting: boolean;
  acceptFailed: boolean;
}

export function orderSuccessLines(name: string, ticker: string): readonly [string, string] {
  return [`Tu orden de ${name} (${ticker}) está en proceso.`, "Te avisaremos cuando esté completada."];
}

export function orderCreatedTitle(side: OrderSide, ticker: string): string {
  return `${side === ORDER_SIDE.BUY ? ORDERS_COPY.buy : ORDERS_COPY.sell} ${ticker}`;
}

export interface OrderTakeoverActions {
  close: () => void;
  startRecurring: () => void;
  restart: (side: OrderSide) => void;
}

export const ORDER_CREATED_VIEW = {
  CONFIRMATION: "confirmation",
  DETAIL: "detail",
} as const;

export type OrderCreatedView = (typeof ORDER_CREATED_VIEW)[keyof typeof ORDER_CREATED_VIEW];

export function sellEmptyMessage(ticker: string): string {
  return `No tienes acciones de ${ticker} para vender`;
}

export const ORDER_DEPOSIT_COPY = {
  note: (clp: string, usd: string, rate: string) =>
    `Estarás depositando ${clp} para comprar ≈ ${usd} a un tipo de cambio estimado de ${rate}.`,
} as const;

export const ORDER_ILLUSTRATION_COPY = {
  price: "Precio",
  limitPrice: "Precio límite",
  stopPrice: "Precio Stop",
  activationPrice: "Precio activación",
  buy: "Compra",
  buyOrder: "Orden de compra",
} as const;

export const ORDER_ILLUSTRATION = {
  BUY_LIMIT: "buy-limit",
  BUY_STOP: "buy-stop",
  BUY_MIT: "buy-mit",
  SELL_LIMIT: "sell-limit",
  SELL_STOP: "sell-stop",
  SELL_MIT: "sell-mit",
} as const;

export type OrderIllustration = (typeof ORDER_ILLUSTRATION)[keyof typeof ORDER_ILLUSTRATION];

export type OrderTypeVisual =
  | { kind: "image"; src: string }
  | { kind: "illustration"; id: OrderIllustration };

export interface OrderTypeInfo {
  title: string;
  visual: OrderTypeVisual;
  description: readonly string[];
}

export const ORDER_TYPE_INFO: Record<OrderSide, Partial<Record<OrderType, OrderTypeInfo>>> = {
  [ORDER_SIDE.BUY]: {
    [ORDER_TYPE.MARKET_IF_TOUCHED]: {
      title: "MIT",
      visual: { kind: "illustration", id: ORDER_ILLUSTRATION.BUY_MIT },
      description: [
        "Si el precio disminuye bajo el precio de activación, se creará una compra a valor de mercado de ese momento.",
        "El precio de ejecución puede ser distinto al precio de activación, ya que éste último gatilla una orden de mercado.",
        "El precio de activación debe ser menor al precio actual de mercado, y la orden expira en 90 días.",
      ],
    },
    [ORDER_TYPE.STOP]: {
      title: "Stop",
      visual: { kind: "illustration", id: ORDER_ILLUSTRATION.BUY_STOP },
      description: [
        "Crearás una orden de compra stop, si el precio supera el precio stop, se creará una compra a valor de mercado de ese momento.",
        "El precio de ejecución puede ser distinto al precio stop, ya que éste último gatilla una orden de mercado.",
        "El precio stop debe ser mayor al precio actual de mercado, y la orden expira en 90 días.",
      ],
    },
    [ORDER_TYPE.LIMIT]: {
      title: "Límite",
      visual: { kind: "illustration", id: ORDER_ILLUSTRATION.BUY_LIMIT },
      description: [
        "Al crear una orden a precio límite, tendrás certeza del precio de ejecución, si es que la orden es completada.",
        "El precio límite debe ser menor al actual de mercado, y la orden debe ser según cantidad de acciones.",
        "Es posible recibir un precio de ejecución mejor al solicitado.",
      ],
    },
    [ORDER_TYPE.RECURRING]: {
      title: "Recurrente",
      visual: { kind: "image", src: staticAsset13 },
      description: [
        "Compra automáticamente y con la frecuencia que quieras, Configura una inversión automática y deja que Racional invierta por ti cada semana o mes",
      ],
    },
  },
  [ORDER_SIDE.SELL]: {
    [ORDER_TYPE.MARKET_IF_TOUCHED]: {
      title: "MIT",
      visual: { kind: "illustration", id: ORDER_ILLUSTRATION.SELL_MIT },
      description: [
        "Si el precio aumenta sobre el precio de activación, se creará una venta a valor de mercado de ese momento.",
        "El precio de ejecución puede ser distinto al precio de activación, ya que éste último gatilla una orden de mercado.",
        "El precio de activación debe ser mayor al precio actual de mercado, y la orden expira en 90 días.",
      ],
    },
    [ORDER_TYPE.STOP]: {
      title: "Stop",
      visual: { kind: "illustration", id: ORDER_ILLUSTRATION.SELL_STOP },
      description: [
        "Si el precio disminuye bajo el precio stop, se creará una venta a valor de mercado de ese momento.",
        "El precio de ejecución puede ser distinto al precio stop, ya que éste último gatilla una orden de mercado.",
        "El precio stop debe ser menor al precio actual de mercado, y la orden expira en 90 días.",
      ],
    },
    [ORDER_TYPE.LIMIT]: {
      title: "Límite",
      visual: { kind: "illustration", id: ORDER_ILLUSTRATION.SELL_LIMIT },
      description: [
        "Al crear una orden a precio límite, tendrás certeza del precio de ejecución, si es que la orden es completada.",
        "El precio límite debe ser mayor al actual de mercado, y la orden debe ser según cantidad de acciones.",
        "La orden expira en 90 días desde su creación. Es posible recibir un precio de ejecución mejor al solicitado.",
      ],
    },
  },
};

export const ORDER_TYPE_INFO_COPY = {
  continue: "Continuar",
  dontShowAgain: "No volver a mostrar",
  close: "Cerrar",
} as const;

export const RECURRING_REVIEW_NOTES: readonly string[] = [
  "La inversión recurrente se ejecutará automáticamente a precio de mercado, a las 9:30 AM, hora de Nueva York, con la frecuencia que elegiste.",
  "Asegúrate de tener Poder de Compra suficiente para cada ejecución. Podrás editar o cancelar esta inversión cuando quieras.",
];
