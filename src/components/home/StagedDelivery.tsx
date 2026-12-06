import Reveal from './Reveal';

/*
 * Entrega por etapas con compuertas.
 * Es una secuencia real (etapa 0 → 3), por eso va numerada.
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
    title: 'Diagnóstico y línea base',
    scope:
      'Medimos la planta como está: flujos, tiempos, pérdidas y datos de cada lote.',
    gate: '¿Los ahorros medidos justifican instrumentar?'
  },
  {
    n: 1,
    title: 'Instrumentación, SCADA y MES',
    scope:
      'Tinas instrumentadas, control de peso y metales, historiador y un MES ligero.',
    gate: '¿El MES y el control entregan lo prometido?'
  },
  {
    n: 2,
    title: 'Equipos de proceso',
    scope:
      'Se reemplaza el cuello de botella y se automatiza la limpieza del circuito.',
    gate: '¿Hay un contrato que exija más capacidad?'
  },
  {
    n: 3,
    title: 'Celda robotizada',
    scope:
      'Robot validado antes en su gemelo digital. Se compra solo si el negocio lo pide.'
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
            Cómo trabajamos: por etapas y con compuertas
          </h2>
          <p className="v-lead">
            Cada etapa termina en una compuerta con criterios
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
                  Etapa {stage.n}:{' '}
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
