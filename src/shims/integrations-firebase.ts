// Reemplazo de @racional/integrations/firebase: sin Firebase en el prototipo.
export type GaItem = Record<string, string | number | undefined>;
export type GaParams = Record<string, string | number | boolean | readonly GaItem[]>;
export type GaUserProperties = Record<string, string | null>;

export class FirebaseAnalytics {
  constructor(_config: GaParams) {}
  logEvent(_event: string, _params: GaParams): void {}
  setDefaults(_params: GaParams): void {}
  setUserId(_userId: string | null): void {}
  setUserProperties(_properties: GaUserProperties): void {}
}

export interface User {
  uid: string;
  email: string | null;
  metadata: { creationTime?: string };
}

export const auth = {
  currentUser: null as User | null,
  onAuthStateChanged(_listener: (user: User | null) => void): () => void {
    return () => {};
  },
};
