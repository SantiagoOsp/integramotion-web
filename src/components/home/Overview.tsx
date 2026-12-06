import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Reveal from './Reveal';

/*
 * "El proyecto en una mirada": visión global que pidieron los
 * profesores (problema, solución, resultado e inversión).
 * Cada tarjeta lleva un tag de instrumento al estilo ISA-5.1.
 */

const cards = [
  {
    tag: 'RETO',
    title: 'El reto',
    value: '48 %',
    text: 'La planta debe pasar de 25.000 a 37.000 L/día. Con los equipos actuales solo sale el 48 % de las piezas pedidas.'
  },
  {
    tag: 'SOL',
    title: 'La solución',
    value: 'PLC → ERP',
    text: 'PLC, SCADA y MES integrados de la máquina al ERP, hiladora continua de 300 kg/h y celda robotizada en la termoformadora E16.'
  },
  {
    tag: 'RES',
    title: 'El resultado',
    value: '+90 %',
    text: 'Piezas por la E16 en la simulación de 26 días: de 2.377 a 4.526 al día. Se cumple el 92 % de la demanda.'
  },
  {
    tag: 'INV',
    title: 'La inversión',
    value: 'COP 2.237,3 M',
    text: 'En 15 meses y 4 fases con compuertas. VPN de COP 820,5 M y TIR de 19,4 %.'
  }
];

export default function Overview() {
  return (
    <section className="v-section v-overview" aria-labelledby="overview-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <h2 id="overview-title" className="v-h2">El proyecto en una mirada</h2>
            <p className="v-lead">
              Lácteos Fúquene, planta de Ubaté. Empresa de caso del curso de Automatización de
              Procesos de Manufactura, UNAL 2026-2.
            </p>
          </div>
          <Link to="/proyectos/planta-lacteos" className="v-btn v-btn--ghost">
            Ver el proyecto completo
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>

        <ol className="v-overview__grid">
          {cards.map((card, index) => (
            <Reveal as="li" key={card.title} className="v-overview__card" delay={index * 90}>
              <span className="v-overview__bubble" aria-hidden="true">{card.tag}</span>
              <h3>{card.title}</h3>
              <p className="v-overview__value">{card.value}</p>
              <p className="v-overview__text">{card.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
