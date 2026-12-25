import { random, type Builder } from './builder';

/** The city's colours. Cut faces are dark plum everywhere, which ties the buildings together. */
export const C = {
  cut: 0x35173a, ink: 0x2e1430, plum: 0x5b2a50, cream: 0xfff0cc, paper: 0xf7ead2, gold: 0xffb92e, red: 0xe8502f,
  teal: 0x2f8f83, sea: 0x7cc4b8, sky: 0x8fc4dd, blue: 0x3f6fb0, navy: 0x24365f, steel: 0xa9b4c2, dark: 0x3a3f4c, white: 0xf4f1ea,
  wood: 0xb5733f, oak: 0xd9a066, green: 0x5b8f4a, leaf: 0x7fb050, brick: 0xb4533c, pink: 0xe79aa5, stone: 0xb9ab9d, tar: 0x4a4550, copper: 0xd07a45, brass: 0xd9a441,
};
export const WARM = 0xffd9a0, COOL = 0xcfe6ff, WHITE = 0xfff1dc;

export interface RoomSpec {
  x: number; y: number; w: number; h: number; d?: number;
  wall: number; lower?: number; floor: 'boards' | 'tiles' | 'plain' | 'check'; f1: number; f2?: number;
  lamps?: number[]; light?: number; power?: number; bare?: boolean;
}

/** One open-fronted room. Contents are placed from its left edge, its floor and the open front. Returns its light index. */
export function room(b: Builder, s: RoomSpec, fill: () => void): number {
  const d = s.d ?? 6, { w, h } = s, light = s.light ?? WARM;
  const lamps = (s.lamps ?? [w * 0.28, w * 0.72]).map((x) => ({ x: s.x + x, y: s.y + h - 0.45, z: -d * 0.45, color: light, power: s.power ?? 1.15 }));
  let index = 0;
  b.at(0, 0, 0, () => {
    index = b.inRoom({ x: s.x, y: s.y, w, h, d }, lamps, () => b.at(s.x, s.y, 0, () => {
      fill();
      if (!s.bare) for (const l of lamps) {
        const x = l.x - s.x;
        b.cyl(0.015, 0.015, 0.3, x, h - 0.3, -d * 0.45, C.dark, { n: 6 });
        b.cyl(0.1, 0.3, 0.16, x, h - 0.44, -d * 0.45, C.plum, { n: 14 });
        b.cyl(0.2, 0.2, 0.03, x, h - 0.46, -d * 0.45, light, { f: 'glow', glow: 2.6, n: 14 });
        b.halo(x, h - 0.5, -d * 0.45 + 0.2, light, 1.7);
      }
      const { f1, f2 = f1 } = s;
      const paint = {
        boards: (u: number, v: number) => (Math.floor(v / 0.4) + Math.floor((u + (Math.floor(v / 0.4) % 3) * 0.9) / 2.4)) % 2 ? f1 : f2,
        tiles: (u: number, v: number) => (Math.floor(u / 0.8) + Math.floor(v / 0.8)) % 5 === 0 ? f2 : f1,
        check: (u: number, v: number) => (Math.round(u / 0.4) + Math.round(v / 0.4)) % 2 ? f1 : f2,
        plain: () => f1,
      }[s.floor];
      b.plane('floor', w / 2, 0.001, -d / 2, w, d, paint, 0.4);
      b.plane('ceiling', w / 2, h - 0.001, -d / 2, w, d, () => 0xf3e6d2, 0.7);
      const wall = (_u: number, v: number) => (s.lower !== undefined && v < 1.05 ? s.lower : s.wall);
      b.plane('back', w / 2, h / 2, -d + 0.001, w, h, wall, 0.35);
      b.plane('left', 0.001, h / 2, -d / 2, d, h, wall, 0.35);
      b.plane('right', w - 0.001, h / 2, -d / 2, d, h, wall, 0.35);
      b.box(w, 0.12, 0.05, w / 2, 0.06, -d + 0.03, C.cream, { c: 0.01 });
      if (s.lower !== undefined) b.box(w, 0.06, 0.05, w / 2, 1.06, -d + 0.03, C.cream, { c: 0.01 });
    })).index;
  });
  // The cut edge of the floor, the ceiling and both walls.
  const t = 0.28;
  b.box(w + t * 2, t, d + 0.25, s.x + w / 2, s.y - t / 2, -d / 2, C.cut, { c: 0.02 });
  b.box(w + t * 2, t, d + 0.25, s.x + w / 2, s.y + h + t / 2, -d / 2, C.cut, { c: 0.02 });
  b.box(t, h + t, d + 0.25, s.x - t / 2, s.y + h / 2, -d / 2, C.cut, { c: 0.02 });
  b.box(t, h + t, d + 0.25, s.x + w + t / 2, s.y + h / 2, -d / 2, C.cut, { c: 0.02 });
  b.box(w + t * 2, h + t, 0.2, s.x + w / 2, s.y + h / 2, -d - 0.12, C.cut, { c: 0 });
  return index;
}

