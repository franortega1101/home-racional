import type { JsonType } from "@racional/integrations/posthog";

type Reserved = { environment?: never; platform?: never };

export type EventProps = Record<string, JsonType | undefined> & Reserved;
export type NoProps = Record<never, never>;

export interface EventDef<P extends EventProps | NoProps> {
  readonly name: string;
  readonly props?: P;
}

export const event =
  <P extends EventProps | NoProps = NoProps>() =>
  <N extends string>(name: N & Lowercase<N>): EventDef<P> => ({ name });

export type TrackArgs<P> = keyof P extends never ? [] : [properties: P];
