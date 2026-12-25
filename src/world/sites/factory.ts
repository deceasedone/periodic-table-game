import * as THREE from 'three';
import type { Builder } from '../builder';
import { deposit } from '../ground';
import { C, COOL, WHITE, chair, conveyor, crate, cupboard, monitor, pane, person, plant, room, shelf, table, tree, vent } from '../kit';

const H = 3.7, F = [0.2, 4.2];

/** Things riding along a belt, over and over. */
function riders(b: Builder, x0: number, x1: number, y: number, z: number, n: number, make: () => THREE.Object3D, speed = 0.55) {
  const g = new THREE.Group();
  const items = Array.from({ length: n }, make);
  g.add(...items);
  const w = x1 - x0;
  const put = (t: number) => items.forEach((o, i) => { o.position.set(x0 + ((i / n) * w + t * speed) % w, y, z); });
  put(0);
  b.moving(g, put);
}
const glowBox = (w: number, h: number, d: number, color: number, k = 0.5) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: color, emissiveIntensity: k }));

function worker(b: Builder, x: number, z: number, ry: number, top = C.gold) { person(b, x, 0, z, { top, legs: C.navy, hat: C.red, ry, pose: 'reach' }); }

export function factory(b: Builder) {
  // ---- ground floor ----
  const chip = room(b, { x: 0.4, y: F[0], w: 9.4, h: H, wall: 0xf4d56a, lower: 0xe0b23c, floor: 'tiles', f1: 0xf4ecd6, f2: 0xe8d59a, light: 0xffeeb8 }, () => {
    // Clean room: a machine that prints patterns on a wafer, and a big wafer on show.
    b.on(3, 2.4, 1.6, 2.3, 0, -4.7, C.white, { c: 0.08 }); b.box(1.9, 1.1, 0.04, 2, 1.45, -3.89, 0x2a2140, { c: 0 }); b.box(1.8, 1, 0.02, 2, 1.45, -3.86, 0xffb648, { f: 'glow', glow: 0.55, c: 0 });
    b.cyl(0.62, 0.62, 0.05, 2, 1.05, -3.75, C.steel, { f: 'metal', n: 30 }); b.cyl(0.5, 0.5, 0.03, 2, 1.1, -3.75, 0x8a7ac8, { f: 'metal', n: 30 }); b.cyl(0.1, 0.22, 0.42, 2, 1.5, -3.8, C.dark); b.cyl(0.012, 0.05, 0.38, 2, 1.12, -3.78, 0xffe080, { f: 'glow', glow: 2.4 });
    b.box(0.5, 0.36, 0.05, 3.4, 1.7, -3.88, C.dark); b.box(0.42, 0.28, 0.02, 3.4, 1.7, -3.85, 0x7fe0d0, { f: 'glow', c: 0 });
    b.cyl(1.32, 1.32, 0.06, 6.6, 1.93, -5.85, C.dark, { rx: Math.PI / 2, n: 44 });
    b.when('chip', 'broken', () => b.cyl(1.24, 1.24, 0.06, 6.6, 1.93, -5.8, 0x8a8494, { rx: Math.PI / 2, n: 44 }));
    b.when('chip', 'fixed', () => { b.cyl(1.24, 1.24, 0.06, 6.6, 1.93, -5.8, 0x4a4a8a, { rx: Math.PI / 2, n: 44, f: 'metal' }); const tints = [0xff9a5a, 0xffd060, 0x7fe8b0, 0x6ab8ff, 0xb08aff]; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if (Math.hypot(i, j) < 4.4) b.box(0.22, 0.22, 0.02, 6.6 + i * 0.25, 1.96 + j * 0.25, -5.74, tints[Math.abs(i * 2 + j + 9) % 5], { f: 'glow', glow: 0.85, c: 0 }); b.halo(6.6, 1.96, -5.4, 0xb8a8ff, 3.4); });
    b.machine('chip', 6.6, 2.35, -5.4);
    for (const x of [5.6, 8]) person(b, x, 0, -3.3, { top: C.white, legs: C.white, hair: C.white, mask: true, ry: x > 7 ? -0.6 : 2.6, pose: 'reach' });
    table(b, 7.2, -2.1, 1.7, 0.7, 0.85, C.white, C.steel); for (let i = 0; i < 4; i++) b.cyl(0.17, 0.17, 0.02, 6.65 + i * 0.36, 0.86, -2.1, 0x8a7ac8, { f: 'metal', n: 20 });
    b.on(0.95, 1.9, 0.75, 4.7, 0, -5.4, C.steel, { c: 0.05 }); b.box(0.78, 1.5, 0.03, 4.7, 1.05, -5, 0xbfe0d8, { f: 'glass' }); for (const s of [-0.2, 0.2]) { b.cyl(0.13, 0.13, 1.1, 4.7 + s, 0.25, -5.1, s < 0 ? C.red : C.gold, { f: 'gloss', n: 14 }); b.cyl(0.04, 0.04, 0.12, 4.7 + s, 1.35, -5.1, C.brass, { f: 'metal' }); } b.box(0.14, 0.2, 0.06, 5.02, 1, -4.96, C.gold);
    b.spot('gas', 4.7, 1.2, -4.8);
  });
  b.problemRooms.set('chip', chip);

  const contacts = room(b, { x: 10.1, y: F[0], w: 9.4, h: H, wall: 0x9cc0b0, lower: 0x4f8272, floor: 'plain', f1: 0xb8b0a4, lamps: [1.6, 4.7, 7.8] }, () => {
    conveyor(b, 0.3, 9.1, -3.3);
    riders(b, 0.3, 9, 0.98, -3.3, 9, () => { const g = new THREE.Group(); const body = glowBox(0.34, 0.16, 0.2, C.navy, 0.5), tip = glowBox(0.16, 0.09, 0.14, 0xffc93d, 0.7); tip.position.x = 0.24; g.add(body, tip); return g; });
    // A giant plug on the wall shows its contacts.
    b.on(2.5, 1.5, 0.12, 4.7, 1.6, -5.9, C.ink); b.box(1.2, 0.85, 0.16, 4.1, 2.35, -5.78, C.dark, { c: 0.1 }); b.box(0.85, 0.58, 0.12, 5.1, 2.35, -5.78, C.steel, { f: 'metal', c: 0.06 });
    b.when('contacts', 'broken', () => { for (let i = 0; i < 4; i++) b.box(0.5, 0.07, 0.05, 5.15, 2.16 + i * 0.13, -5.7, i % 2 ? 0x5a6a48 : 0x7a5238, { c: 0.01 }); });
    b.when('contacts', 'fixed', () => { for (let i = 0; i < 4; i++) b.box(0.5, 0.07, 0.05, 5.15, 2.16 + i * 0.13, -5.7, 0xffc93d, { f: 'metal', c: 0.01 }); b.halo(5.2, 2.35, -5.4, 0xffd060, 1.8); });
    b.machine('contacts', 5.15, 2.6, -5.5);
    // The dust bar over the belt.
    for (const x of [1.3, 2.9]) b.on(0.07, 1.75, 0.07, x, 0, -3.95, C.steel, { f: 'metal' }); b.box(1.8, 0.13, 0.16, 2.1, 1.72, -3.7, C.steel, { f: 'metal' }); b.box(1.5, 0.03, 0.05, 2.1, 1.64, -3.66, 0x9ad8ff, { f: 'glow', glow: 2 }); b.halo(2.1, 1.5, -3.4, 0x9ad8ff, 1.8);
    b.spot('static', 2.1, 1.75, -3.4);
    table(b, 7.9, -5.2, 1.9, 0.8, 0.9, C.cream); for (let i = 0; i < 5; i++) b.tube([[7.2 + i * 0.13, 0.93, -5.1], [7.16 + i * 0.13, 1.14, -5.1], [7.25 + i * 0.13, 1.24, -5.1], [7.3 + i * 0.13, 1.1, -5.1]], 0.018, 0xe0965a, { f: 'metal' });
    b.spot('spring', 7.5, 1.3, -4.9);
    b.cyl(0.24, 0.24, 0.05, 8.35, 0.9, -5.2, C.teal, { n: 20 }); b.cyl(0.15, 0.15, 0.18, 8.35, 0.95, -5.2, 0xdce4ea, { f: 'metal', n: 18 }); b.cyl(0.24, 0.24, 0.04, 8.35, 1.13, -5.2, C.teal, { n: 20 });
    b.spot('solder', 8.35, 1.25, -5);
    worker(b, 3.9, -2.2, Math.PI); worker(b, 5.6, -2.2, Math.PI, C.teal);
  });
  b.problemRooms.set('contacts', contacts);

  room(b, { x: 19.8, y: F[0], w: 8.8, h: H, wall: 0x7a86a8, lower: 0x4d587c, floor: 'plain', f1: 0x8f8a90 }, () => {
    // Weld bay.
    table(b, 2.5, -3.6, 2.4, 0.9, 0.85, C.steel, C.dark); b.box(1.4, 0.22, 0.3, 2.4, 0.97, -3.6, C.steel, { f: 'metal' }); b.box(0.22, 0.7, 0.3, 2.4, 1.3, -3.6, C.steel, { f: 'metal' });
    b.tube([[3.7, 0.4, -3.9], [3.5, 1.5, -3.6], [2.95, 1.4, -3.4], [2.62, 1.13, -3.42]], 0.032, C.ink); b.cyl(0.02, 0.05, 0.2, 2.6, 1.08, -3.42, C.brass, { rz: -0.8, f: 'metal' }); b.ball(0.06, 2.52, 1.06, -3.4, 0xcfe8ff, { f: 'glow', glow: 5 }); b.halo(2.52, 1.08, -3.1, 0x9ac8ff, 3);
    b.spot('weld', 2.75, 1.25, -3.2);
    person(b, 3.3, 0, -2.5, { top: C.wood, legs: C.dark, hat: C.gold, ry: 3.6, pose: 'reach' });
    for (const s of [0, 0.36]) { b.cyl(0.15, 0.15, 1.25, 4.4 + s, 0, -5.4, s ? C.teal : C.steel, { f: 'gloss' }); b.ball(0.15, 4.4 + s, 1.25, -5.4, C.white, { f: 'gloss' }); b.cyl(0.035, 0.035, 0.16, 4.4 + s, 1.36, -5.4, C.brass, { f: 'metal' }); }
    b.box(1.3, 0.05, 0.2, 2.1, 1.95, -5.85, C.wood); for (let i = 0; i < 2; i++) { for (const s of [-0.11, 0.11]) { b.cyl(0.095, 0.095, 0.06, 1.82 + i * 0.6 + s, 2.09, -5.76, C.ink, { rx: Math.PI / 2, n: 16 }); b.cyl(0.075, 0.075, 0.07, 1.82 + i * 0.6 + s, 2.09, -5.755, 0xf0dc4a, { rx: Math.PI / 2, n: 16, f: 'gloss' }); } }
    b.spot('goggles', 2.1, 2.2, -5.5);
    // Laser cutter.
    b.on(2.5, 0.85, 1.5, 7, 0, -4.5, C.red, { c: 0.06 }); b.box(2.3, 0.05, 1.3, 7, 0.88, -4.5, C.steel, { f: 'metal' }); for (const s of [-1.15, 1.15]) b.on(0.14, 1, 0.2, 7 + s, 0.85, -4.5, C.dark); b.box(2.5, 0.2, 0.26, 7, 1.85, -4.5, C.dark); b.box(0.36, 0.42, 0.34, 6.8, 1.68, -4.4, C.gold); b.cyl(0.03, 0.09, 0.16, 6.8, 1.32, -4.4, C.steel, { f: 'metal' }); b.cyl(0.013, 0.013, 0.42, 6.8, 0.91, -4.4, 0xff6a5a, { f: 'glow', glow: 5, n: 6 }); b.halo(6.8, 0.98, -4.1, 0xff7a50, 1.8);
    b.spot('cutter', 6.8, 1.55, -4);
    crate(b, 8, 0, -1.8, 0.8, C.sea);
  });

  // ---- upper floor ----
  const glass = room(b, { x: 0.4, y: F[1], w: 9.4, h: H, wall: 0x9db8dc, lower: 0x5c7cb4, floor: 'tiles', f1: 0xe2e6ea, f2: 0xb4c4d8, light: COOL }, () => {
    // One huge phone, held in a frame for testing.
    b.on(2.6, 0.3, 1.2, 4.9, 0, -4.4, C.dark); b.box(1.75, 2.75, 0.2, 4.9, 1.72, -4.4, C.ink, { c: 0.1, f: 'gloss' });
    b.when('glass', 'broken', () => { b.box(1.58, 2.5, 0.02, 4.9, 1.72, -4.285, 0x2a3148, { c: 0, f: 'glow' }); b.tube([[4.3, 2.7, -4.26], [4.8, 2.1, -4.26], [4.6, 1.7, -4.26], [5.3, 0.9, -4.26]], 0.01, 0x8a94b0, { smooth: false }); b.ring(0.16, 0.02, 4.9, 1.6, -4.26, 0xff6a5a, { f: 'glow', glow: 1.3 }); });
    b.when('glass', 'fixed', () => { b.box(1.58, 2.5, 0.02, 4.9, 1.72, -4.285, 0x3a5fd0, { c: 0, f: 'glow' }); const t = [C.red, C.gold, 0x5fd08a, 0xff9ab0, 0x7fd8ff, 0xf4f1ea]; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) b.box(0.27, 0.27, 0.02, 4.36 + i * 0.36, 2.6 - j * 0.42, -4.265, t[(i * 2 + j) % 6], { c: 0, f: 'glow', glow: 1.15 }); b.halo(4.9, 1.8, -4, 0x8ab0ff, 3.6); });
    b.machine('glass', 4.9, 2.2, -4);
    person(b, 3.4, 0, -3.2, { coat: true, top: C.gold, ry: 0.9, pose: 'reach' });
    for (let i = 0; i < 5; i++) b.box(0.05, 1.5, 1, 7 + i * 0.32, 1, -5, 0xbfe4f0, { f: 'glass', c: 0 }); b.on(2, 0.24, 1.2, 7.65, 0, -5, C.steel); b.on(0.08, 1.9, 1.2, 6.75, 0, -5, C.steel); b.on(0.08, 1.9, 1.2, 8.55, 0, -5, C.steel);
    table(b, 1.6, -4.6, 1.9, 0.8); b.at(1.6, 0.78, -4.6, () => monitor(b, 0, 0, 0, 0.8, 0x8fc8ff, 'text')); pane(b, 1.6, 2.4, 1.4, 1.2);
    plant(b, 8.7, 0, -1.6, 1);
  });
  b.problemRooms.set('glass', glass);

  room(b, { x: 10.1, y: F[1], w: 9.4, h: H, wall: 0xe8b48c, lower: 0xb4684a, floor: 'plain', f1: 0xc9b8a4, light: WHITE, lamps: [1.6, 7.8] }, () => {
    conveyor(b, 0.3, 6, -3.3);
    riders(b, 0.3, 5.9, 0.94, -3.3, 5, () => { const g = glowBox(0.55, 0.05, 0.42, 0x2f9a5c, 0.4); const k = glowBox(0.18, 0.05, 0.18, 0x1c1c2a, 0.3); k.position.set(0.05, 0.05, 0); g.add(k); return g; }, 0.4);
    // The board, enlarged on the bench: capacitors, resistors, the laser line.
    b.box(2.6, 1.7, 0.09, 7.4, 2.05, -5.85, 0x2f8a54, { c: 0.03 }); b.box(0.75, 0.75, 0.14, 7.3, 2.15, -5.76, 0x1c1c2a); b.box(0.5, 0.5, 0.16, 7.3, 2.15, -5.75, 0x3a3a50, { f: 'metal' });
    for (let i = 0; i < 8; i++) { b.tube([[6.95 + i * 0.1, 1.76, -5.79], [6.95 + i * 0.1, 1.6, -5.79], [6.3 + i * 0.3, 1.42, -5.79], [6.3 + i * 0.3, 1.28, -5.79]], 0.012, 0xd8b850, { smooth: false, f: 'metal' }); }
    for (let i = 0; i < 3; i++) b.box(0.24, 0.14, 0.14, 6.45, 2.65 - i * 0.24, -5.75, 0xf0b428, { c: 0.02 }); b.spot('capacitor', 6.45, 2.45, -5.5);
    for (let i = 0; i < 6; i++) { b.box(0.1, 0.06, 0.05, 8.05 + (i % 3) * 0.2, 2.68 - Math.floor(i / 3) * 0.18, -5.78, 0x1c1c2a, { c: 0 }); for (const s of [-0.055, 0.055]) b.box(0.025, 0.065, 0.055, 8.05 + (i % 3) * 0.2 + s, 2.68 - Math.floor(i / 3) * 0.18, -5.78, C.steel, { f: 'metal', c: 0 }); } b.spot('resistor', 8.3, 2.6, -5.5);
    b.box(0.5, 0.2, 0.1, 8.3, 1.75, -5.76, C.steel, { f: 'metal' });
    cupboard(b, 7.6, -4.9, 2.8, 0.85, 0.7, C.cream); for (let i = 0; i < 4; i++) b.box(0.5, 0.03, 0.36, 7, 0.9 + i * 0.07, -4.85, 0x2f8a54, { c: 0, ry: i * 0.06 }); b.spot('board', 7, 1.2, -4.6);
    b.on(0.9, 0.06, 0.5, 8.3, 0.85, -4.85, C.dark); for (let i = 0; i < 8; i++) { b.cyl(0.07, 0.07, 0.04, 7.98 + (i % 4) * 0.21, 0.91, -4.97 + Math.floor(i / 4) * 0.22, C.steel, { f: 'metal', n: 14 }); b.cyl(0.03, 0.03, 0.05, 7.98 + (i % 4) * 0.21, 0.91, -4.97 + Math.floor(i / 4) * 0.22, C.gold, { n: 10 }); } b.spot('buzzer', 8.3, 1.08, -4.6);
    // LED lights over the belt.
    for (const x of [1.4, 3.1, 4.8]) { b.box(1.3, 0.09, 0.3, x, 2.72, -3.3, C.steel); b.box(1.2, 0.03, 0.22, x, 2.66, -3.3, 0xf4f8ff, { f: 'glow', glow: 3 }); for (const s of [-0.5, 0.5]) b.cyl(0.01, 0.01, 0.95, x + s, 2.76, -3.3, C.dark, { n: 5 }); b.halo(x, 2.55, -3, 0xe8f0ff, 2.2); }
    b.spot('led', 3.1, 2.62, -3);
    b.at(4.3, 0.85, -3.75, () => { b.on(0.12, 0.9, 0.12, 0, 0, 0, C.dark); b.box(0.42, 0.24, 0.3, -0.12, 0.92, 0.12, C.red); b.box(0.014, 0.8, 0.014, -0.2, 0.42, 0.32, 0xff3a3a, { f: 'glow', glow: 3.5, c: 0, rz: 0.1 }); }); b.spot('laser', 4.15, 1.85, -3.4);
    worker(b, 1.4, -2.2, Math.PI, C.sea); worker(b, 3.4, -2.2, Math.PI);
  });

  room(b, { x: 19.8, y: F[1], w: 8.8, h: H, wall: 0xb59ad0, lower: 0x7a5ca0, floor: 'check', f1: 0xe4dce8, f2: 0xbca8cc }, () => {
    // Testing: heat camera and its picture, sensor, fibre.
    b.cyl(0.04, 0.05, 1.25, 2.2, 0, -3.4, C.dark); for (let i = 0; i < 3; i++) b.tube([[2.2, 0.7, -3.4], [2.2 + Math.cos(i * 2.1 + 0.5) * 0.45, 0, -3.4 + Math.sin(i * 2.1 + 0.5) * 0.45]], 0.025, C.dark, { smooth: false }); b.box(0.65, 0.36, 0.36, 2.2, 1.42, -3.4, C.gold, { c: 0.05 }); b.cyl(0.15, 0.17, 0.2, 2.62, 1.32, -3.4, C.dark, { rz: Math.PI / 2 }); b.ball(0.13, 2.72, 1.42, -3.4, 0x9aa0a8, { f: 'metal' });
    b.spot('heatcam', 2.65, 1.45, -3.1);
    b.box(1.9, 1.3, 0.1, 4.4, 2.2, -5.88, C.dark); b.box(1.74, 1.14, 0.02, 4.4, 2.2, -5.82, 0x3a1a6a, { f: 'glow', c: 0 }); b.box(0.5, 0.86, 0.02, 4.4, 2.2, -5.8, 0xe8502f, { f: 'glow', glow: 1.1, c: 0 }); b.box(0.3, 0.5, 0.02, 4.4, 2.28, -5.79, 0xffe060, { f: 'glow', glow: 1.3, c: 0 });
    table(b, 4.4, -4.6, 1.6, 0.8); b.on(0.28, 0.05, 0.5, 4.4, 0.78, -4.5, C.ink); b.box(0.24, 0.01, 0.44, 4.4, 0.84, -4.5, 0x7fd8ff, { f: 'glow', c: 0 });
    person(b, 1.3, 0, -2.8, { coat: true, top: C.red, ry: 1.2, pose: 'reach' });
    table(b, 7.1, -4.8, 2.4, 0.8, 0.85, C.cream);
    b.at(6.5, 0.85, -4.75, () => { b.on(0.5, 0.36, 0.34, 0, 0, 0, C.steel); b.cyl(0.1, 0.1, 0.1, 0, 0.13, 0.2, 0x7a2030, { rx: Math.PI / 2, f: 'gloss' }); b.ball(0.02, 0.18, 0.28, 0.18, 0xff4030, { f: 'glow', glow: 3 }); }); b.spot('sensor', 6.5, 1.15, -4.4);
    b.at(7.7, 1.15, -4.75, () => { for (let i = 0; i < 6; i++) b.ring(0.24 + i * 0.012, 0.016, 0, 0, -0.09 + i * 0.035, 0xffb0c8, { f: 'glow', glow: 1.3, n: 30 }); b.tube([[0.28, 0, 0.1], [0.45, -0.18, 0.2], [0.4, -0.26, 0.35]], 0.012, 0xffb0c8, { f: 'glow', glow: 1.6 }); b.halo(0, 0, 0.2, 0xffa0c0, 1.2); }); b.spot('fibre', 7.7, 1.2, -4.4);
    shelf(b, 7.2, 1.95, -5.75, 2.2, 2, 0.5); chair(b, 7, -3.6, C.teal, Math.PI); person(b, 7, 0, -3.55, { pose: 'sit', coat: true, top: C.plum, ry: Math.PI });
  });

  // ---- a saw-tooth roof ----
  b.box(28.8, 0.36, 6.5, 14.5, 8.35, -3, 0xe8d4b0, { c: 0.04 });
  for (let i = 0; i < 7; i++) { const x = 1 + i * 3.95; b.slab([[0, 0], [3.7, 0], [0, 1.7]], 5.4, x, 8.55, -5.7, 0xc85a40, { c: 0.02 }); b.slab([[0.35, 0.18], [2.6, 0.18], [0.35, 1.2]], 0.05, x, 8.55, -0.28, 0xffdc9a, { f: 'glow', glow: 0.75, c: 0 }); }
  for (const [x, h] of [[24.5, 6.2], [26.6, 5]]) { b.cyl(0.42, 0.62, h, x, 8.5, -4.6, C.brick, { n: 18 }); b.cyl(0.46, 0.46, 0.5, x, 8.5 + h - 0.9, -4.6, C.cream, { n: 18 }); b.cyl(0.5, 0.5, 0.16, x, 8.5 + h, -4.6, C.dark, { n: 18 }); }
  b.box(8.6, 1.2, 0.28, 10.6, 11.4, -0.5, C.ink, { c: 0.06 }); for (const x of [7.2, 14]) b.on(0.14, 1.6, 0.14, x, 9.6, -0.6, C.steel); b.sign('Phone factory', 10.6, 11.4, -0.34, 7.8, 0.86);
  vent(b, 19.6, 8.5, -5, 0.8); tree(b, -1.6, -1, 1.1, C.teal);

  // ---- underground ----
  const heap = (n: number, w: number, h: number, colors: number[], f: 'gloss' | 'metal' | 'matte' = 'gloss') => { for (let i = 0; i < n; i++) { const row = i % 3, x = -w + ((i * 0.618) % 1) * 2 * w; b.rock(0.24 + (i % 4) * 0.07, x * (1 - Math.abs(row - 1) * 0.25), (row - 1) * h, (i % 3) * 0.13, colors[i % colors.length], i, { f, rough: 1 }); } };
  deposit(b, 5.2, -6.2, 4.4, 1.3, 0xffffff, () => { heap(34, 3.4, 0.45, [0xffffff, 0xf4eadc, 0xe8dcf0]); for (let i = 0; i < 6; i++) b.crystal(0.14, 0.7 + (i % 3) * 0.25, -2 + i * 0.8, -0.3, 0.3, 0xf0f6ff, { f: 'glass', rz: (i % 3 - 1) * 0.4 }); b.halo(0, 0, 1, 0xffffff, 3.6); b.spot('quartz', 0, 0, 0.9); });
  deposit(b, 17.4, -8.4, 4.8, 2, 0xc09070, () => {
    heap(40, 3.6, 0.72, [0x5a3a34, 0x3f2c36, 0x7a4a30], 'metal'); b.spot('zinc', -2.1, 0.2, 0.9);
    for (let i = 0; i < 5; i++) b.tube([[0 + i * 0.3, -0.9, 0.4], [0.25 + i * 0.3, -0.2, 0.52], [0.1 + i * 0.32, 0.5, 0.45]], 0.055, 0xe6eef6, { f: 'metal' }); b.halo(0.7, 0, 1, 0xdfeaff, 2); b.spot('indium', 0.6, 0, 1);
    for (let i = 0; i < 9; i++) b.rock(0.2, 2.3 + (i % 3) * 0.36, -0.5 + Math.floor(i / 3) * 0.42, 0.45, 0xffd838, i, { rough: 1.1 }); b.spot('greenockite', 2.7, 0, 0.9);
  });
  deposit(b, 26.6, -6.2, 2.4, 1.3, 0xb07a4a, () => { for (let i = 0; i < 12; i++) b.crystal(0.24, 0.6, -1.4 + (i % 6) * 0.55, -0.6 + Math.floor(i / 6) * 0.55, (i % 3) * 0.16, i % 2 ? 0x7a4a2a : 0x4a2a1e, { f: 'gloss', n: 4, rz: ((i * 0.7) % 1) - 0.5 }); b.spot('tinstone', 0, 0, 0.8); });
  deposit(b, 5.4, -13.2, 3, 1.4, 0x9aa4bc, () => { for (let i = 0; i < 18; i++) { const s = 0.36 + (i % 3) * 0.14; b.box(s, s, s, -1.9 + (i % 9) * 0.48, -0.4 + Math.floor(i / 9) * 0.55, (i % 3) * 0.12, 0x9aa2b2, { f: 'metal', c: 0.01, ry: i * 0.6, rz: (i % 2) * 0.3 }); } b.spot('galena', 0, 0, 0.9); });
  deposit(b, 14.2, -15, 2.7, 1.5, 0xb0b8d0, () => { for (let i = 0; i < 26; i++) { const a = -1.1 + (i / 25) * 2.2; b.crystal(0.06, 1.2 + (i % 4) * 0.22, a * 0.6, -0.8, (i % 4) * 0.12, i % 3 ? 0x8a94aa : 0xc0c8d8, { f: 'metal', rz: -a * 0.75, n: 4 }); } b.spot('stibnite', 0, 0, 0.8); });
  deposit(b, 24, -14, 3.6, 1.5, 0xe08050, () => { for (let i = 0; i < 40; i++) b.ball(0.18 + (i % 4) * 0.05, -2.5 + ((i * 0.618) % 1) * 5, -0.55 + (i % 3) * 0.5, (i % 3) * 0.14, [0xb85a38, 0xd07a50, 0x9a4630][i % 3], { n: 9 }); b.spot('bauxite', 0, 0, 0.9); });
}
