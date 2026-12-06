import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, RotateCcw, ShieldAlert } from 'lucide-react';

import Reveal from '../home/Reveal';

/*
 * Simulador de la fase "Cargar" de la tina TQ-301.
 * Lógica de la sección 6.5 del README: permisos de inicio,
 * corte por nivel alto (LSHH-301) o medición inválida (FT-301),
 * y fin de fase al alcanzar 4.500 L.
 * Es una demostración: los tiempos están acelerados.
 */

const TARGET = 4500;
const CAPACITY = 5000;
const STEP = 50; // L cada 100 ms → unos 9 s de carga
const HIGH_LEVEL_AT = 3300; // L a los que "se dispara" el nivel alto forzado
const FT_FAULT_AT = 1800; // L a los que falla el caudalímetro forzado

type Phase = 'idle' | 'blocked' | 'running' | 'done' | 'tripped';
type NodeId = 'request' | 'permits' | 'blocked' | 'start' | 'measure' | 'check' | 'alarm' | 'volume' | 'end';

interface LogEntry {
  t: string;
  text: string;
  tone: 'info' | 'ok' | 'warn';
}

const flow: { id: NodeId; label: string; kind: 'step' | 'decision' | 'end' | 'bad' }[] = [
  { id: 'request', label: 'Solicitud de carga Q1', kind: 'step' },
  { id: 'permits', label: '¿Tina limpia, disponible y ruta autorizada?', kind: 'decision' },
  { id: 'blocked', label: 'Bloquear inicio y registrar motivo', kind: 'bad' },
  { id: 'start', label: 'Abrir XV-301 y arrancar P-301', kind: 'step' },
  { id: 'measure', label: 'Leer FT-301 y nivel LT/LSHH-301', kind: 'step' },
  { id: 'check', label: '¿Nivel alto o medición inválida?', kind: 'decision' },
  { id: 'alarm', label: 'Detener bomba, cerrar válvula y generar alarma', kind: 'bad' },
  { id: 'volume', label: '¿Total alcanzado: 4.500 L?', kind: 'decision' },
  { id: 'end', label: 'Detener, cerrar y registrar fin de fase', kind: 'end' }
];

const fmt = (n: number) => n.toLocaleString('es-CO');

