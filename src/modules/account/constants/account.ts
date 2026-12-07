import { z } from "zod";
import {
  ACCOUNT_STATUS,
  CARD_PRODUCT_TYPE,
  CARD_PROVIDER,
  CARD_STATUS,
  CARD_TYPE,
} from "@racional/api/banking";
import { BANNER_ID } from "@racional/api/banners";
import { HOME_PRODUCT_ORDER, type HomeProductOrder } from "@racional/api/user";
import type { DropdownMenuOption } from "@racional/ui";
import { DISTRIBUTION_VIEW_VALUES } from "@/modules/deposit-distribution/constants/deposit-distribution";
import { DOCUMENTS_COPY } from "@/modules/documents/constants/documents";
import { BANKING_MODE } from "@/modules/feature-flags/flags";
import type { PasskeySigningConsequence } from "@/modules/passkeys/constants/passkey-signing.constants";
import {
  PERSONAL_DATA_STEP,
  PERSONAL_DATA_STEPS,
} from "@/modules/personal-data/constants/personal-data";

export const ACCOUNT_SECTION = {
  HOME: "home",
  PROFILE: "profile",
  PLAN: "plan",
  STOCKS_ACCOUNT: "stocks-account",
  BANKING_ACCOUNT: "banking-account",
  REFERRALS: "referrals",
  DATA: "data",
  FEATURES: "features",
  PREFERENCES: "preferences",
  DOCUMENTS: "documents",
  DEVICES: "devices",
} as const;

export type AccountSection = (typeof ACCOUNT_SECTION)[keyof typeof ACCOUNT_SECTION];

export const ACCOUNT_SECTION_VALUES = [
  ACCOUNT_SECTION.HOME,
  ACCOUNT_SECTION.PROFILE,
  ACCOUNT_SECTION.PLAN,
  ACCOUNT_SECTION.STOCKS_ACCOUNT,
  ACCOUNT_SECTION.BANKING_ACCOUNT,
  ACCOUNT_SECTION.REFERRALS,
  ACCOUNT_SECTION.DATA,
  ACCOUNT_SECTION.FEATURES,
  ACCOUNT_SECTION.PREFERENCES,
  ACCOUNT_SECTION.DOCUMENTS,
  ACCOUNT_SECTION.DEVICES,
] as const;

export const ACCOUNT_LEGACY_SECTION: ReadonlyMap<string, AccountSection> = new Map([
  ["wallet", ACCOUNT_SECTION.BANKING_ACCOUNT],
]);

export const ACCOUNT_DOCUMENT_VIEW = {
  STOCK_STATEMENTS: "stock-statements",
  STOCK_CONFIRMS: "stock-confirms",
  TAX_FORMS: "tax-forms",
  PORTFOLIO_STATEMENTS: "portfolio-statements",
  RACIONAL_LEGAL: "legal",
  AGREEMENTS: "agreements",
  VECTOR_CERTIFICATES: "vector-certificates",
  VECTOR_INVOICES: "vector-invoices",
  BANKING_STATEMENTS: "banking-statements",
  STOCK_LEGAL: "stock-legal",
  PORTFOLIO_LEGAL: "portfolio-legal",
  BANKING_LEGAL: "banking-legal",
} as const;

export type AccountDocumentView =
  (typeof ACCOUNT_DOCUMENT_VIEW)[keyof typeof ACCOUNT_DOCUMENT_VIEW];

export const ACCOUNT_DOCUMENT_VIEW_VALUES = [
  ACCOUNT_DOCUMENT_VIEW.STOCK_STATEMENTS,
  ACCOUNT_DOCUMENT_VIEW.STOCK_CONFIRMS,
  ACCOUNT_DOCUMENT_VIEW.TAX_FORMS,
  ACCOUNT_DOCUMENT_VIEW.PORTFOLIO_STATEMENTS,
  ACCOUNT_DOCUMENT_VIEW.RACIONAL_LEGAL,
  ACCOUNT_DOCUMENT_VIEW.AGREEMENTS,
  ACCOUNT_DOCUMENT_VIEW.VECTOR_CERTIFICATES,
  ACCOUNT_DOCUMENT_VIEW.VECTOR_INVOICES,
  ACCOUNT_DOCUMENT_VIEW.BANKING_STATEMENTS,
  ACCOUNT_DOCUMENT_VIEW.STOCK_LEGAL,
  ACCOUNT_DOCUMENT_VIEW.PORTFOLIO_LEGAL,
  ACCOUNT_DOCUMENT_VIEW.BANKING_LEGAL,
] as const;

export interface AccountDocumentLinkItem {
  label: string;
  view: AccountDocumentView;
}

export const ACCOUNT_STOCKS_DOCUMENT_LINKS: AccountDocumentLinkItem[] = [
  { label: DOCUMENTS_COPY.statements, view: ACCOUNT_DOCUMENT_VIEW.STOCK_STATEMENTS },
  { label: DOCUMENTS_COPY.stockConfirms, view: ACCOUNT_DOCUMENT_VIEW.STOCK_CONFIRMS },
  { label: DOCUMENTS_COPY.taxForms, view: ACCOUNT_DOCUMENT_VIEW.TAX_FORMS },
];

