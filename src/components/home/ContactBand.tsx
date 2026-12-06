import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import ImageBand from './ImageBand';
import Reveal from './Reveal';
import { photos } from './media';

export default function ContactBand() {
  return (
    <ImageBand
      image={photos.tanks}
      alt="Pasillo de tanques de acero inoxidable en una planta de proceso"
      labelledBy="contact-band-title"
      className="v-band--cta"
    >
      <Reveal className="v-cta__inner">
        <div>
          <h2 id="contact-band-title" className="v-h2">
            La planta corre con datos.
          </h2>
          <p className="v-lead">
            Empecemos por un diagnóstico: medimos cómo opera hoy tu
            planta y te decimos qué conviene automatizar primero.
          </p>
        </div>

        <div className="v-cta__actions">
          <Link to="/contacto" className="v-btn">
            Solicitar un diagnóstico
          </Link>
          <Link to="/servicios" className="v-btn v-btn--ghost">
            Conocer los servicios
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </ImageBand>
  );
}
