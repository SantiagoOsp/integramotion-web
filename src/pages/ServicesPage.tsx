import Services from '../components/Services';
import FeatureBlocks from '../components/home/FeatureBlocks';
import StagedDelivery from '../components/home/StagedDelivery';
import ContactBand from '../components/home/ContactBand';

import '../styles/home.css';

export default function ServicesPage() {
  return (
    <div className="ap-services-page">
      <section
        className="projects-hero"
        aria-labelledby="services-page-title"
      >
        <div className="container">
          <span className="projects-eyebrow">Servicios</span>
          <h1 id="services-page-title">
            Ingeniería para toda la planta
          </h1>
          <p>
            Del instrumento en campo al caso de negocio:
            automatización, integración, gemelos digitales y
            evaluación de proyectos, entregados por etapas.
          </p>
        </div>
      </section>

      <Services />
      <FeatureBlocks />
      <StagedDelivery />
      <ContactBand />
    </div>
  );
}
