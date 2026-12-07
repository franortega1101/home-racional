export const DOCUMENTS_COPY = {
  back: "Volver",
  stocksSection: "Stocks",
  statements: "Cartolas",
  stockConfirms: "Transacciones",
  taxForms: "Declaración de Impuestos",
  portfoliosSection: "Portafolios",
  vectorCertificates: "Certificados",
  vectorInvoices: "Facturas",
  bankingSection: "Money",
  racionalSection: "Racional",
  termsItem: "Términos y condiciones",
  legalItem: "Documentos legales",
  empty: "No hay documentos disponibles",
} as const;

export const DOCUMENTS_SELECTION_COPY = {
  selected: (count: number) => (count === 1 ? "1 seleccionado" : `${count} seleccionados`),
  download: "Descargar",
  cancel: "Cancelar",
  select: "Seleccionar documento",
} as const;

export const BULK_DOWNLOAD_DELAY_MS = 400;

export const CONTRACTS_COPY = {
  documentNotAvailable: "Documento no disponible",
  noDocuments: "No tienes documentos disponibles",
  errorLoading: "No pudimos cargar tus documentos",
  errorOpening: "No pudimos abrir el documento",
  errorGenerating: "No pudimos generar el documento",
  generating: "Generando documento...",
  chileTitle: "Declaración en Chile",
  chileDescription:
    "Declara tus Operaciones en el Exterior cargando el CSV en SII.cl. Luego, completa tu Declaración de Renta utilizando los datos del Reporte.",
  chileLink: "Ver Paso a Paso",
  chileLinkUrl:
    "https://ayuda.racional.cl/es/articles/6010953-como-puedo-declarar-mis-inversiones-en-stocks-al-servicio-de-impuestos-internos-sii",
  dj1929Title: "Operaciones Exterior (DJ 1929)",
  f22Title: "Renta (F22)",
  usaTitle: "Declaración en EE.UU",
  usaDescription:
    "Documentos de respaldo. Tu declaración de Stocks en EE.UU se realiza de manera automática.",
  usaLink: "Conocer más",
  usaLinkUrl:
    "https://ayuda.racional.cl/es/articles/6049887-que-debo-hacer-con-la-declaracion-de-impuestos-en-estados-unidos-que-me-llego-al-mail",
  noDocumentsToDeclare: "Sin documentos para declarar.",
  noVectorAccountTitle: "No tienes Portafolios activos",
  noVectorAccountDescription:
    "Las cartolas estarán disponibles cuando tengas inversiones en Portafolios.",
  errorAccountNotAvailable: "Tu cuenta de Portafolios no está disponible",
  errorDocumentNotFound: "No hay cartola disponible para esta fecha",
  errorService: "Error al generar la cartola. Intenta más tarde",
  bankingStatementsPasswordHint: "Para abrir tu cartola, usa tu RUT sin puntos ni dígito verificador.",
  bankingStatementsEmptyTitle: "Tus cartolas aparecerán aquí",
  legalDocumentsEmpty: "Tus documentos legales aparecerán aquí",
  drivewealthTerms: "Términos y Condiciones de DriveWealth",
  drivewealthPrivacyPolicy: "Política de Privacidad de DriveWealth",
  drivewealthW8: "Formulario W-8BEN",
  stocksBoostTerms: "Términos de Préstamo de Valores",
  stocksBoostInfo: "Información Préstamo de Valores",
  bankingStatementsEmptyDescription:
    "Cada cartola llega a tu correo el día 5 del mes siguiente y queda guardada aquí.",
} as const;

export const GENERATE_ERROR_COPY = {
  ACCOUNT_NOT_AVAILABLE: CONTRACTS_COPY.errorAccountNotAvailable,
  DOCUMENT_NOT_FOUND: CONTRACTS_COPY.errorDocumentNotFound,
  SERVICE_ERROR: CONTRACTS_COPY.errorService,
} as const;

