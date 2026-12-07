// Reemplazo de @tanstack/react-start: el prototipo solo corre en el cliente.
type Fn<A extends unknown[], R> = (...args: A) => R;

export function createIsomorphicFn() {
  return {
    server<A extends unknown[], R>(_server: Fn<A, R>) {
      return {
        client(client: Fn<A, R>): Fn<A, R> {
          return client;
        },
      };
    },
  };
}

export function getCookie(_name: string): string | undefined {
  return undefined;
}
