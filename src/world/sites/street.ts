import type { Builder } from '../builder';
import { FACE, deposit } from '../ground';
import { C, COOL, WARM, WHITE, bottle, cellar, chair, crate, cupboard, pane, person, plant, room, shelf, streetLamp, table, tree, vent } from '../kit';

const H = 3.7, F = [0.2, 4.2, 8.2];

function wheel(b: Builder, x: number, y: number, z: number, r: number, w = 0.24) {
  b.cyl(r, r, w, x, y - w / 2, z, 0x26222c, { rx: Math.PI / 2, n: 22 });
  b.cyl(r * 0.58, r * 0.58, w + 0.03, x, y - w / 2, z, C.steel, { rx: Math.PI / 2, f: 'metal', n: 16 });
  b.cyl(r * 0.16, r * 0.16, w + 0.07, x, y - w / 2, z, C.dark, { rx: Math.PI / 2, n: 10 });
}

export function street(b: Builder) {
  // ---- ground floor: a café and its kitchen ----
  const cafe = room(b, { x: 0.8, y: F[0], w: 11, h: H, wall: 0xf3c98b, lower: 0xb8543f, floor: 'check', f1: 0xf6e9d0, f2: 0xc9705a, lamps: [1.8, 5.4, 9.2] }, () => {
    // The kitchen, on the right.
    cupboard(b, 8.6, -5.3, 4.4, 0.92, 0.9, 0x5f9c98); b.box(4.6, 0.07, 1, 8.6, 0.95, -5.3, C.cream);
    b.on(1.15, 0.9, 0.92, 9.75, 0, -5.28, C.steel, { f: 'metal' }); b.box(0.85, 0.5, 0.03, 9.75, 0.42, -4.8, 0xffa040, { f: 'glow', glow: 0.9, c: 0 }); b.box(0.9, 0.05, 0.06, 9.75, 0.74, -4.78, C.dark);
    b.spot('oven', 9.75, 0.45, -4.6);
    b.on(0.62, 0.16, 0.38, 9.75, 0.98, -5.2, 0xd8f0f4, { f: 'glass', c: 0.05 }); b.on(0.54, 0.09, 0.32, 9.75, 0.99, -5.2, C.gold);
    b.spot('dish', 9.75, 1.16, -5);
    b.box(0.36, 0.09, 0.02, 9, 1.5, -5.86, 0xffffff, { f: 'gloss' }); b.box(0.2, 0.06, 0.04, 8.72, 1.5, -5.85, C.dark); b.box(1.1, 0.04, 0.04, 8.85, 1.42, -5.9, C.dark);
    b.spot('knife', 9, 1.55, -5.7);
    shelf(b, 8, 1.95, -5.75, 2.6, 2, 0.5, C.wood);
    b.cyl(0.12, 0.12, 0.28, 7.1, 1.98, -5.6, C.steel, { f: 'metal' }); b.cyl(0.123, 0.123, 0.17, 7.1, 2.03, -5.6, C.teal);
    b.spot('tin', 7.1, 2.15, -5.4);
    // The toaster, large enough to see its wires glow.
    b.at(8.1, 0.98, -5, () => {
      b.on(0.95, 0.62, 0.42, 0, 0, 0, C.red, { f: 'gloss', c: 0.1 }); b.box(0.6, 0.38, 0.02, 0, 0.32, 0.215, 0x1c1118, { c: 0 });
      b.when('toast', 'broken', () => { for (let i = 0; i < 5; i++) b.box(0.5, 0.018, 0.02, 0, 0.18 + i * 0.07, 0.23, 0x5c4a50, { c: 0, rz: i === 2 ? 0.18 : 0 }); b.box(0.36, 0.25, 0.09, -0.1, 0.68, 0, 0xf6e6c0, { c: 0.03 }); });
      b.when('toast', 'fixed', () => { for (let i = 0; i < 5; i++) b.box(0.52, 0.026, 0.02, 0, 0.18 + i * 0.07, 0.23, 0xff7a20, { c: 0, f: 'glow', glow: 2.6 }); b.box(0.36, 0.3, 0.09, -0.1, 0.72, 0, 0xc98a4a, { c: 0.03 }); b.halo(0, 0.35, 0.5, 0xff8a30, 1.7); });
      b.machine('toast', 0, 0.98, 0.2);
    });
    person(b, 7.35, 0, -3.8, { top: C.white, legs: C.plum, hat: C.white, ry: Math.PI * 0.85, pose: 'reach' });
    // The counter, with a till.
    b.on(3.1, 1.05, 0.7, 5, 0, -3.2, C.wood); b.box(3.3, 0.08, 0.86, 5, 1.08, -3.2, C.cream);
    for (let i = 0; i < 6; i++) b.box(0.42, 0.8, 0.03, 3.72 + i * 0.51, 0.53, -2.84, 0xc98650);
    b.on(0.46, 0.2, 0.4, 5.9, 1.12, -3.2, C.dark); b.box(0.42, 0.26, 0.05, 5.9, 1.45, -3.3, C.dark, { rx: -0.3 }); b.box(0.3, 0.015, 0.15, 5.9, 1.34, -2.98, 0x8fd08a, { c: 0 }); b.box(0.06, 0.02, 0.1, 5.9, 1.345, -2.96, 0xff5a6a, { c: 0, f: 'glow', glow: 1.3 });
    b.spot('note', 5.9, 1.42, -2.8);
    b.on(0.2, 0.02, 0.28, 5.2, 1.12, -3.05, C.white); b.cyl(0.013, 0.013, 0.24, 5.32, 1.13, -3.02, C.gold, { rz: 1.3, n: 6 });
    b.spot('pencil', 5.2, 1.25, -2.9);
    b.lathe([[0, 0.02], [0.12, 0], [0.26, 0.13], [0.24, 0.13], [0.1, 0.04]], 4.2, 1.12, -3.15, C.sea, { n: 16 }); for (let i = 0; i < 4; i++) b.tube([[4.05 + i * 0.07, 1.27, -3.25], [4.13 + i * 0.07, 1.39 + i * 0.015, -3.1], [4.28 + i * 0.05, 1.31, -2.97]], 0.042, 0xffd23d, { n: 6 });
    b.spot('fruit', 4.2, 1.42, -2.95);
    b.on(0.17, 0.07, 0.11, 4.62, 1.12, -3, C.red); b.box(0.17, 0.05, 0.012, 4.62, 1.155, -2.94, 0x6a3030, { c: 0 });
    b.spot('matches', 4.65, 1.25, -2.85);
    b.on(0.6, 0.6, 0.45, 3.55, 1.12, -3.3, C.steel, { f: 'metal' }); b.cyl(0.05, 0.05, 0.18, 3.55, 1.72, -3.3, C.dark); b.cyl(0.05, 0.04, 0.08, 3.55, 1.12, -3.02, C.white, { n: 10 });
    person(b, 5, 0, -4.1, { top: C.teal, coat: false });
    // Tables.
    for (const [x, z] of [[1.4, -1.9], [2.8, -4.3]]) { b.cyl(0.42, 0.42, 0.05, x, 0.74, z, C.cream, { n: 20 }); b.cyl(0.04, 0.04, 0.72, x, 0.02, z, C.dark); b.cyl(0.25, 0.25, 0.03, x, 0, z, C.dark); }
    for (const [i, c] of [C.red, 0x4a90d0, 0x5fb06a].entries()) { b.cyl(0.055, 0.055, 0.2, 1.24 + i * 0.16, 0.79, -1.8 - (i % 2) * 0.12, c, { f: 'metal', n: 14 }); b.cyl(0.045, 0.045, 0.01, 1.24 + i * 0.16, 0.99, -1.8 - (i % 2) * 0.12, C.steel, { f: 'metal', n: 12 }); }
    b.spot('cans', 1.4, 1.05, -1.7);
    chair(b, 0.65, -2, C.teal, Math.PI / 2); person(b, 0.75, 0, -2, { pose: 'sit', top: C.gold, ry: Math.PI / 2 });
    chair(b, 3.5, -4.3, C.teal, -Math.PI / 2); person(b, 3.4, 0, -4.3, { pose: 'sit', top: C.blue, ry: -Math.PI / 2 });
    pane(b, 1.6, 1.75, 1.8, 1.4);
    // Neon in the window: a cup with steam.
    b.at(3.6, 2.15, -5.75, () => { b.tube([[-0.32, 0.18, 0], [-0.26, -0.2, 0], [0.2, -0.2, 0], [0.28, 0.18, 0], [-0.32, 0.18, 0]], 0.028, 0xff4a2a, { f: 'glow', glow: 2.8, smooth: false, n: 16 }); b.ring(0.13, 0.024, 0.34, 0.02, 0, 0xff4a2a, { f: 'glow', glow: 2.8, arc: 3.2, rz: -1.5 }); for (const s of [-0.14, 0.08]) b.tube([[s, 0.3, 0], [s + 0.08, 0.42, 0], [s, 0.54, 0], [s + 0.08, 0.66, 0]], 0.022, 0xff7a4a, { f: 'glow', glow: 2.4 }); b.halo(0, 0.1, 0.2, 0xff5a30, 2.2); });
    b.spot('sign', 3.6, 2.15, -5.5);
    plant(b, 6.9, 0, -1.2, 0.8, C.gold);
  });
  b.problemRooms.set('toast', cafe);

  // ---- ground floor: a garage ----
  room(b, { x: 12.1, y: F[0], w: 9.7, h: H, wall: 0x9fb4c4, lower: 0x5d7488, floor: 'plain', f1: 0xa8a09c, light: COOL }, () => {
    // A car up on a lift, so its underside shows.
    b.at(3.9, 1.0, -3.2, () => {
      b.slab([[-2.1, 0.1], [2.1, 0.1], [2.15, 0.5], [1.9, 0.72], [1.15, 0.8], [0.6, 1.3], [-0.95, 1.32], [-1.5, 0.82], [-2.1, 0.72]], 1.5, 0, 0.1, -0.75, C.teal, { f: 'gloss', c: 0.07 });
      b.slab([[0.98, 0.84], [0.52, 1.22], [-0.12, 1.22], [-0.12, 0.84]], 1.56, 0, 0.1, -0.74, 0xbfe0ea, { c: 0.01, f: 'gloss' }); b.slab([[-0.22, 0.84], [-0.22, 1.22], [-0.88, 1.24], [-1.28, 0.84]], 1.56, 0, 0.1, -0.74, 0xbfe0ea, { c: 0.01, f: 'gloss' });
      for (const x of [-1.32, 1.32]) for (const z of [-0.72, 0.8]) wheel(b, x, 0.14, z, 0.38);
      b.ball(0.13, 2.1, 0.62, 0.62, 0xe8f4ff, { f: 'glow', glow: 2.4 }); b.halo(2.25, 0.62, 0.8, 0xcfe6ff, 1.6);
      b.spot('headlight', 2.15, 0.62, 0.9);
      b.spot('tyre', 1.32, 0.14, 1.05);
      b.tube([[0.6, 0.06, 0.5], [-0.3, 0, 0.5], [-1, 0.02, 0.5], [-2.35, 0.08, 0.5]], 0.05, C.steel, { f: 'metal' });
      b.cyl(0.14, 0.14, 0.62, -0.05, -0.31, 0.5, 0xc9d2dc, { f: 'metal', rz: Math.PI / 2 });
      b.spot('exhaust', -0.05, 0, 0.75); b.spot('exhaust2', -2.15, 0.07, 0.6);
    });
    for (const x of [2.3, 5.5]) { b.on(0.26, 2.5, 0.3, x, 0, -4.4, C.gold); b.box(0.2, 0.14, 1.9, x, 0.98, -3.4, C.gold); }
    b.on(3.6, 0.04, 1.2, 3.9, 0, -3.3, 0x8a8488);
    person(b, 3.1, 0, -1.35, { top: C.navy, legs: C.navy, hat: C.red, ry: Math.PI * 0.9, pose: 'reach' });
    table(b, 7.9, -4.9, 3, 0.9, 0.92, C.wood);
    b.box(3, 1.35, 0.06, 7.9, 1.95, -5.92, 0x8a6a4a);
    for (const [i, l] of [0.5, 0.62, 0.42, 0.55].entries()) { const x = 6.75 + i * 0.3; b.box(0.06, l, 0.03, x, 2.05, -5.85, C.steel, { f: 'metal' }); b.ring(0.07, 0.028, x, 2.05 + l / 2 + 0.04, -5.85, C.steel, { f: 'metal', n: 12, arc: 4.7, rz: 2.4 }); }
    b.spot('spanner', 7.05, 2.45, -5.6);
    b.at(8.45, 0.92, -4.75, () => { b.box(0.38, 0.17, 0.15, 0, 0.32, 0, C.gold); b.box(0.12, 0.27, 0.13, -0.1, 0.14, 0, C.dark); b.cyl(0.045, 0.06, 0.1, 0.25, 0.27, 0, C.dark, { rz: Math.PI / 2 }); b.cyl(0.012, 0.018, 0.24, 0.4, 0.2, 0, C.steel, { f: 'metal', rz: Math.PI / 2 }); });
    b.spot('drill', 8.9, 1.27, -4.55);
    b.at(7.45, 0.92, -4.75, () => { b.cyl(0.075, 0.075, 0.44, 0, -0.12, 0, C.teal, { rz: Math.PI / 2 }); b.cyl(0.15, 0.15, 0.03, 0.28, 0.08, 0, C.steel, { f: 'metal', rz: 1.4 }); b.box(0.18, 0.05, 0.18, 0.2, 0.2, 0, C.dark); });
    b.spot('grinder', 7.4, 1.18, -4.55);
    b.at(6.75, 0.92, -4.6, () => { b.cyl(0.05, 0.05, 0.2, 0, 0.1, 0, C.white, { n: 10 }); b.cyl(0.07, 0.07, 0.07, 0, 0.05, 0, C.steel, { f: 'metal', n: 6 }); b.cyl(0.03, 0.03, 0.07, 0, -0.01, 0, C.brass, { f: 'metal', n: 10 }); b.cyl(0.02, 0.02, 0.1, 0, 0.3, 0, C.steel, { f: 'metal', n: 8 }); });
    b.spot('plug', 6.75, 1.3, -4.4);
    b.on(0.6, 0.42, 0.36, 7.2, 0, -3.8, C.dark); b.box(0.5, 0.16, 0.02, 7.2, 0.2, -3.61, C.gold, { c: 0 }); for (const s of [-0.2, 0.2]) b.cyl(0.04, 0.04, 0.09, 7.2 + s, 0.42, -3.75, s < 0 ? C.red : C.steel, { n: 10 });
    b.spot('carbattery', 7.2, 0.3, -3.45);
    b.cyl(0.24, 0.17, 0.4, 8.7, 0, -2.5, 0xc4ced6, { f: 'metal', n: 18, open: true }); b.cyl(0.17, 0.17, 0.02, 8.7, 0.02, -2.5, 0x9aa8b2, { f: 'metal' }); b.ring(0.24, 0.018, 8.7, 0.4, -2.5, C.steel, { rx: Math.PI / 2, f: 'metal' }); b.tube([[8.47, 0.4, -2.5], [8.55, 0.62, -2.5], [8.7, 0.68, -2.5], [8.86, 0.62, -2.5], [8.93, 0.4, -2.5]], 0.012, C.steel, { f: 'metal' });
    b.spot('bucket', 8.7, 0.3, -2.2);
    for (let i = 0; i < 3; i++) b.ring(0.34, 0.13, 0.9, 0.14 + i * 0.27, -4.8, 0x26222c, { rx: Math.PI / 2, n: 22 });
  });

  // ---- first floor ----
  room(b, { x: 0.8, y: F[1], w: 11, h: H, wall: 0x7fa99b, lower: 0x4d7d72, floor: 'boards', f1: 0xb87848, f2: 0xa66a3e, lamps: [2.6, 8.2] }, () => {
    pane(b, 2, 2.1, 1.9, 1.6); b.spot('window', 2, 2.3, -5.75);
    for (const s of [-1, 1]) b.box(0.4, 2.2, 0.1, 2 + s * 1.3, 2, -5.75, C.red, { c: 0.05 });
    b.on(3, 0.42, 1, 5.3, 0.1, -4.6, C.red, { c: 0.1 }); b.box(3, 0.72, 0.3, 5.3, 0.82, -5.05, C.red, { c: 0.1 }); for (const s of [-1, 1]) { b.on(0.32, 0.72, 1.05, 5.3 + s * 1.45, 0.05, -4.6, 0xc94428, { c: 0.1 }); b.box(0.5, 0.42, 0.18, 5.3 + s * 0.95, 0.76, -4.75, C.gold, { c: 0.07, rx: -0.25 }); }
    b.spot('sofa', 5.8, 0.65, -4);
    person(b, 5.2, 0.05, -4.45, { pose: 'sit', top: C.sea, legs: C.plum });
    b.cyl(1.7, 1.7, 0.02, 5.3, 0.005, -2.9, 0xe8c98f, { n: 32 }); b.cyl(1.3, 1.3, 0.025, 5.3, 0.006, -2.9, 0xc97a5a, { n: 32 });
    b.cyl(0.5, 0.5, 0.05, 5.3, 0.42, -2.9, C.oak, { n: 24 }); for (let i = 0; i < 3; i++) b.cyl(0.03, 0.03, 0.42, 5.3 + Math.cos(i * 2.1) * 0.35, 0, -2.9 + Math.sin(i * 2.1) * 0.35, C.dark, { n: 6 });
    b.box(0.22, 0.05, 0.07, 5.3, 0.51, -2.8, C.pink); for (const s of [-1, 1]) b.ring(0.055, 0.014, 5.3 + s * 0.07, 0.51, -2.74, 0xff9ab0, { n: 14 });
    b.spot('shades', 5.3, 0.62, -2.6);
    b.cyl(0.13, 0.13, 0.05, 5.3, H - 0.06, -1.7, C.white, { n: 18 }); b.ball(0.02, 5.3, H - 0.08, -1.6, 0xff3a2a, { f: 'glow', glow: 3, n: 6 }); b.spot('alarm', 5.3, H - 0.2, -1.5);
    b.cyl(0.03, 0.03, 1.5, 7.35, 0, -5.2, C.dark, { n: 8 }); b.cyl(0.18, 0.2, 0.04, 7.35, 0, -5.2, C.dark); b.cyl(0.18, 0.34, 0.36, 7.35, 1.4, -5.2, 0xffe2a8, { f: 'glow', glow: 1.6 }); b.halo(7.35, 1.55, -5, WARM, 2.6);
    b.spot('lamp', 7.35, 1.6, -4.8);
    cupboard(b, 9.3, -5.3, 2.4, 0.8, 0.7, C.oak);
    b.at(9.3, 0.8, -5.2, () => { b.on(0.4, 0.66, 0.36, -0.75, 0, 0, C.dark); b.cyl(0.14, 0.14, 0.03, -0.75, 0.22, 0.19, 0xc9c0b4, { rx: Math.PI / 2 }); b.cyl(0.06, 0.06, 0.05, -0.75, 0.22, 0.2, C.ink, { rx: Math.PI / 2 }); b.cyl(0.07, 0.07, 0.03, -0.75, 0.5, 0.19, 0xc9c0b4, { rx: Math.PI / 2 }); });
    b.spot('speaker', 8.55, 1.15, -4.9);
    b.lathe([[0, 0], [0.11, 0], [0.17, 0.18], [0.08, 0.38], [0.11, 0.46]], 9.5, 0.8, -5.2, 0xd8203a, { f: 'glass', n: 18 }); b.lathe([[0, 0], [0.1, 0], [0.155, 0.18], [0.07, 0.38]], 9.5, 0.8, -5.2, 0xc21a34, { f: 'gloss', n: 18 }); for (let i = 0; i < 3; i++) { b.tube([[9.5, 1.2, -5.2], [9.42 + i * 0.08, 1.55, -5.2], [9.35 + i * 0.16, 1.7, -5.15]], 0.01, C.green, { n: 5 }); b.ball(0.075, 9.35 + i * 0.16, 1.74, -5.15, [C.gold, C.cream, C.pink][i], { n: 8 }); }
    b.spot('vase', 9.5, 1.05, -4.95);
    b.box(0.24, 1.05, 0.08, 8, 2.05, -5.9, C.wood); b.cyl(0.13, 0.13, 0.05, 8, 2.35, -5.85, C.cream, { rx: Math.PI / 2, n: 20 }); b.cyl(0.015, 0.015, 0.6, 8, 1.6, -5.84, 0xdfe6ee, { f: 'metal', n: 8 }); b.ball(0.045, 8, 1.6, -5.84, 0xdfe6ee, { f: 'metal' });
    b.spot('barometer', 8, 2, -5.6);
    b.box(1.2, 0.8, 0.05, 5.3, 2.35, -5.92, C.cream); b.box(1.06, 0.66, 0.03, 5.3, 2.35, -5.89, 0x4a7ab0, { c: 0 }); b.box(1.06, 0.24, 0.03, 5.3, 2.14, -5.88, C.leaf, { c: 0 }); b.ball(0.1, 5.55, 2.5, -5.9, C.gold);
    plant(b, 0.75, 0, -1.6, 1.3, C.gold);
  });
  room(b, { x: 12.1, y: F[1], w: 9.7, h: H, wall: 0xd9a55a, lower: 0x8a5a3c, floor: 'boards', f1: 0x9a6040, f2: 0x8a5438 }, () => {
    shelf(b, 1.5, 0.35, -5.75, 2.3, 6, 0.5, C.wood); shelf(b, 8.4, 1.6, -5.75, 2, 3, 0.5, C.wood);
    pane(b, 4.9, 2.2, 1.7, 1.5);
    table(b, 5, -4.2, 2.5, 1, 0.8, C.wood);
    b.on(0.5, 0.02, 0.36, 4.7, 0.8, -4.1, C.white); b.at(5.15, 0.86, -4, () => { b.cyl(0.022, 0.022, 0.24, 0, 0, 0, C.ink, { rz: 1.25, n: 10 }); b.cyl(0.004, 0.02, 0.06, -0.17, 0.03, 0, C.gold, { f: 'metal', rz: 1.25, n: 8 }); });
    b.spot('pen', 5.05, 1.02, -3.8);
    b.at(5.8, 0.8, -4.2, () => { b.on(0.36, 0.22, 0.15, 0, 0, 0, C.dark, { c: 0.04 }); b.cyl(0.09, 0.09, 0.15, -0.02, 0.03, 0.12, C.ink, { rx: Math.PI / 2 }); b.cyl(0.07, 0.07, 0.02, -0.02, 0.1, 0.21, 0x7fa8d8, { rx: Math.PI / 2, f: 'gloss' }); b.on(0.12, 0.06, 0.1, 0, 0.22, 0, C.dark); });
    b.spot('camera', 5.8, 1.05, -3.9);
    b.cyl(0.03, 0.03, 0.42, 4.1, 0.8, -4.4, C.brass, { f: 'metal', n: 8 }); b.cyl(0.1, 0.2, 0.16, 4.1, 1.18, -4.35, C.green); b.halo(4.1, 1.15, -4.1, WARM, 1.6);
    chair(b, 5, -3, C.red, Math.PI); person(b, 5, 0, -2.95, { pose: 'sit', top: C.plum, legs: C.dark, ry: Math.PI });
    b.on(1.15, 1.35, 0.9, 7.9, 0, -4.9, 0x4c5a68, { f: 'metal', c: 0.06 }); b.box(0.92, 1.1, 0.05, 7.9, 0.68, -4.43, 0x5c6c7c, { f: 'metal' }); b.cyl(0.13, 0.13, 0.06, 7.75, 0.75, -4.4, C.steel, { f: 'metal', rx: Math.PI / 2, n: 20 }); b.box(0.3, 0.04, 0.05, 8.12, 0.75, -4.36, C.brass, { f: 'metal' });
    b.spot('safe', 7.9, 1, -4.2);
    b.ball(0.3, 2.95, 1.45, -4.9, 0x3f86c0, { f: 'gloss', n: 20 }); b.cyl(0.03, 0.2, 1.1, 2.95, 0, -4.9, C.wood); b.ring(0.35, 0.018, 2.95, 1.45, -4.9, C.brass, { f: 'metal', ry: 0.6 }); for (let i = 0; i < 4; i++) b.ball(0.12, 2.95 + Math.cos(i * 1.9) * 0.2, 1.45 + Math.sin(i * 2.7) * 0.16, -4.9 + 0.16, C.leaf, { n: 8, sy: 0.8 });
    plant(b, 9.1, 0, -2.2, 1.1);
  });

  // ---- top floor ----
  room(b, { x: 2.6, y: F[2], w: 7.6, h: H, wall: 0xa8d4cc, lower: 0xf0ece0, floor: 'tiles', f1: 0xe8efe8, f2: 0x7cb8ac, light: WHITE }, () => {
    b.at(5.7, 0, -4.4, () => { b.lathe([[0, 0.12], [0.5, 0.12], [0.72, 0.5], [0.76, 0.62], [0.68, 0.62], [0.6, 0.4], [0, 0.3]], 0, 0, 0, C.white, { f: 'gloss', n: 28 }); b.cyl(0.64, 0.64, 0.02, 0, 0.52, 0, 0xbfe6ec, { f: 'gloss', n: 26 }); for (let i = 0; i < 14; i++) b.ball(0.07 + (i % 4) * 0.03, Math.cos(i * 2.4) * 0.45 * Math.sqrt(i / 14), 0.56, Math.sin(i * 2.4) * 0.45 * Math.sqrt(i / 14), 0xffffff, { f: 'gloss', n: 8 }); for (const s of [-0.3, 0.3]) b.ball(0.07, s, 0.07, 0.35, C.brass, { f: 'metal' }); });
    cupboard(b, 2.3, -5.4, 2, 0.8, 0.7, 0x5f9c98); b.box(2.1, 0.07, 0.8, 2.3, 0.84, -5.4, C.white, { f: 'gloss' });
    b.lathe([[0, 0.02], [0.24, 0.03], [0.34, 0.15], [0.3, 0.15], [0.2, 0.06]], 2.3, 0.87, -5.35, C.white, { f: 'gloss' });
    b.tube([[2.3, 0.88, -5.72], [2.3, 1.3, -5.72], [2.3, 1.36, -5.5], [2.3, 1.24, -5.38]], 0.032, 0xe8eef4, { f: 'metal' }); for (const s of [-0.16, 0.16]) { b.cyl(0.03, 0.04, 0.14, 2.3 + s, 0.88, -5.68, 0xe8eef4, { f: 'metal' }); b.box(0.12, 0.025, 0.025, 2.3 + s, 1.03, -5.68, 0xe8eef4, { f: 'metal' }); }
    b.cyl(0.018, 0.022, 0.32, 2.3, 0.92, -5.38, 0xa8e4f4, { f: 'glass', n: 8 });
    b.spot('chrome', 2.1, 1.38, -5.55); b.spot('tap', 2.3, 1.02, -5.15);
    b.cyl(0.05, 0.04, 0.12, 1.65, 0.88, -5.3, C.red); b.cyl(0.013, 0.013, 0.22, 1.66, 0.95, -5.3, C.gold, { rz: 0.25, n: 6 }); b.box(0.3, 0.05, 0.08, 1.5, 0.91, -5.05, C.white, { ry: 0.3 }); b.box(0.1, 0.055, 0.085, 1.5, 0.91, -5.05, C.red, { ry: 0.3 });
    b.spot('toothpaste', 1.5, 1.05, -4.95);
    b.cyl(0.52, 0.52, 0.04, 2.3, 2.02, -5.92, 0xbfd8e4, { rx: Math.PI / 2, f: 'gloss', n: 28 }); b.ring(0.53, 0.04, 2.3, 2.04, -5.9, C.brass, { f: 'metal', n: 32 });
    b.box(0.9, 0.05, 0.3, 3.9, 1.55, -5.78, C.oak); bottle(b, 3.75, 1.58, -5.75, 0.36, 0xff7fa8, C.white); bottle(b, 4.05, 1.58, -5.75, 0.28, C.gold, C.cream);
    b.spot('antacid', 3.75, 1.8, -5.55);
    b.box(0.06, 0.06, 0.5, 6.9, 1.5, -5.6, C.brass, { f: 'metal' }); b.box(0.05, 0.9, 0.44, 6.9, 1.1, -5.6, C.gold);
    person(b, 4.3, 0, -3, { top: C.pink, legs: C.sea, ry: -2.2 });
  });
  room(b, { x: 10.5, y: F[2], w: 8.8, h: H, wall: 0x34477f, lower: 0x26346a, floor: 'boards', f1: 0x9a6a50, f2: 0x8a5c46, lamps: [6.6], power: 0.95 }, () => {
    // A bedroom, kept dim so the stars show.
    b.on(2.5, 0.45, 1.5, 2.2, 0.08, -4.7, C.wood); b.box(2.4, 0.26, 1.4, 2.2, 0.62, -4.7, C.cream, { c: 0.08 }); b.box(1.6, 0.16, 1.5, 2.6, 0.77, -4.68, C.teal, { c: 0.07 }); b.box(0.5, 0.18, 1, 1.3, 0.82, -4.7, C.white, { c: 0.08 }); b.on(0.12, 1.3, 1.6, 0.92, 0, -4.7, C.wood);
    person(b, 2, 0.68, -4.7, { pose: 'lie', skin: 0xa86b43 });
    for (let i = 0; i < 17; i++) { const x = 0.7 + ((i * 1.93) % 4.6), y = 1.75 + ((i * 0.77) % 1.6), r = 0.07 + (i % 3) * 0.035; for (const k of [0, 1]) b.cyl(r, r, 0.02, x, y, -5.93, 0xa8ffb0, { f: 'glow', glow: 1.7, n: 3, rx: Math.PI / 2, ry: k * Math.PI }); }
    b.ring(0.3, 0.07, 4.9, 2.9, -5.92, 0xc8ffb8, { f: 'glow', glow: 1.5, arc: 3.9, rz: 0.9 });
    b.halo(2.8, 2.5, -5.6, 0x9affa8, 4); b.spot('stars', 2.8, 2.5, -5.6);
    cupboard(b, 6.6, -5.3, 2.2, 0.7, 0.75, C.oak);
    b.at(6.6, 0.7, -5.25, () => { b.on(1.05, 0.82, 0.6, 0, 0.05, 0, C.wood, { c: 0.06 }); b.box(0.68, 0.56, 0.04, -0.12, 0.47, 0.3, 0x9ab8c0, { c: 0.02, f: 'glow', glow: 0.6 }); b.box(0.68, 0.18, 0.02, -0.12, 0.32, 0.325, 0xff5040, { c: 0, f: 'glow', glow: 1.3 }); b.ball(0.12, 0, 0.55, 0.3, 0xff6a50, { f: 'glow', glow: 1.4, n: 12, sy: 0.9 }); for (const y of [0.62, 0.42]) b.cyl(0.045, 0.045, 0.04, 0.38, y, 0.31, C.brass, { rx: Math.PI / 2, f: 'metal' }); for (const s of [-1, 1]) b.cyl(0.008, 0.008, 0.62, s * 0.16, 0.85, 0, C.steel, { rz: -s * 0.5, n: 5 }); });
    b.spot('oldtv', 6.5, 1.25, -4.8);
    person(b, 7.8, 0, -2.4, { s: 0.68, top: C.gold, legs: C.red, ry: -1.9 });
    b.ball(0.2, 6.9, 0.2, -2, C.red, { n: 14 }); crate(b, 4.6, 0, -5.4, 0.6, C.teal);
    pane(b, 8, 2.4, 1, 1.2);
  });

  // ---- the cellar ----
  cellar(b, { x: 2.6, y: -4.3, w: 7.4, h: 3.4, d: 5, wall: 0x8b7a86, floor: 'plain', f1: 0x8a7f80, lamps: [3.7], power: 1.25 }, FACE, () => {
    for (let i = 0; i < 3; i++) { b.cyl(0.46, 0.46, 1.1, 1.1 + i * 1.02, 0.02, -4.2, C.wood, { rx: Math.PI / 2, n: 20 }); for (const z of [-3.75, -4.1]) b.ring(0.47, 0.025, 1.1 + i * 1.02, 0.56, z, C.dark, { n: 22, f: 'metal' }); }
    shelf(b, 6.1, 0.6, -4.75, 2, 4, 0.55, C.wood);
    b.cyl(0.45, 0.45, 1.6, 4.55, 0.2, -4.2, C.cream, { n: 22 }); b.tube([[4.55, 1.8, -4.2], [4.55, 2.6, -4.2], [3.2, 2.6, -4.5], [3.2, 3.38, -4.5]], 0.05, C.copper, { f: 'metal', smooth: false });
    table(b, 2.4, -1.9, 1, 0.6, 0.72); b.on(0.34, 0.2, 0.2, 2.4, 0.72, -1.9, C.white, { c: 0.04 }); b.box(0.2, 0.09, 0.02, 2.4, 0.84, -1.79, 0x9affa0, { f: 'glow', glow: 1.5, c: 0 });
    b.spot('radon', 2.4, 0.98, -1.7);
    b.box(0.9, 0.1, 1.9, 0.7, 0.9, -1.6, C.wood, { rx: 0 }); crate(b, 5.2, 0, -1.6, 0.8); crate(b, 6, 0, -1.9, 0.62, C.sea); crate(b, 5.4, 0.64, -1.6, 0.5, C.gold);
  });

  // ---- on the roof ----
  b.box(8.4, 0.36, 6.5, 6.4, 12.35, -3, 0xf2e4c8, { c: 0.05 }); b.box(9.4, 0.36, 6.5, 14.9, 12.35, -3, 0xf2e4c8, { c: 0.05 });
  vent(b, 5, 12.5, -3.6); b.on(1, 1.7, 0.9, 16.8, 12.5, -4, C.brick); for (const s of [-0.22, 0.22]) b.cyl(0.13, 0.16, 0.4, 16.8 + s, 14.2, -4, C.dark);
  b.cyl(0.9, 0.9, 1.5, 11.6, 13.5, -3.6, C.wood, { n: 20 }); b.cyl(0, 1.02, 0.6, 11.6, 15, -3.6, C.red, { n: 20 }); for (const s of [-0.6, 0.6]) for (const z of [-4.1, -3.1]) b.on(0.1, 1, 0.1, 11.6 + s, 12.5, z, C.dark);
  // Shop front: an awning and a name board.
  for (let i = 0; i < 12; i++) b.box(0.92, 0.07, 0.62, 1.24 + i * 0.92, 4.02, 0.36, i % 2 ? C.cream : C.red, { rx: 0.42, c: 0.01 });
  b.box(4.4, 0.62, 0.12, 17, 4.06, 0.22, C.ink); b.sign('Garage', 17, 4.06, 0.29, 3.8, 0.5);

  // ---- outside: the petrol station ----
  streetLamp(b, 22.7, 2.4); streetLamp(b, 33, 2.4);
  b.box(8.4, 0.42, 4.6, 28.2, 5.1, -1.2, C.cream, { c: 0.08 }); b.box(8.5, 0.2, 4.7, 28.2, 5.1, -1.2, C.red); b.sign('Fuel', 28.2, 5.1, 1.2, 2, 0.34, '#ffffff');
  for (const x of [24.8, 31.6]) b.on(0.28, 4.9, 0.28, x, 0, -2.6, C.white);
  for (const x of [26.3, 28.2, 30.1]) { b.box(1, 0.04, 0.5, x, 4.87, 0, WHITE, { f: 'glow', glow: 2.2, c: 0 }); b.halo(x, 4.7, 0.4, WHITE, 2.6); }
  b.on(1.7, 0.16, 1, 25.6, 0, 1.2, C.stone); b.on(0.9, 1.75, 0.6, 25.6, 0.16, 1.2, C.red, { c: 0.08 }); b.box(0.66, 0.4, 0.03, 25.6, 1.5, 1.52, 0xbff0d0, { f: 'glow', glow: 0.9, c: 0 }); b.box(0.92, 0.3, 0.62, 25.6, 0.85, 1.2, C.cream); b.tube([[26.05, 1.3, 1.3], [26.4, 0.9, 1.45], [26.35, 0.4, 1.4], [26.12, 0.75, 1.5]], 0.035, C.ink); b.box(0.09, 0.24, 0.12, 26.1, 1.25, 1.4, C.dark);
  b.spot('pump', 25.6, 1.25, 1.8);
  b.at(29.7, 0, -1, () => {
    b.lathe([[0, -1.95], [0.7, -1.9], [0.88, -1.7], [0.88, 1.7], [0.7, 1.9], [0, 1.95]], -0.5, 1.75, 0, C.white, { f: 'gloss', rz: Math.PI / 2, n: 26 }); b.lathe([[0.89, -0.35], [0.89, 0.35]], -0.5, 1.75, 0, C.teal, { rz: Math.PI / 2, n: 26, f: 'gloss' });
    b.box(5.6, 0.16, 1.1, 0.4, 0.72, 0, C.dark); b.on(1.35, 1.65, 1.7, 2.4, 0.62, 0, C.teal, { f: 'gloss', c: 0.14 }); b.box(0.06, 0.62, 1.3, 3.06, 1.75, 0, 0xbfe0ea, { f: 'gloss' }); b.box(0.7, 0.6, 1.74, 2.55, 1.72, 0, 0xbfe0ea, { f: 'gloss' });
    for (const x of [-1.8, -0.9, 2.45]) for (const z of [-0.75, 0.8]) wheel(b, x, 0.44, z, 0.42);
    b.ball(0.1, 3.1, 0.95, 0.6, 0xfff0c0, { f: 'glow', glow: 2.6 }); b.spot('petrol', -0.5, 1.9, 1);
  });
  // A bicycle leaning on the iron railing.
  b.at(23.3, 0, 3.3, () => {
    for (let i = 0; i < 9; i++) { const x = -1.2 + i * 0.4; b.cyl(0.022, 0.022, 1, x, 0.02, -0.4, 0x3a2f38, { n: 6 }); b.crystal(0.035, 0.12, x, 1.02, -0.4, 0x3a2f38, { n: 4 }); } for (const y of [0.2, 0.92]) b.box(3.4, 0.045, 0.045, 0.4, y, -0.4, 0x3a2f38);
    b.spot('railing', 1.6, 0.8, -0.3);
    for (const s of [-0.52, 0.52]) { b.ring(0.33, 0.025, s, 0.36, 0, C.ink, { n: 28 }); b.ring(0.31, 0.01, s, 0.36, 0, C.steel, { n: 28, f: 'metal' }); for (let k = 0; k < 4; k++) b.box(0.62, 0.006, 0.006, s, 0.36, 0, C.steel, { rz: k * 0.785, c: 0 }); }
    b.tube([[-0.52, 0.36, 0], [-0.05, 0.34, 0], [-0.2, 0.86, 0], [-0.52, 0.36, 0]], 0.026, C.sky, { smooth: false, f: 'metal' }); b.tube([[-0.16, 0.76, 0], [0.37, 0.8, 0], [-0.05, 0.34, 0]], 0.026, C.sky, { smooth: false, f: 'metal' }); b.tube([[0.52, 0.36, 0], [0.35, 0.95, 0], [0.45, 1, 0.12]], 0.022, C.sky, { smooth: false, f: 'metal' }); b.box(0.26, 0.05, 0.1, -0.22, 0.91, 0, C.ink); b.tube([[0.45, 1, 0.16], [0.35, 0.98, 0], [0.45, 1, -0.16]], 0.018, C.ink); b.cyl(0.07, 0.07, 0.02, -0.05, 0.33, 0.03, C.dark, { rx: Math.PI / 2 });
    b.spot('bike', 0.05, 0.72, 0.1);
  });
  b.on(0.75, 1.15, 0.45, 22.9, 0, -0.9, C.green); b.box(0.6, 0.95, 0.02, 22.9, 0.62, -0.67, 0x2c4a30, { c: 0 }); for (const [i, c] of [C.red, C.gold, C.blue, C.copper].entries()) b.tube([[22.68 + i * 0.14, 1.05, -0.64], [22.72 + i * 0.12, 0.7, -0.6], [22.66 + i * 0.15, 0.2, -0.64]], 0.02, c, { f: c === C.copper ? 'metal' : 'gloss' });
  b.spot('wires', 22.9, 0.75, -0.5);
  tree(b, 34, 0.4, 1.1); person(b, 27.3, 0, 2.6, { top: C.gold, ry: -0.7 });

  // ---- underground ----
  deposit(b, 17.5, -6.4, 3.8, 1.5, 0x9fd08a, () => {
    for (let i = 0; i < 26; i++) b.rock(0.3 + (i % 4) * 0.08, -2.7 + (i % 13) * 0.45, -0.55 + Math.floor(i / 13) * 0.65, (i % 3) * 0.14, [0x7fc078, 0x5fa868, 0xa8d890, 0x8a7a50][i % 4], i, { rough: 1 });
    b.halo(0, 0, 1, 0x9fe890, 3.6); b.spot('nickel', 0, 0, 0.9);
  });
  deposit(b, 28.6, -7.6, 4, 1.7, 0xfff0d0, () => {
    for (let i = 0; i < 20; i++) b.rock(0.42 + (i % 3) * 0.1, -2.9 + (i % 10) * 0.64, -0.5 + Math.floor(i / 10) * 0.75, -0.1, i % 3 ? 0xf0e4c8 : 0xddcaa6, i + 40, { rough: 0.5, sy: 0.7 });
    for (let i = 0; i < 7; i++) { const x = -2.4 + i * 0.8, y = -0.5 + (i % 3) * 0.5; for (let k = 0; k < 5; k++) b.ring(0.2 - k * 0.035, 0.04, x + k * 0.02, y, 0.42 + k * 0.03, 0xd9a878, { n: 16, arc: 5.4, rz: i }); }
    b.spot('limestone', 0, 0, 0.9);
  });
  deposit(b, 6, -9, 3.6, 1.5, 0xffb060, () => {
    for (let i = 0; i < 24; i++) b.rock(0.28 + (i % 4) * 0.09, -2.5 + (i % 12) * 0.46, -0.5 + Math.floor(i / 12) * 0.6, (i % 3) * 0.12, [0xe8b040, 0xd87a4a, 0x7a5ab0, 0x3f8fa8][i % 4], i + 9, { f: 'metal', rough: 0.9 });
    b.halo(0, 0, 1, 0xffb060, 3.4); b.spot('copper', 0, 0, 0.9);
  });
  deposit(b, 15.4, -13.4, 3.4, 1.4, 0x3a3048, () => {
    for (let i = 0; i < 22; i++) b.rock(0.32 + (i % 3) * 0.1, -2.3 + (i % 11) * 0.46, -0.45 + Math.floor(i / 11) * 0.62, (i % 3) * 0.1, i % 4 ? 0x3a3444 : 0x54485c, i + 70, { f: 'metal', rough: 0.6 });
    b.spot('chromite', 0, 0, 0.9);
  });
  deposit(b, 26, -15.2, 3.8, 1.3, 0xf6f0ff, () => {
    for (let i = 0; i < 18; i++) b.rock(0.36 + (i % 3) * 0.12, -2.7 + (i % 9) * 0.68, -0.4 + Math.floor(i / 9) * 0.6, -0.1, i % 2 ? 0xf2eef4 : 0xd8d0dc, i + 90, { rough: 0.8, f: 'gloss' });
    b.tube([[-2.8, -0.4, 0.42], [-1.8, 0.1, 0.52], [-0.9, -0.15, 0.55], [0, 0.25, 0.58], [1, 0, 0.55], [1.9, 0.3, 0.48], [2.8, 0, 0.42]], 0.09, 0xffc93d, { f: 'metal', n: 40 }); for (let i = 0; i < 9; i++) b.rock(0.13 + (i % 3) * 0.05, -2.3 + i * 0.56, Math.sin(i * 1.7) * 0.25, 0.55, 0xffc93d, i, { f: 'metal' });
    b.halo(0, 0, 1.1, 0xffd060, 3.6); b.spot('gold', 0, 0.2, 0.9);
  });
}
