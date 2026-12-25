import { describe, expect, it } from 'vitest';
import { SYMS } from '../src/content/elements';
import { PROBLEMS } from '../src/content/problems';
import { SOURCES } from '../src/content/sources';
import { nameOf } from '../src/content/table';
import type { ProblemId, Sym } from '../src/content/types';
import { tryElement } from '../src/game/rules';

const problem = (id: ProblemId) => PROBLEMS.find((p) => p.id === id)!;

describe('trying an element', () => {
  it.each(PROBLEMS.map((p) => [p.id, p] as const))('%s gives all 118 elements a specific, sourced result', (_id, p) => {
    for (const s of SYMS) {
      const o = tryElement(p, s), where = `${p.id} with ${s}`;
      expect(o.text.length, where).toBeGreaterThan(40);
      expect(o.text, where).not.toMatch(/null|undefined|NaN/);
      expect(o.text.toLowerCase(), where).toContain(nameOf(s).toLowerCase());
      expect(SOURCES[o.src], where).toBeDefined();
      expect(o.grade === 'best', where).toBe(s === p.best);
    }
  });

  it.each<[ProblemId, Sym, Sym[]]>([
    ['toast', 'Ni', ['Fe', 'Pt']], ['scanner', 'He', []], ['xray', 'Ba', ['I']], ['hip', 'Ti', ['Co', 'Ta', 'Zr']],
    ['cable', 'Al', ['Cu', 'Ag']], ['magnet', 'Nd', ['Sm', 'Pr']], ['store', 'Li', ['Na', 'Pb', 'V', 'Ni', 'Cd', 'H', 'S', 'Fe', 'Br']],
    ['glass', 'In', ['Sn', 'Ag', 'C', 'Zn', 'Au', 'Cu']], ['chip', 'Si', ['Ge', 'Ga', 'As']], ['contacts', 'Au', ['Pt', 'Pd', 'Rh', 'Ag', 'Ru', 'Re', 'Ir']],
    ['probe', 'Pu', ['Am', 'Cm', 'Sr']], ['ion', 'Xe', ['Kr', 'Ar', 'I', 'Hg', 'Cs', 'Bi']], ['nozzle', 'Nb', ['W', 'Re', 'Ta', 'C', 'Mo']], ['beam', 'Ca', []],
  ])('%s is best with %s and accepts only the designed alternatives', (id, best, works) => {
    expect(problem(id).best).toBe(best);
    expect(SYMS.filter((s) => tryElement(problem(id), s).grade === 'works').sort()).toEqual([...works].sort());
  });

  it('explains solids and gases from their own numbers', () => {
    expect(tryElement(problem('scanner'), 'Cu').text).toContain('1,085 °C');
    expect(tryElement(problem('hip'), 'N').text).toContain('−196 °C');
  });
});
