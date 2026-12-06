import { useState } from 'react';
import type { CSSProperties } from 'react';

import Reveal from '../home/Reveal';
import { useTilt } from '../home/useMotion';

/*
 * Herramientas, estándares y equipos usados en el proyecto
 * de la quesería de Lácteos Fúquene.
 */

type Category =
  | 'Estándares'
  | 'Control'
  | 'Integración de datos'
  | 'MES y ERP'
  | 'Simulación y robótica'
  | 'Ingeniería y diseño';

interface Tool {
  name: string;
  category: Category;
  role: string;
}

const tools: Tool[] = [
  { name: 'ISA-88', category: 'Estándares', role: 'Estructura equipos, fases y recetas de los tres quesos.' },
  { name: 'ISA-95', category: 'Estándares', role: 'Define qué decide cada nivel, del PLC a la gerencia, en 27 casos.' },
  { name: 'ISA-101', category: 'Estándares', role: 'Diseño de las pantallas del SCADA: estados, alarmas y tendencias.' },
  { name: 'ANSI/ISA-5.1', category: 'Estándares', role: 'Simbología e identificación de instrumentos en los P&ID.' },
  { name: 'Studio 5000 · Logix Emulate', category: 'Control', role: 'Programación de fases, permisos e interbloqueos en un PLC virtual.' },
  { name: 'CompactLogix 5380', category: 'Control', role: 'Controlador de la quesería, con E/S 5069.' },
  { name: 'RSLinx Classic', category: 'Control', role: 'Enlace OPC entre el PLC emulado y el gemelo de NX.' },
  { name: 'Node-RED', category: 'Integración de datos', role: 'SCADA ISA-101, MES ligero y las pasarelas del PLC y de la celda.' },
  { name: 'HiveMQ', category: 'Integración de datos', role: 'Broker MQTT que une el PLC, el SCADA y la celda robotizada.' },
  { name: 'SAP Business One', category: 'MES y ERP', role: 'ERP de la empresa: compras, inventario, costos y ventas.' },
  { name: 'Plant Simulation', category: 'Simulación y robótica', role: 'Modelo de eventos discretos de la línea y análisis de estados.' },
  { name: 'RobotStudio', category: 'Simulación y robótica', role: 'Diseño y validación de la celda de carga de la termoformadora.' },
  { name: 'ABB IRB 360', category: 'Simulación y robótica', role: 'Robot delta de la celda, validado en el gemelo digital.' },
  { name: 'NX MCD', category: 'Simulación y robótica', role: 'Gemelo mecatrónico con PLC virtual.' },
  { name: 'AutoCAD Plant 3D', category: 'Ingeniería y diseño', role: 'P&ID de las tinas con base de datos de equipos e instrumentos.' }
];

// Solo aparecen las categorías que tienen herramientas
const categories: ('Todas' | Category)[] = [
  'Todas',
  ...Array.from(new Set(tools.map(t => t.category)))
];

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const ref = useTilt<HTMLLIElement>(7);

  return (
    <li
      ref={ref}
      className="tc-tool v-tilt"
      style={{ '--i': index } as CSSProperties}
    >
      <span className="tc-tool__cat">{tool.category}</span>
      <h3>{tool.name}</h3>
      <p>{tool.role}</p>
    </li>
  );
}

export default function StackGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('Todas');

  const shown = filter === 'Todas' ? tools : tools.filter(t => t.category === filter);

  return (
    <section className="v-section tc-stack" aria-labelledby="stack-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <p className="tc-kicker">Stack tecnológico</p>
            <h2 id="stack-title" className="v-h2">
              Las herramientas con que diseñamos la quesería
            </h2>
            <p className="v-lead">
              Los {tools.length} estándares, programas y equipos que
              usamos en el proyecto, del P&ID al ERP. Filtra por
              categoría para ver para qué sirvió cada uno.
            </p>
          </div>
        </Reveal>

        <div className="tc-filters" role="group" aria-label="Filtrar por categoría">
          {categories.map(category => (
            <button
              key={category}
              type="button"
              className="tc-chip"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="tc-tools" key={filter} aria-live="polite">
          {shown.map((tool, index) => (
            <ToolCard key={tool.name} tool={tool} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
