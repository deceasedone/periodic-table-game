import { beforeAll, describe, expect, it } from 'vitest';
import { PROBLEMS } from '../src/content/problems';
import { SPOTS } from '../src/content/spots';
import type { Builder } from '../src/world/builder';
import { buildCity, PLOTS } from '../src/world/city';

let city: Builder;
beforeAll(() => { city = buildCity(); });

describe('the 3D city', () => {
  it('has a place for every spot, and no spare places', () => {
    expect(SPOTS.filter((s) => !city.spots.has(s.id)).map((s) => s.id)).toEqual([]);
    const known = new Set(SPOTS.map((s) => s.id));
    expect([...city.spots.keys()].filter((id) => !known.has(id))).toEqual([]);
  });

  it('has a machine for every problem', () => {
    expect(PROBLEMS.filter((p) => !city.machines.has(p.id)).map((p) => p.id)).toEqual([]);
  });

  it('puts everything on its own plot, above or below the street as described', () => {
    for (const s of SPOTS) {
      const p = city.spots.get(s.id)!, plot = PLOTS.find((q) => q.id === s.site)!;
      expect(p.x, s.id).toBeGreaterThan(plot.x0 - 1);
      expect(p.x, s.id).toBeLessThan(plot.x1 + 1);
      if (s.underground) expect(p.y, s.id).toBeLessThan(-3);
      else if (s.id !== 'radon' && !s.id.startsWith('wall-')) expect(p.y, s.id).toBeGreaterThan(0);
    }
  });

  it('keeps things far enough apart to choose between them', () => {
    const near: string[] = [];
    for (const [i, a] of SPOTS.entries()) for (const b of SPOTS.slice(i + 1)) {
      const p = city.spots.get(a.id)!, q = city.spots.get(b.id)!;
      if (Math.hypot(p.x - q.x, p.y - q.y) < 0.34) near.push(`${a.id} ${b.id}`);
    }
    expect(near).toEqual([]);
  });

  it('dims a room for most problems, and never lights two problems from one room', () => {
    const rooms = [...city.problemRooms.values()];
    expect(new Set(rooms).size).toBe(rooms.length);
    expect(PROBLEMS.filter((p) => !city.problemRooms.has(p.id)).map((p) => p.id)).toEqual(['cable']);
  });
});
