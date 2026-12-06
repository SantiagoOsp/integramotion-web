
import { Route, Routes } from 'react-router-dom';

import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';

import Projects from './pages/Projects';

import ProjectDetail from './pages/ProjectDetail';

import About from './pages/About';

import Technologies from './pages/Technologies';

import ServicesPage from './pages/ServicesPage';
import Contact from './pages/Contact';
import Learning from './pages/Learning';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/nosotros"
          element={<About />}
        />

        <Route
          path="/servicios"
          element={<ServicesPage />}
        />

        <Route
          path="/tecnologias"
          element={<Technologies />}
        />

        <Route
          path="/proyectos"
          element={<Projects />}
        />

        <Route
          path="/proyectos/:slug"
          element={<ProjectDetail />}
        />

        <Route
          path="/aprendizaje"
          element={<Learning />}
        />

        <Route
          path="/contacto"
          element={<Contact />}
        />

        <Route
          path="*"
          element={
            <Placeholder
              title="404 — Página no encontrada"
              description="La dirección solicitada no existe."
            />
          }
        />
      </Routes>
    </Layout>
  );
}