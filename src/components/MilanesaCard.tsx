import type { Milanesa } from '../data/milanesas';

type Props = {
  milanesa: Milanesa;
  onSelect: () => void;
};

export const MilanesaCard = ({ milanesa, onSelect }: Props) => (
  <button type="button" className="card" onClick={onSelect}>
    <span className="card__emoji" aria-hidden="true">
      {milanesa.emoji}
    </span>

    <span className="card__label">{milanesa.label}</span>
    <span className="card__tagline">{milanesa.tagline}</span>
  </button>
);
