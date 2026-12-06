import { useMemo, useState } from 'react';
import type { KeyboardEvent } from 'react';

import type { CaseArchitecture as Arch, CaseLink, CaseNode } from '../../types/ProjectCase';

/*
 * Mapa de comunicaciones (documento D01). Cada equipo y cada
 * conexión se pueden seleccionar para ver qué hace y qué viaja.
 */

type Selection = { kind: 'node'; id: string } | { kind: 'link'; index: number };

const W = 210;
const H = 66;

const bands = [
  { label: 'ERP', y: 0, h: 130 },
  { label: 'MES', y: 130, h: 130 },
  { label: 'Control', y: 260, h: 240 },
  { label: 'Campo', y: 500, h: 140 }
];

const groupBoxes: Record<string, { x: number; y: number; w: number; h: number; side?: boolean }> = {
  p1: { x: 72, y: 272, w: 236, h: 340 },
  p2: { x: 692, y: 272, w: 236, h: 340 },
  p3: { x: 382, y: 150, w: 236, h: 212, side: true }
};

function onActivate(event: KeyboardEvent, action: () => void) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    action();
  }
}

export default function CaseArchitecture({ data }: { data: Arch }) {
  const [selection, setSelection] = useState<Selection>({ kind: 'node', id: 'broker' });

  const byId = useMemo(() => {
    const map = new Map<string, CaseNode>();
    data.nodes.forEach(node => map.set(node.id, node));
    return map;
  }, [data.nodes]);

  const activeNodes = new Set<string>();
  const activeLinks = new Set<number>();

  if (selection.kind === 'node') {
    activeNodes.add(selection.id);
    data.links.forEach((link, i) => {
      if (link.from === selection.id || link.to === selection.id) {
        activeLinks.add(i);
        activeNodes.add(link.from);
        activeNodes.add(link.to);
      }
    });
  } else {
    const link = data.links[selection.index];
    activeLinks.add(selection.index);
    activeNodes.add(link.from);
    activeNodes.add(link.to);
  }

  const selectedNode = selection.kind === 'node' ? byId.get(selection.id) : undefined;
  const selectedLink: CaseLink | undefined =
    selection.kind === 'link' ? data.links[selection.index] : undefined;

  const neighbours = selectedNode
    ? data.links
        .map((link, index) => ({ link, index }))
        .filter(({ link }) => link.from === selectedNode.id || link.to === selectedNode.id)
    : [];

  return (
    <div className="cs-arch">
      <div className="cs-arch__canvas">
        <svg
          viewBox="0 0 1000 640"
          className="cs-arch__svg"
          role="group"
          aria-label="Mapa de comunicaciones de la solución. Selecciona un equipo o un protocolo."
        >
          {bands.map((band, i) => (
            <g key={band.label}>
              <rect x="0" y={band.y} width="1000" height={band.h} className={`cs-arch__band ${i % 2 === 0 ? 'is-shaded' : ''}`} />
              <text x="14" y={band.y + 24} className="cs-arch__band-label">
                {band.label}
              </text>
            </g>
          ))}

          <line x1="300" y1="130" x2="700" y2="130" className="cs-arch__firewall" />
          <text x="706" y="134" className="cs-arch__firewall-label">Firewall</text>

          {data.groups.map(group => {
            const box = groupBoxes[group.id];
            if (!box) return null;
            return (
              <g key={group.id}>
                <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="14" className="cs-arch__group" />
                <text
                  x={box.side ? box.x - 12 : box.x + box.w / 2}
                  y={box.side ? box.y + 18 : box.y + box.h + 18}
                  className={`cs-arch__group-label ${box.side ? 'is-side' : ''}`}
                >
                  {group.label}
                </text>
              </g>
            );
          })}

          {data.links.map((link, index) => {
            const a = byId.get(link.from);
            const b = byId.get(link.to);
            if (!a || !b) return null;
            const on = activeLinks.has(index);
            return (
              <line
                key={`l-${index}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className={`cs-arch__link cs-arch__link--${link.network} ${on ? 'is-on' : 'is-off'}`}
              />
            );
          })}

          {data.nodes.map(node => {
            const on = activeNodes.has(node.id);
            const picked = selection.kind === 'node' && selection.id === node.id;
            const pick = () => setSelection({ kind: 'node', id: node.id });
            const isBroker = node.id === 'broker';
            return (
              <g
                key={node.id}
                className={`cs-arch__node ${on ? 'is-on' : 'is-off'} ${picked ? 'is-picked' : ''} ${node.external ? 'is-external' : ''}`}
                transform={`translate(${node.x - W / 2} ${node.y - H / 2})`}
                role="button"
                tabIndex={0}
                aria-pressed={picked}
                aria-label={`${node.name}, ${node.tool}`}
                onClick={pick}
                onKeyDown={event => onActivate(event, pick)}
              >
                <rect width={W} height={H} rx={isBroker ? 33 : 10} className="cs-arch__box" />
                <text x={W / 2} y="29" className="cs-arch__name">{node.name}</text>
                <text x={W / 2} y="49" className="cs-arch__tool">{node.tool}</text>
              </g>
            );
          })}

          {data.links.map((link, index) => {
            const a = byId.get(link.from);
            const b = byId.get(link.to);
            if (!a || !b) return null;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            const width = Math.max(58, link.protocol.length * 8.6 + 22);
            const on = activeLinks.has(index);
            const picked = selection.kind === 'link' && selection.index === index;
            const pick = () => setSelection({ kind: 'link', index });
            return (
              <g
                key={`p-${index}`}
                className={`cs-arch__pill cs-arch__pill--${link.network} ${on ? 'is-on' : 'is-off'} ${picked ? 'is-picked' : ''}`}
                transform={`translate(${mx - width / 2} ${my - 13})`}
                role="button"
                tabIndex={0}
                aria-pressed={picked}
                aria-label={`${link.protocol} entre ${a.name} y ${b.name}`}
                onClick={pick}
                onKeyDown={event => onActivate(event, pick)}
              >
                <rect width={width} height="26" rx="13" />
                <text x={width / 2} y="17.5">{link.protocol}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="cs-arch__hint">Desliza el mapa hacia los lados para verlo completo.</p>

      <aside className="cs-arch__panel" aria-live="polite">
        {selectedNode && (
          <>
            <p className="cs-arch__layer">{selectedNode.layer === 'Campo' ? 'Nivel de campo' : `Nivel ${selectedNode.layer}`}</p>
            <h3>{selectedNode.name}</h3>
            <p className="cs-arch__tool-line">{selectedNode.tool}</p>
            <p>{selectedNode.role}</p>
            {neighbours.length > 0 && (
              <>
                <h4>Se conecta con</h4>
                <ul className="cs-arch__links">
                  {neighbours.map(({ link, index }) => {
                    const otherId = link.from === selectedNode.id ? link.to : link.from;
                    const other = byId.get(otherId);
                    return (
                      <li key={index}>
                        <button type="button" onClick={() => setSelection({ kind: 'link', index })}>
                          <span className={`cs-arch__tag cs-arch__tag--${link.network}`}>{link.protocol}</span>
                          {other?.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </>
        )}

        {selectedLink && (
          <>
            <p className="cs-arch__layer">
              {selectedLink.network === 'OT' ? 'Red industrial (OT)' : 'Red de gestión (IT)'}
            </p>
            <h3>{selectedLink.protocol}</h3>
            <p className="cs-arch__tool-line">
              {byId.get(selectedLink.from)?.name} y {byId.get(selectedLink.to)?.name}
            </p>
            <p>{selectedLink.carries}</p>
            <div className="cs-arch__ends">
              {[selectedLink.from, selectedLink.to].map(id => (
                <button key={id} type="button" className="cs-chip" onClick={() => setSelection({ kind: 'node', id })}>
                  Ver {byId.get(id)?.name}
                </button>
              ))}
            </div>
          </>
        )}

        <ul className="cs-arch__legend" aria-label="Convenciones">
          <li><span className="cs-arch__swatch cs-arch__swatch--OT" />Red industrial (OT)</li>
          <li><span className="cs-arch__swatch cs-arch__swatch--IT" />Red de gestión (IT)</li>
        </ul>
        <p className="cs-arch__note">El montaje se reparte en tres portátiles:</p>
        <ul className="cs-arch__groups">
          {data.groups.map(group => (
            <li key={group.id}>
              <strong>{group.label}:</strong> {group.detail}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
