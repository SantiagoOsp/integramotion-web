import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

import Reveal from '../home/Reveal';
import { useReducedMotion } from '../home/useMotion';

/*
 * Recorrido de una orden de producción por la arquitectura
 * ISA-95 (documento D04 del proyecto): la orden baja del ERP
 * a la máquina y los resultados suben de vuelta.
 */

const lanes = [
  { id: 'erp', name: 'SAP Business One', level: 'ERP' },
  { id: 'mes', name: 'MES ligero', level: 'MES' },
  { id: 'scada', name: 'SCADA', level: 'Operador' },
  { id: 'plc', name: 'CompactLogix', level: 'PLC' },
  { id: 'line', name: 'Línea y celda', level: 'Campo' }
] as const;

type LaneId = (typeof lanes)[number]['id'];

interface Step {
  from: LaneId;
  to: LaneId;
  label: string;
  detail: string;
}

const steps: Step[] = [
  { from: 'erp', to: 'mes', label: 'Orden de producción', detail: 'El ERP envía la orden al MES: qué queso, cuánto y para qué fecha de entrega.' },
  { from: 'mes', to: 'scada', label: 'Receta y lote listos', detail: 'El MES prepara la receta ISA-88 y abre el lote, después de verificar que el mantenimiento de los equipos esté al día.' },
  { from: 'scada', to: 'plc', label: 'Carga y START', detail: 'El operador carga la receta desde el SCADA y da la orden de arranque.' },
  { from: 'plc', to: 'line', label: 'Marcha de la línea', detail: 'El PLC pone en marcha las bandas, el robot y la termoformadora.' },
  { from: 'line', to: 'line', label: 'Sella, pesa y rechaza', detail: 'Cada pieza se sella en la termoformadora (E16), se pesa en la controladora E18 y, si no cumple, el cilindro CY-01 la rechaza.' },
  { from: 'line', to: 'plc', label: 'Piezas y estados', detail: 'La línea reporta al PLC las piezas buenas, los rechazos y el estado de cada equipo.' },
  { from: 'plc', to: 'scada', label: 'Contadores y alarmas', detail: 'El SCADA muestra contadores y alarmas; al completar el lote, la línea para sola.' },
  { from: 'scada', to: 'mes', label: 'Producción y paros', detail: 'El MES recibe la producción, los paros y sus causas, calcula el OEE y avisa a mantenimiento por correo.' },
  { from: 'mes', to: 'erp', label: 'Producción por lote', detail: 'El ERP recibe la producción por lote y los consumos, y Ventas ve la capacidad real de la planta.' }
];

const indexOf = (id: LaneId) => lanes.findIndex(l => l.id === id);

export default function OrderFlow() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (current >= steps.length - 1) {
        setPlaying(false);
      } else {
        setCurrent(c => c + 1);
      }
    }, reduced ? 3200 : 2400);
    return () => window.clearTimeout(timer);
  }, [playing, current, reduced]);

  const go = (n: number) => {
    setPlaying(false);
    setCurrent(Math.max(0, Math.min(steps.length - 1, n)));
  };

  const step = steps[current];

  return (
    <section className="v-section v-section--alt tc-flow" aria-labelledby="flow-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <p className="tc-kicker">ISA-95 en movimiento</p>
            <h2 id="flow-title" className="v-h2">
              El recorrido de una orden, del ERP al PLC y de vuelta
            </h2>
            <p className="v-lead">
              Cada nivel hace lo suyo y pasa al siguiente solo el
              dato que necesita. Reproduce el recorrido o avanza
              paso a paso.
            </p>
          </div>
        </Reveal>

        <div className="tc-flow__board">
          <div className="tc-lanes" aria-hidden="true">
            {lanes.map(lane => (
              <div key={lane.id} className="tc-lane">
                <span className="tc-lane__level">{lane.level}</span>
                <strong>{lane.name}</strong>
              </div>
            ))}
          </div>

          <ol className="tc-steps">
            {steps.map((item, index) => {
              const a = indexOf(item.from);
              const b = indexOf(item.to);
              const left = Math.min(a, b);
              const span = Math.abs(a - b);
              const state =
                index < current ? 'done' : index === current ? 'active' : 'todo';

              return (
                <li
                  key={item.label}
                  className={`tc-step tc-step--${state} ${span === 0 ? 'tc-step--self' : ''} ${span === 0 && left === lanes.length - 1 ? 'tc-step--end' : ''}`}
                  style={{
                    '--col': left,
                    '--span': span,
                    '--dir': a <= b ? 1 : -1
                  } as CSSProperties}
                >
                  <button
                    type="button"
                    className="tc-step__hit"
                    onClick={() => go(index)}
                    aria-current={index === current ? 'step' : undefined}
                  >
                    <span className="v-visually-hidden">
                      Paso {index + 1}: {lanes[a].name} a {lanes[b].name}.
                    </span>
                    {span === 0 ? (
                      <span className="tc-step__self" />
                    ) : (
                      <span className={`tc-step__arrow ${a > b ? 'tc-step__arrow--back' : ''}`}>
                        <span className="tc-step__packet" />
                      </span>
                    )}
                    <span className="tc-step__label">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="tc-flow__panel">
          <p className="tc-flow__count">
            Paso {current + 1} de {steps.length}
          </p>
          <p className="tc-flow__detail" aria-live="polite">
            <strong>{step.label}.</strong> {step.detail}
          </p>

          <div className="tc-flow__controls">
            <button type="button" className="tc-icon-btn" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Paso anterior">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="v-btn"
              onClick={() => {
                if (current >= steps.length - 1) setCurrent(0);
                setPlaying(p => !p);
              }}
            >
              {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              {playing ? 'Pausar' : current >= steps.length - 1 ? 'Repetir' : 'Reproducir'}
            </button>
            <button type="button" className="tc-icon-btn" onClick={() => go(current + 1)} disabled={current === steps.length - 1} aria-label="Paso siguiente">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button type="button" className="tc-icon-btn" onClick={() => go(0)} aria-label="Volver al inicio">
              <RotateCcw size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
