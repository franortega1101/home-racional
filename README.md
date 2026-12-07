# Home (Mis Inversiones) · prototipo

Réplica navegable del **home de Racional Web** para un usuario con **4 Stocks y 3 Portafolios**,
con datos de prueba, para revisar la pantalla en distintos escenarios sin backend ni login y
partir de ahí con propuestas de rediseño.

Los componentes, estilos, fuentes y textos están copiados de `racional/web`
(`apps/frontend/src/modules/home/states/invested/invested-home.tsx`, sus dependencias y `packages/ui`).
Lo único nuevo es la capa de datos simulados y el menú de prototipos.

## Flujo (para Useberry)

Sitio de varias páginas, cada versión con su inicio y su pantalla final como links reales (sin `#`, con `/` al final):

| Versión | Inicio | Término |
|---|---|---|
| Control | `control/` | `control/listo/` |
| Test A | `test-a/` | `test-a/listo/` |
| Test B | `test-b/` | `test-b/listo/` |

La raíz (`/`) es un menú con las tres opciones, solo para quien arma el test; dentro de cada versión no hay menú.

Cada pantalla tiene su propio `<title>`: «Menú de prototipos», «Home - Control/Test A/Test B», «Detalle de portafolio - Vivienda/Retiro/Fondo de emergencia» y «Completado - Control/Test A/Test B». Todas las páginas cargan el script de Useberry.

Misión: al abrir el detalle de un portafolio pasan 2 s y hay un cambio de página real a `listo/` de esa versión. En Test B, desplegar los activos va a `listo/` a 1 s, sin pasar por el detalle. Cada `listo/` tiene un botón «Volver» casi invisible abajo a la derecha, solo para quien arma el test.

## Prototipos (Control / Test A / Test B)

| Prototipo | Sección de portafolios del home |
|---|---|
| Control | El home real (tabla de `PortfoliosTable`). |
| Test A | Cards (wireframe baja fidelidad): `PortfolioAvatar`, nombre, «N activos», monto, «+CLP X · +Y %» y sparkline. «N activos» es copy del wireframe, **no existe en el código** [provisional]; N sale de la composición real. |
| Test B | Igual al control, con chevron por fila que despliega los activos del portafolio con sus logos (columnas de `POSITIONS_TABLE_COPY`: «Nombre y Ticker», «Distribución», «Valor inversión»). El chevron solo expande; el resto de la fila va al detalle. |

Los tres llevan al mismo detalle real del portafolio (`PortfolioDetailView`), simulado por portafolio. En el detalle el sidebar queda colapsado. Volver: botón «atrás» del navegador o «Inicio» del sidebar. Los tips del detalle son placeholder `[no verificado]`; los hooks no alcanzables (detalle de movimiento, cancelar orden, traspaso) son stubs. El home usa el escenario por defecto (listo, mercado abierto, sin banners).

## Correr local

```bash
npm install
npm run dev
```

Con el servidor corriendo: `http://localhost:5173/control/`, `/test-a/`, `/test-b/` (el menú está en la raíz).
El sitio ya no es un archivo único: las pantallas finales son páginas aparte, así que se ve con `npm run dev` o `npm run preview`.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` publica en cada push a `main`. En el repo de GitHub:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Qué está simulado y qué no

- **Datos inventados**: montos, precios, cantidad de acciones, fechas, nombres de portafolio
  (Vivienda, Retiro, Fondo de emergencia), progreso de meta, favoritos, tipo de cambio (940),
  los «45 días» del banner de días sin depositar y los USD 420 en tránsito.
- **Textos reales** (copiados del código):
  - Toda la UI del home: `apps/frontend/src/modules/**` de racional web.
  - Banner días sin depositar: `racional-bff-api/src/services/banners/sources/days-without-deposits-banner.source.ts`.
  - Banner Boost: `…/sources/stocks-boost-banner.source.ts`.
  - Banner dinero en tránsito: `…/sources/cash-in-transit-banner.source.ts` + `services/banners/constants/banner.constants.ts`.
  - Banner Pro Portafolios (`home_promo`): `racional-bff-api/src/utils/pro-portfolios-campaign/pro-portfolios-campaign-content.utils.ts`.
  - Alert warning/error: `…/sources/subscription-status-banner.source.ts` (placement `my_subscription`).
  - Pro checkbox: `…/sources/withdrawal-usd-pro-banner.source.ts` (placement `withdrawal_usd`).
  - Error de retiro: `racional-bff-api/src/constants/withdrawal-constants.ts` (`WITHDRAWAL_ERROR_BANNER`).
  - Labels de movimientos: `racional-bff-api/src/constants/movements/types.ts` y `constants/movements/formatter.constants.ts`.
  - Etiqueta de última actualización: formato de `racional-bff-api/src/utils/date/view-last-update.utils.ts`.
- **Placeholders `[no verificado]`**: banner `campaign` (viene de Firestore) y alert `success` (no existe en el BFF).
- **Logos**: `drivewealth.imgix.net/symbols/<ticker>.png` (URL que aparece en racional-app). META no tiene logo ahí y
  muestra el fallback de iniciales.
- **No replicado**: prompts y modales del home (`HomePrompts`, onboarding, acuerdos legales), los otros estados del
  home (onboarding incompleto, primera inversión, inversionista que vuelve), navegación a otras pantallas,
  buscador, menú de usuario, precios en vivo y websocket del resumen, analítica.

## Estructura

```
src/
  ui/          copia de racional web packages/ui (design system)
  modules/     copia de los módulos de apps/frontend usados por el home
  api/         tipos y constantes de packages/api + hooks simulados (mock-hooks.ts)
  shims/       reemplazos mínimos de router, react-query, react-start, Firebase, PostHog y webauthn
  static/      imágenes de apps/frontend/public importadas por los módulos
  scenario/    store del escenario, datos de prueba y menú de prototipos
  app.tsx      marco de la app (header + sidebar) y home
```
