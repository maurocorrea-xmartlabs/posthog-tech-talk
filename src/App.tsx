import { EventPanel } from './components/EventPanel';
import { MilanesaCard } from './components/MilanesaCard';
import { RaeDefinition } from './components/RaeDefinition';
import { ThankYou } from './components/ThankYou';
import { environment } from './config/environment';
import { MILANESAS } from './data/milanesas';
import { useMilanesaPoll } from './hooks/useMilanesaPoll';

export const App = () => {
  const { choice, vote } = useMilanesaPoll();

  const hasVoted = choice !== undefined;

  return (
    <div className="page">
      <main className="shell">
        <header className="hero">
          <p className="hero__kicker">Encuesta de altísimo rigor científico</p>
          <h1 className="hero__title">
            ¿Cuál es la <em>mejor</em> milanesa?
          </h1>
          <p className="hero__lead">
            Tres opciones. Una sola verdad. Y un PostHog mirando todo lo que
            hacés.
          </p>
        </header>

        {hasVoted ? (
          <ThankYou choice={choice} />
        ) : (
          <>
            <RaeDefinition />

            <section className="options" aria-label="Opciones de milanesa">
              {MILANESAS.map((milanesa) => (
                <MilanesaCard
                  key={milanesa.id}
                  milanesa={milanesa}
                  onSelect={() => vote(milanesa.id)}
                />
              ))}
            </section>
          </>
        )}

        <EventPanel />

        <footer className="footer">
          {environment.isAnalyticsEnabled ? (
            <p>
              Enviando eventos a <code>{environment.posthogHost}</code>.
            </p>
          ) : (
            <p className="footer__warning">
              Sin <code>VITE_PUBLIC_POSTHOG_KEY</code>: la app anda igual pero no
              manda nada. Copiá <code>.env.example</code> a{' '}
              <code>.env.local</code> y completá la key.
            </p>
          )}
          <p className="footer__meta">
            Demo para la tech-talk de PostHog Analytics · hecha con Vite, React y
            hambre.
          </p>
        </footer>
      </main>
    </div>
  );
};
