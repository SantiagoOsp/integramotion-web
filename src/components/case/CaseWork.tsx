import { useState } from 'react';

import type { CasePerson, CaseWorkArea } from '../../types/ProjectCase';

/*
 * EDT del contrato con responsables. Al elegir una persona
 * se resaltan los paquetes en los que trabajó.
 */

interface CaseWorkProps {
  areas: CaseWorkArea[];
  people: CasePerson[];
}

export default function CaseWork({ areas, people }: CaseWorkProps) {
  const [person, setPerson] = useState<string | null>(null);

  const total = areas.reduce((sum, area) => sum + area.packages.length, 0);
  const owned = person
    ? areas.reduce((sum, area) => sum + area.packages.filter(p => p.owners.includes(person)).length, 0)
    : total;
  const selected = people.find(p => p.id === person);
  const nameOf = (id: string) => people.find(p => p.id === id)?.name.split(' ')[0] ?? id;

  return (
    <>
      <div className="cs-people" role="group" aria-label="Filtrar por responsable">
        <button
          type="button"
          className="cs-chip"
          aria-pressed={person === null}
          onClick={() => setPerson(null)}
        >
          Todo el equipo
        </button>
        {people.map(p => (
          <button
            key={p.id}
            type="button"
            className="cs-chip"
            aria-pressed={person === p.id}
            onClick={() => setPerson(current => (current === p.id ? null : p.id))}
          >
            {p.name} <span className="cs-chip__role">{p.role}</span>
          </button>
        ))}
      </div>

      <p className="cs-work__count" aria-live="polite">
        {selected
          ? `${selected.name} participó en ${owned} de los ${total} paquetes de trabajo.`
          : `${total} paquetes de trabajo en seis frentes.`}
      </p>

      <div className="cs-work">
        {areas.map(area => (
          <section key={area.code} className="cs-work__area" aria-label={area.name}>
            <h3>
              <span className="cs-work__code">{area.code}</span>
              {area.name}
            </h3>
            <ul>
              {area.packages.map(pkg => {
                const isOwned = !person || pkg.owners.includes(person);
                const everyone = pkg.owners.length === people.length;
                return (
                  <li key={pkg.code} className={`cs-pkg ${isOwned ? '' : 'cs-pkg--dim'}`}>
                    <span className="cs-pkg__code">{pkg.code}</span>
                    <strong>{pkg.name}</strong>
                    {pkg.output && <span className="cs-pkg__output">{pkg.output}</span>}
                    <span className="cs-pkg__owners">
                      {everyone ? 'Todo el equipo' : pkg.owners.map(nameOf).join(' y ')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
