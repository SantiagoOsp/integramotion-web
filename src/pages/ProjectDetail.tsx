import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Github } from 'lucide-react';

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
import CaseModules from '../components/case/CaseModules';
import CaseTopics from '../components/case/CaseTopics';
import CaseConclusions from '../components/case/CaseConclusions';
import DocLink from '../components/case/DocLinks';
import { VIDEO_URL, youtubeId } from '../data/video';
import OrderFlow from '../components/tech/OrderFlow';
import { getProjectBySlug } from '../data/projects';
import { getCaseBySlug } from '../data/cases';
import type { Project } from '../types/Project';
import type { CaseMetric } from '../types/ProjectCase';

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
  const videoId = youtubeId(VIDEO_URL);

  const nav = useMemo<CaseNavItem[]>(() => {
    const items: (CaseNavItem | false | undefined)[] = [
      { id: 'reto', label: 'El reto' },
      !!study?.work && { id: 'trabajo', label: 'Qué hicimos' },
      { id: 'arquitectura', label: 'Arquitectura' },
      !!study?.video && !!videoId && { id: 'demostracion', label: 'Video' },
      !!study?.levels && { id: 'niveles', label: 'Pirámide ISA-95' },
      !!study?.showOrderFlow && { id: 'orden', label: 'Una orden' },
      !!study?.modules && { id: 'modulos', label: 'Resultados por módulo' },
      !!study?.schedule && { id: 'cronograma', label: 'Cronograma' },
      { id: 'resultados', label: 'Evaluación económica' },
      { id: 'alcance', label: 'Alcance' },
      !!study?.documents && { id: 'documentos', label: 'Documentos' },
      !!study?.conclusions && { id: 'conclusiones', label: 'Conclusiones' }
    ];
    return items.filter((item): item is CaseNavItem => Boolean(item));
  }, [study, videoId]);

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

      {study && (
        <section className="cs-metrics" aria-label="Resultados principales">
          <div className="container">
            <MetricGroup
              title="Resultado de la simulación (Plant Simulation)"
              detail="26 días, dos turnos, 37.000 L/día. Antes: la planta actual. Después: con la hiladora continua y la celda robotizada."
              metrics={study.simulation}
              note={study.simulationNote}
            />
            <MetricGroup
              title="Diagnóstico (cálculo del VSM)"
              detail="El cálculo a mano con que se encontraron los cuellos de botella."
              metrics={study.diagnosis}
            />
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
          <>
            <CaseArchitecture data={study.architecture} />
            {study.topics && <CaseTopics topics={study.topics} />}
          </>
        ) : (
          <p className="cs-text">{project.methodology}</p>
        )}
      </CaseSection>

      {study?.video && videoId && (
        <CaseSection
          id="demostracion"
          title="La integración, funcionando"
          lead="PLC, gemelo digital, celda robotizada, SCADA y MES funcionando juntos en tres portátiles."
          alt
        >
          <figure className="cs-video">
            <div className="cs-video__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                title={study.video.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <figcaption>
              {study.video.caption}{' '}
              <a href={VIDEO_URL} target="_blank" rel="noreferrer" className="v-link">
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

      {study?.modules && (
        <CaseSection
          id="modulos"
          title="Resultados por módulo"
          lead="Cada entregable del proyecto con su evidencia: capturas reales de Studio 5000, NX, el SCADA y el MES, RobotStudio y Plant Simulation, y sus archivos."
          alt
        >
          <CaseModules modules={study.modules} />
        </CaseSection>
      )}

      {study?.schedule && (
        <CaseSection
          id="cronograma"
          title="Cronograma"
          lead="15 meses, de octubre de 2026 a diciembre de 2027, en 4 fases con compuertas. La fase 0 son 12 semanas de ingeniería y validación virtual."
        >
          <CaseSchedule data={study.schedule} />
        </CaseSection>
      )}

      <CaseSection
        id="resultados"
        title="Evaluación técnica y económica"
        lead="Lo que entregamos y lo que vale la oferta para el cliente."
        alt
      >
        <CaseResults results={project.results} finance={study?.finance} sensitivity={study?.sensitivity} />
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
          lead="Todos los entregables, agrupados por módulo. Los PDF se abren aquí; el resto de archivos (programas, modelos y hojas de cálculo) está en GitHub."
          alt
        >
          <div className="cs-docgroups">
            {study.documents.map(group => (
              <section key={group.module} className="cs-docgroup" aria-label={group.module}>
                <h3>{group.module}</h3>
                <ul className="cs-doclinks">
                  {group.items.map(item => <DocLink key={item.title} item={item} />)}
                </ul>
                {group.readme && (
                  <a href={group.readme} target="_blank" rel="noreferrer" className="v-link cs-docgroup__more">
                    <Github size={16} aria-hidden="true" />
                    Ver en GitHub
                  </a>
                )}
              </section>
            ))}
          </div>
          {study.repository && (
            <a href={study.repository} target="_blank" rel="noreferrer" className="v-link cs-repo">
              <Github size={18} aria-hidden="true" />
              Ver todo el proyecto en GitHub
            </a>
          )}
        </CaseSection>
      )}

      {study?.conclusions && (
        <CaseSection
          id="conclusiones"
          title="Conclusiones y propuesta de valor"
          lead="Lo que demuestra el proyecto y por qué le sirve al cliente."
        >
          <CaseConclusions data={study.conclusions} />
          <Link to="/aprendizaje" className="v-link cs-repo">
            Leer el proceso de aprendizaje del equipo
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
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

function MetricGroup({ title, detail, metrics, note }: { title: string; detail: string; metrics: CaseMetric[]; note?: string }) {
  return (
    <div className="cs-metric-group">
      <div className="cs-metric-group__head">
        <h2>{title}</h2>
        <p>{detail}</p>
      </div>
      <ul className="cs-metrics__list">
        {metrics.map((metric, index) => (
          <Reveal as="li" key={metric.label} className="cs-metric" delay={index * 70}>
            <p className="cs-metric__label">{metric.label}</p>
            <p className="cs-metric__values">
              {metric.before && (
                <>
                  <span className="cs-metric__before">
                    <span className="v-visually-hidden">Antes: </span>
                    {metric.before}
                  </span>
                  <ArrowRight size={20} aria-hidden="true" className="cs-metric__arrow" />
                </>
              )}
              <span className="cs-metric__after">
                <span className="v-visually-hidden">Después: </span>
                {metric.after}
              </span>
            </p>
            {metric.note && <p className="cs-metric__note">{metric.note}</p>}
          </Reveal>
        ))}
      </ul>
      {note && <p className="cs-metrics__source">{note}</p>}
    </div>
  );
}
