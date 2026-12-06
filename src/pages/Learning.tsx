import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import ImageBand from '../components/home/ImageBand';
import Reveal from '../components/home/Reveal';
import { photos } from '../components/home/media';
import { groupReflection, reflections } from '../data/reflections';

import '../styles/home.css';
import '../styles/learning.css';

/*
 * Proceso de aprendizaje: reflexión grupal y una por integrante
 * (lo pide la guía del curso y la retroalimentación del 21 de octubre).
 */

const photo = (id: string) => `${import.meta.env.BASE_URL}team/${id}.webp`;

export default function Learning() {
  return (
    <div className="lr-page">
      <ImageBand image={photos.team} labelledBy="learning-title" className="lr-hero" position="center 35%">
        <div className="v-band__text">
          <h1 id="learning-title" className="lr-hero__title">Proceso de aprendizaje</h1>
          <p className="v-lead">
            Qué aprendimos como equipo y cada uno de los seis integrantes durante el semestre 2026-2,
            qué fue lo más difícil y cómo usamos la inteligencia artificial.
          </p>
        </div>
      </ImageBand>

      <section className="v-section" aria-labelledby="group-title">
        <div className="container">
          <Reveal className="lr-head">
            <h2 id="group-title" className="v-h2">Reflexión grupal</h2>
          </Reveal>
          <div className="lr-group">
            {groupReflection.map((item, index) => (
              <Reveal key={item.title} className="lr-group__item" delay={index * 80}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="v-section v-section--alt" aria-labelledby="people-title">
        <div className="container">
          <Reveal className="lr-head">
            <h2 id="people-title" className="v-h2">Reflexiones individuales</h2>
          </Reveal>
          <div className="lr-people">
            {reflections.map((person, index) => (
              <Reveal as="article" key={person.id} className="lr-person" delay={(index % 2) * 90}>
                <header className="lr-person__head">
                  <img src={photo(person.id)} alt={`Foto de ${person.name}`} loading="lazy" width="72" height="72" />
                  <div>
                    <h3>{person.name}</h3>
                    <p>{person.position}</p>
                  </div>
                </header>
                <dl className="lr-person__body">
                  <div>
                    <dt>Qué aprendí</dt>
                    <dd>{person.learned}</dd>
                  </div>
                  <div>
                    <dt>Lo más difícil</dt>
                    <dd>{person.hardest}</dd>
                  </div>
                  <div>
                    <dt>Cómo usé la IA</dt>
                    <dd>{person.ai}</dd>
                  </div>
                </dl>
              </Reveal>
            ))}
          </div>
          <Link to="/proyectos/planta-lacteos" className="v-link lr-back">
            Ver el proyecto completo
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