/** A window in the back wall of a room of depth `d`. */
export function pane(b: Builder, x: number, y: number, w: number, h: number, d = 6, frame = C.cream, glass = 0x8fa7e0) {
  b.box(w, h, 0.04, x, y, -d + 0.03, glass, { f: 'glow', glow: 0.55, c: 0 });
  for (const [fw, fh, fx, fy] of [[w + 0.16, 0.09, 0, h / 2], [w + 0.24, 0.1, 0, -h / 2], [0.09, h, -w / 2, 0], [0.09, h, w / 2, 0], [0.05, h, 0, 0], [w, 0.05, 0, h * 0.1]])
    b.box(fw, fh, 0.12, x + fx, y + fy, -d + 0.08, frame);
}

export interface Look { skin?: number; top?: number; legs?: number; hair?: number; coat?: boolean; hat?: number; mask?: boolean; pose?: 'stand' | 'reach' | 'sit' | 'lie'; ry?: number; s?: number }
const SKINS = [0xf1c6a0, 0xd79b6c, 0xa86b43, 0x7a4a30, 0xe8b48c, 0x5e3a28];
const HAIR = [0x2b1b1b, 0x5a3422, 0x9a5b2c, 0x1a1a22, 0xc9c2b8, 0x7a2f22];
let crowd = 0;

export function person(b: Builder, x: number, y: number, z: number, o: Look = {}) {
  crowd++;
  const skin = o.skin ?? SKINS[(crowd * 7) % 6], hair = o.hair ?? HAIR[(crowd * 5) % 6], top = o.top ?? C.teal, legs = o.legs ?? C.navy;
  b.at(x, y, z, () => {
    if (o.pose === 'lie') {
      b.ball(0.13, -0.72, 0.14, 0, skin, { n: 10 });
      b.ball(0.137, -0.76, 0.16, -0.01, hair, { n: 10, sy: 0.9 });
      return;
    }
    const sit = o.pose === 'sit', hip = sit ? 0.5 : 0.78;
    b.shade(0, 0, 0, 0.3, 0.2);
    for (const s of [-1, 1]) {
      if (sit) {
        b.cyl(0.085, 0.08, 0.42, s * 0.1, hip - 0.21 + 0.21, 0.2, legs, { rx: Math.PI / 2, n: 8 });
        b.cyl(0.07, 0.06, 0.46, s * 0.1, 0.04, 0.4, legs, { n: 8 });
        b.on(0.12, 0.08, 0.24, s * 0.1, 0, 0.46, C.ink);
      } else {
        b.cyl(0.09, 0.07, 0.74, s * 0.095, 0.06, 0, legs, { n: 8 });
        b.on(0.13, 0.09, 0.27, s * 0.1, 0, 0.04, C.ink);
      }
      const reach = o.pose === 'reach' || (sit && s > 0);
      if (reach) b.tube([[s * 0.21, hip + 0.5, 0], [s * 0.26, hip + 0.3, 0.12], [s * 0.18, hip + 0.32, 0.42]], 0.052, top, { n: 6 });
      else b.tube([[s * 0.2, hip + 0.5, 0], [s * 0.27, hip + 0.25, 0.02], [s * 0.25, hip + 0.03, 0.09]], 0.052, top, { n: 6 });
      b.ball(0.055, s * (reach ? 0.17 : 0.25), hip + (reach ? 0.32 : 0), reach ? 0.46 : 0.1, skin, { n: 8 });
    }
    b.lathe([[0, -0.03], [0.15, 0], [0.165, 0.2], [0.2, 0.42], [0.17, 0.54], [0.06, 0.6], [0, 0.6]], 0, hip, 0, top, { n: 12 });
    if (o.coat) { b.cyl(0.17, 0.23, 0.42, 0, hip - 0.3, 0, C.white, { n: 12 }); b.box(0.1, 0.4, 0.05, 0, hip + 0.32, 0.17, C.blue); }
    b.cyl(0.055, 0.06, 0.1, 0, hip + 0.57, 0, skin, { n: 8 });
    b.ball(0.145, 0, hip + 0.77, 0, skin, { n: 14, sy: 1.12 });
    b.ball(0.158, 0, hip + 0.82, -0.028, hair, { n: 12, sy: 1 });
    for (const s of [-1, 1]) b.ball(0.017, s * 0.052, hip + 0.77, 0.135, C.ink, { n: 6 });
    if (o.mask) b.box(0.19, 0.12, 0.1, 0, hip + 0.7, 0.1, C.sea);
    if (o.hat !== undefined) { b.cyl(0.13, 0.17, 0.12, 0, hip + 0.88, 0, o.hat, { n: 14 }); b.cyl(0.21, 0.21, 0.02, 0, hip + 0.87, 0.04, o.hat, { n: 14 }); }
  }, o.ry ?? 0, o.s ?? 1);
}

