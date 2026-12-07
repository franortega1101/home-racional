# Home (Mis Inversiones) · prototipo

Réplica navegable del **home de Racional Web** para un usuario con **4 Stocks y 3 Portafolios**,
con datos de prueba, para revisar la pantalla en distintos escenarios sin backend ni login y
partir de ahí con propuestas de rediseño.

Los componentes, estilos, fuentes y textos están copiados de `racional/web`
(`apps/frontend/src/modules/home/states/invested/invested-home.tsx`, sus dependencias y `packages/ui`).
Lo único nuevo es la capa de datos simulados y el menú flotante de controles.

## Escenarios

Abre el menú hamburguesa flotante (puedes arrastrarlo) y combina:

| Control | Opciones |
|---|---|
| Carga | Listo · Cargando (`HomeSkeleton`) · Error (`HomeError`) |
| Orden de productos | `HOME_PRODUCT_ORDER`: por monto (Portafolios primero, porque suman más en CLP) · Stocks primero · Portafolios primero |
| Mercado | Abierto · Cerrado (etiqueta de última actualización) |
| Depósitos por distribuir | Ninguno · Uno · Varios (`DepositBanner`) |
| Banners `home` | `alert` (con tono info/success/warning/error), `alert · stocks-boost`, `campaign`, `pro_cta` (dinero en tránsito), `pro_checkbox` |
| Banner `home_promo` | `pro_cta` de la campaña Pro Portafolios (`PromoBanners`) |
| Error de retiro | `WithdrawalErrorBanner` |
| Favoritos | con 4 favoritos / sin favoritos (estado vacío real) |
| Modo oculto | montos con •••• (también con el ojo del header) |
| Tema oscuro | clase `.dark` de racional web |

Si la carga no está en «Listo», el resto de las opciones queda deshabilitado con un aviso.
La combinación queda en la URL (`#carga=…&orden=…`), así que se puede copiar y compartir el link.

## Correr local

```bash
npm install
npm run dev
```

## Archivo único (sin servidor)

```bash
npm run build:single
```

Genera `dist-single/index.html` con todo adentro (JS, CSS, fuentes e imágenes).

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
  scenario/    store del escenario, datos de prueba y menú flotante
  app.tsx      marco de la app (header + sidebar) y home
```
