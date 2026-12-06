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
    value: '9,4 → 6,0 s',
    label: 'por pieza en la termoformadora E16: el robot carga al ritmo de diseño de la máquina'
  },
  {
    value: '+90 %',
    label: 'piezas al día por la E16 en la simulación: de 2.377 a 4.526'
  },
  {
    value: 'IRB 360',
    label: 'robot delta elegido con 4,45/5 en la matriz y validado en RobotStudio'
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
          validó completa en su gemelo digital. Es la fase 3 del
          proyecto: se aprueba en su compuerta, cuando se firme el
          contrato de exportación (abril de 2027).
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
