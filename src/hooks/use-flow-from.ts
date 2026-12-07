import { useLocation, useSearch } from "@tanstack/react-router";

export function useFlowFrom(flowPath: string, exitPath: string) {
  const location = useLocation({
    select: (current) => ({ pathname: current.pathname, href: current.href }),
  });
  const search = useSearch({ strict: false });

  return {
    pathname: location.pathname,
    from: location.pathname === flowPath ? (search.from ?? exitPath) : location.href,
  };
}
