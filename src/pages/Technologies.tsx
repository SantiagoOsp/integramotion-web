import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import ImageBand from '../components/home/ImageBand';
import Reveal from '../components/home/Reveal';
import { photos } from '../components/home/media';
import StackGrid from '../components/tech/StackGrid';
import OrderFlow from '../components/tech/OrderFlow';
import Isa88Explorer from '../components/tech/Isa88Explorer';
import LoadSimulator from '../components/tech/LoadSimulator';

import '../styles/home.css';
import '../styles/tech.css';

// Con HashRouter, un enlace #id se leería como una ruta
const jumps = [
  { id: 'stack-title', label: 'Stack' },
  { id: 'flow-title', label: 'ISA-95' },
  { id: 'isa88-title', label: 'ISA-88' },
  { id: 'sim-title', label: 'Simulador' }
];

export default function Technologies() {
  return (
    <div className="tc-page">
      <ImageBand
        image={photos.gauges}
        alt="Tablero de instrumentos de una planta de proceso"
        labelledBy="tech-title"
        className="tc-hero"
      >
        <div className="tc-hero__text">
          <p className="tc-kicker">Tecnologías y estándares</p>
          <h1 id="tech-title">
            La tecnología, funcionando sobre un caso real
          </h1>
          <p className="v-lead">
            No te contamos qué es ISA-95 o ISA-88: te mostramos cómo
            los aplicamos a la quesería de Lácteos Fúquene, del
            stack que usamos a los interbloqueos de una tina.
          </p>
          <ul className="tc-hero__jump" aria-label="Ir a una sección">
            {jumps.map(jump => (
              <li key={jump.id}>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(jump.id)
                      ?.closest('section')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  {jump.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </ImageBand>

      <StackGrid />
      <OrderFlow />
      <Isa88Explorer />
      <LoadSimulator />

      <section className="tc-note">
        <div className="container">
          <p>
            Los modelos, la orden y el simulador son demostraciones del
            diseño del proyecto académico de IntegraMotion. No son una
            implementación industrial validada ni una certificación
            de las normas.
          </p>
        </div>
      </section>

      <ImageBand
        image={photos.controlRoom}
        alt="Sala de control de una planta industrial"
        labelledBy="tech-cta-title"
        className="v-band--cta"
      >
        <Reveal className="v-cta__inner">
          <div>
            <h2 id="tech-cta-title" className="v-h2">
              Del modelo al proyecto.
            </h2>
            <p className="v-lead">
              Mira cómo todo esto se juntó en el caso completo de la
              quesería, con su arquitectura, su simulación y su
              evaluación económica.
            </p>
          </div>
          <div className="v-cta__actions">
            <Link to="/proyectos/planta-lacteos" className="v-btn">
              Ver el caso completo
            </Link>
            <Link to="/contacto" className="v-btn v-btn--ghost">
              Hablar con nosotros
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </ImageBand>
    </div>
  );
}
