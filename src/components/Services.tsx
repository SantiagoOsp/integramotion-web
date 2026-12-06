import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  ChartNoAxesCombined,
  Check,
  Cpu,
  Network,
  PencilRuler,
  Workflow
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

import Reveal from './home/Reveal';
import { photos } from './home/media';
import { useTilt } from './home/useMotion';

type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  bullets: string[];
  tag: string;
  image: string;
};

export const services: Service[] = [
  {
    id: 'automatizacion',
    image: photos.gauges,
    title: 'Automatización industrial',
    description:
      'Instrumentación, lógica de control y fases para que cada lote se haga igual.',
    icon: Cpu,
    tag: 'Control',
    bullets: [
      'Selección de sensores y actuadores',
      'Secuencias en Grafcet y Ladder',
      'Interbloqueos y estados seguros'
    ]
  },
  {
    id: 'integracion',
    image: photos.controlRoom,
    title: 'Integración OT/IT',
    description:
      'PLC, SCADA, MES y ERP conectados con la arquitectura ISA-95.',
    icon: Network,
    tag: 'Datos',
    bullets: [
      'MQTT entre el PLC, el SCADA y la celda',
      'Lotes, OEE y mantenimiento en el MES',
      'Órdenes y reportes con el ERP'
    ]
  },
  {
    id: 'digitalizacion',
    image: photos.line,
    title: 'Transformación digital',
    description:
      'Trazabilidad, OEE y costo real a partir de los datos que hoy viven en papel.',
    icon: ChartNoAxesCombined,
    tag: 'MES',
    bullets: [
      'Recetas con versión aprobada',
      'Consumos y calidad por lote',
      'Indicadores para la reunión diaria'
    ]
  },
  {
    id: 'gemelos',
    image: photos.robotCell,
    title: 'Gemelos digitales',
    description:
      'Simulamos la línea y la celda para decidir antes de comprar.',
    icon: Boxes,
    tag: 'Simulación',
    bullets: [
      'Eventos discretos en Plant Simulation',
      'Celdas robotizadas en RobotStudio',
      'Gemelos mecatrónicos en NX MCD'
    ]
  },
  {
    id: 'mecatronica',
    image: photos.robots,
    title: 'Ingeniería mecatrónica',
    description:
      'Subsistemas mecánicos, eléctricos y de control para máquinas especiales.',
    icon: Workflow,
    tag: 'Máquinas',
    bullets: [
      'Efectores finales y cinemática',
      'Señales y secuencias de máquina',
      'Coordinación con el control de planta'
    ]
  },
  {
    id: 'consultoria',
    image: photos.tanks,
    title: 'Consultoría y evaluación',
    description:
      'Diagnóstico, VSM y caso de negocio con riesgo y compuertas de decisión.',
    icon: PencilRuler,
    tag: 'Negocio',
    bullets: [
      'Línea base medida y VSM',
      'BOM cotizado, VPN y TIR',
      'Financiación y compuertas'
    ]
  }
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useTilt<HTMLLIElement>(6);
  const { id, title, description, bullets, tag, image, icon: Icon } = service;

  return (
    <li
      ref={ref}
      className="v-card v-tilt"
      id={`servicio-${id}`}
      style={{ '--i': index } as CSSProperties}
    >
      <div className="v-card__visual">
        <img src={image} alt="" loading="lazy" />
        <span className="v-card__tag">{tag}</span>
        <span className="v-card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.6} />
        </span>
      </div>

      <div className="v-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul>
          {bullets.map(bullet => (
            <li key={bullet}>
              <Check size={16} aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
        <Link to="/contacto" className="v-link">
          Hablar de este servicio
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}

export default function Services() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 20 : 360;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      className="v-section v-services"
      id="servicios"
      aria-labelledby="services-title"
    >
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <h2 id="services-title" className="v-h2">
              Servicios para toda la planta
            </h2>
            <p className="v-lead">
              Seis frentes que cubren el proyecto completo, del
              instrumento en campo al caso de negocio.
            </p>
          </div>

          <div className="v-carousel__controls">
            <button
              type="button"
              className="v-carousel__btn"
              onClick={() => scroll(-1)}
              disabled={atStart}
              aria-label="Servicio anterior"
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="v-carousel__btn"
              onClick={() => scroll(1)}
              disabled={atEnd}
              aria-label="Servicio siguiente"
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal className="v-carousel-wrap">
      <ul
        ref={trackRef}
        className="v-carousel"
        onScroll={update}
        aria-label="Servicios"
      >
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </ul>
      </Reveal>
    </section>
  );
}
