import { describe, expect, it } from 'vitest';
import { ELEMENTS, START, SYMS } from '../src/content/elements';
import { PROBLEMS } from '../src/content/problems';
import { SOURCES } from '../src/content/sources';
import { TABLE, nameOf } from '../src/content/table';
import { SITES, SPOTS } from '../src/content/spots';

describe('periodic table', () => {
  it('has 118 elements in order, each in its own cell', () => {
    expect(TABLE.map((c) => c.z)).toEqual(Array.from({ length: 118 }, (_, i) => i + 1));
    expect(new Set(TABLE.map((c) => `${c.col},${c.row}`)).size).toBe(118);
    expect(new Set(TABLE.map((c) => c.sym)).size).toBe(118);
  });
  it.each([['He', 18, 1], ['Al', 13, 3], ['Ti', 4, 4], ['Au', 11, 6], ['Ba', 2, 6], ['La', 3, 8], ['Lu', 17, 8], ['Hf', 4, 6], ['Og', 18, 7]])(
    'puts %s in column %i, row %i', (sym, col, row) => {
      expect(TABLE.find((c) => c.sym === sym)).toMatchObject({ col, row });
    });
});

describe('elements', () => {
  it('describes all 118, with the right atomic numbers', () => {
    expect(SYMS).toHaveLength(118);
    expect(SYMS).toEqual(TABLE.map((c) => c.sym));
    for (const s of SYMS) expect(TABLE[ELEMENTS[s].z - 1].sym, s).toBe(s);
  });
  it('says something about each: a headline, an origin, a use and a reason', () => {
    for (const s of SYMS) {
      const e = ELEMENTS[s];
      expect(e.headline.text.length, s).toBeGreaterThan(10);
      expect(e.origin.text.length, s).toBeGreaterThan(10);
      expect(e.uses.length, s).toBeGreaterThan(0);
      expect(e.why.length, s).toBeGreaterThan(0);
      expect(e.trails.length, s).toBeGreaterThan(0);
    }
  });
  it('gives every claim a known source', () => {
    for (const s of SYMS) {
      const e = ELEMENTS[s];
      for (const claim of [e.headline, e.origin, ...e.uses, ...e.why]) expect(SOURCES[claim.src], `${s}: ${claim.text}`).toBeDefined();
    }
    for (const s of SPOTS) expect(SOURCES[s.src], s.id).toBeDefined();
  });
  it('has no trail that leads nowhere or back to itself', () => {
    for (const s of SYMS) for (const t of ELEMENTS[s].trails) {
      expect(ELEMENTS[t.to], `${s} to ${t.to}`).toBeDefined();
      expect(t.to).not.toBe(s);
    }
  });
  it.each([['He', null], ['Hg', -38.83], ['W', 3422], ['Fe', 1538]] as const)('knows when %s melts', (s, c) => {
    if (c === null) expect(ELEMENTS[s].kind).toMatch(/Noble/); else expect(ELEMENTS[s].meltC!).toBeCloseTo(c, -1);
  });
});

describe('finding things', () => {
  it('lets the player find every element in the city', () => {
    const findable = new Set([...START, ...SPOTS.map((s) => s.sym)]);
    expect(SYMS.filter((s) => !findable.has(s))).toEqual([]);
  });
  it('gives every spot its own name and place', () => {
    expect(new Set(SPOTS.map((s) => s.id)).size).toBe(SPOTS.length);
    for (const s of SITES) expect(new Set(SPOTS.filter((q) => q.site === s.id).map((q) => q.label)).size, s.id).toBe(SPOTS.filter((q) => q.site === s.id).length);
  });
  it('makes the player look for most best fits, and lets them find every one', () => {
    expect(PROBLEMS.filter((p) => START.includes(p.best)).map((p) => p.id).sort()).toEqual(['cable', 'contacts']);
    for (const p of PROBLEMS) expect(SPOTS.some((s) => s.sym === p.best), p.id).toBe(true);
  });
  it('gives every site at least one problem, and every problem three clues', () => {
    for (const s of SITES) expect(PROBLEMS.some((p) => p.site === s.id), s.id).toBe(true);
    for (const p of PROBLEMS) expect(p.clues, p.id).toHaveLength(3);
  });
  it('does not name the answer in the first clue', () => {
    for (const p of PROBLEMS) expect(p.clues[0].toLowerCase(), p.id).not.toMatch(new RegExp(`\\b${nameOf(p.best).toLowerCase()}\\b`));
  });
});

describe('writing', () => {
  it('uses no exclamation marks and never claims a best element', () => {
    expect(JSON.stringify([ELEMENTS, PROBLEMS, SPOTS])).not.toMatch(/!|best element/i);
  });
  it('names every element used', () => {
    for (const s of SYMS) expect(nameOf(s)).toBeTruthy();
    expect(() => nameOf('Xx')).toThrow();
  });
});
