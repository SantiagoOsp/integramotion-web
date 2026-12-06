import { useId, useState } from 'react';
import type { KeyboardEvent } from 'react';

import Reveal from './Reveal';

/*
 * Planta de quesos de Lácteos Fúquene en vista isométrica.
 * Distribución funcional por zonas (A–F) y estaciones E01–E22
 * del proyecto. Esquema ilustrativo, sin escala.
 */

type ZoneId = 'leche' | 'tinas' | 'formado' | 'empaque' | 'despacho';

interface Equipment {
  id: string;
  zone: ZoneId;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  robot?: boolean;
}

interface Zone {
  id: ZoneId | 'todo';
  tab: string;
  title: string;
  text: string;
  stations: string;
  floor?: [number, number, number, number];
}

const zones: Zone[] = [
  {
    id: 'todo',
    tab: 'Planta completa',
    title: 'Una línea, tres quesos, 22 estaciones',
    text:
      'Campesino, doble crema y mozzarella comparten recepción, pasteurización, hilado, empaque y despacho. Diseñamos la distribución, el control y la información de toda la línea.',
    stations: '21.000 L/día de leche para quesos: 7 lotes en 3 tinas'
  },
  {
    id: 'leche',
    tab: 'Leche',
    title: 'Recepción y tratamiento',
    text:
      'Cada carrotanque se analiza y entra como una partida con su ruta. La pasteurización desvía sola si la retención baja de 72 °C.',
    stations: 'E01 recepción · E02 silos · E03 estandarización · E04 pasteurizador',
    floor: [0, 0, 16, 30]
  },
  {
    id: 'tinas',
    tab: 'Tinas',
    title: 'Elaboración por lotes ISA-88',
    text:
      'Tres tinas de 5.000 L con carga totalizada, temperatura regulada y fases que no avanzan sin sus permisos.',
    stations: 'E05 tina Q1 · E06 tina Q2 · E07 tina Q3',
    floor: [17, 0, 12, 30]
  },
  {
    id: 'formado',
    tab: 'Formado',
    title: 'Prensado, acidificación e hilado',
    text:
      'Aquí está el cuello de botella del caso: la hiladora compartida entre doble crema y mozzarella, que se reemplaza por una hiladora continua de 300 kg/h en la fase 2.',
    stations: 'E08–E10 campesino · E11–E12 acidificación · E13 hiladora · E14–E15 acondicionamiento',
    floor: [30, 0, 19, 30]
  },
  {
    id: 'empaque',
    tab: 'Empaque',
    title: 'Peso, sello y metales',
    text:
      'Termoformado, empaque al vacío e inspección con rechazo automático. Cada unidad queda ligada a su lote.',
    stations: 'E16 termoformadora · E17 empacadora · E18 inspección',
    floor: [49, 0, 8.5, 30]
  },
  {
    id: 'despacho',
    tab: 'Despacho',
    title: 'Encajado, paletizado y frío',
    text:
      'La celda robotizada de paletizado se valida primero en RobotStudio y se compra solo si el negocio la exige.',
    stations: 'E19 encajado · E20 paletizado · E21 cámaras · E22 cargue',
    floor: [58, 0, 9, 30]
  }
];

const equipment: Equipment[] = [
  // Zona A–B · leche
  { id: 'E01', zone: 'leche', x: 2, y: 2, w: 5, d: 4, h: 2 },
  { id: 'E02', zone: 'leche', x: 2, y: 9, w: 3, d: 3, h: 7 },
  { id: 'E02', zone: 'leche', x: 7, y: 9, w: 3, d: 3, h: 7 },
  { id: 'E03', zone: 'leche', x: 2, y: 18, w: 4, d: 3, h: 3 },
  { id: 'E04', zone: 'leche', x: 8, y: 18, w: 6, d: 4, h: 3 },
  // Zona C · tinas
  { id: 'E05', zone: 'tinas', x: 19, y: 3, w: 8, d: 5, h: 3.5 },
  { id: 'E06', zone: 'tinas', x: 19, y: 12, w: 8, d: 5, h: 3.5 },
  { id: 'E07', zone: 'tinas', x: 19, y: 21, w: 8, d: 5, h: 3.5 },
  // Zona D · formado
  { id: 'E08', zone: 'formado', x: 31, y: 3, w: 4, d: 3, h: 2 },
  { id: 'E09', zone: 'formado', x: 37, y: 3, w: 5, d: 3, h: 3 },
  { id: 'E10', zone: 'formado', x: 43.5, y: 2.5, w: 4, d: 4, h: 3 },
  { id: 'E11', zone: 'formado', x: 31, y: 13, w: 4, d: 3, h: 2 },
  { id: 'E12', zone: 'formado', x: 31, y: 20, w: 4, d: 3, h: 2 },
  { id: 'E13', zone: 'formado', x: 37, y: 15, w: 6, d: 4, h: 3.5 },
  { id: 'E14', zone: 'formado', x: 44.5, y: 12, w: 3, d: 4, h: 3 },
  { id: 'E15', zone: 'formado', x: 44, y: 20, w: 4, d: 4, h: 2 },
  // Zona E · empaque
  { id: 'E16', zone: 'empaque', x: 50, y: 3, w: 6, d: 3, h: 2.5 },
  { id: 'E18', zone: 'empaque', x: 51, y: 11, w: 4, d: 3, h: 2 },
  { id: 'E17', zone: 'empaque', x: 50, y: 19, w: 6, d: 3, h: 2.5 },
  // Zona F · despacho
  { id: 'E19', zone: 'despacho', x: 59, y: 3, w: 4, d: 3, h: 2 },
  { id: 'E22', zone: 'despacho', x: 63.5, y: 2.5, w: 2.5, d: 4, h: 1 },
  { id: 'E20', zone: 'despacho', x: 59.5, y: 9, w: 3, d: 3, h: 4, robot: true },
  { id: 'E21', zone: 'despacho', x: 59, y: 16, w: 7, d: 9, h: 4 }
];