export const ACCOUNT_PORTFOLIO_STATEMENT_LINKS: AccountDocumentLinkItem[] = [
  { label: DOCUMENTS_COPY.statements, view: ACCOUNT_DOCUMENT_VIEW.PORTFOLIO_STATEMENTS },
];

export const ACCOUNT_PORTFOLIO_DOCUMENT_LINKS: AccountDocumentLinkItem[] = [
  ...ACCOUNT_PORTFOLIO_STATEMENT_LINKS,
  { label: DOCUMENTS_COPY.vectorCertificates, view: ACCOUNT_DOCUMENT_VIEW.VECTOR_CERTIFICATES },
  { label: DOCUMENTS_COPY.vectorInvoices, view: ACCOUNT_DOCUMENT_VIEW.VECTOR_INVOICES },
];

export const ACCOUNT_STOCKS_LEGAL_LINK: AccountDocumentLinkItem = {
  label: DOCUMENTS_COPY.legalItem,
  view: ACCOUNT_DOCUMENT_VIEW.STOCK_LEGAL,
};

export const ACCOUNT_PORTFOLIO_LEGAL_LINK: AccountDocumentLinkItem = {
  label: DOCUMENTS_COPY.legalItem,
  view: ACCOUNT_DOCUMENT_VIEW.PORTFOLIO_LEGAL,
};

export const ACCOUNT_BANKING_DOCUMENT_LINKS: AccountDocumentLinkItem[] = [
  { label: DOCUMENTS_COPY.statements, view: ACCOUNT_DOCUMENT_VIEW.BANKING_STATEMENTS },
  { label: DOCUMENTS_COPY.legalItem, view: ACCOUNT_DOCUMENT_VIEW.BANKING_LEGAL },
];

export const ACCOUNT_RACIONAL_DOCUMENT_LINKS: AccountDocumentLinkItem[] = [
  { label: DOCUMENTS_COPY.legalItem, view: ACCOUNT_DOCUMENT_VIEW.RACIONAL_LEGAL },
];

export const ACCOUNT_RECURRENT_LIST = "list";

export const ACCOUNT_VIEW = {
  EDIT: "edit",
  COMPARE: "compare",
  MANAGE: "manage",
  DOWNGRADE: "downgrade",
  IN_PROGRESS: "in-progress",
  ACTIVATED: "activated",
  TERMS: "terms",
  MY_REFERRALS: "my-referrals",
  MENU: "menu",
} as const;

export type AccountView = (typeof ACCOUNT_VIEW)[keyof typeof ACCOUNT_VIEW];

export const ACCOUNT_VIEW_VALUES = [
  ACCOUNT_VIEW.EDIT,
  ACCOUNT_VIEW.COMPARE,
  ACCOUNT_VIEW.MANAGE,
  ACCOUNT_VIEW.DOWNGRADE,
  ACCOUNT_VIEW.IN_PROGRESS,
  ACCOUNT_VIEW.ACTIVATED,
  ACCOUNT_VIEW.TERMS,
  ACCOUNT_VIEW.MY_REFERRALS,
  ACCOUNT_VIEW.MENU,
] as const;

export const ACCOUNT_DATA_FORM = {
  BANK: "bank",
  ...PERSONAL_DATA_STEP,
} as const;

export type AccountDataForm = (typeof ACCOUNT_DATA_FORM)[keyof typeof ACCOUNT_DATA_FORM];

export const ACCOUNT_DATA_FORM_VALUES = [ACCOUNT_DATA_FORM.BANK, ...PERSONAL_DATA_STEPS] as const;

export const accountSearchSchema = z.object({
  section: z
    .string()
    .transform((value) => ACCOUNT_LEGACY_SECTION.get(value) ?? value)
    .pipe(z.enum(ACCOUNT_SECTION_VALUES))
    .catch(ACCOUNT_SECTION.HOME),
  doc: z.enum(ACCOUNT_DOCUMENT_VIEW_VALUES).optional(),
  form: z.enum(ACCOUNT_DATA_FORM_VALUES).optional(),
  distribution: z.enum(DISTRIBUTION_VIEW_VALUES).optional(),
  view: z.enum(ACCOUNT_VIEW_VALUES).optional(),
  recurrent: z.string().optional(),
});

export const ACCOUNT_PROFILE_STATE = {
  LOADING: "loading",
  READY: "ready",
  MISSING: "missing",
} as const;

export type AccountProfileState = (typeof ACCOUNT_PROFILE_STATE)[keyof typeof ACCOUNT_PROFILE_STATE];

export const ACCOUNT_NAV_KEY = {
  HOME: "home",
  DATA: "data",
  PLAN: "plan",
  STOCKS_ACCOUNT: "stocks-account",
  BANKING_ACCOUNT: "banking-account",
  DOCUMENTS: "documents",
  FEATURES: "features",
  PREFERENCES: "preferences",
  DEVICES: "devices",
  REFERRALS: "referrals",
} as const;

export type AccountNavKey = (typeof ACCOUNT_NAV_KEY)[keyof typeof ACCOUNT_NAV_KEY];

