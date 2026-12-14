import { useEffect, useState } from "react";
import { Icon, IconButton, Layout, RacionalLogo, Sidebar, SidebarProvider, Text } from "@racional/ui";
import { QueryBoundary } from "@/lib/query-boundary";
import {
  HIDE_BALANCE_LABEL,
  SHOW_BALANCE_LABEL,
} from "@/modules/balance-visibility/constants/balance-visibility.constants";
import {
  toggleBalanceHidden,
  useBalanceHidden,
} from "@/modules/balance-visibility/store/balance-visibility.store";
import { HomeError } from "@/modules/home/components/home-error";
import { HomeSkeleton } from "@/modules/home/components/home-skeleton";
import { InvestedHome } from "@/modules/home/states/invested/invested-home";
import { PortfolioDetailView } from "@/modules/portfolios/detail/portfolio-detail-view";
import { COMPLETION, scheduleCompletion, TARGET_PORTFOLIO_ID } from "@/scenario/completion";
import { PrototypeMenu } from "@/scenario/prototype-menu";
import { goToPortfolio, useScenario } from "@/scenario/store";

// Ítems de navegación de racional web: modules/navigation/constants/nav-items.ts
// (sin "Poder de compra" ni "Mind", que dependen de feature flags).
const NAV_ITEMS = [
  { icon: "home", label: "Inicio", active: true },
  { icon: "trendingUp", label: "Stocks" },
  { icon: "banking", label: "Billetera" },
  { icon: "compass", label: "Descubrir" },
  { icon: "transactions", label: "Movimientos" },
  { icon: "heart", label: "Favoritos" },
  { icon: "reads", label: "Reads" },
] as const;

// Ocultar saldo como control global del header (en racional web vive en cada pantalla).
function HeaderBalanceToggle() {
  const hidden = useBalanceHidden();
  return (
    <IconButton
      variant="soft"
      size="small"
      icon={hidden ? "eye" : "eyeOff"}
      iconSize="sm"
      aria-label={hidden ? SHOW_BALANCE_LABEL : HIDE_BALANCE_LABEL}
      onClick={toggleBalanceHidden}
    />
  );
}

// Versión simplificada de modules/navigation/components/app-header.tsx:
// la búsqueda, cotización y menú de usuario se representan con placeholders.
function AppHeader() {
  return (
    <>
      <div className="flex min-w-0 flex-1 items-center">
        <div className="flex shrink-0 items-center gap-2 lg:w-[14.5rem]">
          <div className="-ml-1 mr-1 flex">
            <Sidebar.Trigger />
          </div>
          <button
            type="button"
            aria-label="Ir al inicio"
            onClick={() => goToPortfolio(null)}
            className="inline-flex h-4 cursor-pointer items-center text-content-primary lg:h-5"
          >
            <RacionalLogo />
          </button>
        </div>
        <div className="h-9 w-full max-w-md rounded-full bg-background-secondary max-lg:hidden" aria-hidden />
      </div>
      <div className="flex items-center gap-2 lg:gap-4">
        <HeaderBalanceToggle />
        <span className="flex max-lg:hidden">
          <IconButton variant="soft" size="small" icon="gift" iconSize="sm" aria-label="Invita y gana" />
        </span>
        <IconButton variant="soft" size="small" icon="plus" iconSize="sm" aria-label="Crear movimiento" />
        <span className="size-9 rounded-full bg-background-secondary" aria-hidden />
      </div>
    </>
  );
}

function AppSidebar() {
  return (
    <nav className="shrink-0 pb-6">
      <Sidebar.Menu>
        {NAV_ITEMS.map((item) => (
          <Sidebar.MenuItem key={item.label}>
            <Sidebar.MenuButton
              tooltip={item.label}
              render={
                <a
                  href="#"
                  data-status={"active" in item ? "active" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    // Como en racional web: "Inicio" lleva a /home.
                    if (item.label === "Inicio") goToPortfolio(null);
                  }}
                />
              }
            >
              <Icon name={item.icon} size="sm" />
              <span>
                <Text as="span" size="small" weight="medium" variant="inherit">
                  {item.label}
                </Text>
              </span>
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
        ))}
      </Sidebar.Menu>
    </nav>
  );
}

// Igual que modules/home/home-view.tsx: QueryBoundary con HomeSkeleton y HomeError.
// Se muestra directo InvestedHome (usuario con Stocks y Portafolios); los prompts y modales no se replican.
export function App() {
  const state = useScenario((s) => s);

  // Home con el sidebar extendido; en el detalle de un portafolio queda colapsado (solo íconos).
  const [sidebarOpen, setSidebarOpen] = useState(state.portafolio === null);
  useEffect(() => {
    setSidebarOpen(state.portafolio === null);
  }, [state.portafolio]);

  // Misión: abrir el detalle del portafolio Retiro → pantalla de completitud tras unos segundos.
  useEffect(() => {
    if (state.portafolio !== TARGET_PORTFOLIO_ID) return;
    return scheduleCompletion(COMPLETION.DETAIL);
  }, [state.portafolio]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.dark);
  }, [state.dark]);

  if (state.prototipo === null) return <PrototypeMenu />;

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen}>
      <Layout>
        <Layout.Header>
          <AppHeader />
        </Layout.Header>
        <Layout.Body>
          <Layout.Sidebar>
            <AppSidebar />
          </Layout.Sidebar>
          {state.portafolio ? (
            <PortfolioDetailView portfolioId={state.portafolio} created={undefined} />
          ) : (
            <QueryBoundary key={state.load} fallback={<HomeSkeleton />} errorFallback={HomeError}>
              <InvestedHome />
            </QueryBoundary>
          )}
        </Layout.Body>
      </Layout>
    </SidebarProvider>
  );
}
