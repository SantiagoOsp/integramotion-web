import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck } from 'lucide-react';

import Reveal from './Reveal';
import { photos } from './media';
import { useTilt } from './useMotion';

const results = [
  'Hiladora de 70 a 300 kg/h: el hilado cabe con holgura en su turno',
  'Demanda cumplida del 48 % al 92 % en la simulación de 26 días',
  'Inversión por fases con VPN proyectado de COP 820,5 M'
];

const deliverables = [
  'P&ID',
  'ISA-88',
  'ISA-95',
  'Plant Simulation',
  'RobotStudio',
  'Modelo financiero'
];

export default function FeaturedProject() {
  const card = useTilt<HTMLDivElement>(3);

  return (
    <section
      className="v-section v-case"
      aria-labelledby="featured-title"
    >
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <h2 className="v-h2">Casos desde la planta</h2>
            <p className="v-lead">
              Proyectos documentados de principio a fin: el
              problema, la arquitectura y lo que cambia.
            </p>
          </div>
          <Link to="/proyectos" className="v-btn v-btn--ghost">
            Ver todos los proyectos
          </Link>
        </Reveal>

        <Reveal>
        <div ref={card} className="v-case__card v-tilt">
          <div className="v-case__visual">
            <img src={photos.cheese} alt="Quesos madurando en estanterías de madera" loading="lazy" />
            <ul aria-label="Entregables del proyecto">
              {deliverables.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="v-case__body">
            <p className="v-case__client">
              Lácteos Fúquene S.A.S. · Ubaté, Cundinamarca
            </p>
            <h3 id="featured-title">
              Una quesería que sabe cuánto queso sale de cada litro
            </h3>
            <p>
              Automatización y transformación digital de la línea
              de campesino, doble crema y mozzarella, de la tina
              al ERP.
            </p>

            <ul className="v-case__results">
              {results.map(item => (
                <li key={item}>
                  <CircleCheck size={20} aria-hidden="true" />
                  <strong>{item}</strong>
                </li>
              ))}
            </ul>

            <Link to="/proyectos/planta-lacteos" className="v-link">
              Leer el caso completo
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <p className="v-case__note">
              Proyecto académico. Lácteos Fúquene es una empresa de
              caso construida con datos públicos; las cifras son de
              diseño y proyección.
            </p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