export const ACCOUNT_NAV_GATE = {
  STOCKS_ACCOUNT: "stocks-account",
  BANKING_ACCOUNT: "banking-account",
} as const;

export type AccountNavGate = (typeof ACCOUNT_NAV_GATE)[keyof typeof ACCOUNT_NAV_GATE];

interface AccountNavItemBase {
  key: AccountNavKey;
  label: string;
  badge?: string;
  gate?: AccountNavGate;
}

export type AccountNavItem = AccountNavItemBase & { section: AccountSection };

export const ACCOUNT_NAV_ITEMS: AccountNavItem[] = [
  { key: ACCOUNT_NAV_KEY.HOME, section: ACCOUNT_SECTION.HOME, label: "Mi cuenta" },
  { key: ACCOUNT_NAV_KEY.DATA, section: ACCOUNT_SECTION.DATA, label: "Perfil y datos" },
  {
    key: ACCOUNT_NAV_KEY.PLAN,
    section: ACCOUNT_SECTION.PLAN,
    label: "Plan y facturación",
  },
  {
    key: ACCOUNT_NAV_KEY.STOCKS_ACCOUNT,
    section: ACCOUNT_SECTION.STOCKS_ACCOUNT,
    label: "Cuenta Stocks",
    badge: "Nuevo",
    gate: ACCOUNT_NAV_GATE.STOCKS_ACCOUNT,
  },
  {
    key: ACCOUNT_NAV_KEY.BANKING_ACCOUNT,
    section: ACCOUNT_SECTION.BANKING_ACCOUNT,
    label: "Cuenta Money",
    badge: "Nuevo",
    gate: ACCOUNT_NAV_GATE.BANKING_ACCOUNT,
  },
  { key: ACCOUNT_NAV_KEY.DOCUMENTS, section: ACCOUNT_SECTION.DOCUMENTS, label: "Documentos" },
  { key: ACCOUNT_NAV_KEY.FEATURES, section: ACCOUNT_SECTION.FEATURES, label: "Funcionalidades" },
  { key: ACCOUNT_NAV_KEY.PREFERENCES, section: ACCOUNT_SECTION.PREFERENCES, label: "Preferencias" },
  { key: ACCOUNT_NAV_KEY.DEVICES, section: ACCOUNT_SECTION.DEVICES, label: "Dispositivos" },
  { key: ACCOUNT_NAV_KEY.REFERRALS, section: ACCOUNT_SECTION.REFERRALS, label: "Invita y gana" },
];

export const ACCOUNT_NAV_SECTION_OF: Partial<Record<AccountSection, AccountSection>> = {
  [ACCOUNT_SECTION.PROFILE]: ACCOUNT_SECTION.DATA,
};

export interface AccountSectionHeader {
  title: string;
  subtitle: string;
}

export const ACCOUNT_SECTION_HEADER: Record<AccountSection, AccountSectionHeader> = {
  [ACCOUNT_SECTION.HOME]: {
    title: "Mi cuenta",
    subtitle: "Tu perfil, tu plan y la configuración de tus inversiones, en un solo lugar.",
  },
  [ACCOUNT_SECTION.PROFILE]: {
    title: "Perfil social",
    subtitle: "Así se presenta tu perfil dentro de la comunidad de Racional.",
  },
  [ACCOUNT_SECTION.DATA]: {
    title: "Perfil y datos",
    subtitle: "Consulta tus datos personales y administra cómo te ven en Racional.",
  },
  [ACCOUNT_SECTION.PLAN]: {
    title: "Plan y facturación",
    subtitle: "Revisa los beneficios de tu plan y los detalles de tu suscripción.",
  },
  [ACCOUNT_SECTION.STOCKS_ACCOUNT]: {
    title: "Cuenta Stocks",
    subtitle: "Consulta tus saldos, poder de compra y los datos de tu cuenta de acciones.",
  },
  [ACCOUNT_SECTION.BANKING_ACCOUNT]: {
    title: "Cuenta Money",
    subtitle: "Consulta tu saldo, los datos de tu cuenta Money y tus tarjetas.",
  },
  [ACCOUNT_SECTION.DOCUMENTS]: {
    title: "Documentos",
    subtitle: "Encuentra tus cartolas, transacciones, documentos tributarios y contratos.",
  },
  [ACCOUNT_SECTION.FEATURES]: {
    title: "Funcionalidades",
    subtitle: "Administra las herramientas disponibles para tus inversiones.",
  },
  [ACCOUNT_SECTION.PREFERENCES]: {
    title: "Preferencias",
    subtitle: "Personaliza la apariencia y la información que ves en Racional.",
  },
  [ACCOUNT_SECTION.DEVICES]: {
    title: "Dispositivos",
    subtitle: "Revisa los dispositivos y llaves de acceso vinculados a tu cuenta.",
  },
  [ACCOUNT_SECTION.REFERRALS]: {
    title: "Invita y gana",
    subtitle: "Comparte Racional y sigue el progreso de tus invitaciones.",
  },
};

