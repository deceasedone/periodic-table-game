import { SPOTS } from '../../content/spots';
import type { Builder } from '../builder';
import { FACE, deposit } from '../ground';
import { C, COOL, bottle, cellar, chair, cupboard, monitor, pane, person, pipeRun, plant, room, shelf, streetLamp, table, tree } from '../kit';

const H = 3.7, F = [0.2, 4.2];

/** A sealed box with a glass front and two rubber gloves. */
function gloveBox(b: Builder, x: number, z: number, light: number, inside: () => void) {
  b.at(x, 0, z, () => {
    b.on(1.9, 0.85, 0.9, 0, 0, 0, C.cream); b.on(1.9, 0.1, 1, 0, 0.85, 0, C.steel); b.on(1.9, 1.2, 0.08, 0, 0.95, -0.45, 0x4a5568); for (const s of [-0.92, 0.92]) b.on(0.08, 1.2, 0.95, s, 0.95, 0, C.steel); b.box(1.9, 0.1, 1, 0, 2.2, 0, C.steel); b.box(1.6, 0.03, 0.1, 0, 2.13, 0.2, light, { f: 'glow', glow: 1.8 });
    b.at(0, 0.95, 0, inside);
    b.box(1.78, 1.16, 0.03, 0, 1.54, 0.46, 0xcfe8f0, { f: 'glass', c: 0 }); for (const s of [-0.42, 0.42]) { b.ring(0.17, 0.035, s, 1.36, 0.49, C.dark, { n: 20 }); b.cyl(0.13, 0.09, 0.3, s, 1.18, 0.6, C.ink, { rx: 0.9, n: 12 }); }
    b.halo(0, 1.6, 0.5, light, 2.2);
  });
}

