import { SITES } from '../content/spots';
import type { SiteId } from '../content/types';
import { Builder } from './builder';
import { buildGround } from './ground';
import { factory } from './sites/factory';
import { hospital } from './sites/hospital';
import { lab } from './sites/lab';
import { power } from './sites/power';
import { space } from './sites/space';
import { street } from './sites/street';

const BUILD: Record<SiteId, { width: number; build: (b: Builder) => void }> = {
  space: { width: 45, build: space },
  lab: { width: 27, build: lab },
  hospital: { width: 28, build: hospital },
  street: { width: 34, build: street },
  factory: { width: 29, build: factory },
  power: { width: 46, build: power },
};
const GAP = 6;

export interface Plot { id: SiteId; x0: number; x1: number }

const total = SITES.reduce((sum, s) => sum + BUILD[s.id].width + GAP, -GAP);
let at = -total / 2;
export const PLOTS: Plot[] = SITES.map(({ id }) => {
  const x0 = at, x1 = at + BUILD[id].width;
  at = x1 + GAP;
  return { id, x0, x1 };
});
export const EDGE = { x0: -total / 2 - 12, x1: total / 2 + 12 };

/** Builds every shape in the city. Needs no browser, so the tests can check that nothing is missing. */
export function buildCity(detail = 1): Builder {
  const b = new Builder(detail);
  for (const p of PLOTS) { b.begin(p.id, p.x0); BUILD[p.id].build(b); }
  buildGround(b, EDGE.x0, EDGE.x1);
  return b;
}