export const ACCOUNT_PROFILE_EDIT_HEADER: AccountSectionHeader = {
  title: "Editar perfil",
  subtitle: "Personaliza tu identidad pública. Tus datos personales no cambian.",
};

export const ACCOUNT_PLAN_COMPARE_HEADER: AccountSectionHeader = {
  title: "Compara los planes",
  subtitle: "Elige las herramientas que necesitas para tu forma de invertir.",
};

export const ACCOUNT_PLAN_MANAGE_HEADER: AccountSectionHeader = {
  title: "Administrar suscripción",
  subtitle: "Consulta tu suscripción y elige cómo continuar.",
};

export const ACCOUNT_PLAN_DOWNGRADE_HEADER: AccountSectionHeader = {
  title: "Cambiar a Racional Free",
  subtitle: "Antes de confirmar, revisa cómo cambia tu suscripción.",
};

export const ACCOUNT_PLAN_MANAGE_COPY = {
  title: (status: string) => `Racional Pro · ${status}`,
  compareTitle: "Comparar planes",
  compareDescription: "Revisa lo que incluye Free y Pro.",
  compareAction: "Comparar",
  freeTitle: "Cambiar a Free",
  freeDescription: "Revisa cuándo se aplicaría el cambio antes de confirmar.",
  freeAction: "Cambiar a Free",
  renewTitle: "Renovar suscripción",
  renewDescription: "Actualiza tu medio de pago para mantener Pro.",
  renewAction: "Renovar",
  paymentHint: "Para cambios en tu medio de pago, contacta al equipo de ayuda.",
  support: "Contactar a soporte",
  confirmTitle: "Cambiar a Racional Free",
  currentPlan: "Plan actual",
  newPlan: "Nuevo plan",
  pro: "Racional Pro",
  free: "Racional Free",
  proOnly: "Las inversiones recurrentes, el horario extendido y las órdenes avanzadas requieren Pro.",
  effectiveTitle: "Fecha efectiva del cambio",
  effective: (date: string) => `${date} · Mantienes Pro hasta el final de tu período actual.`,
  keepPro: "Mantener Pro",
  confirm: "Confirmar cambio",
} as const;

export interface AccountHomeLink {
  section: AccountSection;
  title: string;
  description: string;
  action: string;
}

export const ACCOUNT_HOME_LINKS: AccountHomeLink[] = [
  {
    section: ACCOUNT_SECTION.DATA,
    title: "Perfil y datos",
    description: "Datos personales, bancarios y perfil público.",
    action: "Ver datos",
  },
  {
    section: ACCOUNT_SECTION.DOCUMENTS,
    title: "Documentos",
    description: "Cartolas, transacciones, impuestos y contratos.",
    action: "Ver documentos",
  },
  {
    section: ACCOUNT_SECTION.FEATURES,
    title: "Funcionalidades",
    description: "Recurrentes, Horario Extendido, Stocks Boost y reinversión.",
    action: "Configurar",
  },
  {
    section: ACCOUNT_SECTION.PREFERENCES,
    title: "Preferencias",
    description: "Apariencia, distribución de depósitos y sesión.",
    action: "Personalizar",
  },
];

export const ACCOUNT_HOME_COPY = {
  linksTitle: "Tu cuenta",
  planPro: "Racional Pro",
  planFree: "Racional Free",
  price: (amount: string, unit: string) => `${amount} / ${unit}`,
  perMonth: "mes",
  perYear: "año",
  viewPlan: "Ver mi plan",
  renewal: (date: string) => `Renovación: ${date}`,
  inviteTitle: "Invita y gana",
  inviteDescription: "Comparte Racional con tus amigos y revisa tus beneficios.",
  inviteAction: "Invitar amigos",
  investments: (count: number) => (count === 1 ? "1 inversión" : `${count} inversiones`),
  portfolios: (count: number) => (count === 1 ? "1 Portafolio" : `${count} Portafolios`),
} as const;

export const SOCIAL_SUMMARY_COPY = {
  title: "Perfil social",
  description: "Tu nombre público y biografía son independientes de tus datos personales.",
  edit: "Editar perfil",
  visibility: "Visibilidad de inversiones",
  public: "Pública",
  private: "Privada",
  visibilityHint:
    "Tú decides si compartes tus inversiones y movimientos. Tus montos siguen siendo privados.",
  viewProfile: "Ver perfil público",
} as const;

export const ACCOUNT_PROFILE_COPY = {
  visibilityTitle: "Visibilidad del perfil",
  public: "Perfil público",
  private: "Perfil privado",
  publicDescription: "Tus inversiones y movimientos son visibles. Tus montos siguen siendo privados.",
  privateDescription: "Solo tú puedes ver tus inversiones y movimientos.",
  editPrivacy: "Editar privacidad",
  edit: "Editar perfil",
  share: "Compartir perfil",
  editAsideTitle: "Qué cambia",
  editAsidePublic: "Tu foto, nombre, usuario y biografía se muestran en tu perfil social.",
  editAsideLegal: "Para corregir datos legales o bancarios, entra a Perfil y datos.",
  editAsideAction: "Ver datos personales",
  editCardTitle: "Tu perfil",
} as const;

