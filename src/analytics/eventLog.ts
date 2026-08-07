import type { AnalyticsEventName } from './events';

export type LoggedEvent = {
  id: number;
  name: AnalyticsEventName;
  properties: Record<string, unknown>;
  /** Hora local formateada, para mostrar en pantalla durante la charla. */
  at: string;
  /** false cuando falta la key y el evento no salió realmente. */
  sent: boolean;
};

type Listener = (events: readonly LoggedEvent[]) => void;

const MAX_EVENTS = 6;

let events: readonly LoggedEvent[] = [];
let nextId = 1;
const listeners = new Set<Listener>();

/**
 * Espejo en memoria de lo que se le manda a PostHog. Existe sólo para que la
 * demo pueda mostrar el payload real en pantalla: no reemplaza ni intercepta
 * nada de posthog-js.
 */
export const recordEvent = (
  name: AnalyticsEventName,
  properties: Record<string, unknown> | undefined,
  sent: boolean
): void => {
  const entry: LoggedEvent = {
    id: nextId++,
    name,
    properties: properties ?? {},
    at: new Date().toLocaleTimeString('es-AR'),
    sent
  };

  events = [entry, ...events].slice(0, MAX_EVENTS);
  listeners.forEach((listener) => listener(events));
};

export const subscribeToEvents = (listener: Listener): (() => void) => {
  listeners.add(listener);
  listener(events);
  return () => listeners.delete(listener);
};
