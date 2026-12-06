import { ArrowRight } from 'lucide-react';

import Reveal from '../home/Reveal';
import type { CaseTrees } from '../../types/ProjectCase';

/*
 * Árbol de problemas y árbol de objetivos, leídos en paralelo:
 * cada causa al lado de la medida que la resuelve.
 */

export default function CaseChallenge({ trees }: { trees: CaseTrees }) {
  return (
    <>
      <Reveal className="cs-thesis">
        <div className="cs-thesis__side cs-thesis__side--before">
          <h3>Problema central</h3>
          <p>{trees.problem}</p>
        </div>
        <ArrowRight className="cs-thesis__arrow" size={28} aria-hidden="true" />
        <div className="cs-thesis__side cs-thesis__side--after">
          <h3>Objetivo</h3>
          <p>{trees.goal}</p>
        </div>
      </Reveal>

      <h3 className="cs-subhead">Cada causa y la medida que la resuelve</h3>
      <div className="cs-changes" role="table" aria-label="Causas del problema y medidas de la solución">
        <div className="cs-changes__row cs-changes__row--head" role="row">
          <span role="columnheader">Frente</span>
          <span role="columnheader">Hoy</span>
          <span role="columnheader">Con la solución</span>
        </div>
        {trees.changes.map(change => (
          <div key={change.area} className="cs-changes__row" role="row">
            <strong role="rowheader">{change.area}</strong>
            <span role="cell" className="cs-changes__before">{change.problem}</span>
            <span role="cell" className="cs-changes__after">{change.solution}</span>
          </div>
        ))}
      </div>

      <h3 className="cs-subhead">Lo que cambia para la empresa</h3>
      <ul className="cs-effects">
        {trees.effects.map(effect => (
          <li key={effect.goal}>
            <p className="cs-effects__before">{effect.problem}</p>
            <p className="cs-effects__after">{effect.goal}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
