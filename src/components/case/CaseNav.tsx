import { useEffect, useState } from 'react';

/*
 * Índice fijo del caso. El sitio usa HashRouter, así que los
 * saltos se hacen con scrollIntoView y no con #ancla.
 */

export interface CaseNavItem {
  id: string;
  label: string;
}

export default function CaseNav({ items }: { items: CaseNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-140px 0px -55% 0px' }
    );

    items.forEach(item => {
      const node = document.getElementById(item.id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [items]);

  const jump = (id: string) => {
    const node = document.getElementById(id);
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setActive(id);
    const heading = node.querySelector<HTMLElement>('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  };

  return (
    <nav className="cs-nav" aria-label="Secciones del caso">
      <div className="container">
        <ul className="cs-nav__list">
          {items.map(item => (
            <li key={item.id}>
              <button
                type="button"
                className="cs-nav__link"
                aria-current={active === item.id ? 'true' : undefined}
                onClick={() => jump(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