export function plant(b: Builder, x: number, y: number, z: number, s = 1, pot = C.red) {
  b.at(x, y, z, () => {
    b.cyl(0.19, 0.14, 0.32, 0, 0, 0, pot, { n: 12 });
    const r = random(Math.round(x * 91 + z * 37) + 5);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, t = 0.28 + r() * 0.3, h = 0.5 + r() * 0.6;
      b.tube([[0, 0.3, 0], [Math.cos(a) * t * 0.4, 0.3 + h * 0.6, Math.sin(a) * t * 0.4], [Math.cos(a) * t, 0.3 + h, Math.sin(a) * t]], 0.012, C.green, { n: 4 });
      b.ball(0.11, Math.cos(a) * t, 0.3 + h, Math.sin(a) * t, i % 3 ? C.green : C.leaf, { n: 7, sy: 0.5, rz: Math.cos(a) * 0.6, rx: Math.sin(a) * 0.6 });
    }
  }, 0, s);
}

export function table(b: Builder, x: number, z: number, w: number, d: number, h = 0.78, top = C.oak, leg = C.dark) {
  b.box(w, 0.07, d, x, h - 0.035, z, top);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.on(0.07, h - 0.07, 0.07, x + sx * (w / 2 - 0.08), 0, z + sz * (d / 2 - 0.08), leg);
}
export function cupboard(b: Builder, x: number, z: number, w: number, h: number, d: number, color: number, y = 0, doors = Math.max(1, Math.round(w / 0.6))) {
  b.on(w, h, d, x, y, z, color);
  for (let i = 0; i < doors; i++) {
    const dw = w / doors, cx = x - w / 2 + dw * (i + 0.5);
    b.box(dw - 0.05, h - 0.1, 0.03, cx, y + h / 2, z + d / 2 + 0.012, color, { c: 0.02 });
    b.box(0.025, Math.min(0.2, h * 0.3), 0.03, cx + (i % 2 ? -1 : 1) * (dw / 2 - 0.08), y + h * 0.55, z + d / 2 + 0.04, C.brass, { f: 'metal' });
  }
}
export function shelf(b: Builder, x: number, y: number, z: number, w: number, n = 2, gap = 0.42, color = C.oak, fill = true) {
  const r = random(Math.round(x * 53 + y * 17 + w * 7) + 3), tints = [C.red, C.gold, C.teal, C.cream, C.blue, C.pink, C.sea];
  for (let i = 0; i < n; i++) {
    b.box(w, 0.045, 0.3, x, y + i * gap, z, color);
    if (!fill) continue;
    for (let u = -w / 2 + 0.1; u < w / 2 - 0.1;) {
      const bw = 0.07 + r() * 0.12, bh = 0.14 + r() * (gap - 0.22);
      if (r() > 0.2) (r() > 0.5 ? b.on(bw * 0.9, bh, 0.16, x + u + bw / 2, y + i * gap + 0.022, z, tints[Math.floor(r() * 7)], { c: 0.012 }) : b.cyl(bw / 2.2, bw / 2.2, bh, x + u + bw / 2, y + i * gap + 0.022, z, tints[Math.floor(r() * 7)], { n: 9 }));
      u += bw + 0.02;
    }
  }
}
/** A lit screen. `kind` picks what is drawn on it. */
export function monitor(b: Builder, x: number, y: number, z: number, w = 0.62, color = 0x7fe0d0, kind: 'bars' | 'wave' | 'text' = 'bars', stand = true) {
  const h = w * 0.62;
  if (stand) { b.on(w * 0.4, 0.03, 0.2, x, y, z, C.dark); b.on(0.05, 0.16, 0.05, x, y, z - 0.03, C.dark); }
  const cy = y + (stand ? 0.14 : 0) + h / 2;
  b.box(w, h, 0.06, x, cy, z, C.dark);
  b.box(w - 0.07, h - 0.07, 0.01, x, cy, z + 0.032, 0x14303a, { c: 0, f: 'glow' });
  const r = random(Math.round((x + y) * 101) + 9);
  if (kind === 'wave') {
    const p: [number, number, number][] = [];
    for (let i = 0; i <= 12; i++) p.push([x - w * 0.4 + (i / 12) * w * 0.8, cy + (i % 4 === 2 ? h * 0.28 : i % 4 === 3 ? -h * 0.16 : 0), z + 0.042]);
    b.tube(p, 0.008, color, { f: 'glow', glow: 1.6, smooth: false, n: 24 });
  } else for (let i = 0; i < 6; i++) {
    if (kind === 'bars') { const v = h * (0.15 + r() * 0.55); b.box(w * 0.08, v, 0.01, x - w * 0.34 + i * w * 0.135, cy - h * 0.38 + v / 2, z + 0.04, i === 3 ? C.gold : color, { c: 0, f: 'glow', glow: 1.3 }); }
    else b.box(w * (0.25 + r() * 0.45), h * 0.05, 0.01, x - w * 0.1, cy + h * 0.32 - i * h * 0.125, z + 0.04, color, { c: 0, f: 'glow', glow: 1.1 });
  }
}
export function chair(b: Builder, x: number, z: number, color = C.red, ry = 0) {
  b.at(x, 0, z, () => {
    b.box(0.46, 0.07, 0.44, 0, 0.46, 0, color);
    b.box(0.44, 0.42, 0.06, 0, 0.82, -0.2, color);
    b.cyl(0.03, 0.03, 0.42, 0, 0.04, 0, C.dark, { n: 8 });
    b.cyl(0.22, 0.24, 0.05, 0, 0, 0, C.dark, { n: 10 });
  }, ry);
}
/** A glass or plastic bottle with a coloured label. */
export function bottle(b: Builder, x: number, y: number, z: number, h: number, body: number, label = C.cream, cap = C.white) {
  const r = h * 0.24;
  b.lathe([[0, 0], [r, 0], [r, h * 0.6], [r * 0.45, h * 0.76], [r * 0.45, h * 0.88], [0, h * 0.88]], x, y, z, body, { f: 'gloss', n: 12 });
  b.cyl(r * 1.02, r * 1.02, h * 0.28, x, y + h * 0.18, z, label, { n: 12 });
  b.cyl(r * 0.55, r * 0.55, h * 0.14, x, y + h * 0.87, z, cap, { n: 10 });
}
export function barrel(b: Builder, x: number, y: number, z: number, r: number, h: number, color: number, band = C.dark) {
  b.cyl(r, r, h, x, y, z, color, { n: 18 });
  for (const t of [0.04, 0.35, 0.65, 0.96]) b.ring(r, 0.022, x, y + h * t, z, band, { rx: Math.PI / 2, n: 18, f: 'metal' });
}
/** An upright gas tank with domed ends and a ladder. */
export function vessel(b: Builder, x: number, z: number, r: number, h: number, color: number, band?: number) {
  b.lathe([[0, 0], [r * 0.7, 0.05], [r, r * 0.5], [r, h - r * 0.6], [r * 0.7, h - r * 0.12], [0, h]], x, 0.5, z, color, { f: 'gloss', n: 24 });
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; b.on(0.12, 0.8, 0.12, x + Math.cos(a) * r * 0.75, 0, z + Math.sin(a) * r * 0.75, C.dark); }
  if (band !== undefined) for (const t of [0.3, 0.36]) b.cyl(r + 0.012, r + 0.012, h * 0.035, x, 0.5 + h * t, z, band, { n: 24 });
  for (const s of [-0.13, 0.13]) b.on(0.025, h - r * 0.6, 0.025, x + s, 0.5 + r * 0.3, z + r + 0.09, C.steel, { f: 'metal', c: 0 });
  for (let y = r * 0.4; y < h - r * 0.5; y += 0.32) b.box(0.26, 0.025, 0.025, x, 0.5 + y, z + r + 0.09, C.steel, { f: 'metal', c: 0 });
}
export function tree(b: Builder, x: number, z: number, s = 1, tint = C.green) {
  b.at(x, 0, z, () => {
    b.tube([[0, 0, 0], [0.05, 0.9, 0], [-0.04, 1.8, 0.05]], 0.09, C.wood, { n: 6 });
    b.tube([[0, 1.2, 0], [0.3, 1.7, 0.1], [0.45, 2.1, 0.1]], 0.045, C.wood, { n: 4 });
    const r = random(Math.round(x * 71) + 13);
    for (let i = 0; i < 9; i++) b.rock(0.45 + r() * 0.28, (r() - 0.5) * 1.3, 2 + r() * 1.2, (r() - 0.5) * 0.9, i % 3 ? tint : C.leaf, i + x, { rough: 0.5 });
  }, 0, s);
}
/** A street lamp with a lit globe. */
export function streetLamp(b: Builder, x: number, z: number) {
  b.cyl(0.05, 0.09, 3.3, x, 0, z, C.steel, { f: 'metal', n: 10 });
  b.cyl(0.13, 0.17, 0.25, x, 0, z, C.steel, { f: 'metal', n: 12 });
  b.tube([[x, 3.2, z], [x + 0.1, 3.55, z], [x + 0.5, 3.6, z]], 0.035, C.steel, { f: 'metal', n: 8 });
  b.cyl(0.08, 0.24, 0.14, x + 0.55, 3.46, z, C.dark, { n: 14 });
  b.ball(0.14, x + 0.55, 3.42, z, WARM, { f: 'glow', glow: 3, n: 12 });
  b.halo(x + 0.55, 3.4, z + 0.2, WARM, 3);
}
export function pipeRun(b: Builder, points: [number, number, number][], r = 0.07, color = C.steel) {
  b.tube(points, r, color, { f: 'metal', smooth: false, n: (points.length - 1) * 2 });
  for (const p of points.slice(1, -1)) b.ball(r * 1.35, p[0], p[1], p[2], color, { f: 'metal', n: 10 });
}

