import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, FileText, Github } from 'lucide-react';

import ImageBand from '../components/home/ImageBand';
import Reveal from '../components/home/Reveal';
import { photos } from '../components/home/media';
import CaseNav from '../components/case/CaseNav';
import type { CaseNavItem } from '../components/case/CaseNav';
import CaseSection from '../components/case/CaseSection';
import CaseChallenge from '../components/case/CaseChallenge';
import CaseWork from '../components/case/CaseWork';
import CaseArchitecture from '../components/case/CaseArchitecture';
import CaseLevels from '../components/case/CaseLevels';
import CaseSchedule from '../components/case/CaseSchedule';
import CaseResults from '../components/case/CaseResults';
import OrderFlow from '../components/tech/OrderFlow';
import { getProjectBySlug } from '../data/projects';
import { getCaseBySlug } from '../data/cases';
import type { Project } from '../types/Project';

import '../styles/home.css';
import '../styles/tech.css';
import '../styles/case.css';

const statusLabels: Record<Project['status'], string> = {
  concept: 'Conceptual',
  'in-development': 'En desarrollo',
  completed: 'Finalizado'
};

const typeLabels: Record<Project['projectType'], string> = {
  academic: 'Proyecto académico',
  internal: 'Proyecto interno',
  commercial: 'Proyecto comercial'
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const study = slug ? getCaseBySlug(slug) : undefined;

  const nav = useMemo<CaseNavItem[]>(() => {
    const items: (CaseNavItem | false | undefined)[] = [
      { id: 'reto', label: 'El reto' },
      !!study?.work && { id: 'trabajo', label: 'Qué hicimos' },
      { id: 'arquitectura', label: 'Arquitectura' },
      !!study?.video && { id: 'demostracion', label: 'Demostración' },
      !!study?.levels && { id: 'niveles', label: 'Pirámide ISA-95' },
      !!study?.showOrderFlow && { id: 'orden', label: 'Una orden' },
      !!study?.schedule && { id: 'cronograma', label: 'Cronograma' },
      { id: 'resultados', label: 'Resultados' },
      { id: 'alcance', label: 'Alcance' },
      !!study?.documents && { id: 'documentos', label: 'Documentos' }
    ];
    return items.filter((item): item is CaseNavItem => Boolean(item));
  }, [study]);

  if (!project) {
    return (
      <section className="cs-missing">
        <div className="container">
          <AlertCircle size={40} aria-hidden="true" />
          <h1>Proyecto no encontrado</h1>
          <p>El proyecto que buscas no existe o todavía no está publicado.</p>
          <Link to="/proyectos" className="v-btn">
            <ArrowLeft size={18} aria-hidden="true" />
            Volver a proyectos
          </Link>
        </div>
      </section>
    );
  }

  const facts = study
    ? [
        { label: 'Cliente', value: study.client },
        { label: 'Ubicación', value: study.location },
        { label: 'Periodo', value: study.period },
        { label: 'Equipo', value: study.team },
        { label: 'Nuestro rol', value: study.role }
      ]
    : [
        { label: 'Sector', value: project.industry },
        { label: 'Estado', value: statusLabels[project.status] },
        { label: 'Tipo', value: typeLabels[project.projectType] }
      ];

  return (
    <article className="cs-page">
      <ImageBand
        image={study?.heroImage ?? photos.tanks}
        className="cs-hero"
        labelledBy="case-title"
        position="center 40%"
      >
        <Link to="/proyectos" className="cs-back">
          <ArrowLeft size={17} aria-hidden="true" />
          Proyectos
        </Link>
        <p className="cs-hero__type">
          {typeLabels[project.projectType]} · {statusLabels[project.status]}
        </p>
        <h1 id="case-title">{project.title}</h1>
        <p className="cs-hero__lead">{study?.headline ?? project.summary}</p>
        <dl className="cs-facts">
          {facts.map(fact => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </ImageBand>

      {study && study.metrics.length > 0 && (
        <section className="cs-metrics" aria-label="Resultados principales">
          <div className="container">
            <ul className="cs-metrics__list">
              {study.metrics.map((metric, index) => (
                <Reveal as="li" key={metric.label} className="cs-metric" delay={index * 80}>
                  <p className="cs-metric__label">{metric.label}</p>
                  <p className="cs-metric__values">
                    {metric.before && (
                      <>
                        <span className="cs-metric__before">
                          <span className="v-visually-hidden">Hoy: </span>
                          {metric.before}
                        </span>
                        <ArrowRight size={20} aria-hidden="true" className="cs-metric__arrow" />
                      </>
                    )}
                    <span className="cs-metric__after">
                      <span className="v-visually-hidden">Con la solución: </span>
                      {metric.after}
                    </span>
                  </p>
                  {metric.note && <p className="cs-metric__note">{metric.note}</p>}
                </Reveal>
              ))}
            </ul>
            <p className="cs-metrics__source">
              Antes: la planta hoy. Después: la solución diseñada, con datos de simulación y del modelo de la oferta.
            </p>
          </div>
        </section>
      )}

      <CaseNav items={nav} />

      <CaseSection
        id="reto"
        title="El reto"
        lead={
          study?.trees
            ? 'Empezamos por entender por qué la planta no cumple. El árbol de problemas encontró cinco causas, y a cada una le corresponde una medida concreta de la solución.'
            : project.problem
        }
      >
        {study?.trees ? (
          <CaseChallenge trees={study.trees} />
        ) : (
          <div className="cs-thesis">
            <div className="cs-thesis__side cs-thesis__side--before">
              <h3>Problema</h3>
              <p>{project.problem}</p>
            </div>
            <ArrowRight className="cs-thesis__arrow" size={28} aria-hidden="true" />
            <div className="cs-thesis__side cs-thesis__side--after">
              <h3>Objetivo</h3>
              <p>{project.objective}</p>
            </div>
          </div>
        )}
      </CaseSection>

      {study?.work && study.people && (
        <CaseSection
          id="trabajo"
          title="Qué hicimos y quién lo hizo"
          lead="El contrato principal se dividió en 19 paquetes de trabajo. Elige a una persona del equipo para ver en cuáles participó."
          alt
        >
          <CaseWork areas={study.work} people={study.people} />
        </CaseSection>
      )}

      <CaseSection
        id="arquitectura"
        title="Arquitectura de comunicaciones"
        lead={
          study?.architecture
            ? 'Así se conectan el PLC, la celda, el SCADA, el MES y el ERP. Selecciona un equipo o un protocolo para ver qué hace y qué información viaja.'
            : project.architecture
        }
      >
        {study?.architecture ? (
          <CaseArchitecture data={study.architecture} />
        ) : (
          <p className="cs-text">{project.methodology}</p>
        )}
      </CaseSection>

      {study?.video && (
        <CaseSection
          id="demostracion"
          title="La integración, funcionando"
          lead="La arquitectura no se quedó en el papel: la montamos en tres portátiles y la probamos de punta a punta."
          alt
        >
          <figure className="cs-video">
            <div className="cs-video__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${study.video.id}?rel=0`}
                title={study.video.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <figcaption>
              {study.video.caption}{' '}
              <a href={`https://www.youtube.com/watch?v=${study.video.id}`} target="_blank" rel="noreferrer" className="v-link">
                Ver en YouTube
              </a>
            </figcaption>
          </figure>
        </CaseSection>
      )}

      {study?.levels && (
        <CaseSection
          id="niveles"
          title="Qué equipo vive en cada nivel"
          lead="La pirámide ISA-95 ordena la solución: abajo se decide en milisegundos, arriba en días o meses."
        >
          <CaseLevels levels={study.levels} />
        </CaseSection>
      )}

      {study?.showOrderFlow && (
        <div id="orden" className="cs-anchor">
          <OrderFlow />
        </div>
      )}

      {study?.schedule && (
        <CaseSection
          id="cronograma"
          title="Cronograma"
          lead="El contrato principal dura 12 semanas de ingeniería y validación virtual. Después vienen tres otrosíes, cada uno condicionado a su compuerta."
        >
          <CaseSchedule data={study.schedule} />
        </CaseSection>
      )}

      <CaseSection
        id="resultados"
        title="Resultados"
        lead="Lo que entregamos y lo que muestra la simulación de la línea."
        alt
      >
        <CaseResults figures={study?.figures} results={project.results} finance={study?.finance} />
      </CaseSection>

      <CaseSection
        id="alcance"
        title="Herramientas y alcance"
        lead="Las herramientas que usamos y lo que falta probar en la planta real."
      >
        <div className="cs-scope">
          <div>
            <h3 className="cs-subhead">Herramientas usadas</h3>
            <ul className="cs-tags">
              {project.technologies.map(tech => (
                <li key={tech.name}>{tech.name}</li>
              ))}
            </ul>
          </div>
          {project.limitations.length > 0 && (
            <div>
              <h3 className="cs-subhead">Límites del proyecto</h3>
              <ul className="cs-limits">
                {project.limitations.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CaseSection>

      {study?.documents && (
        <CaseSection
          id="documentos"
          title="Documentos del proyecto"
          lead="Los planos y diagramas originales, en PDF."
          alt
        >
          <ul className="cs-docs">
            {study.documents.map(item => (
              <li key={item.code}>
                <a href={item.file} target="_blank" rel="noreferrer" className="cs-doc">
                  <FileText size={22} aria-hidden="true" />
                  <span className="cs-doc__code">{item.code}</span>
                  <strong>{item.title}</strong>
                  <span className="cs-doc__desc">{item.description}</span>
                  <span className="cs-doc__open">Abrir PDF</span>
                </a>
              </li>
            ))}
          </ul>
          {study.repository && (
            <a href={study.repository} target="_blank" rel="noreferrer" className="v-link cs-repo">
              <Github size={18} aria-hidden="true" />
              Ver todo el proyecto en GitHub
            </a>
          )}
        </CaseSection>
      )}

      <section className="cs-cta" aria-labelledby="case-cta">
        <div className="container cs-cta__inner">
          <div>
            <h2 id="case-cta" className="v-h2">¿Tu planta tiene un reto parecido?</h2>
            <p className="v-lead">Cuéntanos qué produces y dónde se frena la línea. Te respondemos con un primer diagnóstico.</p>
          </div>
          <div className="cs-cta__actions">
            <Link to="/contacto" className="v-btn">Escribirnos</Link>
            <Link to="/proyectos" className="v-btn v-btn--ghost">Ver otros proyectos</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
