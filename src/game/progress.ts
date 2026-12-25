import { ELEMENTS, START } from '../content/elements';
import { PROBLEMS } from '../content/problems';
import type { Grade, ProblemId, Sym } from '../content/types';
import { tryElement } from './rules';

export interface Fix {
  sym: Sym;
  grade: Exclude<Grade, 'fails'>;
}
export interface Progress {
  found: Sym[];
  fixes: Partial<Record<ProblemId, Fix>>;
  /** How many clues have been opened, per problem. */
  clues: Partial<Record<ProblemId, number>>;
}
export type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const KEY = 'element-city';
const VERSION = 1;

export const newProgress = (): Progress => ({ found: [...START], fixes: {}, clues: {} });

export function find(p: Progress, sym: Sym): Progress {
  return p.found.includes(sym) ? p : { ...p, found: [...p.found, sym] };
}

export function record(p: Progress, id: ProblemId, sym: Sym, grade: Grade): Progress {
  const now = p.fixes[id];
  if (grade === 'fails' || now?.grade === 'best' || (now && grade === 'works')) return p;
  return { ...p, fixes: { ...p.fixes, [id]: { sym, grade } } };
}

export function openClue(p: Progress, id: ProblemId): Progress {
  return { ...p, clues: { ...p.clues, [id]: Math.min(3, (p.clues[id] ?? 0) + 1) } };
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Reads saved progress. Anything missing or damaged is dropped, never trusted. */
export function load(store: Store): Progress {
  const p = newProgress();
  try {
    const raw: unknown = JSON.parse(store.getItem(KEY) ?? 'null');
    if (!isObject(raw) || raw.v !== VERSION) return p;
    const found = Array.isArray(raw.found) ? raw.found : [];
    const known = found.filter((s): s is Sym => typeof s === 'string' && Object.hasOwn(ELEMENTS, s));
    p.found = [...new Set([...p.found, ...known])];
    for (const problem of PROBLEMS) {
      const fix = isObject(raw.fixes) ? raw.fixes[problem.id] : undefined;
      if (isObject(fix) && typeof fix.sym === 'string' && Object.hasOwn(ELEMENTS, fix.sym)) {
        const sym = fix.sym as Sym;
        const { grade } = tryElement(problem, sym);
        if (grade !== 'fails' && grade === fix.grade) p.fixes[problem.id] = { sym, grade };
      }
      const clues = isObject(raw.clues) ? raw.clues[problem.id] : undefined;
      if (clues === 1 || clues === 2 || clues === 3) p.clues[problem.id] = clues;
    }
    return p;
  } catch {
    return newProgress();
  }
}

/** Returns false when the browser will not store anything. The game carries on regardless. */
export function save(store: Store, p: Progress): boolean {
  try {
    store.setItem(KEY, JSON.stringify({ v: VERSION, ...p }));
    return true;
  } catch {
    return false;
  }
}
