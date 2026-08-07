# ¿Cuál es la mejor milanesa?

Repositorio de muestra para la tech talk de **PostHog Analytics** del 21 de
agosto. Una encuesta con tres botones (pollo, carne y soja) que manda un evento a PostHog al votar y lleva a una pantalla de agradecimiento, más la definición de la RAE por si alguien todavía tenía dudas sobre qué es una milanesa.

Abajo de todo hay un panel desplegable ("Lo que se le manda a PostHog") con el
payload de cada `posthog.capture()`, así durante la charla se ve el evento salir
y después se lo busca en PostHog. Arranca plegado; si querés que esté abierto de
entrada, agregale el atributo `open` al `<details>` en
[src/components/EventPanel.tsx](src/components/EventPanel.tsx).

## Stack

Vite 8 · React 19 · TypeScript · `posthog-js`. Sin backend: es un sitio estático que se sirve desde GitHub Pages.

## Correrlo local

```bash
npm install
cp .env.example .env.local   # completá VITE_PUBLIC_POSTHOG_KEY
npm run dev
```

Sin key la app funciona igual pero no manda nada: el panel de eventos los marca
como `SIN KEY`. Útil para probar la UI sin ensuciar el proyecto de PostHog.

| Script              | Qué hace                    |
| ------------------- | --------------------------- |
| `npm run dev`       | Servidor de desarrollo      |
| `npm run build`     | Typecheck + build a `dist/` |
| `npm run preview`   | Sirve el build ya hecho     |
| `npm run lint`      | ESLint                      |
| `npm run typecheck` | Sólo TypeScript             |

## Variables de entorno

Todo lo que empieza con `VITE_` termina en el bundle del browser. La _project API
key_ de PostHog es pública y sólo permite escribir eventos, así que no hay
problema en exponerla. **No** pongas ahí una personal API key.

| Variable                   | Default                    | Para qué                                        |
| -------------------------- | -------------------------- | ----------------------------------------------- |
| `VITE_PUBLIC_POSTHOG_KEY`  | vacío (analytics apagado)  | Project API key (`phc_...`)                     |
| `VITE_PUBLIC_POSTHOG_HOST` | `https://us.i.posthog.com` | `https://eu.i.posthog.com` si el proyecto es EU |
| `VITE_ENVIRONMENT`         | `LOCAL`                    | En `LOCAL` prende el debug de posthog-js        |
| `VITE_BASE_PATH`           | `/`                        | Subpath del deploy (lo setea el workflow)       |

## Deploy a GitHub Pages

Ya está el workflow en [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
Falta configurar el repo una sola vez:

1. **Settings → Pages → Source: GitHub Actions.**
2. **Settings → Secrets and variables → Actions → New repository secret**:
   `VITE_PUBLIC_POSTHOG_KEY` con la project API key.
3. Opcional, si el proyecto de PostHog es EU: agregá la _variable_ (no secret)
   `VITE_PUBLIC_POSTHOG_HOST` con `https://eu.i.posthog.com`.
4. Push a `main`. El workflow corre lint y build, y publica `dist/`.

El sitio queda en `https://<usuario>.github.io/<repo>/`. El `base` de Vite se
arma con el nombre real del repo (`github.event.repository.name`), así que si lo
renombrás sigue andando sin tocar nada.

## Eventos que se mandan

Todos en `snake_case`, definidos en un solo lugar
([src/analytics/events.ts](src/analytics/events.ts)).

| Evento                             | Cuándo                       | Propiedades                                                  |
| ---------------------------------- | ---------------------------- | ------------------------------------------------------------ |
| `milanesa_poll_viewed`             | Al cargar la página          | `options`, `options_count`                                   |
| `milanesa_voted`                   | Al votar                     | `milanesa`, `milanesa_label`, `is_veggie`, `time_to_vote_ms` |

`autocapture` está **apagado** a propósito: para la charla conviene mostrar
eventos explícitos con propiedades pensadas, no un ruido de `$autocapture`.

La app no lleva ninguna cuenta de votos: son dos pantallas (encuesta →
agradecimiento), se vota una sola vez y no hay vuelta atrás. Los números viven en
PostHog, que es justamente lo que se quiere mostrar.

## Dos cosas que valen para la charla

**1. Al `PostHogProvider` pasale `client`, no `apiKey`.** Si le pasás `apiKey`, el
provider inicializa una instancia propia y el `posthog` que importás en otro
módulo queda sin inicializar. `posthog.capture()` no tira error — simplemente no
manda nada, que es peor. Acá se inicializa el singleton en
[src/analytics/posthog.ts](src/analytics/posthog.ts) y se le pasa como `client`.

**2. PostHog descarta eventos de bots por defecto.** El filtro mira el user agent,
`navigator.userAgentData.brands` y `navigator.webdriver`, así que si probás con
Playwright o Puppeteer no vas a ver ningún evento y no hay nada roto: `capture()`
corta y devuelve `undefined` sin loguear nada. Para tests end-to-end hay que
enmascarar el browser o poner `opt_out_useragent_filter: true`.

Sumale que en Pages no se puede poner un reverse proxy (es hosting estático), así
que los requests van derecho a `us.i.posthog.com` y un adblocker los puede
frenar. En el client portal eso se resuelve con el proxy de nginx en `/posthog`.

## Sobre la definición

La acepción 3 de «milanés, milanesa» es textual del
[Diccionario de la lengua española](https://dle.rae.es/milan%C3%A9s) (RAE-ASALE):
_«Filete de carne empanado»_. Es la única definición que muestra la página y va
tal cual: nada de acepciones inventadas mezcladas con las de verdad.
