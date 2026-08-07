import { useEventLog } from '../hooks/useEventLog';

export const EventPanel = () => {
  const events = useEventLog();

  return (
    <details className="panel">
      <summary className="panel__summary">
        <span className="panel__title">Lo que se le manda a PostHog</span>
        <span className="panel__badge">
          {events.length} {events.length === 1 ? 'evento' : 'eventos'}
        </span>
        <span className="panel__chevron" aria-hidden="true" />
      </summary>

      <div className="panel__body">
        <p className="panel__subtitle">
          Cada clic dispara un <code>posthog.capture()</code>. Esto es el
          payload, tal cual sale.
        </p>

        {events.length === 0 ? (
          <p className="panel__empty">Todavía no hay eventos. Votá algo.</p>
        ) : (
          <ol className="panel__list">
            {events.map((event) => (
              <li key={event.id} className="panel__item">
                <div className="panel__item-header">
                  <code className="panel__event-name">{event.name}</code>
                  <span
                    className={`panel__status${
                      event.sent ? '' : ' panel__status--off'
                    }`}
                  >
                    {event.sent ? 'enviado' : 'sin key'}
                  </span>
                  <time className="panel__time">{event.at}</time>
                </div>
                <pre className="panel__payload">
                  {JSON.stringify(event.properties, null, 2)}
                </pre>
              </li>
            ))}
          </ol>
        )}
      </div>
    </details>
  );
};
