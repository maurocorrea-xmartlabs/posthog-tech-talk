import { findMilanesa, type MilanesaId } from '../data/milanesas';

type Props = {
  choice: MilanesaId;
};

export const ThankYou = ({ choice }: Props) => {
  const milanesa = findMilanesa(choice);

  return (
    <section className="thanks">
      <span className="thanks__emoji" aria-hidden="true">
        {milanesa.emoji}
      </span>

      <h2 className="thanks__title">¡Gracias por tu voto!</h2>

      {/* "Tu voto" y no "Votaste" para no repetir el verbo con los veredictos
          de data/milanesas.ts, que arrancan con "Votaste"/"Elegiste". */}
      <p className="thanks__choice">
        Tu voto: <strong>{milanesa.label.toLowerCase()}</strong>.
      </p>

      <p className="thanks__verdict">{milanesa.verdict}</p>

      <p className="thanks__final">
        Un voto por persona. Así de serio es esto.
      </p>
    </section>
  );
};
