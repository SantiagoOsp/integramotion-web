import { useId, useState } from 'react';

import Reveal from '../home/Reveal';

/*
 * ISA-88 aplicado a la tina TQ-301 (campesino Q1).
 * Datos de la sección 6 del README de IntegraMotion.
 */

interface Node {
  level: string;
  name: string;
  detail: string;
  depth: number;
}

const physical: Node[] = [
  { depth: 0, level: 'Empresa', name: 'Lácteos Fúquene S.A.S.', detail: 'La empresa representada en la jerarquía del proceso.' },
  { depth: 1, level: 'Sitio', name: 'Planta Ubaté', detail: 'Pasa de 25.000 a 37.000 L de leche al día para yogur, quesos y UHT.' },
  { depth: 2, level: 'Área', name: 'Fabricación de quesos', detail: 'Usa 21.000 L/día en 7 lotes: campesino, doble crema y mozzarella.' },
  { depth: 3, level: 'Celda de proceso', name: 'PC-QUE', detail: 'Agrupa las tinas, la acidificación, la prensa, el hilado y el acondicionamiento.' },
  { depth: 4, level: 'Unidad', name: 'TQ-301 · Tina 1', detail: '5.000 L nominales. Elabora el campesino en lotes de 4.500 L.' },
  { depth: 5, level: 'Módulo de equipo', name: 'EM-301-Carga', detail: 'Carga la leche a la tina hasta el volumen de la receta.' },
  { depth: 6, level: 'Módulo de control', name: 'P-301 · XV-301 · FT-301 · LT/LSHH-301', detail: 'Bomba, válvula de entrada, caudalímetro y nivel con alarma de nivel alto.' },
  { depth: 5, level: 'Módulo de equipo', name: 'EM-301-Térmico', detail: 'Regula la temperatura de la leche con la camisa de la tina.' },
  { depth: 6, level: 'Módulo de control', name: 'TT-301 · lazo de la camisa', detail: 'Temperatura de la tina y su regulación.' }
];

const procedural: Node[] = [
  { depth: 0, level: 'Procedimiento', name: 'Fabricar un lote de campesino', detail: 'Todo el recorrido del lote, desde la leche hasta el producto empacado.' },
  { depth: 1, level: 'Procedimiento de unidad', name: 'Elaborar cuajada en TQ-301', detail: 'La parte del lote que ocurre en la tina.' },
  { depth: 2, level: 'Operación', name: 'Preparar leche para coagulación', detail: 'Deja la leche lista, a temperatura y con sus ingredientes.' },
  { depth: 3, level: 'Fase', name: 'Verificar', detail: 'Inicia solo con orden y receta autorizadas, tina limpia y sin CIP activo.' },
  { depth: 3, level: 'Fase', name: 'Cargar', detail: 'Termina al alcanzar el volumen, con la bomba detenida y la válvula cerrada.' },
  { depth: 3, level: 'Fase', name: 'Ajustar temperatura', detail: 'Lleva la leche a 34–35 °C. Se retiene si el sensor no es válido.' },
  { depth: 3, level: 'Fase', name: 'Dosificar', detail: 'Cultivo, cloruro de calcio y cuajo identificados; no avanza sin confirmación.' }
];

/* Receta maestra RM-Q1-v3, por cada 100 L de leche */
const recipe = [
  { name: 'Cultivo mesófilo de trabajo', per100: 0.5, unit: 'L', decimals: 2 },
  { name: 'CaCl₂ equivalente', per100: 15, unit: 'g', decimals: 0 },
  { name: 'Cuajo, 200 IMCU/mL', per100: 25, unit: 'mL', decimals: 0 },
  { name: 'Agua de lavado', per100: 3, unit: 'L', decimals: 0 }
];

