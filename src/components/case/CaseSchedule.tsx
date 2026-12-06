import { useState } from 'react';
import type { CSSProperties } from 'react';

import type { CaseSchedule as Schedule } from '../../types/ProjectCase';

/*
 * Cronograma (documento D02) en dos vistas: el proyecto
 * completo por trimestres y el contrato principal por semanas.
 */

type View = 'project' | 'contract';

export default function CaseSchedule({ data }: { data: Schedule }) {
  const [view, setView] = useState<View>('project');
  const periods = data.periods.flatMap(y => y.labels.map(label => ({ year: y.year, label })));
  const cols = view === 'project' ? periods.length : data.weeks;

  const tabs: { id: View; label: string }[] = [
    { id: 'project', label: `Proyecto completo · ${periods.length} meses` },
    { id: 'contract', label: `Fase 0 · ${data.weeks} semanas` }
  ];

  return (
    <div className="cs-gantt" style={{ '--cols': cols } as CSSProperties}>
      <div className="cs-tabs" role="tablist" aria-label="Vista del cronograma">
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`gantt-tab-${tab.id}`}
            aria-selected={view === tab.id}
            aria-controls="gantt-panel"
            className="cs-tab"
            onClick={() => setView(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id="gantt-panel"
        role="tabpanel"
        aria-labelledby={`gantt-tab-${view}`}
        className="cs-gantt__scroll"
      >
        <div className="cs-gantt__grid">
          {view === 'project' ? (
            <>
              <div className="cs-gantt__corner" />
              <div className="cs-gantt__years">
                {data.periods.map(y => (
                  <span key={y.year} style={{ '--n': y.labels.length } as CSSProperties}>{y.year}</span>
                ))}
              </div>
              <div className="cs-gantt__corner" />
              <div className="cs-gantt__scale">
                {periods.map(item => (
                  <span key={`${item.year}-${item.label}`}>{item.label}</span>
                ))}
              </div>
              {data.phases.map(bar => (
                <Row key={bar.name} name={bar.name} start={bar.start} end={bar.end} main={bar.main} />
              ))}
            </>
          ) : (
            <>
              <div className="cs-gantt__corner">Semana</div>
              <div className="cs-gantt__scale">
                {Array.from({ length: data.weeks }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              {data.tasks.map(bar => (
                <Row key={bar.name} name={bar.name} start={bar.start} end={bar.end} />
              ))}
              {data.milestones.map(m => (
                <div key={m.name} className="cs-gantt__row cs-gantt__row--milestone">
                  <span className="cs-gantt__name">{m.name}</span>
                  <div className="cs-gantt__track">
                    <span
                      className={`cs-gantt__diamond ${m.payment ? 'is-payment' : ''}`}
                      style={{ '--at': m.week - 0.5 } as CSSProperties}
                      aria-label={`Semana ${m.week}`}
                    />
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <p className="cs-gantt__note">
        {view === 'contract'
          ? 'Los rombos llenos marcan los hitos de pago. El diseño se aprueba en la semana 8 y la entrega final cierra la semana 12.'
          : 'Octubre de 2026 a diciembre de 2027. Cada fase se aprueba solo si la anterior supera su compuerta; la fase 3 depende del contrato de exportación.'}
      </p>
    </div>
  );
}

function Row({ name, start, end, main }: { name: string; start: number; end: number; main?: boolean }) {
  return (
    <div className="cs-gantt__row">
      <span className="cs-gantt__name">{name}</span>
      <div className="cs-gantt__track">
        <span
          className={`cs-gantt__bar ${main ? 'is-main' : ''}`}
          style={{ '--s': start, '--e': end } as CSSProperties}
        />
      </div>
    </div>
  );
}