export const PROFILE_SHARE_COPY = {
  title: "Compartir perfil",
  description: "Comparte tu perfil de Racional con un enlace.",
  linkLabel: "Enlace de tu perfil",
  copy: "Copiar enlace",
  privateHint:
    "Tu perfil es privado. El enlace comparte tu identidad pública, sin mostrar inversiones ni movimientos.",
  done: "Listo",
} as const;

export const ACCOUNT_PLAN_COPY = {
  current: "Tu plan actual",
  name: "Racional",
  freeName: "Racional Free",
  freeNoSubscription: "Sin suscripción mensual",
  freeHint: "Invierte a tu ritmo y cambia a Pro cuando necesites más herramientas.",
  compareWithPro: "Comparar con Pro",
  seePlans: "Ver planes",
  compareFreePrice: "Sin suscripción",
  compareFreeDescription: "Para empezar a invertir a tu ritmo.",
  compareProDescription: "Más herramientas y flexibilidad.",
  compareCurrent: "Tu plan actual",
  compareFootnote:
    "Comparación de beneficios. Revisa las condiciones y otros costos aplicables antes de cambiar tu plan.",
  backToPlan: "Volver a mi plan",
  included: "Incluido",
  notIncluded: "No incluido",
  includes: "Incluido en tu plan",
  compare: "Comparar planes",
  active: "Activo",
  canceled: "Cancelado",
  upgradeTitle: "Da el siguiente paso",
  upgradeDescription: "Pro incluye transacciones ilimitadas, recurrentes y horario extendido.",
  featuresTitle: "Configura cómo inviertes",
  featuresDescription:
    "Administra tus inversiones recurrentes y las funcionalidades disponibles en tu cuenta.",
  featuresAction: "Ver funcionalidades",
} as const;

export const ACCOUNT_STOCKS_COPY = {
  balancesTitle: "Saldos y disponibilidad",
  dataTitle: "Datos",
} as const;

export const BANKING_ACCOUNT_MODES: readonly string[] = [BANKING_MODE.DEMO, BANKING_MODE.LIVE];

export const BANKING_ACCOUNT_OWN_FREEZE_MOTIVE = "OTHER";

export const BANKING_ACCOUNT_STATUS_LABEL: ReadonlyMap<string, string> = new Map([
  [ACCOUNT_STATUS.ACTIVE, "Activa"],
  [ACCOUNT_STATUS.FROZEN, "Bloqueada"],
  [ACCOUNT_STATUS.DEBIT_ONLY, "Con restricciones"],
  [ACCOUNT_STATUS.DISABLED, "Deshabilitada"],
  [ACCOUNT_STATUS.DELETED, "Cerrada"],
]);

export const BANKING_ACCOUNT_COPY = {
  balanceTitle: "Saldo",
  balanceAvailable: "Disponible",
  dataTitle: "Datos",
  status: "Estado de cuenta",
  demoStatus: "Demo",
  holder: "Titular",
  rut: "RUT",
  issuer: "Emisor",
  issuerValue: "Pomelo",
  accountType: "Tipo de cuenta",
  openedAt: "Fecha de apertura",
  issuerDisclaimer: "Tu cuenta está en Pomelo Tech Chile S.A. · Regulado por CMF",
  cardsTitle: "Tarjetas",
  cardPrefix: "Tarjeta",
  viewMore: "Ver más",
  viewLess: "Ver menos",
  notOpenTitle: "Cuenta",
  notOpenLabel: "Estado de la cuenta",
  notOpenDescription: "Podrás ver tus datos y bloquearla cuando abras tu cuenta Money",
  freezeTitle: "Bloquear cuenta",
  unfreezeTitle: "Desbloquear cuenta",
  freezeDemoDescription: "Disponible cuando abras tu cuenta Money.",
  unfreezeSupportDescription: "Escríbenos por el chat y te ayudamos a reactivarla.",
  cancel: "Cancelar",
  frozenToast: "Cuenta bloqueada",
  unfrozenToast: "Cuenta reactivada",
  errorToast: "No pudimos actualizar tu cuenta.",
} as const;

export const BANKING_ACCOUNT_CARD_STATUS: ReadonlyMap<string, string> = new Map([
  [CARD_STATUS.ACTIVE, "Activa"],
  [CARD_STATUS.BLOCKED, "Congelada"],
  [CARD_STATUS.EMBOSSED, "Por activar"],
]);

export const BANKING_ACCOUNT_FROZEN_CARD_STATUS = "Bloqueada";

export const BANKING_ACCOUNT_CARD_TYPE_LABEL: ReadonlyMap<string, string> = new Map([
  [CARD_TYPE.PHYSICAL, "física"],
  [CARD_TYPE.VIRTUAL, "virtual"],
]);

export const BANKING_ACCOUNT_CARD_BRAND_LABEL: ReadonlyMap<string, string> = new Map([
  [CARD_PROVIDER.VISA, "Visa"],
  [CARD_PROVIDER.MASTERCARD, "Mastercard"],
]);

