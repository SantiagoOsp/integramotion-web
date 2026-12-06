import { useEffect, useState } from 'react';

/*
 * Esquema de proceso del Hero.
 * Representa la carga de la tina TQ-301 (lote de campesino)
 * con simbología tipo ISA-5.1 y su conexión con la pirámide
 * ISA-95 (PLC → SCADA → MES → ERP). Todo el contenido sale
 * del proyecto de Lácteos Fúquene.
 */

const BATCH_LITERS = 4500;
const LOAD_SECONDS = 6;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    setReduced(query.matches);

    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default function ProcessSchematic() {
  const reduced = usePrefersReducedMotion();
  const [liters, setLiters] = useState(0);

  // Única animación de carga: la tina se llena una vez
  // y el contador acompaña el nivel.
  useEffect(() => {
    if (reduced) {
      setLiters(BATCH_LITERS);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(
        (now - start) / (LOAD_SECONDS * 1000),
        1
      );
      const eased = 1 - Math.pow(1 - t, 3);
      setLiters(Math.round(eased * BATCH_LITERS));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const done = liters >= BATCH_LITERS;
  const fill = liters / BATCH_LITERS;

  // Geometría de la tina
  const tankTop = 118;
  const tankHeight = 196;
  const levelMax = 0.82;
  const levelY =
    tankTop + tankHeight - tankHeight * levelMax * fill;

  return (
    <figure className="hm-schematic">
      <svg
        viewBox="0 0 560 440"
        role="img"
        aria-labelledby="schematic-title schematic-desc"
      >
        <title id="schematic-title">
          Carga de la tina TQ-301 conectada a la pirámide ISA-95
        </title>
        <desc id="schematic-desc">
          La leche pasteurizada pasa por la bomba P-301, el
          caudalímetro FT-301 y la válvula XV-301 hasta la tina
          TQ-301, que tiene medición de nivel LT-301 y de
          temperatura TT-301. Las señales llegan al PLC, que se
          comunica con el SCADA, el MES y el ERP.
        </desc>

        <defs>
          <pattern
            id="hm-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              className="hm-sch-grid"
            />
          </pattern>

          <clipPath id="hm-tank-clip">
            <rect
              x="196"
              y={tankTop}
              width="132"
              height={tankHeight}
              rx="18"
            />
          </clipPath>

          <linearGradient id="hm-milk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f4fbff" />
            <stop offset="1" stopColor="#b9e6ef" />
          </linearGradient>
        </defs>

        <rect width="560" height="440" fill="url(#hm-grid)" />

        {/* ---------- Línea de proceso ---------- */}
        <g className="hm-sch-pipe">
          <path d="M 14 236 H 56" />
          <path d="M 92 236 H 128 V 82 H 230 V 118" />
        </g>

        <text x="14" y="284" className="hm-sch-note">
          Leche pasteurizada
        </text>
        <text x="14" y="298" className="hm-sch-note">
          desde E04
        </text>

        {/* Bomba P-301 */}
        <g transform="translate(74 236)">
          <circle r="18" className="hm-sch-equip" />
          <path d="M -8 -10 L 12 0 L -8 10 Z" className="hm-sch-equip-mark" />
          <text y="-28" className="hm-sch-tag" textAnchor="middle">
            P-301
          </text>
        </g>

        {/* Válvula XV-301 */}
        <g transform="translate(180 82)">
          <path
            d="M -13 -9 L 13 9 L 13 -9 L -13 9 Z"
            className="hm-sch-equip"
          />
          <path d="M 0 0 V -18 M -8 -18 H 8" className="hm-sch-line" />
          <text y="-24" className="hm-sch-tag" textAnchor="middle">
            XV-301
          </text>
        </g>

        {/* ---------- Tina TQ-301 ---------- */}
        <rect
          x="188"
          y={tankTop - 8}
          width="148"
          height={tankHeight + 16}
          rx="24"
          className="hm-sch-jacket"
        />

        <g clipPath="url(#hm-tank-clip)">
          <rect
            x="196"
            y={tankTop}
            width="132"
            height={tankHeight}
            className="hm-sch-tank-bg"
          />
          <rect
            x="196"
            y={levelY}
            width="132"
            height={Math.max(0, tankTop + tankHeight - levelY)}
            fill="url(#hm-milk)"
          />
          <line
            x1="196"
            x2="328"
            y1={levelY}
            y2={levelY}
            className="hm-sch-level"
          />
        </g>

        <rect
          x="196"
          y={tankTop}
          width="132"
          height={tankHeight}
          rx="18"
          className="hm-sch-tank"
        />

        {/* Agitador M-301 */}
        <path
          d="M 286 100 V 270 M 264 270 H 308"
          className="hm-sch-agitator"
        />
        <text x="294" y="104" className="hm-sch-tag">
          M-301
        </text>

        <text
          x="262"
          y="350"
          className="hm-sch-unit"
          textAnchor="middle"
        >
          TQ-301
        </text>
        <text
          x="262"
          y="368"
          className="hm-sch-note"
          textAnchor="middle"
        >
          Tina 1 · 5.000 L
        </text>

        {/* ---------- Instrumentos (ISA-5.1) ---------- */}
        <Instrument x={164} y={160} top="FT" bottom="301" to="M 128 160 H 146" />
        <Instrument x={372} y={150} top="LT" bottom="301" to="M 336 150 H 354" />
        <Instrument x={372} y={250} top="TT" bottom="301" to="M 336 250 H 354" />

        {/* ---------- Señales al PLC ---------- */}
        <g className="hm-sch-signal">
          <path id="sig-ft" d="M 164 178 V 404 H 430" />
          <path id="sig-lt" d="M 390 150 H 408 V 404" />
          <path id="sig-tt" d="M 390 250 H 408" />
        </g>

        {!reduced && (
          <g className="hm-sch-packet">
            <circle r="3.2">
              <animateMotion dur="3.2s" repeatCount="indefinite">
                <mpath href="#sig-ft" />
              </animateMotion>
            </circle>
            <circle r="3.2">
              <animateMotion
                dur="2.4s"
                begin="0.8s"
                repeatCount="indefinite"
              >
                <mpath href="#sig-lt" />
              </animateMotion>
            </circle>
          </g>
        )}

        {/* ---------- Pirámide ISA-95 ---------- */}
        <g className="hm-sch-stack">
          <StackLevel y={44} width={72} level="N4" name="ERP" />
          <StackLevel y={118} width={92} level="N3" name="MES" />
          <StackLevel y={192} width={112} level="N2" name="SCADA" />
          <StackLevel y={266} width={132} level="N1" name="PLC" active />
          <path
            d="M 484 74 V 118 M 484 148 V 192 M 484 222 V 266 M 484 296 V 404 H 430"
            className="hm-sch-signal-solid"
          />
        </g>
      </svg>

      <figcaption className="hm-readout" aria-live="off">
        <span className="hm-readout__state">
          <span
            className={`hm-readout__dot ${
              done ? 'hm-readout__dot--done' : ''
            }`}
            aria-hidden="true"
          />
          {done ? 'Carga completa' : 'Cargando leche'}
        </span>

        <dl>
          <div>
            <dt>Lote</dt>
            <dd>B-Q1-001</dd>
          </div>
          <div>
            <dt>Receta</dt>
            <dd>RM-Q1-v3</dd>
          </div>
          <div>
            <dt>FT-301</dt>
            <dd className="hm-readout__value">
              {liters.toLocaleString('es-CO')}
              <small> / 4.500 L</small>
            </dd>
          </div>
        </dl>
      </figcaption>
    </figure>
  );
}

interface InstrumentProps {
  x: number;
  y: number;
  top: string;
  bottom: string;
  to: string;
}

function Instrument({ x, y, top, bottom, to }: InstrumentProps) {
  return (
    <g>
      <path d={to} className="hm-sch-line" />
      <g transform={`translate(${x} ${y})`}>
        <circle r="18" className="hm-sch-bubble" />
        <line x1="-18" x2="18" y1="0" y2="0" className="hm-sch-bubble-bar" />
        <text y="-4" textAnchor="middle" className="hm-sch-bubble-text">
          {top}
        </text>
        <text y="12" textAnchor="middle" className="hm-sch-bubble-text">
          {bottom}
        </text>
      </g>
    </g>
  );
}

interface StackLevelProps {
  y: number;
  width: number;
  level: string;
  name: string;
  active?: boolean;
}

function StackLevel({ y, width, level, name, active }: StackLevelProps) {
  return (
    <g transform={`translate(${484 - width / 2} ${y})`}>
      <rect
        width={width}
        height="30"
        rx="6"
        className={active ? 'hm-sch-level-box hm-sch-level-box--active' : 'hm-sch-level-box'}
      />
      <text x="10" y="19.5" className="hm-sch-level-n">
        {level}
      </text>
      <text x={width - 10} y="19.5" textAnchor="end" className="hm-sch-level-name">
        {name}
      </text>
    </g>
  );
}
