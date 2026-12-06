import Reveal from './Reveal';

/*
 * Entrega por fases con compuertas (oferta comercial IM-2026-05).
 * Es una secuencia real (fase 0 → 3), por eso va numerada.
 */

interface Stage {
  n: number;
  title: string;
  scope: string;
  gate?: string;
}

const stages: Stage[] = [
  {
    n: 0,
    title: 'Ingeniería y validación virtual',
    scope:
      'Octubre a diciembre de 2026, 12 semanas. Diagnóstico, recetas, PLC, SCADA, MES, gemelo digital y pruebas en fábrica (FAT).',
    gate: '¿El diagnóstico y el diseño justifican comprar equipos?'
  },
  {
    n: 1,
    title: 'Instrumentación, PLC, SCADA y MES',
    scope:
      'Enero a abril de 2027. Suministro, montaje supervisado, puesta en marcha y pruebas en sitio (SAT).',
    gate: '¿El control y el MES entregan lo prometido?'
  },
  {
    n: 2,
    title: 'Hiladora continua y CIP',
    scope:
      'Abril a julio de 2027. Hiladora de 300 kg/h y limpieza automática del circuito de quesos.',
    gate: '¿Se firmó el contrato de exportación?'
  },
  {
    n: 3,
    title: 'Celda robotizada',
    scope:
      'Agosto a diciembre de 2027. Robot ABB IRB 360 en la carga de la termoformadora E16, validado antes en su gemelo.'
  }
];

export default function StagedDelivery() {
  return (
    <section
      className="v-section v-section--alt v-stages"
      aria-labelledby="stages-title"
    >
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
          <h2 id="stages-title" className="v-h2">
            Cómo trabajamos: por fases y con compuertas
          </h2>
          <p className="v-lead">
            15 meses, de octubre de 2026 a diciembre de 2027.
            Cada fase termina en una compuerta con criterios
            medibles. Si no se cumplen, el cliente se detiene con
            la ingeniería ya recibida y sin comprar equipos que
            no necesita.
          </p>
          </div>
        </Reveal>

        <ol className="ap-stages__track">
          {stages.map((stage, index) => (
            <Reveal
              as="li"
              key={stage.n}
              delay={index * 110}
              className="ap-stage"
            >
              <span className="ap-stage__n" aria-hidden="true">
                {stage.n}
              </span>
              <h3>
                <span className="v-visually-hidden">
                  Fase {stage.n}:{' '}
                </span>
                {stage.title}
              </h3>
              <p>{stage.scope}</p>

              {stage.gate && (
                <p className="ap-stage__gate">
                  <strong>Compuerta</strong>
                  {stage.gate}
                </p>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
