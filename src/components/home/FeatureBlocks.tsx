import { ArrowRight, CircleCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

import Reveal from './Reveal';

interface Feature {
  id: string;
  title: string;
  text: string;
  bullets: string[];
  link: { to: string; label: string };
  visual: ReactNode;
}

/* ---------- Ilustraciones de cada bloque ---------- */

function DesignVisual() {
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Fragmento de P&ID de una tina con sus instrumentos">
      <rect x="0" y="0" width="520" height="340" className="v-fv-bg" />
      <g className="v-fv-grid">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="340" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="520" y2={i * 40} />
        ))}
      </g>
      <path d="M 30 200 H 120 V 90 H 230 V 120" className="v-fv-pipe" />
      <circle cx="80" cy="200" r="16" className="v-fv-equip" />
      <path d="M 73 191 L 89 200 L 73 209 Z" className="v-fv-mark" />
      <rect x="180" y="120" width="120" height="150" rx="16" className="v-fv-equip" />
      <rect x="181" y="190" width="118" height="79" rx="14" className="v-fv-fill" />
      {[
        { x: 360, y: 150, t: 'LT' },
        { x: 360, y: 230, t: 'TT' },
        { x: 120, y: 145, t: 'FT' }
      ].map(b => (
        <g key={b.t} transform={`translate(${b.x} ${b.y})`}>
          <circle r="18" className="v-fv-bubble" />
          <line x1="-18" x2="18" y1="0" y2="0" className="v-fv-bubble-line" />
          <text y="-4" textAnchor="middle" className="v-fv-bubble-text">{b.t}</text>
          <text y="12" textAnchor="middle" className="v-fv-bubble-text">301</text>
        </g>
      ))}
      <path d="M 300 150 H 342 M 300 230 H 342 M 120 163 V 200" className="v-fv-line" />
      <path d="M 378 150 H 430 V 300 H 120 M 378 230 H 430" className="v-fv-signal" />
      <rect x="440" y="276" width="62" height="40" rx="6" className="v-fv-plc" />
      <text x="471" y="301" textAnchor="middle" className="v-fv-plc-text">PLC</text>
      <text x="240" y="300" textAnchor="middle" className="v-fv-tag">TQ-301</text>
    </svg>
  );
}

function SimulateVisual() {
  const packs = [70, 150, 230, 310, 390];
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Celda robotizada con un robot delta sobre una banda transportadora">
      <rect x="0" y="0" width="520" height="340" className="v-fv-bg" />
      <rect x="40" y="56" width="440" height="230" rx="10" className="v-fv-safety" />
      <rect x="20" y="150" width="480" height="56" className="v-fv-belt" />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} x1={20 + i * 20} y1="150" x2={20 + i * 20} y2="206" className="v-fv-belt-line" />
      ))}
      {packs.map((x, i) => (
        <rect
          key={x}
          x={x}
          y="160"
          width="44"
          height="36"
          rx="4"
          className={i === 2 ? 'v-fv-pack v-fv-pack--picked' : 'v-fv-pack'}
        />
      ))}
      {/* Robot delta visto desde arriba */}
      <g transform="translate(252 120)">
        <path d="M 0 -70 L 61 35 L -61 35 Z" className="v-fv-robot-base" />
        <path d="M 0 -70 L 0 40 M 61 35 L 0 40 M -61 35 L 0 40" className="v-fv-robot-arm" />
        <circle cx="0" cy="40" r="12" className="v-fv-robot-tool" />
      </g>
      <rect x="380" y="232" width="100" height="40" rx="6" className="v-fv-tray" />
      <text x="430" y="257" textAnchor="middle" className="v-fv-tag">Termoformadora</text>
      <text x="60" y="44" className="v-fv-tag">Gemelo digital · RobotStudio</text>
    </svg>
  );
}

function IntegrateVisual() {
  const levels = [
    { n: 'N4', name: 'ERP', w: 180 },
    { n: 'N3', name: 'MES', w: 240 },
    { n: 'N2', name: 'SCADA', w: 300 },
    { n: 'N1', name: 'PLC', w: 360 },
    { n: 'N0', name: 'Proceso', w: 420 }
  ];
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Pirámide ISA-95 de cinco niveles conectada por datos">
      <rect x="0" y="0" width="520" height="340" className="v-fv-bg" />
      <path id="v-fv-bus" d="M 260 300 V 40" className="v-fv-bus" />
      {levels.map((l, i) => (
        <g key={l.n} transform={`translate(${260 - l.w / 2} ${28 + i * 58})`}>
          <rect width={l.w} height="44" rx="8" className={i === 2 ? 'v-fv-level v-fv-level--on' : 'v-fv-level'} />
          <text x="16" y="27" className="v-fv-level-n">{l.n}</text>
          <text x={l.w - 16} y="27" textAnchor="end" className="v-fv-level-name">{l.name}</text>
        </g>
      ))}
    </svg>
  );
}

