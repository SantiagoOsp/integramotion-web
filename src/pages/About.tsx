import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  Lightbulb,
  Network,
  RotateCw,
  ShieldCheck,
  Target
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { team } from '../data/team';
import type { TeamMember } from '../data/team';
import ImageBand from '../components/home/ImageBand';
import Reveal from '../components/home/Reveal';
import { photos } from '../components/home/media';
import { useReducedMotion, useTilt } from '../components/home/useMotion';

import '../styles/home.css';
import '../styles/about.css';

/* ======================================
   Datos de la página
====================================== */

const counters = [
  { value: 6, label: 'directores, cada uno al frente de un área' },
  { value: 6, label: 'frentes de trabajo en la EDT del proyecto' },
  { value: 19, label: 'paquetes de trabajo entregados' },
  { value: 16, label: 'semanas del semestre para todo el proyecto' }
];

interface Value {
  title: string;
  description: string;
  practice: string;
  icon: LucideIcon;
}

const values: Value[] = [
  {
    title: 'Integración',
    description: 'Conectamos disciplinas, tecnologías y procesos.',
    practice:
      'En la quesería, el mismo identificador de lote viaja del PLC al SCADA, al MES y al ERP.',
    icon: Network
  },
  {
    title: 'Innovación',
    description: 'Exploramos nuevas soluciones a desafíos industriales.',
    practice:
      'La celda robotizada se diseñó y se validó en un gemelo digital antes de proponer su compra.',
    icon: Lightbulb
  },
  {
    title: 'Precisión',
    description: 'Priorizamos el rigor técnico y la calidad.',
    practice:
      'Cada beneficio de la oferta dice cómo se mide y qué no incluye. Ninguna cifra queda sin respaldo.',
    icon: Target
  },
  {
    title: 'Compromiso',
    description: 'Trabajamos con responsabilidad y colaboración.',
    practice:
      'Cada fase termina en una compuerta con cifras. Si no se cumplen, el cliente no compra equipos.',
    icon: ShieldCheck
  }
];

const milestones = [
  {
    title: 'Inicio y planeación',
    text: 'Alcance, requisitos, responsables y la EDT del proyecto.'
  },
  {
    title: 'Diagnóstico y VSM',
    text: 'La planta como está: demanda, capacidades, pérdidas y cuellos de botella.'
  },
  {
    title: 'ISA-88 e ISA-95',
    text: 'Recetas, fases e interbloqueos de los quesos, y la arquitectura del PLC al ERP.'
  },
  {
    title: 'Simulación y robótica',
    text: 'La línea en Plant Simulation y la celda de carga en RobotStudio.'
  },
  {
    title: 'MES y ERP',
    text: 'Órdenes, lotes, trazabilidad y los 27 casos de decisión de la pirámide.'
  },
  {
    title: 'Oferta y sustentación',
    text: 'Modelo financiero, contrato por compuertas y presentación final.'
  }
];

/* Orden de presentación del equipo */
const order = ['CEO', 'CTO', 'COO', 'CFO', 'CDO', 'CCO'];

/* ======================================
   Piezas animadas
====================================== */

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // Empieza en el valor real: si la animación no corre (lectores,
  // capturas, movimiento reducido), nunca se ve un 0.
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced || !('IntersectionObserver' in window)) {
      setShown(value);
      return;
    }

    // Solo se anima si el contador todavía no está en pantalla
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setShown(value);
      return;
    }

    let frame = 0;
    setShown(0);
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1200, 1);
        setShown(Math.round((1 - Math.pow(1 - t, 3)) * value));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.1 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value, reduced]);

  return (
    <div ref={ref} className="ab-counter">
      <dt>{label}</dt>
      <dd>
        <span aria-hidden="true">{shown}</span>
        <span className="v-visually-hidden">{value}</span>
      </dd>
    </div>
  );
}

