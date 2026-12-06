import { Check } from 'lucide-react';

/* Entregables del proyecto y evaluación económica de la oferta. */

interface CaseResultsProps {
  results: string[];
  finance?: { label: string; value: string; note?: string }[];
  sensitivity?: string[];
}

export default function CaseResults({ results, finance = [], sensitivity = [] }: CaseResultsProps) {
  return (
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
            Millones de pesos constantes de 2026, sin IVA. Evaluación a 10 años con tasa de descuento del 12 %.
          </p>
          {sensitivity.length > 0 && (
            <>
              <h4 className="cs-finance__sub">Sensibilidad</h4>
              <ul className="cs-limits">
                {sensitivity.map(item => <li key={item}>{item}</li>)}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
