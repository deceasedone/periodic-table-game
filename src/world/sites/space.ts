import type { Builder } from '../builder';
import { deposit } from '../ground';
import { C, COOL, WHITE, chair, crate, monitor, pane, person, pipeRun, plant, room, shelf, table, tree, vent, vessel } from '../kit';

const Y = 0.2;

export function space(b: Builder) {
  // ---- a rocket on its pad ----
  b.on(8.6, 0.4, 5.6, 4.6, 0, -1.4, C.stone, { c: 0.08 }); b.cyl(1.7, 2, 0.8, 5.2, 0.4, -1.6, C.dark, { n: 28 });
  b.at(5.2, 1.2, -1.6, () => {
    b.lathe([[0.55, 0], [0.42, 0.5], [0.3, 0.8]], 0, 0, 0, 0x5c5660, { f: 'metal', n: 22 }); for (const s of [-0.75, 0.75]) b.lathe([[0.4, 0.05], [0.3, 0.5], [0.22, 0.8]], s, 0, 0, 0x5c5660, { f: 'metal', n: 18 });
    b.cyl(1.25, 1.25, 5.2, 0, 0.8, 0, C.white, { f: 'gloss', n: 36 }); b.cyl(1.26, 1.26, 0.5, 0, 1.3, 0, C.red, { f: 'gloss', n: 36 }); b.cyl(1.262, 1.262, 0.18, 0, 5.6, 0, C.dark, { n: 36 });
    b.cyl(1.25, 1.25, 4.3, 0, 6.15, 0, 0xe4ecf4, { f: 'gloss', n: 36 }); for (let i = 0; i < 5; i++) b.cyl(1.262, 1.262, 0.05, 0, 6.6 + i * 0.75, 0, 0xffffff, { n: 36 }); b.cyl(1.262, 1.262, 0.2, 0, 10.4, 0, C.dark, { n: 36 });
    b.lathe([[1.25, 0], [1.2, 0.9], [0.95, 1.9], [0.5, 2.8], [0.42, 2.95]], 0, 10.6, 0, C.white, { f: 'gloss', n: 36 }); b.lathe([[0.425, 0], [0.24, 0.32], [0, 0.45]], 0, 13.55, 0, 0x24222c, { f: 'gloss', n: 24 });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.5; b.at(Math.cos(a) * 1.2, 0.5, Math.sin(a) * 1.2, () => b.slab([[0, 0.3], [1, -0.3], [1, 0.4], [0, 2]], 0.08, 0, 0, -0.04, C.red, { c: 0.02 }), -a); }
    b.spot('hull', 0, 3.4, 1.4); b.spot('tank', 0, 8.3, 1.4); b.spot('nose', 0, 13.7, 0.5);
    for (let i = 0; i < 7; i++) b.ball(0.35 + (i % 3) * 0.14, 1.2 + (i % 3) * 0.24, 7 + i * 0.26 - (i % 2) * 0.5, 0.5, 0xf4faff, { f: 'glass', n: 10 });
  });
  // Gantry.
  for (const x of [1, 2.4]) for (const z of [-2.4, -0.9]) b.on(0.13, 14.8, 0.13, x, 0.4, z, C.red); for (let i = 0; i <= 9; i++) { const y = 1.6 + i * 1.5; b.box(1.6, 0.1, 1.7, 1.7, y, -1.65, i % 3 ? C.steel : C.gold); if (i < 9) { b.tube([[1, y, -0.88], [2.4, y + 1.5, -0.88]], 0.035, C.red, { n: 1, smooth: false }); b.tube([[2.4, y, -0.88], [1, y + 1.5, -0.88]], 0.035, C.red, { n: 1, smooth: false }); } } for (const y of [6.6, 11.2]) { b.box(1.8, 0.14, 0.5, 3.1, y, -1.6, C.gold); b.tube([[2.4, y + 0.5, -1.6], [3.2, y + 0.2, -1.4], [3.95, y + 0.5, -1.5]], 0.07, C.dark); } b.ball(0.12, 1.7, 15.5, -1.6, 0xff4a3a, { f: 'glow', glow: 3.5 }); b.halo(1.7, 15.5, -1.3, 0xff5a40, 2.4);
  for (const x of [8.4, 0.3]) { b.on(0.2, 1.4, 0.2, x, 0, 1.6, C.dark); b.box(0.8, 0.5, 0.2, x, 1.6, 1.55, C.dark, { rx: -0.4 }); b.box(0.66, 0.36, 0.03, x, 1.62, 1.44, WHITE, { f: 'glow', glow: 2.4, rx: -0.4, c: 0 }); b.halo(x, 1.7, 1.4, WHITE, 2.4); }

  // ---- probe assembly: one tall clean hall ----
  const probe = room(b, { x: 10.4, y: Y, w: 12.4, h: 7.7, wall: 0xb9c8e6, lower: 0x6b83bc, floor: 'tiles', f1: 0xe6ebf0, f2: 0xb4c4dc, light: COOL, lamps: [2.6, 6.4, 10.2], power: 1.6 }, () => {
    b.at(6.6, 0, -3.5, () => {
      b.cyl(0.95, 1.15, 0.5, 0, 0, 0, C.dark, { n: 26 }); b.cyl(0.45, 0.75, 0.8, 0, 0.5, 0, C.steel, { f: 'metal', n: 10 });
      b.cyl(0.95, 0.95, 1.05, 0, 1.3, 0, 0xe8b84a, { f: 'metal', n: 8 }); for (let i = 0; i < 6; i++) b.box(0.4, 0.4, 0.05, Math.sin(i * 0.785 - 1.2) * 0.93, 1.85, Math.cos(i * 0.785 - 1.2) * 0.93, i % 2 ? C.dark : 0xf4cf70, { ry: i * 0.785 - 1.2 });
      b.lathe([[0, 0], [0.7, 0.1], [1.4, 0.4], [1.95, 0.9], [2, 0.92], [1.42, 0.48], [0.7, 0.18], [0, 0.08]], 0, 2.55, 0, C.white, { f: 'gloss', n: 40, rx: 0.28 }); b.cyl(0.03, 0.03, 0.95, 0, 2.7, 0.3, C.steel, { f: 'metal', rx: 0.28 }); b.cyl(0.22, 0.12, 0.18, 0, 3.6, 0.55, C.gold, { rx: 0.28 });
      b.tube([[-0.9, 1.7, 0], [-3, 2, 0], [-4.4, 2.2, 0]], 0.045, C.steel, { f: 'metal', smooth: false }); for (let i = 0; i < 6; i++) b.box(0.03, 0.26, 0.03, -1.4 - i * 0.5, 1.82 + i * 0.07, 0, C.steel, { f: 'metal' }); b.ball(0.16, -4.4, 2.2, 0, C.gold, { f: 'metal' });
      // The power unit, on its boom: a finned can that glows once it is filled.
      b.tube([[0.9, 1.7, 0], [2, 1.85, 0.2]], 0.07, C.steel, { f: 'metal', smooth: false }); b.cyl(0.36, 0.36, 1.35, 2.75, 1.25, 0.3, 0x3a3f4c, { rz: 1.42, n: 18 }); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.box(1.25, 0.34, 0.035, 2.75, 1.93 + Math.sin(a) * 0.48, 0.3 + Math.cos(a) * 0.48, 0x5a6070, { rx: -a + Math.PI / 2, rz: 0, c: 0 }); }
      b.when('probe', 'broken', () => b.cyl(0.24, 0.24, 0.05, 3.45, 1.98, 0.35, 0x201c26, { rz: 1.42, n: 16 }));
      b.when('probe', 'fixed', () => { b.cyl(0.26, 0.26, 0.08, 3.46, 1.98, 0.35, 0xff7a30, { f: 'glow', glow: 3.4, rz: 1.42, n: 16 }); b.box(1.1, 0.05, 0.02, 2.75, 1.95, 0.8, 0xff8a40, { f: 'glow', glow: 2.4, c: 0 }); b.halo(3, 1.95, 0.9, 0xff8a40, 3.4); for (const x of [-0.4, 0.4]) b.ball(0.06, x, 2.2, 0.95, 0x7affa0, { f: 'glow', glow: 3 }); });
      b.machine('probe', 2.75, 2.4, 0.7);
    });
    // A mirror segment, coated in gold.
    b.at(1.9, 4.3, -5.4, () => { for (const [x, y] of [[0, 0], [0.92, 0.53], [0.92, -0.53], [-0.92, 0.53], [-0.92, -0.53], [0, 1.06], [0, -1.06]]) b.cyl(0.58, 0.58, 0.08, x, y, 0, 0xffc040, { f: 'metal', n: 6, rx: Math.PI / 2, ry: 0 }); b.halo(0, 0, 0.6, 0xffc850, 3.4); }); b.on(0.16, 3.1, 0.16, 1.9, 0, -5.6, C.dark); b.spot('mirror', 1.9, 4.35, -5);
    // The rover.
    b.at(1.9, 0, -2.2, () => { for (const x of [-0.75, 0, 0.75]) for (const z of [-0.5, 0.5]) { b.cyl(0.23, 0.23, 0.2, x, 0.13, z, C.dark, { rx: Math.PI / 2, n: 18 }); b.cyl(0.1, 0.1, 0.22, x, 0.13, z, C.steel, { rx: Math.PI / 2, f: 'metal' }); } b.box(1.3, 0.3, 0.7, 0, 0.72, 0, C.white); b.box(1.9, 0.05, 1.2, 0, 0.92, 0, 0x232a5c, { f: 'gloss' }); for (let i = -4; i <= 4; i++) b.box(0.015, 0.055, 1.2, i * 0.21, 0.922, 0, 0x7a8ad0, { c: 0 }); b.cyl(0.035, 0.035, 0.7, 0.5, 0.94, 0, C.white); b.box(0.42, 0.16, 0.16, 0.5, 1.7, 0, C.white); for (const s of [-0.12, 0.12]) b.cyl(0.05, 0.05, 0.05, 0.5 + s, 1.68, 0.09, C.ink, { rx: Math.PI / 2 }); b.tube([[0.65, 0.7, 0.35], [1.15, 1, 0.45], [1.45, 0.5, 0.5]], 0.035, C.steel, { f: 'metal', smooth: false }); b.cyl(0.09, 0.11, 0.16, 1.45, 0.36, 0.5, C.gold, { f: 'metal' }); b.rock(0.24, 1.5, 0.12, 0.5, C.brick, 2); b.spot('rover', -0.4, 1, 0.4); b.spot('rock', 1.45, 0.5, 0.75); });
    for (const x of [4.6, 8.3]) person(b, x, 0, -1.8, { top: C.white, legs: C.white, hair: C.white, mask: true, ry: x > 7 ? 2.6 : 0.4 + Math.PI, pose: 'reach' });
    b.at(11.3, 0, -4.5, () => { b.on(1.5, 0.8, 0.8, 0, 0, 0, C.cream); monitor(b, 0, 0.8, 0, 0.8, 0x9fd0ff, 'text'); });
    b.box(12, 0.24, 0.4, 6.2, 7, -3.5, C.gold); b.box(0.7, 0.36, 0.7, 6.6, 6.8, -3.5, C.red); b.cyl(0.02, 0.02, 2.3, 6.6, 4.4, -3.5, C.dark, { n: 6 });
    pane(b, 6.4, 5.6, 2.8, 1.5); pane(b, 10.2, 5.6, 2.2, 1.5);
  });
  b.problemRooms.set('probe', probe);

  // ---- ion engine test chamber, and the nozzle workshop above it ----
  const ion = room(b, { x: 23.1, y: Y, w: 10, h: 3.7, wall: 0x5f6fa8, lower: 0x3a4678, floor: 'plain', f1: 0x8088a4, light: COOL, lamps: [1.4, 8.6] }, () => {
    b.at(5.2, 1.75, -3.6, () => {
      b.cyl(1.32, 1.32, 4.6, 0, -2.3, 0, 0x9aa8bc, { f: 'metal', rz: Math.PI / 2, n: 34, open: true }); for (const x of [-2.3, -0.8, 0.8, 2.3]) b.ring(1.34, 0.09, x, 0, 0, C.dark, { ry: Math.PI / 2, n: 34 }); for (const x of [-1.6, 1.6]) b.on(0.4, 0.8, 1.6, x, -1.75, 0, C.dark);
      // A long window along the chamber.
      b.box(3.9, 1.35, 0.05, 0, 0, 1.31, 0x0c1024, { f: 'glow', c: 0 }); b.box(4.1, 0.1, 0.12, 0, 0.72, 1.33, C.gold); b.box(4.1, 0.1, 0.12, 0, -0.72, 1.33, C.gold); for (const s of [-2, 2]) b.box(0.1, 1.5, 0.12, s, 0, 1.33, C.gold);
      b.cyl(0.46, 0.34, 0.7, -1.4, -0.35, 1.36, C.steel, { f: 'metal', rz: Math.PI / 2 }); b.ring(0.44, 0.05, -1.04, 0, 1.38, C.copper, { f: 'metal', ry: Math.PI / 2 });
      b.when('ion', 'fixed', () => { b.cyl(0.62, 0.4, 2.8, 0.42, -1.4, 1.35, 0x3a8cff, { f: 'glow', glow: 1.2, rz: Math.PI / 2, n: 20 }); b.cyl(0.34, 0.3, 2.8, 0.42, -1.4, 1.68, 0x9ad8ff, { f: 'glow', glow: 2.6, rz: Math.PI / 2, n: 16 }); b.halo(-0.5, 0, 1.9, 0x5ab0ff, 4.6); b.halo(0.8, 0, 1.9, 0x5ab0ff, 3.4); });
      b.machine('ion', -0.9, 0.7, 1.4);
    });
    b.at(9, 0, -2.7, () => { table(b, 0, 0, 1.4, 0.7); b.at(0, 0.78, 0, () => monitor(b, 0, 0, 0, 0.75, 0x7fc8ff, 'wave')); chair(b, 0, 0.9, C.red, Math.PI); person(b, 0, 0, 0.95, { pose: 'sit', top: C.gold, ry: Math.PI }); });
    for (let i = 0; i < 2; i++) { b.cyl(0.19, 0.19, 1.3, 0.8 + i * 0.5, 0, -5.3, C.teal, { f: 'gloss' }); b.ball(0.19, 0.8 + i * 0.5, 1.3, -5.3, C.white, { f: 'gloss' }); } pipeRun(b, [[1.3, 1.6, -5.3], [1.3, 2.9, -5.3], [3, 2.9, -4.6]], 0.05, C.copper);
    person(b, 1.4, 0, -2, { coat: true, top: C.teal, ry: 1.2 });
  });
  b.problemRooms.set('ion', ion);
  const nozzle = room(b, { x: 23.1, y: 4.2, w: 10, h: 3.7, wall: 0xe0a878, lower: 0xa8573c, floor: 'plain', f1: 0xb8a898 }, () => {
    b.at(4.4, 0, -3.7, () => {
      for (const s of [-1.5, 1.5]) b.on(0.2, 3.2, 0.2, s, 0, 0, C.dark); b.box(3.3, 0.22, 0.4, 0, 3.15, 0, C.gold); b.cyl(0.5, 0.5, 0.45, 0, 2.6, 0, C.steel, { f: 'metal', n: 22 });
      const bell: [number, number][] = [[1.12, 0], [1.02, 0.45], [0.84, 0.95], [0.58, 1.42], [0.3, 1.7], [0.27, 1.8], [0.4, 2.05], [0.45, 2.4]];
      b.when('nozzle', 'broken', () => { b.lathe(bell.slice(2), 0, 0.35, 0, 0x7a7078, { f: 'metal', n: 30 }); for (let i = 0; i < 7; i++) b.ball(0.13 + (i % 3) * 0.05, Math.cos(i * 0.9) * 0.8, 1.15 - (i % 3) * 0.22, Math.sin(i * 0.9) * 0.8, 0x8a5a48, { n: 9, sy: 1.8 }); b.cyl(0.7, 0.8, 0.05, 0, 0, 0, 0x8a5a48, { n: 14 }); });
      b.when('nozzle', 'fixed', () => { b.lathe(bell.slice(0, 5), 0, 0.35, 0, 0xff7426, { f: 'glow', glow: 1.7, n: 36 }); b.lathe(bell.slice(4), 0, 0.35, 0, 0x8a8490, { f: 'metal', n: 30 }); b.cyl(0.25, 0.8, 0.5, 0, 0.02, 0, 0xffe0a0, { f: 'glow', glow: 2.4, n: 20 }); b.halo(0, 1, 1.2, 0xff8a40, 4.6); });
      b.machine('nozzle', 0, 2.2, 0.8);
    });
    b.at(7.8, 0, -4.8, () => { table(b, 0, 0, 2.6, 0.9, 0.85, C.wood); b.at(-0.55, 0.85, 0.05, () => { b.on(0.5, 0.06, 0.4, 0, 0, 0, C.dark); b.lathe([[0.2, 0], [0.14, 0.16], [0.06, 0.26], [0.09, 0.36], [0.09, 0.5]], 0, 0.06, 0, 0x8f98aa, { f: 'metal' }); }); b.spot('thruster', -0.55, 1.25, 0.3); b.at(0.6, 0.85, 0, () => { b.cyl(0.22, 0.22, 0.42, 0, 0, 0, C.white, { n: 18 }); for (let i = 0; i < 6; i++) b.box(0.03, 0.4, 0.62, 0, 0.21, 0, C.steel, { ry: i * 0.52, c: 0 }); b.cyl(0.13, 0.13, 0.04, 0, 0.42, 0, 0xffa040, { f: 'glow', glow: 2 }); }); b.spot('nextpower', 0.6, 1.4, 0.3); });
    shelf(b, 7.8, 1.9, -5.75, 2.4, 2, 0.5, C.wood); person(b, 2, 0, -2.6, { top: C.navy, legs: C.navy, hat: C.gold, ry: 2, pose: 'reach' }); person(b, 6.3, 0, -3, { coat: true, top: C.red, ry: -1 }); crate(b, 0.9, 0, -5.2, 0.8, C.sea);
  });
  b.problemRooms.set('nozzle', nozzle);
  b.box(23.4, 0.4, 6.5, 21.8, 8.42, -3, 0xf2e4c8, { c: 0.05 }); b.box(8.4, 1.2, 0.28, 16.6, 9.75, -0.5, C.ink, { c: 0.06 }); for (const x of [13.2, 20]) b.on(0.14, 0.8, 0.14, x, 8.6, -0.6, C.steel); b.sign('Space centre', 16.6, 9.75, -0.34, 7, 0.84);
  b.at(28, 8.6, -3, () => { b.cyl(0.3, 0.5, 1.2, 0, 0, 0, C.white, { n: 16 }); b.lathe([[0, 0], [1, 0.2], [1.8, 0.8], [1.85, 0.82], [1, 0.3], [0, 0.1]], 0, 1.3, 0.1, C.white, { f: 'gloss', n: 34, rx: 0.75 }); b.tube([[0, 1.4, 0.1], [0, 2.2, 0.95]], 0.03, C.steel, { f: 'metal', smooth: false }); b.ball(0.1, 0, 2.2, 0.95, C.red); }); vent(b, 23.4, 8.6, -4);

  // ---- where air is split into its gases ----
  b.on(10.8, 0.26, 4.2, 39.4, 0, -2, C.stone);
  const column = (x: number, z: number, r: number, h: number, color: number, band: number, id: string) => { vessel(b, x, z, r, h, color, band); b.spot(id, x, h * 0.62 + 0.4, z + r + 0.15); };
  column(35.7, -2.6, 0.85, 11.6, C.white, C.blue, 'airn'); column(37.9, -2.4, 0.62, 8.4, 0xdfe6ee, C.gold, 'airar'); column(39.4, -1.8, 0.24, 6, 0xd8dee6, C.red, 'airne'); column(40.6, -1.8, 0.36, 3.7, 0xdfe6ee, C.teal, 'airkr');
  b.at(42.7, 0, -2.4, () => { b.lathe([[0, -1.6], [0.75, -1.45], [1.05, -1.1], [1.05, 1.1], [0.75, 1.45], [0, 1.6]], 0, 1.6, 0, C.white, { f: 'gloss', rz: Math.PI / 2, n: 30 }); for (const y of [-0.6, 0, 0.6]) b.cyl(1.065, 1.065, 0.2, y, 1.5, 0, C.sky, { rz: Math.PI / 2, n: 30 }); for (const s of [-0.9, 0.9]) b.on(0.3, 0.8, 1.4, s, 0.2, 0, C.dark); b.spot('airo', 0, 1.7, 1.2); });
  b.at(41.3, 0, 0.6, () => { b.cyl(0.13, 0.13, 0.62, 0, 0.26, 0, 0x6a78c8, { f: 'gloss', n: 16 }); b.ball(0.13, 0, 0.88, 0, C.white, { f: 'gloss' }); b.cyl(0.03, 0.03, 0.12, 0, 0.98, 0, C.brass, { f: 'metal' }); b.on(0.5, 0.26, 0.5, 0, 0, 0, C.wood); b.halo(0, 0.7, 0.3, 0x8a9aff, 1.6); b.spot('airxe', 0, 0.75, 0.25); });
  pipeRun(b, [[33.4, 1.6, -3], [34.6, 1.6, -3], [34.6, 9.6, -2.8], [35.7, 9.6, -2.6]], 0.1, C.sky); pipeRun(b, [[36.4, 10, -2.6], [37.9, 10, -2.6], [37.9, 8.8, -2.4]], 0.08, C.steel); pipeRun(b, [[38.3, 6.4, -2.4], [39.4, 6.8, -1.9]], 0.06, C.steel); pipeRun(b, [[38.4, 3, -2.2], [40.6, 3, -1.9]], 0.06, C.steel); pipeRun(b, [[36.4, 1.1, -2], [42, 1.1, -2]], 0.07, C.sky);
  person(b, 38.6, 0, 1.6, { top: C.gold, hat: C.white, ry: 2.6 }); plant(b, 33.9, 0, 0.7, 1.1); tree(b, 45.8, -1, 1.2);

  // ---- underground ----
  deposit(b, 5, -7, 4.2, 1.7, 0x5a5078, () => { for (let i = 0; i < 24; i++) b.box(0.24, 1.2 + (i % 4) * 0.25, 0.1, -2.9 + (i % 12) * 0.52, -0.4 + Math.floor(i / 12) * 0.7, (i % 3) * 0.16, i % 3 ? 0x2c2a38 : 0x4a4560, { f: 'metal', rz: ((i * 0.77) % 1.4) - 0.7, c: 0.05 }); b.halo(0, 0, 1, 0xa8a0e0, 3); b.spot('columbite', 0, 0, 0.9); });
  deposit(b, 16, -7.8, 3.6, 1.8, 0x70e0a0, () => { for (let i = 0; i < 15; i++) b.crystal(0.24 + (i % 3) * 0.06, 1 + (i % 4) * 0.28, -2.2 + (i % 8) * 0.62, -0.9 + Math.floor(i / 8) * 0.6, (i % 3) * 0.18, i % 3 ? 0x4fd090 : 0x9af0c8, { f: 'gloss', rz: ((i * 0.71) % 1.2) - 0.6 }); b.halo(0, 0, 1.1, 0x70ffb0, 3.8); b.spot('beryl', 0, 0, 0.9); });
  deposit(b, 27.6, -6.8, 3.8, 1.5, 0x6a6070, () => { for (let i = 0; i < 14; i++) b.box(1 + (i % 3) * 0.3, 0.32, 0.4, -2.3 + (i % 7) * 0.75, -0.5 + Math.floor(i / 7) * 0.62, (i % 3) * 0.14, i % 2 ? 0x3a323c : 0x564a52, { f: 'metal', rz: ((i * 0.6) % 0.9) - 0.45, c: 0.04 }); b.spot('wolframite', 0, 0, 0.9); });
  deposit(b, 22, -12.6, 8.6, 0.8, 0xc8b0a0, () => { for (let i = 0; i < 26; i++) b.box(0.62, 0.17, 0.3, -7 + i * 0.56, Math.sin(i * 0.5) * 0.14, 0.24, i % 2 ? 0x2a2430 : 0x3c3440, { c: 0.03, rz: Math.cos(i * 0.5) * 0.12 }); for (let i = 0; i < 14; i++) b.ball(0.05, -6.6 + i, Math.sin(i * 0.95) * 0.14 + 0.03, 0.42, 0xe8f0ff, { f: 'glow', glow: 1.8, n: 6 }); b.spot('layer', 0, 0.05, 0.7); });
  deposit(b, 37, -8.4, 4.2, 1.7, 0x4a4258, () => { for (let i = 0; i < 26; i++) b.rock(0.42, -2.9 + ((i * 0.618) % 1) * 5.8, -0.65 + (i % 3) * 0.64, 0, i % 2 ? 0x3a3446 : 0x4c4458, i, { rough: 0.7 }); for (let i = 0; i < 26; i++) b.rock(0.09 + (i % 3) * 0.03, -2.7 + ((i * 0.382) % 1) * 5.4, -0.7 + (i % 5) * 0.34, 0.45, 0xf0f4fa, i, { f: 'metal' }); b.halo(0, 0, 1, 0xdfe8ff, 3); b.spot('pgm', 0, 0, 0.9); });
  deposit(b, 7.6, -16.6, 6, 1.1, 0x2a2430, () => { for (let i = 0; i < 40; i++) b.rock(0.36, -4.4 + ((i * 0.618) % 1) * 8.8, -0.35 + (i % 3) * 0.35, (i % 3) * 0.1, i % 4 ? 0x1f1c26 : 0x35303c, i, { f: 'gloss', rough: 0.9 }); b.spot('coal', 0, 0, 0.8); });
}