function OperateVisual() {
  const phases = [
    { name: 'Verificar', start: 0, len: 8 },
    { name: 'Cargar', start: 8, len: 26 },
    { name: 'Ajustar temperatura', start: 34, len: 18 },
    { name: 'Dosificar', start: 52, len: 10 },
    { name: 'Coagular y cortar', start: 62, len: 30 }
  ];
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="Ejemplo de seguimiento de fases de un lote en el MES">
      <rect x="0" y="0" width="520" height="340" className="v-fv-bg" />
      <text x="28" y="44" className="v-fv-title">Lote B-Q1-001</text>
      <text x="28" y="66" className="v-fv-tag">RM-Q1-v3 · TQ-301 · 4.500 L</text>
      <g transform="translate(392 26)">
        <rect width="100" height="30" rx="15" className="v-fv-badge" />
        <text x="50" y="20" textAnchor="middle" className="v-fv-badge-text">En curso</text>
      </g>
      {phases.map((p, i) => (
        <g key={p.name} transform={`translate(0 ${100 + i * 44})`}>
          <text x="28" y="18" className="v-fv-phase">{p.name}</text>
          <rect x="200" y="4" width="292" height="20" rx="4" className="v-fv-track" />
          <rect
            x={200 + p.start * 3}
            y="4"
            width={p.len * 3}
            height="20"
            rx="4"
            className={i < 4 ? 'v-fv-bar' : 'v-fv-bar v-fv-bar--live'}
          />
        </g>
      ))}
    </svg>
  );
}

const features: Feature[] = [
  {
    id: 'disenar',
    title: 'Diseñamos la ingeniería',
    text:
      'Del diagnóstico al P&ID: instrumentos, lazos, fases y recetas definidos con los estándares que usa la industria.',
    bullets: [
      'P&ID según ANSI/ISA-5.1, dibujado en AutoCAD Plant 3D',
      'Modelo físico y procedimental ISA-88 con recetas por versión',
      'Lista de equipos e instrumentos cotizada y enlazada a la inversión'
    ],
    link: { to: '/tecnologias', label: 'Conocer los estándares' },
    visual: <DesignVisual />
  },
  {
    id: 'simular',
    title: 'Lo probamos en un gemelo digital',
    text:
      'Antes de comprar, simulamos la línea y la celda para encontrar el cuello de botella real y validar el robot.',
    bullets: [
      'Simulación de eventos discretos en Plant Simulation',
      'Celdas robotizadas validadas en RobotStudio',
      'Gemelo mecatrónico con PLC virtual en NX MCD'
    ],
    link: { to: '/servicios', label: 'Conocer los gemelos digitales' },
    visual: <SimulateVisual />
  },
  {
    id: 'integrar',
    title: 'Integramos del PLC al ERP',
    text:
      'Cada nivel de la pirámide decide lo suyo y sube solo el dato que el de arriba necesita para decidir.',
    bullets: [
      'Control con PLC y enclavamientos que funcionan sin red',
      'SCADA ISA-101 y MES ligero en Node-RED, conectados por MQTT',
      'Conexión del MES con SAP Business One diseñada por API REST'
    ],
    link: { to: '/servicios', label: 'Conocer la integración' },
    visual: <IntegrateVisual />
  },
  {
    id: 'operar',
    title: 'Medimos cada lote',
    text:
      'Con un MES ligero, la planta sabe qué pasó en cada lote: su receta, sus paros, su OEE y el mantenimiento pendiente.',
    bullets: [
      'Cada lote con su receta, sus fases y su resultado en el MES',
      'OEE por máquina y turno, con paros y causas',
      'Meta de diseño: rendimiento y costo real por lote frente a la receta'
    ],
    link: { to: '/proyectos/planta-lacteos', label: 'Ver el caso completo' },
    visual: <OperateVisual />
  }
];

export default function FeatureBlocks() {
  return (
    <section className="v-section v-section--alt" aria-labelledby="features-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <h2 id="features-title" className="v-h2">
              Meses de ingeniería, ordenados en un solo método
            </h2>
            <p className="v-lead">
              Diseño, simulación, integración y operación hechos por
              el mismo equipo, con la misma base de equipos, señales
              y parámetros.
            </p>
          </div>
          <Link to="/servicios" className="v-btn v-btn--ghost">
            Conocer los servicios
          </Link>
        </Reveal>

        <div className="v-features">
          {features.map(feature => (
            <Reveal key={feature.id} className="v-feature">
              <figure className="v-feature__visual">{feature.visual}</figure>

              <div className="v-feature__body">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>

                <ul>
                  {feature.bullets.map(bullet => (
                    <li key={bullet}>
                      <CircleCheck size={20} aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <Link to={feature.link.to} className="v-link">
                  {feature.link.label}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
