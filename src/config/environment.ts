/**
 * Lectura centralizada de variables de entorno, al estilo del client portal.
 * Diferencia clave: acá ninguna variable es obligatoria. Es una demo pública
 * en GitHub Pages, así que si falta la key de PostHog la app tiene que seguir
 * andando (sin trackear) en vez de tirar pantalla blanca en medio de la charla.
 */
const fetchVariable = (varName: string, defaultValue = ''): string => {
  const value = import.meta.env[varName] as string | undefined;
  return value?.trim() || defaultValue;
};

const currentEnv = fetchVariable('VITE_ENVIRONMENT', 'LOCAL').toUpperCase();

const posthogKey = fetchVariable('VITE_PUBLIC_POSTHOG_KEY');

export const environment = {
  currentEnv,
  isLocal: currentEnv === 'LOCAL',

  posthogKey,
  posthogHost: fetchVariable(
    'VITE_PUBLIC_POSTHOG_HOST',
    'https://us.i.posthog.com'
  ),

  /**
   * Sin key no inicializamos PostHog: posthog-js loguearía errores en cada
   * capture y la consola es lo primero que se abre cuando algo no anda.
   */
  isAnalyticsEnabled: posthogKey.length > 0
};