export function lab(b: Builder) {
  // ---- ground floor ----
  room(b, { x: 0.4, y: F[0], w: 8.6, h: H, wall: 0x7f9fc0, lower: 0x4a6a96, floor: 'check', f1: 0xdfe4ea, f2: 0x9cb0c8, light: COOL }, () => {
    // Time and light.
    b.on(1.5, 2.3, 1, 1.5, 0, -4.9, C.steel, { c: 0.06 }); b.box(1.3, 0.55, 0.04, 1.5, 1.85, -4.38, C.ink); for (let i = 0; i < 8; i++) b.box(0.09, 0.26, 0.02, 1.02 + i * 0.137, 1.85, -4.35, 0xff6a4a, { f: 'glow', glow: i % 3 === 2 ? 0.2 : 2.2, c: 0 }); b.cyl(0.2, 0.2, 1.1, 1.5, 0.3, -4.4, C.copper, { f: 'metal', n: 20 }); for (const y of [0.4, 0.85, 1.3]) b.ring(0.21, 0.03, 1.5, y, -4.4, C.dark, { rx: Math.PI / 2, n: 20 }); b.spot('clock', 1.5, 1.35, -4);
    b.at(5.1, 0, -4, () => {
      table(b, 0, 0, 3.2, 1.6, 0.85, C.dark, C.steel); b.box(3.1, 0.02, 1.5, 0, 0.86, 0, C.steel, { f: 'metal' });
      b.ball(0.07, 0, 1.6, 0, 0xffc8a0, { f: 'glow', glow: 5, n: 14 }); b.halo(0, 1.6, 0.3, 0xffa070, 2); b.ball(0.42, 0, 1.6, 0, 0xd8f0ff, { f: 'glass', n: 24 });
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, x = Math.cos(a) * 0.95, y = 1.6 + Math.sin(a) * 0.95; b.cyl(0.08, 0.1, 0.24, x, y - 0.12, 0, C.dark, { rz: a - Math.PI / 2 + Math.PI, n: 12 }); b.box(0.86, 0.02, 0.02, Math.cos(a) * 0.45, 1.6 + Math.sin(a) * 0.45, 0, 0xff4a3a, { f: 'glow', glow: 3.4, c: 0, rz: a }); } b.ring(0.98, 0.045, 0, 1.6, -0.06, C.steel, { f: 'metal', n: 36 }); b.on(0.14, 0.75, 0.2, 0, 0.85, -0.1, C.dark);
      b.spot('trap', 0, 1.6, 0.5);
    });
    cupboard(b, 7.7, -5.1, 1.4, 0.9, 0.7, C.cream); b.at(7.7, 0.9, -5, () => { b.cyl(0.1, 0.14, 0.12, 0, 0, 0, C.dark); b.ball(0.18, 0, 0.3, 0, 0xffd8a0, { f: 'glass', n: 18 }); b.ball(0.07, 0, 0.3, 0, 0xd890ff, { f: 'glow', glow: 2.4 }); b.halo(0, 0.3, 0.2, 0xd890ff, 1.3); }); b.spot('cell', 7.7, 1.25, -4.7);
    person(b, 3, 0, -2.6, { coat: true, top: C.gold, ry: 2.2, pose: 'reach' }); person(b, 7.2, 0, -2.4, { coat: true, top: C.teal, ry: -1.6 });
  });
  room(b, { x: 9.3, y: F[0], w: 8.6, h: H, wall: 0xc9b4e0, lower: 0x8464b0, floor: 'tiles', f1: 0xe8e2ee, f2: 0xc4b0d8 }, () => {
    gloveBox(b, 1.7, -4.7, 0xaac8ff, () => { b.on(0.3, 0.12, 0.3, 0, 0, 0, C.steel, { f: 'metal' }); b.rock(0.1, 0, 0.2, 0, 0xd8ecff, 5, { f: 'glow', glow: 1.8 }); b.halo(0, 0.25, 0.3, 0x4a90ff, 2.4); b.halo(0, 0.25, 0.35, 0x7ab8ff, 1.1); b.spot('glow', 0, 0.35, 0.6); });
    gloveBox(b, 4.4, -4.7, 0xb0ffc8, () => { b.on(0.34, 0.1, 0.34, 0, 0, 0, C.dark); b.cyl(0.06, 0.06, 0.3, 0, 0.1, 0, 0xd8fff0, { f: 'glass', n: 14 }); b.cyl(0.045, 0.045, 0.12, 0, 0.11, 0, 0x6aff9a, { f: 'glow', glow: 2.6, n: 12 }); b.halo(0, 0.2, 0.3, 0x6aff9a, 1.9); b.spot('seed', 0, 0.35, 0.6); });
    b.at(7.3, 0, -5.1, () => { for (let i = 0; i < 4; i++) { b.on(1.5, 0.6, 0.8, 0, i * 0.6, 0, i % 2 ? 0x7a879a : 0x8f9cb0, { c: 0.03 }); b.box(0.4, 0.05, 0.06, 0, i * 0.6 + 0.34, 0.43, C.brass, { f: 'metal' }); } b.box(0.16, 0.2, 0.08, 0.5, 1.5, 0.44, C.gold); b.ring(0.06, 0.016, 0.5, 1.62, 0.44, C.steel, { f: 'metal', n: 14 }); }); b.spot('ore', 7.3, 1.55, -4.5);
    person(b, 3.1, 0, -3.2, { coat: true, top: C.red, ry: Math.PI * 1.1, pose: 'reach' }); person(b, 6, 0, -2.2, { coat: true, top: C.blue, ry: 0.5 }); plant(b, 8, 0, -1.2, 1);
  });
  room(b, { x: 18.2, y: F[0], w: 8.4, h: H, wall: 0xecc089, lower: 0xb0683f, floor: 'boards', f1: 0xb87a4c, f2: 0xa66c42 }, () => {
    table(b, 2.1, -4.4, 2.8, 0.9, 0.85, C.oak);
    b.at(1.3, 0.85, -4.4, () => { b.on(0.5, 0.42, 0.4, 0, 0, 0, C.dark, { c: 0.04 }); b.box(0.34, 0.22, 0.02, 0, 0.24, 0.21, 0x30202a, { c: 0 }); b.rock(0.07, 0, 0.22, 0.22, 0xffa0d8, 3, { f: 'glow', glow: 1.6 }); b.cyl(0.13, 0.13, 0.05, 0.5, 0.08, 0.1, C.white, { rx: Math.PI / 2, n: 24 }); b.box(0.014, 0.1, 0.01, 0.5, 0.15, 0.16, C.red, { c: 0 }); b.cyl(0.03, 0.03, 0.05, 0.5, 0.24, 0.1, C.steel, { f: 'metal', n: 8 }); }); b.spot('vanish', 1.5, 1.25, -4.1);
    b.at(2.9, 0.85, -4.3, () => { b.on(0.36, 0.05, 0.36, 0, 0, 0, C.white); b.cyl(0.12, 0.12, 0.04, 0, 0.05, 0, C.gold, { f: 'metal', n: 20 }); b.cyl(0.015, 0.03, 0.2, 0, 0.09, 0, C.steel, { f: 'metal', n: 8 }); b.halo(0, 0.15, 0.2, 0xa0ffd0, 0.9); }); b.spot('atomic', 2.9, 1.15, -4);
    chair(b, 2.1, -3.1, C.teal, Math.PI); person(b, 2.1, 0, -3.05, { pose: 'sit', coat: true, top: C.gold, ry: Math.PI });
    b.on(1.8, 0.1, 1.4, 6.2, 0, -3.4, 0xd8b070); b.rock(0.3, 6.6, 0.14, -3.4, 0x9a7a50, 6); b.rock(0.12, 6.4, 0.22, -3.05, 0xffc93d, 7, { f: 'metal' });
    b.at(5.6, 0, -3.3, () => { b.on(0.5, 0.4, 0.4, 0, 0.75, 0, C.gold, { c: 0.05 }); b.box(0.3, 0.16, 0.02, 0, 1.02, 0.21, 0x7fe0d0, { f: 'glow', c: 0 }); b.tube([[0.2, 0.85, 0], [0.55, 0.5, 0.05], [0.8, 0.2, 0.1]], 0.035, C.dark, { smooth: false }); b.cyl(0.2, 0.2, 0.06, 0.82, 0.14, 0.1, C.red, { n: 20 }); for (const s of [-0.2, 0.2]) b.on(0.05, 0.75, 0.05, s, 0, 0, C.dark); }); b.spot('finder', 5.6, 1.05, -3);
    person(b, 4.8, 0, -3, { top: C.green, legs: C.wood, hat: C.wood, ry: 1.3, pose: 'reach' });
    pane(b, 2.1, 2.3, 1.7, 1.3); shelf(b, 6.6, 1.5, -5.75, 2.6, 3, 0.55, C.wood); plant(b, 7.8, 0, -1.5, 1, C.teal);
  });

  // ---- first floor ----
  room(b, { x: 4, y: F[1], w: 9, h: H, wall: 0x8ec2b0, lower: 0x4c8474, floor: 'boards', f1: 0xc48f60, f2: 0xb07c50 }, () => {
    // Chemistry bench.
    table(b, 3, -4.6, 4.6, 0.9, 0.9, C.dark, C.cream); b.box(4.4, 0.05, 0.3, 3, 1.75, -5.7, C.oak);
    for (const [i, c] of [0x6ad0ff, 0xff8a5a, 0x9af07a, 0xffd23d, 0xd88aff].entries()) { const x = 1.2 + i * 0.85; b.lathe([[0, 0], [0.2, 0], [0.19, 0.06], [0.05, 0.34], [0.05, 0.5]], x, 0.9, -4.5, 0xe4f4f8, { f: 'glass', n: 16 }); b.cyl(0.13, 0.185, 0.14, x, 0.91, -4.5, c, { f: 'glow', glow: 0.9, n: 16 }); bottle(b, x, 1.78, -5.68, 0.34, [0x7a3b1d, 0xdfeff4, C.teal][i % 3], C.cream); }
    b.tube([[1.2, 1.42, -4.5], [1.5, 1.7, -4.5], [1.9, 1.7, -4.5], [2.05, 1.4, -4.5]], 0.022, 0xe4f4f8, { f: 'gloss' });
    person(b, 2, 0, -3.4, { coat: true, top: C.plum, ry: 2.9, pose: 'reach' }); person(b, 4.4, 0, -3.4, { coat: true, top: C.gold, ry: 3.4, pose: 'reach' });
    // A blackboard with a table on it.
    b.box(2.7, 1.6, 0.08, 7.2, 2.1, -5.92, C.wood); b.box(2.5, 1.4, 0.03, 7.2, 2.1, -5.87, 0x2c4a44, { c: 0 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 18; c++) if (c < 1 || c > 16 || r > 2 || (r > 0 && (c < 2 || c > 11))) b.box(0.1, 0.13, 0.02, 6.13 + c * 0.126, 2.62 - r * 0.17, -5.85, [0xffd0b0, 0xfff0c0, 0xc0e8d8, 0xd0d8ff][c % 4], { c: 0, f: 'glow', glow: 0.8 });
    pane(b, 4.4, 2.75, 1.4, 0.9);
  });
  room(b, { x: 13.3, y: F[1], w: 9, h: H, wall: 0xd89a86, lower: 0x9a5148, floor: 'boards', f1: 0xa8704a, f2: 0x98623e }, () => {
    shelf(b, 1.6, 0.4, -5.75, 2.4, 6, 0.5, C.wood); shelf(b, 4.2, 0.4, -5.75, 2.4, 6, 0.5, C.wood); pane(b, 7.1, 2.2, 1.9, 1.5);
    b.on(1.5, 0.42, 0.95, 7, 0.08, -4.6, C.teal, { c: 0.1 }); b.box(1.5, 0.7, 0.26, 7, 0.8, -5, C.teal, { c: 0.1 }); person(b, 7, 0.05, -4.45, { pose: 'sit', top: C.cream, legs: C.plum }); table(b, 3, -3, 1.8, 0.9); monitor(b, 3.3, 0.78, -3, 0.62, 0xffc56b, 'text'); chair(b, 3, -2, C.gold, Math.PI); person(b, 3, 0, -1.95, { pose: 'sit', top: C.navy, ry: Math.PI });
    b.cyl(0.03, 0.03, 1.5, 5.7, 0, -4.9, C.brass, { f: 'metal', n: 8 }); b.cyl(0.17, 0.3, 0.32, 5.7, 1.4, -4.9, 0xffe2a8, { f: 'glow', glow: 1.5 }); b.halo(5.7, 1.55, -4.6, 0xffd9a0, 2.2);
  });
  b.box(19, 0.36, 6.5, 13.15, 8.35, -3, 0xf2e4c8, { c: 0.05 }); b.box(3.6, 0.2, 6.3, 2, 4.25, -3, 0xe9d8ba); b.box(4.2, 0.2, 6.3, 24.7, 4.25, -3, 0xe9d8ba); for (const [x, w] of [[2, 3.4], [24.7, 4]]) for (let i = 0; i <= w / 0.8; i++) b.on(0.07, 0.6, 0.1, x - w / 2 + i * 0.8, 4.35, -0.1, C.teal); plant(b, 2, 4.35, -1.4, 1.4); plant(b, 25, 4.35, -1.4, 1.5, C.teal);
  // Observatory dome, with a telescope looking out.
  b.at(18.4, 8.5, -3, () => { b.cyl(2, 2, 0.9, 0, 0, 0, C.cream, { n: 36 }); b.ball(2.02, 0, 0.9, 0, 0x5f9c98, { n: 34, f: 'gloss' }); b.box(0.75, 2.2, 0.6, 0.35, 1.9, 1.35, C.ink, { rx: -0.6 }); b.cyl(0.2, 0.24, 1.7, 0.35, 1.6, 1.6, C.white, { rx: 0.7, f: 'gloss' }); });
  b.box(7.6, 1.2, 0.28, 9.4, 9.75, -0.5, C.ink, { c: 0.06 }); for (const x of [6.4, 12.4]) b.on(0.14, 0.8, 0.14, x, 8.5, -0.6, C.steel); b.sign('Research lab', 9.4, 9.75, -0.34, 6.6, 0.84);
  streetLamp(b, -1.6, 2.4); tree(b, 28.4, -0.5, 1.2);

  // ---- the accelerator, below the street ----
  const beam = cellar(b, { x: 0.6, y: -6.4, w: 25.6, h: 4.7, d: 5, wall: 0x4a5a86, lower: 0x313d66, floor: 'plain', f1: 0x7a8098, light: COOL, lamps: [3, 8.5, 14, 19.5, 23.8], power: 1.45 }, FACE, () => {
    const y = 1.7, z = -3;
    b.cyl(0.11, 0.11, 13, 7.3, y - 6.5, z, C.steel, { f: 'metal', rz: Math.PI / 2 });
    b.cyl(0.55, 0.55, 1.4, 1.1, y - 0.7, z, C.red, { rz: Math.PI / 2, n: 26 }); b.on(1.5, 1.2, 1.2, 1.1, 0, z, C.dark);
    for (let i = 0; i < 6; i++) { const x = 3 + i * 1.75, c = i % 2 ? C.blue : C.gold; b.on(0.7, 0.9, 0.9, x, 0, z, C.dark); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; b.box(0.95, 0.52, 0.52, x, y + Math.sin(a) * 0.52, z + Math.cos(a) * 0.52, c, { rx: -a, c: 0.05, f: 'gloss' }); } b.ring(0.3, 0.1, x - 0.5, y, z, C.copper, { f: 'metal', ry: Math.PI / 2 }); b.ring(0.3, 0.1, x + 0.5, y, z, C.copper, { f: 'metal', ry: Math.PI / 2 }); }
    // The target chamber.
    b.on(1.5, 0.8, 1.3, 14.6, 0, z, C.dark); b.ball(0.95, 14.6, y, z, 0xb8c4d4, { f: 'metal', n: 28 }); b.cyl(0.5, 0.5, 0.2, 14.6, y - 0.1, z + 0.92, C.gold, { f: 'metal', rx: Math.PI / 2, n: 26 }); b.cyl(0.4, 0.4, 0.22, 14.6, y - 0.1, z + 0.93, 0x101428, { rx: Math.PI / 2, n: 26 });
    b.when('beam', 'broken', () => b.ball(0.07, 14.6, y, z + 1.06, 0xff6a4a, { f: 'glow', glow: 1.6 }));
    b.when('beam', 'fixed', () => { b.cyl(0.05, 0.05, 13, 7.3, y - 6.5, z + 0.13, 0x9adcff, { f: 'glow', glow: 3, rz: Math.PI / 2, n: 8 }); b.ball(0.24, 14.6, y, z + 1, 0xfff0b0, { f: 'glow', glow: 4 }); b.halo(14.6, y, z + 1.4, 0xffd890, 4.4); for (let i = 0; i < 6; i++) b.halo(3 + i * 1.75, y, z + 1, 0x8ad0ff, 1.8); });
    b.machine('beam', 14.6, y + 0.95, z + 0.6);
    pipeRun(b, [[14.6, y + 0.9, z], [14.6, 4, z], [18, 4, z - 1.4]], 0.06, C.copper); pipeRun(b, [[0.2, 4.1, -4.7], [25.2, 4.1, -4.7]], 0.09, C.red); pipeRun(b, [[0.2, 3.8, -4.7], [25.2, 3.8, -4.7]], 0.06, C.gold);
    // The detector wall: one screen for each element made here.
    const made = SPOTS.filter((s) => s.id.startsWith('wall-'));
    b.box(6.2, 4.1, 0.16, 20.6, 2.15, -4.6, C.ink, { c: 0.04 });
    made.forEach((s, i) => {
      const x = 18.2 + (i % 5) * 1.2, sy = 3.66 - Math.floor(i / 5) * 1.0;
      b.box(1.06, 0.86, 0.08, x, sy, -4.48, C.dark, { c: 0.03 });
      const lit = () => { b.box(0.94, 0.74, 0.02, x, sy, -4.43, 0x12304a, { f: 'glow', c: 0 }); for (let k = 0; k < 6; k++) { const a = i * 1.7 + k * 1.05, r = 0.12 + ((k * 7 + i) % 5) * 0.045; b.tube([[x, sy, -4.41], [x + Math.cos(a) * r * 0.6, sy + Math.sin(a) * r * 0.6, -4.41], [x + Math.cos(a + 0.5) * r * 1.2, sy + Math.sin(a + 0.5) * r, -4.41]], 0.012, [0x7ae0ff, 0xffd060, 0xff8a6a][k % 3], { f: 'glow', glow: 1.8, n: 4 }); } b.ball(0.035, x, sy, -4.4, 0xffffff, { f: 'glow', glow: 2.6, n: 6 }); };
      if (s.id === 'wall-Og') { b.when('beam', 'fixed', lit); b.when('beam', 'broken', () => b.box(0.94, 0.74, 0.02, x, sy, -4.43, 0x181420, { f: 'glow', c: 0 })); } else lit();
      b.spot(s.id, x, sy, -4.3);
    });
    b.halo(20.6, 2.2, -3.9, 0x5ab8ff, 6);
    b.at(16.4, 0, -4.2, () => { b.on(1.6, 0.8, 0.6, 0, 0, 0, C.cream); monitor(b, -0.35, 0.8, 0, 0.55, 0x7fe0d0, 'wave'); monitor(b, 0.35, 0.8, 0, 0.55, 0xffc56b, 'bars'); });
    person(b, 16.3, 0, -3.2, { coat: true, top: C.red, ry: Math.PI, pose: 'reach' }); person(b, 12.6, 0, -1.4, { coat: true, top: C.teal, ry: 1.9, pose: 'reach' }); person(b, 24.4, 0, -2.4, { coat: true, top: C.gold, ry: -2.4 });
  });
  b.problemRooms.set('beam', beam);

  // ---- deeper still ----
  const heap = (n: number, w: number, colors: number[], f: 'gloss' | 'metal' | 'matte', rough = 0.9) => { for (let i = 0; i < n; i++) b.rock(0.26 + (i % 4) * 0.08, -w + ((i * 0.618) % 1) * 2 * w, -0.5 + (i % 3) * 0.5, (i % 3) * 0.13, colors[i % colors.length], i, { f, rough }); };
  deposit(b, 5.6, -10.6, 4.8, 1.6, 0x506a58, () => { heap(32, 3.6, [0x26222c, 0x35303a, 0x1c1a22], 'gloss'); b.spot('pitchblende', -2, 0, 0.9); for (let i = 0; i < 5; i++) b.rock(0.13, 0.5 + (i % 3) * 0.24, -0.2 + (i % 2) * 0.32, 0.5, 0x9affb0, i, { f: 'glow', glow: 1.9 }); b.halo(0.7, 0, 1, 0x7affa0, 3); b.spot('radium', 0.7, 0, 1); b.tube([[2.2, -0.8, 0.45], [2.4, -0.2, 0.55], [2.2, 0.3, 0.55], [2.5, 0.8, 0.45]], 0.13, 0x6a3a5a, { f: 'metal' }); b.spot('polonium', 2.4, 0, 0.9); });
  deposit(b, 15.6, -10.4, 3, 1.5, 0xb080f0, () => { for (let i = 0; i < 18; i++) { const s = 0.4 + (i % 3) * 0.14; b.box(s, s, s, -1.9 + (i % 9) * 0.48, -0.45 + Math.floor(i / 9) * 0.6, (i % 3) * 0.14, i % 3 ? 0x9a6ae0 : 0x5fd0a0, { f: 'gloss', c: 0.02, ry: i * 0.7, rz: (i % 3) * 0.3 }); } b.halo(0, 0, 1, 0xb080ff, 3.4); b.spot('fluorite', 0, 0, 0.9); });
  deposit(b, 23.4, -11, 3, 1.5, 0xff5040, () => { heap(22, 2, [0xe0301e, 0xc02418, 0xff5a3a], 'gloss'); for (let i = 0; i < 6; i++) b.ball(0.08, -1.2 + i * 0.5, -0.65 + (i % 2) * 0.12, 0.45, 0xe8eef4, { f: 'metal' }); b.halo(0, 0, 1, 0xff5a40, 3); b.spot('cinnabar', 0, 0, 0.9); });
  deposit(b, 5, -16.4, 3.4, 1.5, 0xffe650, () => { for (let i = 0; i < 20; i++) b.crystal(0.24, 0.7 + (i % 3) * 0.24, -2.2 + (i % 10) * 0.48, -0.75 + Math.floor(i / 10) * 0.6, (i % 3) * 0.14, i % 3 ? 0xffe02a : 0xfff080, { f: 'gloss', n: 4, rz: ((i * 0.67) % 1.2) - 0.6 }); b.halo(0, 0, 1, 0xffe650, 3.8); b.spot('sulfur', 0, 0, 0.9); });
  deposit(b, 14.6, -16.6, 3, 1.4, 0xd89040, () => { for (let i = 0; i < 16; i++) b.crystal(0.22, 0.75, -1.8 + (i % 8) * 0.52, -0.6 + Math.floor(i / 8) * 0.5, (i % 3) * 0.14, i % 2 ? 0xb8662a : 0x8a4a22, { f: 'gloss', n: 4, rz: ((i * 0.9) % 1) - 0.5 }); b.spot('thorite', 0, 0, 0.9); });
  deposit(b, 23.2, -17, 3, 1.4, 0xc0c4cc, () => { heap(22, 2, [0xc8ccd4, 0x9aa0ac, 0xd8d8cc], 'metal', 1.1); b.spot('arsenic', 0, 0, 0.9); });
}
