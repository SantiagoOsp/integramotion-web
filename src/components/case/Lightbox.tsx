import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

import type { CaseFigure } from '../../types/ProjectCase';

/* Imagen ampliada. Se cierra con Escape, con el botón o tocando fuera. */
export default function Lightbox({ figure, onClose }: { figure: CaseFigure; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div className="cs-lightbox" role="dialog" aria-modal="true" aria-label={figure.caption} onClick={onClose}>
      <button ref={close} type="button" className="cs-lightbox__close" onClick={onClose} aria-label="Cerrar imagen">
        <X size={22} aria-hidden="true" />
      </button>
      <img src={figure.src} alt={figure.alt} onClick={event => event.stopPropagation()} />
      <p>{figure.caption}</p>
    </div>
  );
}
