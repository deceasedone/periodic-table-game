import type { PROPS } from './props';

/** All 118 symbols. */
export type Sym = keyof typeof PROPS;

export type SourceId = string;

/** A statement shown to the player. Every one carries the page it was checked against. */
export interface Claim {
  text: string;
  src: SourceId;
}

export interface Source {
  title: string;
  url: string;
}

export interface ElementInfo {
  sym: Sym;
  z: number;
  /** PubChem's grouping, such as 'Noble gas' or 'Lanthanide'. */
  kind: string;
  /** Celsius, from PubChem. Null where the element has no normal melting point. */
  meltC: number | null;
  boilC: number | null;
  /** Grams per cubic centimetre, from PubChem. Null where nobody has measured it. */
  density: number | null;
  /** Layer 1: what it does for you. */
  headline: Claim;
  /** Layer 2: where it comes from and where it is used. */
  origin: Claim;
  uses: Claim[];
  /** Layer 3: why it works. */
  why: Claim[];
  trails: { to: Sym; because: string }[];
}

export type Grade = 'best' | 'works' | 'fails';

export interface Outcome {
  grade: Grade;
  text: string;
  src: SourceId;
}

export type SiteId = 'hospital' | 'power' | 'street' | 'factory' | 'space' | 'lab';

export type ProblemId =
  | 'scanner' | 'xray' | 'hip'
  | 'cable' | 'magnet' | 'store'
  | 'toast'
  | 'glass' | 'chip' | 'contacts'
  | 'probe' | 'ion' | 'nozzle'
  | 'beam';

export interface Problem {
  id: ProblemId;
  site: SiteId;
  place: string;
  title: string;
  /** Replaces the title once the best fit is in place. */
  fixedTitle: string;
  story: string;
  need: string;
  clues: [string, string, string];
  best: Sym;
  /** Written results for notable pairings. */
  outcomes: Partial<Record<Sym, Outcome>>;
  /** Works out a specific reason for every other pairing. */
  otherwise: (e: ElementInfo & { name: string }) => Outcome;
  /** Shown once the best fit is in place. */
  solved: string;
}

export interface TableCell {
  z: number;
  sym: string;
  name: string;
  col: number;
  row: number;
}