export const BANKING_ACCOUNT_TYPE_LABEL: ReadonlyMap<string, string> = new Map([
  [CARD_PRODUCT_TYPE.PREPAID, "Prepago"],
  [CARD_PRODUCT_TYPE.DEBIT, "Débito"],
  [CARD_PRODUCT_TYPE.CREDIT, "Crédito"],
]);

export const BANKING_ACCOUNT_MONTHS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

export const BANKING_ACCOUNT_CARDS_VISIBLE = 3;

export const BANKING_ACCOUNT_SKELETON_ROWS = {
  BALANCE: 1,
  DATA: 6,
  CARDS: 2,
} as const;

export const BANKING_ACCOUNT_FREEZE_CONSEQUENCE: PasskeySigningConsequence = {
  cancelled: "Tu cuenta sigue activa.",
  failed: "Tu cuenta sigue activa. Inténtalo otra vez o bloquéala desde la app de Racional.",
};

export const BANKING_ACCOUNT_UNFREEZE_CONSEQUENCE: PasskeySigningConsequence = {
  cancelled: "Tu cuenta sigue bloqueada.",
  failed: "Tu cuenta sigue bloqueada. Inténtalo otra vez o desbloquéala desde la app de Racional.",
};

export interface BankingAccountConfirmCopy {
  title: string;
  description: string;
  confirm: string;
}

export const BANKING_ACCOUNT_FREEZE_COPY: BankingAccountConfirmCopy = {
  title: "¿Quieres bloquear tu cuenta?",
  description:
    "Al bloquear tu cuenta se detienen los pagos, transferencias y cargos hasta que la reactives. Podrás desbloquearla en cualquier momento desde aquí mismo.",
  confirm: "Bloquear",
};

export const BANKING_ACCOUNT_UNFREEZE_COPY: BankingAccountConfirmCopy = {
  title: "¿Quieres volver a activar tu cuenta?",
  description:
    "Al desbloquearla, podrás volver a usar tu plata, transferir y pagar como siempre. Si más adelante deseas pausarla nuevamente, podrás hacerlo cuando quieras.",
  confirm: "Desbloquear ahora",
};

export const ACCOUNT_REFERRAL_TAB = {
  INVITE: "invite",
  IN_PROGRESS: ACCOUNT_VIEW.IN_PROGRESS,
  ACTIVATED: ACCOUNT_VIEW.ACTIVATED,
} as const;

export type AccountReferralTab = (typeof ACCOUNT_REFERRAL_TAB)[keyof typeof ACCOUNT_REFERRAL_TAB];

export const ACCOUNT_REFERRAL_TABS: { value: AccountReferralTab; label: string }[] = [
  { value: ACCOUNT_REFERRAL_TAB.INVITE, label: "Invitar" },
  { value: ACCOUNT_REFERRAL_TAB.IN_PROGRESS, label: "En progreso" },
  { value: ACCOUNT_REFERRAL_TAB.ACTIVATED, label: "Activados" },
];

export const ACCOUNT_REFERRAL_PROGRAM_TAB = {
  INVITE: "invite",
  MY_REFERRALS: ACCOUNT_VIEW.MY_REFERRALS,
} as const;

export type AccountReferralProgramTab =
  (typeof ACCOUNT_REFERRAL_PROGRAM_TAB)[keyof typeof ACCOUNT_REFERRAL_PROGRAM_TAB];

export const ACCOUNT_REFERRAL_PROGRAM_COPY = {
  inviteTab: "Invitar",
  codeLabel: "Comparte tu código:",
  filterLabel: "Filtrar referidos",
} as const;

export const ACCOUNT_REFERRALS_COPY = {
  tabsLabel: "Invitaciones",
  statusSubtitle: "Revisa el estado de las personas que invitaste.",
  inviteEyebrow: "Invertir se disfruta más en compañía",
  inviteTitle: "Tus amigos reciben $5.000",
  inviteDescription: "Además, gana el 0,84% de lo que inviertan en Portafolios por año.",
  codeLabel: "Tu código de invitación",
  copyCode: "Copiar código",
  copiedCode: "Código copiado",
  shareInvite: "Compartir invitación",
  howTitle: "Cómo funciona",
  howSteps: [
    { title: "1. Comparte tu código", description: "Tu amigo lo usa al registrarse." },
    { title: "2. Completa los requisitos", description: "Sigue el progreso desde esta sección." },
    { title: "3. Activen sus beneficios", description: "Consulta las condiciones y la vigencia." },
  ],
  inProgressTitle: "Invitaciones en progreso",
  inProgressFootnote: "El estado se actualizará cuando tu amigo complete los requisitos.",
  registered: "Registro completado",
  pending: "Requisitos pendientes",
  keepInvitingTitle: "Sigue invitando",
  keepInvitingDescription: "Comparte tu código para invitar a más personas.",
  inviteFriends: "Invitar amigos",
  activatedTitle: "Invitaciones activadas",
  activatedFootnote: "Los beneficios se aplican según las condiciones del programa.",
  activatedOn: (date: string) => `Beneficio activado · ${date}`,
  benefitsTitle: "Tus beneficios",
  benefitsDescription: "Revisa la vigencia y las condiciones de cada beneficio.",
  earned: "Has ganado",
  seeTerms: "Ver condiciones",
  termsTitle: "Condiciones de invitación",
  termsSubtitle: "Revisa los puntos principales antes de compartir tu código.",
  terms: [
    { title: "Beneficio para tu amigo", description: "$5.000 al cumplir los requisitos del programa." },
    { title: "Beneficio para ti", description: "Comisión de 0,84% anual en Portafolios, según condiciones y vigencia." },
    { title: "Plazo de permanencia", description: "El beneficio está sujeto a una restricción de retiro de 90 días." },
  ],
  readTerms: "Leer términos completos",
  backToInvite: "Volver a invitar",
} as const;

