import { Suspense, type ComponentType, type ReactNode } from "react";
import { ErrorBoundary, type FallbackProps } from "react-error-boundary";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { analytics } from "@/modules/analytics";

interface QueryBoundaryProps {
  fallback: ReactNode;
  errorFallback?: ComponentType<FallbackProps>;
  children: ReactNode;
}

export function QueryBoundary({
  fallback,
  errorFallback,
  children,
}: QueryBoundaryProps) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          onError={(error) => analytics.exception(error instanceof Error ? error : new Error(String(error)))}
          {...(errorFallback ? { FallbackComponent: errorFallback } : { fallback: null })}
        >
          <Suspense fallback={fallback}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
