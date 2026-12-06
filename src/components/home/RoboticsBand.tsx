import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import ImageBand from './ImageBand';
import Reveal from './Reveal';
import { photos } from './media';
import { useTilt } from './useMotion';

/*
 * Sección a pantalla completa sobre la foto de robots, con
 * tarjetas de cristal que entran en cascada. Cifras del
 * análisis de la celda robotizada del proyecto.
 */

const facts = [
  {
    value: '18,8 h',
    label: 'al día necesitaría la termoformadora con carga manual si se exporta campesino'
  },
  {
    value: '10,8 h',
    label: 'con la celda robotizada: la máquina trabaja a su velocidad de diseño'
  },
  {
    value: 'IRB 360',
    label: 'robot delta validado en RobotStudio antes de decidir la compra'
  }
];

function GlassCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useTilt<HTMLDivElement>(8);

  return (
    <Reveal delay={delay} className="v-glass-wrap">
      <div ref={ref} className="v-tilt v-glass">
        <p className="v-glass__value">{value}</p>
        <p className="v-glass__label">{label}</p>
      </div>
    </Reveal>
  );
}

export default function RoboticsBand() {
  return (
    <ImageBand
      image={photos.robots}
      alt="Robots industriales trabajando en una línea de producción"
      labelledBy="robotics-title"
      className="v-band--robots"
    >
      <Reveal className="v-band__text">
        <h2 id="robotics-title" className="v-h2">
          Probamos cada robot antes de que exista
        </h2>
        <p className="v-lead">
          La celda de carga de la termoformadora se diseñó y se
          validó completa en su gemelo digital. Se compra solo si el
          contrato de exportación la exige.
        </p>
        <Link to="/proyectos/planta-lacteos" className="v-link">
          Ver cómo se decidió
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </Reveal>

      <div className="v-glass-grid">
        {facts.map((fact, index) => (
          <GlassCard key={fact.value} {...fact} delay={index * 140} />
        ))}
      </div>
    </ImageBand>
  );
}