export const SIGN_OUT_COPY = {
  title: "¿Cerrar sesión?",
  description: "Vas a salir de Racional en este navegador.",
  detail: "Podrás volver a entrar cuando quieras. Tus inversiones y configuraciones se mantienen.",
  confirm: "Cerrar sesión",
  cancel: "Seguir en Mi cuenta",
} as const;

export const ACCOUNT_SCROLL_ID = {
  LAYOUT: "account-layout",
  CONTENT: "account-content",
} as const;

export const ACCOUNT_SCROLL_SELECTORS = Object.values(ACCOUNT_SCROLL_ID).map(
  (id) => `[data-scroll-restoration-id="${id}"]`,
);

export const ACCOUNT_SKELETON_ROWS = 5;

export const ACCOUNT_NAV_SKELETON_ROWS = 8;

export const CHANGE_PASSWORD_COOLDOWN_SECONDS = 60;

export const MY_SUBSCRIPTION_EXCLUDED_BANNER_IDS: readonly string[] = [
  BANNER_ID.SUBSCRIPTION_CANCELED,
];

export const ACCOUNT_COPY = {
  defaultUserName: "Usuario",
  viewProfile: "Ver perfil social",
  signOut: "Cerrar sesión",
  help: "Centro de ayuda",
  sectionError: "No pudimos cargar esta sección",
  retry: "Reintentar",
  planSubscriptionError: "No pudimos cargar tu suscripción",
  planFreeColumn: "Free",
  planProColumn: "Pro",
  planUnavailable: "—",
  planHeroDescription:
    "Compras y ventas ilimitadas, inversiones recurrentes, distintos tipos de órdenes y más.",
  upgradeDefault: "Hazte Pro",
  devicesTitle: "Tus dispositivos",
  devicesDescription: "Celulares con la app de Racional y llaves de acceso de tus navegadores.",
  devicesActive: "Activo",
  devicesNew: "Nuevo",
  devicesHint: "Los celulares son los que tienen sesión en la app de Racional.",
  devicesHintPasskey: "La llave de acceso de este navegador se muestra solo en lectura.",
  deviceLastUsed: "Último uso",
  deviceRevoke: "Eliminar",
  deviceRevoked: "Dispositivo eliminado",
  deviceRevokeError: "No pudimos eliminar el dispositivo",
  planFreeDescription: "Tu cuenta de inversiones gratis en EEUU.",
  planProDescription: "Tu cuenta Pro de inversiones en EEUU.",
  personalTitle: "Datos personales",
  personalHint:
    "Para corregir tu nombre, RUT, nacionalidad o fecha de nacimiento escríbenos al centro de ayuda.",
  personalDescription: "Información de tu cuenta de inversión.",
  personalEdit: "Editar",
  name: "Nombre",
  lastNames: "Apellidos",
  rut: "RUT",
  nationality: "Nacionalidad",
  email: "Email",
  bankTitle: "Cuenta bancaria",
  bankDescription: "Para tus retiros en pesos.",
  bankEmpty: "Todavía no registras una cuenta bancaria.",
  bankEdit: "Editar",
  bankAdd: "Agregar cuenta",
  bankCancel: "Cancelar",
  bank: "Banco",
  accountType: "Tipo de cuenta",
  accountNumber: "Número de cuenta",
  passwordTitle: "Contraseña",
  changePassword: "Cambiar contraseña",
  changePasswordDescription: "Te enviaremos un correo para restablecer tu contraseña.",
  changePasswordMessage:
    "Te enviaremos un correo a esta dirección para restablecer tu contraseña.",
  changePasswordAccept: "Aceptar",
  changePasswordCancel: "Cancelar",
  changePasswordSent: "Solicitud enviada",
  changePasswordSentDescription:
    "Si el correo no llega en unos minutos, revisa tu carpeta de spam o inténtalo de nuevo.",
  changePasswordCooldown: (seconds: number) =>
    `Ya te enviamos un correo. Puedes pedir otro en ${seconds} s.`,
  changePasswordError: "No se pudo enviar el correo",
  changePasswordErrorDescription: "Intenta nuevamente.",
  changePasswordNetworkError: "Error de conexión",
  changePasswordNetworkErrorDescription: "Verifica tu conexión a internet e intenta nuevamente.",
  featuresStocks: "Stocks",
  featuresPortfolios: "Portafolios",
  manage: "Administrar",
  learnMore: "Saber más",
  recurringBuys: "Inversiones Recurrentes",
  recurringBuysDescription: "Invierte automáticamente en Stocks",
  extendedHours: "Horario Extendido",
  extendedHoursDescription: "Invierte en Pre-apertura y Post-cierre",
  fpsl: "Stocks Boost",
  fpslDescription: "Activa el programa de Préstamo de Valores",
  cashReinvestment: "Reinversión de la caja",
  cashReinvestmentDescription: "Reinvierte tu exceso de caja en Portafolios",
  enabled: "Activado",
  disabled: "Desactivado",
  appearanceTitle: "Apariencia y privacidad",
  investmentsTitle: "Inversiones",
  sessionTitle: "Sesión",
  theme: "Apariencia",
  themeDescription: "Claro, oscuro o automático",
  hideAmounts: "Ocultar montos",
  hideAmountsDescription: "Esconde los montos en toda la aplicación",
  keepHomeInCLP: "Mostrar Stocks en pesos chilenos",
  keepHomeInCLPDescription: "Si está desactivado, se muestra en USD.",
  homeProductOrder: "Orden Inicio",
  homeProductOrderDescription: "Elige qué inversiones ves primero.",
  resetOnTotalWithdrawal: "Medir desde tu reinicio",
  resetOnTotalWithdrawalDescription:
    "Si retiraste todo y volviste a invertir, tu rentabilidad y tus gráficos se calculan desde ese momento.",
  keepSession: "Mantener sesión",
  keepSessionDescription: "Ingresa a tu cuenta sin tener que iniciar sesión cada vez.",
  documentsTitle: "Documentos",
  documentsRacional: "Racional",
  documentsDrivewealth: "DriveWealth",
  documentsEmpty: "No hay documentos disponibles.",
} as const;

