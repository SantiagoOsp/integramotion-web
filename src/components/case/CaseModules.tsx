import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Github } from 'lucide-react';

import DocLink from './DocLinks';
import Lightbox from './Lightbox';
import type { CaseFigure, CaseModule } from '../../types/ProjectCase';

/*
 * Resultados por módulo: una pestaña por entregable del proyecto,
 * con su evidencia (capturas reales), cifras y archivos.
 */

export default function CaseModules({ modules }: { modules: CaseModule[] }) {
  const [active, setActive] = useState(modules[0]?.id);
  const [open, setOpen] = useState<CaseFigure | null>(null);
  const current = modules.find(m => m.id === active) ?? modules[0];

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = modules[(index + delta + modules.length) % modules.length];
    setActive(next.id);
    document.getElementById(`mod-tab-${next.id}`)?.focus();
  };

  return (
    <div className="cs-mods">
      <div className="cs-mods__tabs" role="tablist" aria-label="Módulos del proyecto">
        {modules.map((m, index) => (
          <button
            key={m.id}
            id={`mod-tab-${m.id}`}
            type="button"
            role="tab"
            aria-selected={m.id === current.id}
            aria-controls="mod-panel"
            tabIndex={m.id === current.id ? 0 : -1}
            className="cs-mods__tab"
            onClick={() => setActive(m.id)}
            onKeyDown={event => onKey(event, index)}
          >
            <span className="cs-mods__tag">{m.tag}</span>
            {m.title}
          </button>
        ))}
      </div>

      <div id="mod-panel" role="tabpanel" aria-labelledby={`mod-tab-${current.id}`} className="cs-mods__panel">
        <div className="cs-mods__copy">
          <h3>{current.title}</h3>
          <p>{current.text}</p>
          {current.facts && (
            <ul className="cs-mods__facts">
              {current.facts.map(f => <li key={f}>{f}</li>)}
            </ul>
          )}
          {current.links && current.links.length > 0 && (
            <ul className="cs-doclinks">
              {current.links.map(item => <DocLink key={item.title} item={item} />)}
            </ul>
          )}
          {current.readme && (
            <a href={current.readme} target="_blank" rel="noreferrer" className="v-link cs-mods__readme">
              <Github size={17} aria-hidden="true" />
              Ver en GitHub
            </a>
          )}
        </div>

        <div className={`cs-mods__gallery cs-mods__gallery--${Math.min(current.figures.length, 4)}`}>
          {current.figures.map(figure => (
            <figure key={figure.src} className="cs-mods__figure">
              <button type="button" onClick={() => setOpen(figure)} aria-label={`Ampliar: ${figure.caption}`}>
                <img src={figure.src} alt={figure.alt} loading="lazy" />
              </button>
              <figcaption>{figure.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {open && <Lightbox figure={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
