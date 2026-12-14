// Reemplazo mínimo de @tanstack/react-router: el prototipo no navega a otras pantallas.
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { goToPortfolio } from "@/scenario/store";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to?: string;
  params?: Record<string, string>;
  search?: unknown;
  children?: ReactNode;
};

// Igual que useNavigate: solo /home y /portfolios/$portfolioId navegan (botón atrás y lista del panel).
export function Link({ to, params, search: _search, onClick, ...rest }: LinkProps) {
  return (
    <a
      href="#"
      {...rest}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
        if (to === "/home") goToPortfolio(null);
        else if (to === "/portfolios/$portfolioId") goToPortfolio(params?.portfolioId ?? null);
      }}
    />
  );
}

// Opciones de navegación de @tanstack/react-router; en el prototipo navegar no hace nada.
interface NavigateOptions {
  to?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  search?: Record<string, unknown> | ((previous: any) => Record<string, unknown>);
  href?: string;
  hash?: string;
  replace?: boolean;
  resetScroll?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  state?: any;
}

// Solo /portfolios/$portfolioId y /home navegan; cualquier otra ruta no hace nada (nada más es cliqueable).
export function useNavigate() {
  return (options?: NavigateOptions) => {
    const to = options?.to ?? "";
    if (to === "/portfolios/$portfolioId") goToPortfolio(options?.params?.portfolioId ?? null);
    else if (to === "/home") goToPortfolio(null);
    return Promise.resolve();
  };
}

export function useHydrated(): boolean {
  return true;
}

// Ubicación fija del prototipo: el home de racional web.
const HOME_LOCATION = { pathname: "/home", href: "/home", search: {} as Record<string, unknown>, hash: "" };
type HomeLocation = typeof HOME_LOCATION;

export function useLocation(): HomeLocation;
export function useLocation<T>(options: { select: (location: HomeLocation) => T }): T;
export function useLocation<T>(options?: { select?: (location: HomeLocation) => T }) {
  return options?.select ? options.select(HOME_LOCATION) : HOME_LOCATION;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useSearch(_options?: unknown): Record<string, any> {
  return {};
}

export function useParams(_options?: unknown): Record<string, string | undefined> {
  return {};
}

export function useMatchRoute() {
  return (_options: { to: string; fuzzy?: boolean }) => false;
}

export function useRouter() {
  return { state: { location: HOME_LOCATION } };
}

export type AnyRouter = unknown;

export function ClientOnly({ children }: { children: ReactNode; fallback?: ReactNode }) {
  return <>{children}</>;
}

export function Outlet() {
  return null;
}
