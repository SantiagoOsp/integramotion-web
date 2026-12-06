import { FileText, Github } from 'lucide-react';

import type { CaseDocument } from '../../types/ProjectCase';

/* Un documento: abre el PDF del sitio y, al lado, su archivo en GitHub. */
export default function DocLink({ item }: { item: CaseDocument }) {
  return (
    <li className="cs-doclink">
      <span className="cs-doclink__name">
        {item.code && <span className="cs-doclink__code">{item.code}</span>}
        {item.title}
      </span>
      <span className="cs-doclink__actions">
        {item.file && (
          <a href={item.file} target="_blank" rel="noreferrer">
            <FileText size={15} aria-hidden="true" />
            PDF<span className="v-visually-hidden"> de {item.title}</span>
          </a>
        )}
        {item.github && (
          <a href={item.github} target="_blank" rel="noreferrer">
            <Github size={15} aria-hidden="true" />
            GitHub<span className="v-visually-hidden">: {item.title}</span>
          </a>
        )}
      </span>
    </li>
  );
}
