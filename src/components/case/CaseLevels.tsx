import type { CSSProperties } from 'react';

import Reveal from '../home/Reveal';
import type { CaseLevel } from '../../types/ProjectCase';

/*
 * Pirámide ISA-95 (documento D03): qué equipo de la solución
 * vive en cada nivel y a qué ritmo decide.
 */

export default function CaseLevels({ levels }: { levels: CaseLevel[] }) {
  return (
    <ol className="cs-levels">
      {levels.map((level, index) => (
        <Reveal
          as="li"
          key={level.level}
          className="cs-level"
          delay={index * 70}
        >
          <div className="cs-level__bar" style={{ '--w': `${56 + index * 11}%` } as CSSProperties}>
            <span className="cs-level__num">{level.level}</span>
            <strong>{level.name}</strong>
          </div>
          <div className="cs-level__body">
            <h3>{level.system}</h3>
            <p>{level.equipment}</p>
          </div>
          <p className="cs-level__rhythm">
            <span className="v-visually-hidden">Ritmo de decisión: </span>
            {level.rhythm}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}