/** A cut-open room below the street. Leaves a matching hole in the rock. */
export function cellar(b: Builder, s: RoomSpec, face: number, fill: () => void): number {
  const a = b.world(s.x, s.y, 0);
  b.holes.push({ x0: a.x - 0.26, x1: a.x + s.w + 0.26, y0: a.y - 0.26, y1: a.y + s.h + 0.26 });
  let index = 0;
  b.at(0, 0, face, () => {
    index = room(b, s, fill);
    // A wider lip hides the ragged edge of the hole.
    for (const k of [-0.28, s.h + 0.28]) b.box(s.w + 1.12, 0.56, 0.5, s.x + s.w / 2, s.y + k, -0.12, C.cut);
    for (const k of [-0.28, s.w + 0.28]) b.box(0.56, s.h + 1.12, 0.5, s.x + k, s.y + s.h / 2, -0.12, C.cut);
  });
  return index;
}
/** A moving belt on legs, seen from the side. */
export function conveyor(b: Builder, x0: number, x1: number, z: number, h = 0.85, d = 0.8) {
  const w = x1 - x0, x = (x0 + x1) / 2;
  b.box(w, 0.1, d, x, h - 0.05, z, C.tar, { c: 0.04 });
  for (const s of [-1, 1]) b.box(w, 0.16, 0.05, x, h - 0.05, z + (s * d) / 2, C.gold);
  for (let u = x0 + 0.3; u < x1; u += 1.5) { b.on(0.08, h - 0.1, d * 0.8, u, 0, z, C.dark); }
  for (let u = x0 + 0.2; u < x1; u += 0.5) b.cyl(0.05, 0.05, 0.02, u, h - 0.05, z + d / 2 + 0.02, C.steel, { rx: Math.PI / 2, f: 'metal', n: 8 });
}
export function crate(b: Builder, x: number, y: number, z: number, s: number, color = C.oak) {
  b.on(s, s * 0.8, s, x, y, z, color);
  for (const k of [0.12, 0.68]) b.box(s + 0.03, s * 0.09, s + 0.03, x, y + s * k, z, C.wood);
}
/** A flat roof with a lip. */
export function roof(b: Builder, x: number, w: number, y: number, color = 0xf2e4c8) {
  b.box(w + 0.8, 0.36, 6.5, x + w / 2, y + 0.42, -3, color, { c: 0.05 });
}
export function vent(b: Builder, x: number, y: number, z: number, s = 1) {
  b.on(1.3 * s, 0.8 * s, 1.1 * s, x, y, z, C.steel);
  for (let i = 0; i < 4; i++) b.box(1.05 * s, 0.06, 0.05, x, y + 0.18 * s + i * 0.15 * s, z + 0.56 * s, C.dark);
}
