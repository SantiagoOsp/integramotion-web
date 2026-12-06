/*
 * Contenido detallado de un caso de proyecto.
 * Cada sección es opcional: la página de detalle muestra
 * solo las que el proyecto tenga documentadas.
 */

export interface CaseMetric {
  label: string;
  before?: string;
  after: string;
  note?: string;
}

/* Árbol de problemas y de objetivos: cada causa con su medio */
export interface CaseChange {
  area: string;
  problem: string;
  solution: string;
}

export interface CaseTrees {
  problem: string;
  goal: string;
  changes: CaseChange[];
  effects: { problem: string; goal: string }[];
}

/* EDT con responsables */
export interface CasePerson {
  id: string;
  name: string;
  role: string;
}

export interface CaseWorkPackage {
  code: string;
  name: string;
  owners: string[];
  output?: string;
}

export interface CaseWorkArea {
  code: string;
  name: string;
  packages: CaseWorkPackage[];
}

/* Arquitectura de comunicaciones */
export type CaseLayer = 'ERP' | 'MES' | 'Control' | 'Campo';

export interface CaseNode {
  id: string;
  name: string;
  tool: string;
  layer: CaseLayer;
  group?: string;
  x: number;
  y: number;
  role: string;
  external?: boolean;
}

export interface CaseLink {
  from: string;
  to: string;
  protocol: string;
  network: 'OT' | 'IT';
  carries: string;
}

export interface CaseArchitecture {
  nodes: CaseNode[];
  links: CaseLink[];
  groups: { id: string; label: string; detail: string }[];
}

/* Pirámide ISA-95 */
export interface CaseLevel {
  level: string;
  name: string;
  system: string;
  equipment: string;
  rhythm: string;
}

/* Cronograma */
export interface CaseBar {
  name: string;
  start: number;
  end: number;
  main?: boolean;
}

export interface CaseSchedule {
  periods: { year: string; labels: string[] }[];
  periodTitle: string;
  phases: CaseBar[];
  weeks: number;
  tasks: CaseBar[];
  milestones: { name: string; week: number; payment?: boolean }[];
}

export interface CaseFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseDocument {
  code?: string;
  title: string;
  description: string;
  file?: string;
  github?: string;
}

export interface CaseDocumentGroup {
  module: string;
  readme?: string;
  folder?: string;
  items: CaseDocument[];
}

export interface CaseModule {
  id: string;
  tag: string;
  title: string;
  text: string;
  facts?: string[];
  figures: CaseFigure[];
  links?: CaseDocument[];
  readme?: string;
}

export interface CaseTopic {
  topic: string;
  from: string;
  to: string;
  content: string;
}

export interface CaseConclusions {
  points: string[];
  added: string[];
  proposal: string;
}

export interface ProjectCase {
  slug: string;
  heroImage: string;
  client: string;
  location: string;
  period: string;
  team: string;
  role: string;
  headline: string;
  simulation: CaseMetric[];
  simulationNote?: string;
  diagnosis: CaseMetric[];
  trees?: CaseTrees;
  people?: CasePerson[];
  work?: CaseWorkArea[];
  architecture?: CaseArchitecture;
  levels?: CaseLevel[];
  showOrderFlow?: boolean;
  schedule?: CaseSchedule;
  figures?: CaseFigure[];
  modules?: CaseModule[];
  topics?: CaseTopic[];
  finance?: { label: string; value: string; note?: string }[];
  sensitivity?: string[];
  conclusions?: CaseConclusions;
  video?: { title: string; caption: string };
  documents?: CaseDocumentGroup[];
  repository?: string;
}
