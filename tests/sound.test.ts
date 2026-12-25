import { describe, expect, it } from 'vitest';
import { SITES } from '../src/content/spots';
import { loadSound, saveSound, Sound } from '../src/sound';
import { BEDS, bedFor } from '../src/sound/ambience';
import { noteFor } from '../src/sound/cues';

const memory = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };

describe('sound', () => {
  it('gives every element a note, never higher than a lighter one', () => {
    const notes = Array.from({ length: 118 }, (_, i) => noteFor(i + 1));
    for (const [i, n] of notes.entries()) {
      expect(n, `element ${i + 1}`).toBeGreaterThanOrEqual(200);
      expect(n, `element ${i + 1}`).toBeLessThanOrEqual(1600);
      if (i) expect(n).toBeLessThanOrEqual(notes[i - 1]);
    }
    expect(new Set(notes).size).toBe(15);
  });
  it('has a background for everywhere the player can look', () => {
    const used = new Set([bedFor(null, false), ...SITES.flatMap((s) => [bedFor(s.id, false), bedFor(s.id, true)])]);
    expect([...used].sort()).toEqual([...BEDS].sort());
  });
  it('starts on, and remembers being turned off', () => {
    const store = memory();
    expect(loadSound(store)).toBe(true);
    saveSound(store, false);
    expect(loadSound(store)).toBe(false);
    saveSound(store, true);
    expect(loadSound(store)).toBe(true);
  });
  it('does no harm when the browser has no sound or storage', () => {
    const s = new Sound(blocked);
    expect(s.available).toBe(false);
    s.play('best'); s.place('lab', true); s.toggle();
    expect(s.on).toBe(false);
  });
});
