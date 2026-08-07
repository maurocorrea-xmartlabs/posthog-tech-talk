import { RAE_ENTRY } from "../data/milanesas";
import milangaUrl from "../img/milanga.webp";

export const RaeDefinition = () => (
  <section className="rae">
    <h2 className="rae__heading">
      <span className="rae__badge">RAE</span>
      Antes de votar, pongámonos de acuerdo en qué es una milanesa...
    </h2>

    <div className="rae__body">
      <img
        className="rae__image"
        src={milangaUrl}
        alt="Una milanesa recién frita servida en un plato blanco"
        width={800}
        height={800}
      />

      <div className="rae__text">
        <p className="rae__headword">
          {RAE_ENTRY.headword}
          <span className="rae__etymology">{RAE_ENTRY.etymology}</span>
        </p>

        <p className="rae__sense">
          <span className="rae__number">{RAE_ENTRY.sense.number}</span>
          <span className="rae__grammar">{RAE_ENTRY.sense.grammar}</span>
          {RAE_ENTRY.sense.definition}
        </p>

        <p className="rae__source">
          Acepción {RAE_ENTRY.sense.number.replace(".", "")} de{" "}
          <a href={RAE_ENTRY.url} target="_blank" rel="noreferrer noopener">
            {RAE_ENTRY.source}
          </a>
          .
        </p>
      </div>
    </div>
  </section>
);
