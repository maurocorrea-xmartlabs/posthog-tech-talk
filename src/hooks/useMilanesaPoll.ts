import { useCallback, useEffect, useRef, useState } from 'react';
import { AnalyticsEvent } from '../analytics/events';
import { captureEvent } from '../analytics/posthog';
import { MILANESAS, findMilanesa, type MilanesaId } from '../data/milanesas';

export type MilanesaPoll = {
  /** undefined = todavía está en la pantalla de la encuesta. */
  choice: MilanesaId | undefined;
  vote: (id: MilanesaId) => void;
};

/**
 * Concentra la interacción con analytics para que los componentes queden
 * puramente de presentación: cada acción de la persona sale de acá con sus
 * propiedades ya armadas.
 */
export const useMilanesaPoll = (): MilanesaPoll => {
  const [choice, setChoice] = useState<MilanesaId | undefined>(undefined);

  // Se llena en el efecto de montaje: Date.now() en el render sería impuro.
  const viewedAtRef = useRef<number | null>(null);
  const pollViewedSentRef = useRef(false);

  useEffect(() => {
    viewedAtRef.current = Date.now();

    // StrictMode corre los efectos dos veces en dev; sin este guard el panel
    // mostraría dos milanesa_poll_viewed y la demo quedaría confusa.
    if (pollViewedSentRef.current) return;
    pollViewedSentRef.current = true;

    captureEvent(AnalyticsEvent.pollViewed, {
      options: MILANESAS.map((milanesa) => milanesa.id),
      options_count: MILANESAS.length
    });
  }, []);

  // Un solo voto por carga de página: una vez que eligió no hay vuelta atrás.
  const vote = useCallback((id: MilanesaId) => {
    const milanesa = findMilanesa(id);
    setChoice(id);

    captureEvent(AnalyticsEvent.voted, {
      milanesa: milanesa.id,
      milanesa_label: milanesa.label,
      is_veggie: milanesa.isVeggie,
      time_to_vote_ms:
        viewedAtRef.current === null ? 0 : Date.now() - viewedAtRef.current
    });
  }, []);

  return { choice, vote };
};
