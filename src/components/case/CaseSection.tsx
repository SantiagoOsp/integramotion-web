import type { ReactNode } from 'react';

import Reveal from '../home/Reveal';

/*
 * Envoltura común de cada sección del caso: título,
 * texto de entrada y el contenido.
 */

interface CaseSectionProps {
  id: string;
  title: string;
  lead?: ReactNode;
  alt?: boolean;
  children: ReactNode;
}

export default function CaseSection({ id, title, lead, alt = false, children }: CaseSectionProps) {
  return (
    <section
      id={id}
      className={`cs-section ${alt ? 'cs-section--alt' : ''}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="container">
        <Reveal className="cs-section__head">
          <h2 id={`${id}-title`} className="v-h2 cs-section__title">
            {title}
          </h2>
          {lead && <p className="v-lead">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