// Proyección isométrica (metros → píxeles)
const S = 10;
const Z = 7;
const OX = 300;
const OY = 40;
const COS = 0.866;
const SIN = 0.5;

function iso(x: number, y: number, z = 0): [number, number] {
  return [
    OX + (x - y) * COS * S,
    OY + (x + y) * SIN * S - z * Z
  ];
}

function pts(points: [number, number][]) {
  return points.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
}

function rect(x: number, y: number, w: number, d: number, z = 0) {
  return pts([iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)]);
}

function Box({ item, active }: { item: Equipment; active: boolean }) {
  const { x, y, w, d, h } = item;

  const top = rect(x, y, w, d, h);
  const right = pts([iso(x + w, y, 0), iso(x + w, y + d, 0), iso(x + w, y + d, h), iso(x + w, y, h)]);
  const front = pts([iso(x, y + d, 0), iso(x + w, y + d, 0), iso(x + w, y + d, h), iso(x, y + d, h)]);

  const tone = item.robot ? 'robot' : active ? 'on' : 'off';

  return (
    <g className={`v-plant__box v-plant__box--${tone}`}>
      <polygon points={right} className="v-plant__side-r" />
      <polygon points={front} className="v-plant__side-f" />
      <polygon points={top} className="v-plant__top" />
    </g>
  );
}

export default function PlantStepper() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const zone = zones[active];

  const isOn = (z: ZoneId) => zone.id === 'todo' || zone.id === z;

  // Dibujar de atrás hacia adelante
  const sorted = [...equipment].sort((a, b) => a.x + a.y - (b.x + b.y));

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step =
      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + zones.length) % zones.length;
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  const robot = equipment.find(e => e.robot)!;

  return (
    <section className="v-section v-plant" aria-labelledby="plant-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <h2 id="plant-title" className="v-h2">
              Automatizamos la planta completa
            </h2>
            <p className="v-lead">
              Así diseñamos la quesería de Lácteos Fúquene: cada
              zona con su control, sus datos y su lugar en la
              arquitectura de la planta.
            </p>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Zonas de la planta"
          className="v-stepper"
        >
          {zones.map((item, index) => (
            <button
              key={item.id}
              id={`${baseId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === active ? 0 : -1}
              className="v-stepper__item"
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
            >
              <span className="v-stepper__dot" aria-hidden="true" />
              <span className="v-stepper__label">{item.tab}</span>
            </button>
          ))}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="v-plant__panel"
        >
          <div className="v-plant__copy" key={zone.id}>
            <h3>{zone.title}</h3>
            <p>{zone.text}</p>
            <p className="v-plant__stations">{zone.stations}</p>
          </div>

          <figure className="v-plant__figure">
            <svg
              viewBox="0 0 900 560"
              role="img"
              aria-label={`Vista isométrica de la planta de quesos. Zona resaltada: ${zone.tab}.`}
            >
              {/* Piso de la planta 67 × 30 m */}
              <polygon
                points={pts([iso(0, 0, -0.6), iso(67, 0, -0.6), iso(67, 30, -0.6), iso(0, 30, -0.6)])}
                className="v-plant__slab"
              />
              <polygon points={rect(0, 0, 67, 30)} className="v-plant__floor" />

              {/* Zonas */}
              {zones
                .filter(z => z.floor)
                .map(z => {
                  const [x, y, w, d] = z.floor!;
                  const on = zone.id === z.id;
                  return (
                    <polygon
                      key={z.id}
                      points={rect(x + 0.4, y + 0.4, w - 0.8, d - 0.8, 0.01)}
                      className={on ? 'v-plant__zone v-plant__zone--on' : 'v-plant__zone'}
                    />
                  );
                })}

              {/* Línea de proceso: transporte entre zonas */}
              <polyline
                points={pts([iso(5, 27, 0.05), iso(56, 27, 0.05)])}
                className="v-plant__conveyor"
              />

              {/* Celda robotizada con perímetro de seguridad */}
              <polygon
                points={rect(robot.x - 1.2, robot.y - 1.2, robot.w + 2.4, robot.d + 2.4, 0.02)}
                className="v-plant__safety"
              />

              {sorted.map((item, index) => (
                <Box key={`${item.id}-${index}`} item={item} active={isOn(item.zone)} />
              ))}
            </svg>
            <figcaption>
              Esquema funcional de la distribución de 67 × 30 m. Sin escala.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
