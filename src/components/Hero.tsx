import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import ProcessSchematic from './home/ProcessSchematic';
import { photos } from './home/media';
import { useTilt } from './home/useMotion';

const tools = [
  'ISA-88',
  'ISA-95',
  'ANSI/ISA-5.1',
  'Studio 5000',
  'MQTT · HiveMQ',
  'Node-RED',
  'OPC UA',
  'Plant Simulation',
  'RobotStudio',
  'NX MCD',
  'AutoCAD Plant 3D',
  'SAP Business One'
];

export default function Hero() {
  const card = useTilt<HTMLDivElement>(5);

  return (
    <section
      className="v-hero"
      id="inicio"
      aria-labelledby="hero-title"
    >
      <div
        className="v-hero__photo"
        style={{ backgroundImage: `url("${photos.hero}")` }}
        aria-hidden="true"
      />
      <div className="v-hero__shade" aria-hidden="true" />

      <div className="container v-hero__layout">
        <div className="v-hero__content">
          <h1 id="hero-title">
            Automatización industrial, del sensor al ERP
          </h1>

          <p className="v-hero__lead">
            Diseñamos la automatización, la integración OT/IT y los
            gemelos digitales de plantas de proceso. Con estándares
            ISA-88 e ISA-95, y cada inversión validada antes de
            comprar un solo equipo.
          </p>

          <div className="v-hero__actions">
            <Link to="/contacto" className="v-btn">
              Solicitar un diagnóstico
            </Link>
            <Link to="/proyectos" className="v-btn v-btn--ghost">
              Ver proyectos
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="v-hero__visual">
          <div ref={card} className="v-tilt v-hero__card">
            <ProcessSchematic />
          </div>
        </div>
      </div>

      <div className="v-tools">
        <p className="container v-tools__title">
          Diseñamos con los estándares y las herramientas de la industria
        </p>

        <div className="v-tools__track" aria-hidden="true">
          <ul className="v-tools__list">
            {[...tools, ...tools].map((tool, index) => (
              <li key={`${tool}-${index}`}>{tool}</li>
            ))}
          </ul>
        </div>

        <ul className="v-visually-hidden">
          {tools.map(tool => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
