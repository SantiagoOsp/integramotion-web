
import type { ReactNode } from 'react';

import Header from '../Header';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({
  children
}: LayoutProps) {
  return (
    <>
      <ScrollToTop />

      {/* Con HashRouter, href="#main" se interpreta como
          la ruta /main (404). Se enfoca el <main> sin
          cambiar la URL. */}
      <a
        className="skip-link"
        href="#main"
        onClick={event => {
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      <Footer />
    </>
  );
}
