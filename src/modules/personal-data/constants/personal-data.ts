export const PERSONAL_DATA_STEP = {
  IDENTITY: "identity",
  ADDRESS: "address",
  EMPLOYMENT: "employment",
  LEGAL: "legal",
} as const;

export type PersonalDataStep = (typeof PERSONAL_DATA_STEP)[keyof typeof PERSONAL_DATA_STEP];

export const PERSONAL_DATA_STEPS = [
  PERSONAL_DATA_STEP.IDENTITY,
  PERSONAL_DATA_STEP.ADDRESS,
  PERSONAL_DATA_STEP.EMPLOYMENT,
  PERSONAL_DATA_STEP.LEGAL,
] as const;

export const PERSONAL_DATA_ACTION = {
  CONTINUE: "continue",
  SAVE_LATER: "saveLater",
} as const;

export type PersonalDataAction = (typeof PERSONAL_DATA_ACTION)[keyof typeof PERSONAL_DATA_ACTION];

export const PERSONAL_DATA_ACTION_STATE = {
  IDLE: "idle",
  LOADING: "loading",
  DISABLED: "disabled",
} as const;

export type PersonalDataActionState =
  (typeof PERSONAL_DATA_ACTION_STATE)[keyof typeof PERSONAL_DATA_ACTION_STATE];

export const PERSONAL_DATA_STEP_TITLE: Record<PersonalDataStep, string> = {
  [PERSONAL_DATA_STEP.IDENTITY]: "Datos personales",
  [PERSONAL_DATA_STEP.ADDRESS]: "Dirección",
  [PERSONAL_DATA_STEP.EMPLOYMENT]: "Información laboral",
  [PERSONAL_DATA_STEP.LEGAL]: "Información legal",
};

export const PERSONAL_DATA_COPY = {
  continue: "Continuar",
  finish: "Finalizar",
  saveLater: "Guardar y continuar más tarde",
  markAllNo: "Marcar todas como no",
  saved: "Cambios guardados",
  saveError: "No pudimos guardar tus datos",
  saveErrorDescription: "Intenta de nuevo.",
  networkError: "Error de conexión",
  networkErrorDescription: "Verifica tu conexión a internet e intenta nuevamente.",
  loadError: "No pudimos cargar tus datos.",
  catalogError: "No pudimos cargar las regiones y comunas.",
  retry: "Reintentar",
  identityIntro: "Estos son los datos de tu documento de identidad. Si necesitas modificarlos, ",
  identitySupportLink: "contacta a Soporte.",
  names: "Nombre(s)",
  lastNames: "Apellido(s)",
  rut: "RUT",
  nationality: "Nacionalidad",
  birthDate: "Fecha de nacimiento",
  birthDay: "Día",
  birthMonth: "Mes",
  birthYear: "Año",
  loadingRegions: "Cargando regiones...",
  loadingCounties: "Cargando comunas...",
  contactSection: "Contacto",
  cellPhone: "Teléfono",
  otherWorkType: "Descripción tipo de trabajador",
} as const;

export const PERSONAL_DATA_SKELETON_FIELDS = 5;
