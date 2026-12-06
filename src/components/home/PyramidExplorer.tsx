import { useId, useState } from 'react';
import type { KeyboardEvent } from 'react';

import ImageBand from './ImageBand';
import Reveal from './Reveal';
import { photos } from './media';

/*
 * Pirámide ISA-95 interactiva.
 * Los datos salen de "Decisiones a través de la pirámide"
 * del proyecto de la quesería de Lácteos Fúquene.
 */

interface Level {
  id: string;
  name: string;
  system: string;
  who: string;
  decides: string;
  horizon: string;
  example: string;
}

const levelsTopDown: Level[] = [
  {
    id: 'N4',
    name: 'Gestión empresarial',
    system: 'ERP · SAP Business One',
    who: 'Gerencia, ventas, planeación, compras y costos',
    decides:
      'Qué se vende y se produce, qué se compra, cuánto cuesta y en qué se invierte.',
    horizon: 'Días a meses',
    example:
      'Ventas acepta un pedido urgente de doble crema usando la capacidad real que publica el MES.'
  },
  {
    id: 'N3',
    name: 'Gestión de operaciones',
    system: 'MES ligero · Node-RED',
    who: 'Jefe de quesería, calidad y mantenimiento',
    decides:
      'Qué lote va en qué tina y cuándo, qué se libera o se retiene, qué se repara primero.',
    horizon: 'Minutos a un turno',
    example:
      'Calidad retiene los lotes de una ventana en la que la pasteurización bajó de 72 °C.'
  },
  {
    id: 'N2',
    name: 'Supervisión',
    system: 'SCADA ISA-101 · Node-RED',
    who: 'Quesero y operadores',
    decides:
      'Cómo responder a una alarma: seguir, pasar a manual o retener el lote.',
    horizon: 'Segundos a minutos',
    example:
      'El quesero confirma la firmeza de la cuajada antes de autorizar el corte.'
  },
  {
    id: 'N1',
    name: 'Control',
    system: 'PLC · CompactLogix',
    who: 'La lógica programada',
    decides:
      'Parar en estado seguro, mantener los enclavamientos y no dejar avanzar una fase sin sus permisos.',
    horizon: 'Milisegundos',
    example:
      'Con nivel alto en LSHH-301, el PLC detiene la P-301 y cierra la XV-301.'
  },
  {
    id: 'N0',
    name: 'Proceso',
    system: 'Instrumentos y actuadores',
    who: 'Nadie: el proceso se mide y se actúa',
    decides: 'Medir y actuar de forma continua.',
    horizon: 'Continuo',
    example:
      'FT-301 totaliza la leche que entra a la tina; TT-301 mide su temperatura.'
  }
];

// De abajo hacia arriba: N0 → N4
const levels = [...levelsTopDown].reverse();

export default function PyramidExplorer() {
  const [active, setActive] = useState(1);
  const baseId = useId();
  const level = levels[active];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowUp: -1,
      ArrowLeft: -1,
      ArrowDown: 1,
      ArrowRight: 1
    };

    if (event.key in keys) {
      event.preventDefault();
      const next =
        (active + keys[event.key] + levels.length) % levels.length;
      setActive(next);
      document
        .getElementById(`${baseId}-tab-${next}`)
        ?.focus();
    }
  };

  return (
    <ImageBand
      image={photos.controlRoom}
      alt="Sala de control de una planta industrial"
      labelledBy="pyramid-title"
      className="v-band--pyramid"
    >
        <Reveal className="v-head">
          <div className="v-head__text">
          <h2 id="pyramid-title" className="v-h2">
            Cada nivel decide lo suyo, a su ritmo
          </h2>
          <p className="v-lead">
            El control resuelve en milisegundos y la gerencia en
            meses. Cada nivel sube solo el dato que el de arriba
            necesita para decidir.
          </p>
          </div>
        </Reveal>

        <Reveal className="ap-pyramid__console">
          <div
            role="tablist"
            aria-label="Niveles ISA-95"
            className="ap-segmented"
          >
            {levels.map((item, index) => (
              <button
                key={item.id}
                id={`${baseId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-controls={`${baseId}-panel`}
                tabIndex={index === active ? 0 : -1}
                className="ap-segmented__item"
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
              >
                <span className="ap-segmented__n">{item.id}</span>
                <span className="ap-segmented__name">{item.name}</span>
              </button>
            ))}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            className="ap-pyramid__panel"
            key={level.id}
          >
            <div className="ap-pyramid__main">
              <p className="ap-pyramid__level">
                {level.id} · {level.name}
              </p>
              <p className="ap-pyramid__system">{level.system}</p>
              <p className="ap-pyramid__example">{level.example}</p>
            </div>

            <dl className="ap-pyramid__facts">
              <div>
                <dt>Quién decide</dt>
                <dd>{level.who}</dd>
              </div>
              <div>
                <dt>Qué decide</dt>
                <dd>{level.decides}</dd>
              </div>
              <div>
                <dt>Plazo</dt>
                <dd>{level.horizon}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
    </ImageBand>
  );
}