export const HOME_PRODUCT_ORDER_LABELS: Record<HomeProductOrder, string> = {
  [HOME_PRODUCT_ORDER.BY_AMOUNT]: "Mayor monto",
  [HOME_PRODUCT_ORDER.STOCKS_FIRST]: "Stocks",
  [HOME_PRODUCT_ORDER.PORTFOLIOS_FIRST]: "Portafolios",
};

export const HOME_PRODUCT_ORDER_OPTIONS: DropdownMenuOption<HomeProductOrder>[] = [
  { value: HOME_PRODUCT_ORDER.BY_AMOUNT, label: HOME_PRODUCT_ORDER_LABELS[HOME_PRODUCT_ORDER.BY_AMOUNT] },
  { value: HOME_PRODUCT_ORDER.STOCKS_FIRST, label: HOME_PRODUCT_ORDER_LABELS[HOME_PRODUCT_ORDER.STOCKS_FIRST] },
  { value: HOME_PRODUCT_ORDER.PORTFOLIOS_FIRST, label: HOME_PRODUCT_ORDER_LABELS[HOME_PRODUCT_ORDER.PORTFOLIOS_FIRST] },
];

export const ACCOUNT_DOCUMENT_TITLE: Record<AccountDocumentView, string> = {
  [ACCOUNT_DOCUMENT_VIEW.STOCK_STATEMENTS]: "Cartolas Stocks",
  [ACCOUNT_DOCUMENT_VIEW.STOCK_CONFIRMS]: "Transacciones extranjeras",
  [ACCOUNT_DOCUMENT_VIEW.TAX_FORMS]: "Impuestos Stocks",
  [ACCOUNT_DOCUMENT_VIEW.PORTFOLIO_STATEMENTS]: "Cartolas Portafolios",
  [ACCOUNT_DOCUMENT_VIEW.RACIONAL_LEGAL]: "Documentos legales Racional",
  [ACCOUNT_DOCUMENT_VIEW.AGREEMENTS]: "Términos y Condiciones de DriveWealth",
  [ACCOUNT_DOCUMENT_VIEW.VECTOR_CERTIFICATES]: "Certificados",
  [ACCOUNT_DOCUMENT_VIEW.VECTOR_INVOICES]: "Facturas",
  [ACCOUNT_DOCUMENT_VIEW.BANKING_STATEMENTS]: "Cartolas Money",
  [ACCOUNT_DOCUMENT_VIEW.STOCK_LEGAL]: "Documentos legales Stocks",
  [ACCOUNT_DOCUMENT_VIEW.PORTFOLIO_LEGAL]: "Documentos legales Portafolios",
  [ACCOUNT_DOCUMENT_VIEW.BANKING_LEGAL]: "Documentos legales Money",
};

export interface FeatureToastCopy {
  success: string;
  error: string;
}

export const FEATURE_TOAST_COPY = {
  extendedHours: {
    success: "Horario extendido actualizado",
    error: "No se pudo actualizar el horario extendido",
  },
  fpsl: {
    success: "Stocks Boost actualizado",
    error: "No se pudo actualizar Stocks Boost",
  },
  cashReinvestment: {
    success: "Reinversión de caja actualizada",
    error: "No se pudo actualizar la reinversión de caja",
  },
} as const satisfies Record<string, FeatureToastCopy>;

export const PREFERENCE_TOAST_COPY: FeatureToastCopy = {
  success: "Preferencia actualizada",
  error: "No se pudo actualizar la preferencia",
};
