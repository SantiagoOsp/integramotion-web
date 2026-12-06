import { useState } from 'react';
import { Check, X } from 'lucide-react';

import type { CaseFigure } from '../../types/ProjectCase';

/*
 * Evidencia del proyecto: capturas de la simulación, la lista
 * de entregables y la evaluación de la oferta.
 */

interface CaseResultsProps {
  figures?: CaseFigure[];
  results: string[];
  finance?: { label: string; value: string; note?: string }[];
}

export default function CaseResults({ figures = [], results, finance = [] }: CaseResultsProps) {
  const [open, setOpen] = useState<CaseFigure | null>(null);

  return (
    <>
      {figures.length > 0 && (
        <div className="cs-figures">
          {figures.map((figure, index) => (
            <figure key={figure.src} className={`cs-figure ${index === 0 ? 'cs-figure--wide' : ''}`}>
              <button
                type="button"
                className="cs-figure__open"
                onClick={() => setOpen(figure)}
                aria-label={`Ampliar: ${figure.caption}`}
              >
                <img src={figure.src} alt={figure.alt} loading="lazy" />
              </button>
              <figcaption>{figure.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="cs-outcomes">
        <div>
          <h3 className="cs-subhead">Entregables</h3>
          <ul className="cs-checklist">
            {results.map(result => (
              <li key={result}>
                <Check size={18} aria-hidden="true" />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </div>

        {finance.length > 0 && (
          <div>
            <h3 className="cs-subhead">Lo que vale la oferta</h3>
            <dl className="cs-finance">
              {finance.map(item => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    {item.value}
                    {item.note && <small>{item.note}</small>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="cs-finance__note">
              Millones de pesos constantes de 2026, evaluados a 2037.
            </p>
          </div>
        )}
      </div>

      {open && (
        <div
          className="cs-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={() => setOpen(null)}
          onKeyDown={event => event.key === 'Escape' && setOpen(null)}
        >
          <button
            type="button"
            className="cs-lightbox__close"
            onClick={() => setOpen(null)}
            aria-label="Cerrar imagen"
            ref={node => node?.focus()}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <img src={open.src} alt={open.alt} onClick={event => event.stopPropagation()} />
          <p>{open.caption}</p>
        </div>
      )}
    </>
  );
}