const fmt = (n: number, d: number) =>
  n.toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function Isa88Explorer() {
  const [model, setModel] = useState<'physical' | 'procedural'>('physical');
  const [selected, setSelected] = useState(4);
  const [batch, setBatch] = useState(4500);
  const sliderId = useId();

  const nodes = model === 'physical' ? physical : procedural;
  const node = nodes[Math.min(selected, nodes.length - 1)];

  const switchModel = (next: 'physical' | 'procedural') => {
    setModel(next);
    setSelected(next === 'physical' ? 4 : 4);
  };

  return (
    <section className="v-section tc-isa88" aria-labelledby="isa88-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <p className="tc-kicker">ISA-88 aplicado</p>
            <h2 id="isa88-title" className="v-h2">
              La tina TQ-301, de la empresa a la válvula
            </h2>
            <p className="v-lead">
              El mismo lote visto de dos formas: los equipos que lo
              hacen posible y los pasos que sigue. Elige un nivel para
              ver qué hace.
            </p>
          </div>
        </Reveal>

        <div className="tc-isa88__layout">
          <div className="tc-tree-card">
            <div className="tc-tabs" role="group" aria-label="Modelo ISA-88">
              <button type="button" aria-pressed={model === 'physical'} onClick={() => switchModel('physical')}>
                Modelo físico
              </button>
              <button type="button" aria-pressed={model === 'procedural'} onClick={() => switchModel('procedural')}>
                Modelo procedimental
              </button>
            </div>

            <ul className="tc-tree" key={model}>
              {nodes.map((item, index) => (
                <li key={`${item.level}-${item.name}`} style={{ paddingLeft: `${item.depth * 18}px` }}>
                  <button
                    type="button"
                    className="tc-node"
                    aria-pressed={index === selected}
                    onClick={() => setSelected(index)}
                  >
                    <span className="tc-node__level">{item.level}</span>
                    <span className="tc-node__name">{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="tc-node-detail" aria-live="polite">
              <span>{node.level}</span>
              <p>{node.detail}</p>
            </div>
          </div>

          <div className="tc-recipe">
            <div className="tc-recipe__head">
              <div>
                <span className="tc-recipe__code">RM-Q1-v3</span>
                <h3>Receta maestra del campesino</h3>
              </div>
              <span className="tc-recipe__unit">TQ-301</span>
            </div>

            <label className="tc-slider" htmlFor={sliderId}>
              <span>
                Leche del lote
                <strong>{fmt(batch, 0)} L</strong>
              </span>
              <input
                id={sliderId}
                type="range"
                min={1000}
                max={5000}
                step={100}
                value={batch}
                onChange={event => setBatch(Number(event.target.value))}
              />
              <span className="tc-slider__scale">
                <span>1.000 L</span>
                <span>Capacidad nominal: 5.000 L</span>
              </span>
            </label>

            <table className="tc-recipe__table">
              <caption className="v-visually-hidden">
                Ingredientes de la receta para {fmt(batch, 0)} L de leche
              </caption>
              <thead>
                <tr>
                  <th scope="col">Ingrediente</th>
                  <th scope="col">Por 100 L</th>
                  <th scope="col">Para el lote</th>
                </tr>
              </thead>
              <tbody>
                {recipe.map(item => (
                  <tr key={item.name}>
                    <th scope="row">{item.name}</th>
                    <td>{fmt(item.per100, item.per100 % 1 ? 2 : 0)} {item.unit}</td>
                    <td className="tc-recipe__value">
                      {fmt((item.per100 * batch) / 100, item.decimals)} {item.unit}
                    </td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Sal sobre cuajada escurrida</th>
                  <td colSpan={2}>1,5 kg por cada 100 kg de cuajada</td>
                </tr>
              </tbody>
            </table>

            <p className="tc-recipe__note">
              {batch === 4500
                ? 'Lote de diseño del proyecto: 4.500 L de leche con 2,6 % de grasa.'
                : 'El lote de diseño del proyecto es de 4.500 L. Las dosis escalan con la leche cargada.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
