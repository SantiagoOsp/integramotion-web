import Reveal from '../home/Reveal';
import type { CaseConclusions as Data } from '../../types/ProjectCase';

/* Conclusiones, valor agregado y propuesta de valor. */
export default function CaseConclusions({ data }: { data: Data }) {
  return (
    <div className="cs-concl">
      <ol className="cs-concl__points">
        {data.points.map((point, index) => (
          <Reveal as="li" key={point} delay={index * 80}>
            {point}
          </Reveal>
        ))}
      </ol>

      <div className="cs-concl__grid">
        <div className="cs-concl__added">
          <h3>Valor agregado: lo que no pedía la guía</h3>
          <ul>
            {data.added.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="cs-concl__proposal">
          <h3>Propuesta de valor de IntegraMotion</h3>
          <p>{data.proposal}</p>
        </div>
      </div>
    </div>
  );
}
