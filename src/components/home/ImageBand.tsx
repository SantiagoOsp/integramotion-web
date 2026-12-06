import type { ReactNode } from 'react';

import { useParallax } from './useMotion';

/*
 * Sección con una fotografía que la cubre completa,
 * con parallax suave y un degradado para leer el texto.
 */

interface ImageBandProps {
  image: string;
  alt?: string;
  children: ReactNode;
  className?: string;
  align?: 'left' | 'center';
  labelledBy?: string;
  position?: string;
}

export default function ImageBand({
  image,
  alt = '',
  children,
  className = '',
  align = 'left',
  labelledBy,
  position = 'center'
}: ImageBandProps) {
  const layer = useParallax<HTMLDivElement>();

  return (
    <section
      className={`v-band v-band--${align} ${className}`}
      aria-labelledby={labelledBy}
    >
      <div
        ref={layer}
        className="v-band__media"
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        style={{
          backgroundImage: `url("${image}")`,
          backgroundPosition: position
        }}
      />
      <div className="v-band__shade" aria-hidden="true" />
      <div className="container v-band__content">{children}</div>
    </section>
  );
}
