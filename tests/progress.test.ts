import { describe, expect, it } from 'vitest';
import { START } from '../src/content/elements';
import { find, load, newProgress, record, save, type Store } from '../src/game/progress';

const memory = (initial?: string): Store & { value: string | null } => ({
  value: initial ?? null,
  getItem() { return this.value; },
  setItem(_k: string, v: string) { this.value = v; },
  removeItem() { this.value = null; },
});
const blocked: Store = {
  getItem() { throw new Error('blocked'); },
  setItem() { throw new Error('blocked'); },
  removeItem() { throw new Error('blocked'); },
};

describe('progress', () => {
  it('starts with the familiar elements and nothing solved', () => {
    expect(newProgress()).toEqual({ found: START, fixes: {}, clues: {} });
  });
  it('finds an element once, however often it is clicked', () => {
    const once = find(newProgress(), 'He');
    expect(once.found).toContain('He');
    expect(find(once, 'He')).toBe(once);
  });
  it('does not count a failed try', () => {
    expect(record(newProgress(), 'scanner', 'N', 'fails').fixes).toEqual({});
  });
  it('upgrades a fix, and never makes it worse', () => {
    const ok = record(newProgress(), 'hip', 'Co', 'works');
    expect(ok.fixes.hip).toEqual({ sym: 'Co', grade: 'works' });
    const better = record(ok, 'hip', 'Ti', 'best');
    expect(better.fixes.hip).toEqual({ sym: 'Ti', grade: 'best' });
    expect(record(better, 'hip', 'Co', 'works')).toBe(better);
    expect(record(better, 'hip', 'Fe', 'fails')).toBe(better);
  });
  it('comes back after saving', () => {
    const store = memory();
    const p = record(find(newProgress(), 'He'), 'scanner', 'He', 'best');
    expect(save(store, p)).toBe(true);
    expect(load(store)).toEqual(p);
  });
  it.each([
    ['nothing', undefined], ['broken text', '{oops'], ['null', 'null'], ['a list', '[]'],
    ['another version', '{"v":99,"found":["He"]}'], ['wrong shapes', '{"v":1,"found":"He","fixes":7,"clues":null}'],
  ])('starts fresh from %s', (_n, raw) => {
    expect(load(memory(raw))).toEqual(newProgress());
  });
  it('drops unknown elements, problems and grades but keeps the rest', () => {
    const raw = JSON.stringify({ v: 1, found: ['He', 'Zz', 'He', 3], fixes: { scanner: { sym: 'He', grade: 'best' }, moon: { sym: 'He', grade: 'best' }, hip: { sym: 'Fe', grade: 'best' } }, clues: { hip: 2, xray: 99 } });
    expect(load(memory(raw))).toEqual({ found: [...START, 'He'], fixes: { scanner: { sym: 'He', grade: 'best' } }, clues: { hip: 2 } });
  });
  it('still plays when storage is blocked', () => {
    expect(load(blocked)).toEqual(newProgress());
    expect(save(blocked, newProgress())).toBe(false);
  });
});