function ValueCard({ value, index }: { value: Value; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = value.icon;

  return (
    <Reveal delay={index * 100} className="ab-value-wrap">
      <button
        type="button"
        className={`ab-value ${flipped ? 'is-flipped' : ''}`}
        aria-pressed={flipped}
        onClick={() => setFlipped(current => !current)}
      >
        <span className="ab-value__face ab-value__front">
          <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
          <strong>{value.title}</strong>
          <span>{value.description}</span>
          <span className="ab-value__hint">
            <RotateCw size={14} aria-hidden="true" />
            Ver en la práctica
          </span>
        </span>

        <span className="ab-value__face ab-value__back">
          <span className="ab-value__label">{value.title} en la práctica</span>
          <span className="ab-value__practice">{value.practice}</span>
        </span>
      </button>
    </Reveal>
  );
}

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const ref = useTilt<HTMLElement>(6);

  return (
    <Reveal delay={(index % 3) * 110} className="ab-member-wrap">
      <article ref={ref} className="ab-member v-tilt" tabIndex={0}>
        <div className="ab-member__photo">
          {member.photo ? (
            <img
              src={member.photo}
              alt={`Fotografía de ${member.name}`}
              loading="lazy"
            />
          ) : (
            <span aria-hidden="true">{member.name.charAt(0)}</span>
          )}
          <span className="ab-member__badge">{member.position}</span>
        </div>

        <div className="ab-member__info">
          <h3>{member.name}</h3>
          <p className="ab-member__role">{member.role}</p>
        </div>

        <div className="ab-member__more">
          <p>{member.description}</p>
          {member.projectFocus && (
            <p className="ab-member__focus">
              <strong>En el proyecto</strong>
              {member.projectFocus}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

/* ======================================
   Página
====================================== */

export default function About() {
  const collage = useTilt<HTMLDivElement>(4);

  const sortedTeam = [...team].sort(
    (a, b) => order.indexOf(a.position) - order.indexOf(b.position)
  );

  return (
    <div className="ab-page">
      {/* Encabezado con foto completa */}
      <ImageBand
        image={photos.team}
        alt="Equipo de ingeniería revisando bancos de prueba en una planta"
        labelledBy="about-title"
        className="ab-hero"
        position="center 62%"
      >
        <div className="ab-hero__text">
          <p className="ab-kicker">Sobre IntegraMotion</p>
          <h1 id="about-title">
            Ingeniería que integra ideas, personas y tecnología
          </h1>
          <p className="v-lead">
            Somos un equipo de ingeniería dedicado a la
            automatización, la integración tecnológica y la
            transformación digital de plantas de proceso.
          </p>
          <div className="ab-hero__actions">
            <a
              href="#equipo"
              className="v-btn"
              onClick={event => {
                // Con HashRouter, #equipo se leería como una ruta
                event.preventDefault();
                document
                  .getElementById('equipo')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Conocer al equipo
            </a>
            <Link to="/proyectos" className="v-btn v-btn--ghost">
              Ver nuestro trabajo
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </ImageBand>

      {/* Quiénes somos */}
      <section className="v-section ab-intro" aria-labelledby="intro-title">
        <div className="container ab-intro__layout">
          <Reveal className="ab-intro__text">
            <p className="ab-kicker">Quiénes somos</p>
            <h2 id="intro-title" className="v-h2">
              Un equipo pequeño que cubre la planta completa
            </h2>
            <p className="v-lead">
              Cada director lleva un frente: tecnología, operaciones,
              finanzas, transformación digital y relación con el
              cliente. Juntos llevamos un proyecto desde el
              diagnóstico hasta el caso de negocio, con el mismo
              rigor en cada paso.
            </p>

            <dl className="ab-counters">
              {counters.map(counter => (
                <Counter key={counter.label} {...counter} />
              ))}
            </dl>
          </Reveal>

          <Reveal className="ab-collage-wrap" delay={120}>
            <div ref={collage} className="ab-collage v-tilt">
              <figure className="ab-collage__main">
                <img src={photos.controlRoom} alt="Sala de control de una planta industrial" loading="lazy" />
              </figure>
              <figure className="ab-collage__a">
                <img src={photos.robotCell} alt="Robot industrial para una celda automatizada" loading="lazy" />
              </figure>
              <figure className="ab-collage__b">
                <img src={photos.gauges} alt="Tablero de instrumentos de proceso" loading="lazy" />
              </figure>
              <p className="ab-collage__tag">
                <span aria-hidden="true" />
                Control · Robótica · Datos
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="v-section v-section--alt ab-purpose" aria-labelledby="purpose-title">
        <div className="container">
          <Reveal className="v-head">
            <div className="v-head__text">
              <p className="ab-kicker">Nuestra identidad</p>
              <h2 id="purpose-title" className="v-h2">
                El propósito que nos impulsa
              </h2>
            </div>
          </Reveal>

          <div className="ab-purpose__grid">
            <Reveal className="ab-purpose-card" delay={0}>
              <img src={photos.line} alt="" loading="lazy" />
              <div className="ab-purpose-card__body">
                <Target size={30} aria-hidden="true" />
                <h3>Misión</h3>
                <p>
                  Diseñar y desarrollar soluciones de ingeniería y
                  automatización mediante la integración de
                  tecnologías, procesos y sistemas de información,
                  contribuyendo a la eficiencia y evolución
                  tecnológica de los entornos industriales.
                </p>
              </div>
            </Reveal>

            <Reveal className="ab-purpose-card" delay={140}>
              <img src={photos.tanks} alt="" loading="lazy" />
              <div className="ab-purpose-card__body">
                <Eye size={30} aria-hidden="true" />
                <h3>Visión</h3>
                <p>
                  Consolidar a IntegraMotion como una organización
                  reconocida por su capacidad de integrar ingeniería
                  y tecnologías digitales, desarrollando soluciones
                  innovadoras para industrias más inteligentes,
                  conectadas y sostenibles.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="v-section ab-values" aria-labelledby="values-title">
        <div className="container">
          <Reveal className="v-head">
            <div className="v-head__text">
              <p className="ab-kicker">Nuestra filosofía</p>
              <h2 id="values-title" className="v-h2">
                Principios que se notan en el trabajo
              </h2>
              <p className="v-lead">
                Toca cada tarjeta para ver cómo se aplicó en el
                proyecto de la quesería.
              </p>
            </div>
          </Reveal>

          <div className="ab-values__grid">
            {values.map((value, index) => (
              <ValueCard key={value.title} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section
        className="v-section v-section--alt ab-team"
        id="equipo"
        aria-labelledby="team-title"
      >
        <div className="container">
          <Reveal className="v-head">
            <div className="v-head__text">
              <p className="ab-kicker">Nuestro equipo</p>
              <h2 id="team-title" className="v-h2">
                Las personas detrás de IntegraMotion
              </h2>
              <p className="v-lead">
                Pasa el cursor o enfoca cada tarjeta para ver qué
                hace cada uno y qué lideró en el proyecto.
              </p>
            </div>
          </Reveal>

          {sortedTeam.length > 0 ? (
            <div className="ab-team__grid">
              {sortedTeam.map((member, index) => (
                <MemberCard key={member.id} member={member} index={index} />
              ))}
            </div>
          ) : (
            <p className="ab-team__empty">
              Estamos preparando la presentación de los integrantes
              de IntegraMotion.
            </p>
          )}
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="v-section ab-path" aria-labelledby="path-title">
        <div className="container">
          <Reveal className="v-head">
            <div className="v-head__text">
              <p className="ab-kicker">Cómo trabajamos</p>
              <h2 id="path-title" className="v-h2">
                Del diagnóstico a la sustentación
              </h2>
              <p className="v-lead">
                Así recorrimos el proyecto integrador: seis frentes
                que avanzan en paralelo durante el semestre.
              </p>
            </div>
          </Reveal>

          <ol className="ab-path__track">
            {milestones.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 120}
                className="ab-step"
              >
                <span
                  className="ab-step__n"
                  style={{ '--i': index } as CSSProperties}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Llamado final */}
      <ImageBand
        image={photos.robots}
        alt="Robots industriales en una línea de producción"
        labelledBy="about-cta-title"
        className="v-band--cta"
      >
        <Reveal className="v-cta__inner">
          <div>
            <h2 id="about-cta-title" className="v-h2">
              Hablemos de tu planta.
            </h2>
            <p className="v-lead">
              Cuéntanos cómo opera hoy y te decimos por dónde
              empezar a automatizar.
            </p>
          </div>
          <div className="v-cta__actions">
            <Link to="/contacto" className="v-btn">
              Solicitar un diagnóstico
            </Link>
            <Link to="/servicios" className="v-btn v-btn--ghost">
              Conocer los servicios
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </ImageBand>
    </div>
  );
}
