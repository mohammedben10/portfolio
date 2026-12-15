export type Category = 'personal' | 'academic';

export type StatusTone = 'success' | 'progress' | 'local';

export interface Metric {
  value: string;
  label: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Challenge {
  title: string;
  body: string;
}

export interface FlowStep {
  title: string;
  body: string;
}

export interface ImplBlock {
  title: string;
  points: string[];
}

export interface TerminalBlock {
  title: string;
  text: string;
}

export interface ResultTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ProjectResult {
  intro: string;
  metrics?: Metric[];
  bullets?: string[];
  table?: ResultTable;
  terminals?: TerminalBlock[];
}

export interface Project {
  slug: string;
  category: Category;
  order: number;
  title: string;
  cardTitle: string;
  tagline: string;
  summary: string;
  status: string;
  statusTone: StatusTone;
  period: string;
  context: string;
  role: string;
  repo: string;
  upstream?: { label: string; href: string };
  live?: { label: string; href: string };
  demoNote: string;
  stack: string[];
  metrics: Metric[];
  cover?: string;
  coverAlt?: string;
  coverFit?: 'cover' | 'contain';
  diagram?: string[];
  problem: string;
  solution: string;
  architecture: { nodes: string[]; caption: string };
  dataFlow: FlowStep[];
  implementation: ImplBlock[];
  challenges: Challenge[];
  results: ProjectResult;
  limitations?: string[];
  screenshots: Screenshot[];
  run: { label: string; command: string }[];
  keywords: string[];
}
