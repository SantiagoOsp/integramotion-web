import Reveal from './Reveal';

/*
 * Banda de cifras con línea fina, como en las páginas de
 * plataformas industriales. Todas las cifras son del caso
 * académico de Lácteos Fúquene.
 */

interface Stat {
  value: string;
  label: string;
}

interface StatsBandProps {
  title: string;
  stats: Stat[];
  note?: string;
}

export default function StatsBand({ title, stats, note }: StatsBandProps) {
  return (
    <section className="v-stats" aria-label={title}>
      <div className="container">
        <Reveal className="v-stats__inner">
          <p className="v-stats__title">{title}</p>

          <dl className="v-stats__grid">
            {stats.map(stat => (
              <div key={stat.label} className="v-stats__item">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          {note && <p className="v-stats__note">{note}</p>}
        </Reveal>
      </div>
    </section>
  );
}
