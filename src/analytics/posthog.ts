import posthog, { type PostHog, type PostHogConfig } from 'posthog-js';
import { environment } from '../config/environment';
import { recordEvent } from './eventLog';
import type { AnalyticsEventName } from './events';

type PostHogProperties = Record<
  string,
  string | number | boolean | null | undefined | string[]
>;

const posthogOptions: Partial<PostHogConfig> = {
  api_host: environment.posthogHost,
  /**
   * Autocapture apagado a propósito: en la charla queremos mostrar eventos
   * explícitos y con propiedades pensadas, no un ruido de $autocapture.
   */
  autocapture: false,
  capture_pageview: true,
  capture_exceptions: true,
  persistence: 'localStorage+cookie',
  debug: environment.isLocal
};

/**
 * Inicializa el singleton de posthog-js y lo devuelve para pasárselo al
 * PostHogProvider como `client`.
 *
 * Ojo con esto, que es el error fácil de cometer: si al provider le pasás
 * `apiKey` en vez de `client`, crea una instancia propia y el `posthog`
 * importado en este módulo queda sin inicializar. `posthog.capture()` no tira
 * error — simplemente no manda nada. Inicializando acá, el singleton y el
 * contexto de React son el mismo objeto.
 */
export const initAnalytics = (): PostHog | undefined => {
  if (!environment.isAnalyticsEnabled) return undefined;

  posthog.init(environment.posthogKey, posthogOptions);
  return posthog;
};

/**
 * Wrapper con try/catch, igual que en el client portal: analytics nunca puede
 * romper la UI. Si PostHog falla (adblocker, red caída, key mal puesta) lo
 * logueamos y seguimos.
 */
export const captureEvent = (
  eventName: AnalyticsEventName,
  properties?: PostHogProperties
): void => {
  if (!environment.isAnalyticsEnabled) {
    recordEvent(eventName, properties, false);
    if (environment.isLocal) {
      console.info(`[analytics deshabilitado] ${eventName}`, properties);
    }
    return;
  }

  try {
    posthog.capture(eventName, properties);
    recordEvent(eventName, properties, true);
  } catch (error) {
    recordEvent(eventName, properties, false);
    console.error(`No se pudo enviar el evento "${eventName}"`, error);
  }
};
