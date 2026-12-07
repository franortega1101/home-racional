// Prototipo: la analítica de racional web no se inicia (sin router real ni sesión).
export function navigationStartMs(): number {
  return 0;
}

export function startAnalytics(_router: unknown, _queryClient: unknown): void {}