export default function LoadSimulator() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [liters, setLiters] = useState(0);
  const [active, setActive] = useState<NodeId[]>([]);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [cip, setCip] = useState(false);
  const [highLevel, setHighLevel] = useState(false);
  const [ftFault, setFtFault] = useState(false);
  const [alarm, setAlarm] = useState('');
  const started = useRef(0);

  const stamp = () => {
    const s = (performance.now() - started.current) / 1000;
    return `${s.toFixed(1)} s`;
  };

  const add = (text: string, tone: LogEntry['tone'] = 'info') =>
    setLog(current => [{ t: stamp(), text, tone }, ...current].slice(0, 6));

  const reset = () => {
    setPhase('idle');
    setLiters(0);
    setActive([]);
    setLog([]);
    setAlarm('');
  };

  const start = () => {
    started.current = performance.now();
    setLiters(0);
    setAlarm('');
    setLog([]);

    if (cip) {
      setPhase('blocked');
      setActive(['request', 'permits', 'blocked']);
      setLog([{ t: '0.0 s', text: 'Inicio bloqueado: la tina tiene CIP activo.', tone: 'warn' }]);
      return;
    }

    setPhase('running');
    setActive(['request', 'permits', 'start', 'measure']);
    setLog([
      { t: '0.0 s', text: 'XV-301 abierta y P-301 en marcha. Inicia la carga.', tone: 'info' },
      { t: '0.0 s', text: 'Permisos verificados: tina limpia, sin CIP, ruta autorizada.', tone: 'ok' }
    ]);
  };

  // Ciclo de carga
  const litersRef = useRef(0);

  useEffect(() => {
    if (phase !== 'running') return;
    litersRef.current = 0;

    const timer = window.setInterval(() => {
      const next = Math.min(litersRef.current + STEP, TARGET);

      if (ftFault && next >= FT_FAULT_AT) {
        window.clearInterval(timer);
        setPhase('tripped');
        setActive(['request', 'permits', 'start', 'measure', 'check', 'alarm']);
        setAlarm('Medición inválida en FT-301');
        add('Medición inválida en FT-301: P-301 detenida, XV-301 cerrada.', 'warn');
        return;
      }

      litersRef.current = next;
      setLiters(next);

      if (highLevel && next >= HIGH_LEVEL_AT) {
        window.clearInterval(timer);
        setPhase('tripped');
        setActive(['request', 'permits', 'start', 'measure', 'check', 'alarm']);
        setAlarm('Nivel alto en LSHH-301');
        add('Nivel alto LSHH-301: P-301 detenida, XV-301 cerrada.', 'warn');
        return;
      }

      if (next >= TARGET) {
        window.clearInterval(timer);
        setPhase('done');
        setActive(['request', 'permits', 'start', 'measure', 'check', 'volume', 'end']);
        add('4.500 L alcanzados. Bomba detenida, válvula cerrada, fin de fase registrado.', 'ok');
        return;
      }

      setActive(['request', 'permits', 'start', 'measure', 'check', 'volume']);
    }, 100);

    return () => window.clearInterval(timer);
    // Las condiciones quedan fijas mientras corre la carga
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const running = phase === 'running';
  const pumpOn = running;
  const level = liters / CAPACITY;
  const tankTop = 40;
  const tankH = 200;
  const levelY = tankTop + tankH - tankH * level;
  const targetY = tankTop + tankH - tankH * (TARGET / CAPACITY);

  return (
    <section className="v-section v-section--alt tc-sim" aria-labelledby="sim-title">
      <div className="container">
        <Reveal className="v-head">
          <div className="v-head__text">
            <p className="tc-kicker">Interbloqueos en acción</p>
            <h2 id="sim-title" className="v-h2">
              Simula la fase "Cargar" de la tina
            </h2>
            <p className="v-lead">
              Provoca una falla y mira cómo el PLC protege el proceso
              por sí solo, sin esperar a nadie. Los tiempos están
              acelerados.
            </p>
          </div>
        </Reveal>

        <div className="tc-sim__layout">
          {/* Mando */}
          <div className="tc-sim__panel">
            <h3>Condiciones</h3>
            <label className="tc-toggle">
              <input type="checkbox" checked={cip} disabled={running} onChange={e => setCip(e.target.checked)} />
              <span className="tc-toggle__ui" aria-hidden="true" />
              <span>
                <strong>Tina con CIP activo</strong>
                <small>La tina se está limpiando</small>
              </span>
            </label>
            <label className="tc-toggle">
              <input type="checkbox" checked={highLevel} disabled={running} onChange={e => setHighLevel(e.target.checked)} />
              <span className="tc-toggle__ui" aria-hidden="true" />
              <span>
                <strong>Forzar nivel alto</strong>
                <small>LSHH-301 se activa antes de tiempo</small>
              </span>
            </label>
            <label className="tc-toggle">
              <input type="checkbox" checked={ftFault} disabled={running} onChange={e => setFtFault(e.target.checked)} />
              <span className="tc-toggle__ui" aria-hidden="true" />
              <span>
                <strong>Falla del caudalímetro</strong>
                <small>FT-301 entrega una lectura inválida</small>
              </span>
            </label>

            <div className="tc-sim__actions">
              <button type="button" className="v-btn" onClick={start} disabled={running}>
                <Play size={17} aria-hidden="true" />
                {phase === 'idle' ? 'Iniciar carga' : 'Cargar de nuevo'}
              </button>
              <button type="button" className="tc-icon-btn" onClick={reset} disabled={running} aria-label="Reiniciar simulación">
                <RotateCcw size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Tina */}
          <figure className="tc-sim__tank">
            <svg viewBox="0 0 300 290" role="img" aria-label={`Tina TQ-301 con ${fmt(liters)} litros`}>
              <path d="M 10 70 H 70 V 30 H 150 V 40" className={`tc-pipe ${pumpOn ? 'tc-pipe--on' : ''}`} />
              <g transform="translate(40 70)">
                <circle r="16" className={`tc-equip ${pumpOn ? 'tc-equip--on' : ''}`} />
                <path d="M -7 -9 L 10 0 L -7 9 Z" className="tc-equip-mark" />
                <text y="34" textAnchor="middle" className="tc-tag">P-301</text>
              </g>
              <g transform="translate(110 30)">
                <path d="M -12 -8 L 12 8 L 12 -8 L -12 8 Z" className={`tc-equip ${pumpOn ? 'tc-equip--on' : ''}`} />
                <text y="-14" textAnchor="middle" className="tc-tag">XV-301</text>
              </g>
              <clipPath id="tc-tank-clip">
                <rect x="90" y={tankTop} width="120" height={tankH} rx="14" />
              </clipPath>
              <g clipPath="url(#tc-tank-clip)">
                <rect x="90" y={tankTop} width="120" height={tankH} className="tc-tank-bg" />
                <rect x="90" y={levelY} width="120" height={Math.max(0, tankTop + tankH - levelY)} className="tc-milk" />
              </g>
              <line x1="86" x2="214" y1={targetY} y2={targetY} className="tc-target" />
              <text x="218" y={targetY + 4} className="tc-tag tc-tag--muted">4.500 L</text>
              <rect x="90" y={tankTop} width="120" height={tankH} rx="14" className="tc-tank" />
              <text x="150" y="268" textAnchor="middle" className="tc-unit">TQ-301</text>
              <g transform="translate(250 90)">
                <circle r="17" className={`tc-bubble ${alarm.includes('LSHH') ? 'tc-bubble--alarm' : ''}`} />
                <text y="-3" textAnchor="middle" className="tc-bubble-text">LSHH</text>
                <text y="10" textAnchor="middle" className="tc-bubble-text">301</text>
              </g>
              <g transform="translate(40 140)">
                <circle r="17" className={`tc-bubble ${alarm.includes('FT') ? 'tc-bubble--alarm' : ''}`} />
                <text y="-3" textAnchor="middle" className="tc-bubble-text">FT</text>
                <text y="10" textAnchor="middle" className="tc-bubble-text">301</text>
              </g>
            </svg>

            <figcaption className="tc-readings">
              <div>
                <span>FT-301</span>
                <strong>{fmt(liters)} L</strong>
              </div>
              <div>
                <span>P-301</span>
                <strong className={pumpOn ? 'tc-on' : 'tc-off'}>{pumpOn ? 'En marcha' : 'Detenida'}</strong>
              </div>
              <div>
                <span>XV-301</span>
                <strong className={pumpOn ? 'tc-on' : 'tc-off'}>{pumpOn ? 'Abierta' : 'Cerrada'}</strong>
              </div>
            </figcaption>
          </figure>

          {/* Lógica y registro */}
          <div className="tc-sim__logic">
            <ol className="tc-flowchart" aria-label="Lógica de la fase Cargar">
              {flow.map(node => (
                <li
                  key={node.id}
                  className={`tc-fnode tc-fnode--${node.kind} ${active.includes(node.id) ? 'is-active' : ''}`}
                >
                  {node.label}
                </li>
              ))}
            </ol>

            <div className={`tc-status-banner tc-status-banner--${phase}`} role="status">
              {phase === 'idle' && 'Listo para iniciar la carga.'}
              {phase === 'running' && 'Cargando leche…'}
              {phase === 'done' && (<><CheckCircle2 size={18} aria-hidden="true" /> Fase completada.</>)}
              {phase === 'blocked' && (<><ShieldAlert size={18} aria-hidden="true" /> Inicio bloqueado por permisos.</>)}
              {phase === 'tripped' && (<><AlertTriangle size={18} aria-hidden="true" /> Alarma: {alarm}. Carga detenida.</>)}
            </div>

            {log.length > 0 && (
              <ul className="tc-log" aria-label="Registro de eventos">
                {log.map((entry, index) => (
                  <li key={`${entry.t}-${index}`} className={`tc-log--${entry.tone}`}>
                    <span>{entry.t}</span>
                    {entry.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
