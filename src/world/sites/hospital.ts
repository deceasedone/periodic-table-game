import * as THREE from 'three';
import type { Builder } from '../builder';
import { deposit } from '../ground';
import { C, COOL, WHITE, bottle, chair, cupboard, monitor, pane, person, plant, room, shelf, table } from '../kit';

const H = 3.7, F = [0.2, 4.2, 8.2];

/** A bed on wheels, head to the left. */
function bed(b: Builder, x: number, z: number, blanket: number) {
  b.box(2, 0.1, 0.92, x, 0.5, z, C.white);
  b.box(1.95, 0.16, 0.88, x, 0.62, z, 0xfbf7ee, { c: 0.06 });
  b.box(1.25, 0.12, 0.94, x + 0.36, 0.73, z, blanket, { c: 0.05 });
  b.box(0.42, 0.13, 0.62, x - 0.72, 0.76, z, C.white, { c: 0.06, rz: 0.12 });
  b.on(0.06, 0.95, 0.9, x - 1.02, 0.12, z, C.steel);
  b.on(0.06, 0.7, 0.9, x + 1.02, 0.12, z, C.steel);
  for (const sx of [-0.9, 0.9]) for (const sz of [-0.36, 0.36]) { b.cyl(0.03, 0.03, 0.36, x + sx, 0.12, z + sz, C.steel, { f: 'metal', n: 8 }); b.cyl(0.07, 0.07, 0.04, x + sx, 0.07, z + sz + 0.02, C.dark, { n: 10, rx: Math.PI / 2 }); }
}

export function hospital(b: Builder) {
  // ---- ground floor ----
  const xray = room(b, { x: 0.3, y: F[0], w: 8.7, h: H, wall: 0x9cc7c4, lower: 0x5f9c98, floor: 'tiles', f1: 0xe8e2d4, f2: 0xb9d2cc, light: COOL }, () => {
    b.on(2.3, 0.7, 0.9, 2.6, 0, -2.6, C.white, { c: 0.08 });
    b.box(2.4, 0.12, 1, 2.6, 0.76, -2.6, 0x54718a, { c: 0.05 });
    // The patient lies on the table, under the X-ray head on its ceiling rail.
    b.box(1.4, 0.24, 0.46, 2.8, 0.94, -2.6, C.sea, { c: 0.1 });
    person(b, 2.55, 0.82, -2.6, { pose: 'lie', skin: 0xd79b6c });
    b.box(4.2, 0.1, 0.16, 2.7, H - 0.1, -2.6, C.steel, { f: 'metal' });
    b.cyl(0.09, 0.09, 1.05, 2.9, H - 1.15, -2.6, C.steel, { f: 'metal' });
    b.box(0.62, 0.46, 0.56, 2.9, 2.36, -2.6, C.white, { c: 0.07 });
    b.cyl(0.14, 0.22, 0.2, 2.9, 1.96, -2.6, C.dark);
    // The picture: a chest and spine, with the stomach a blur until it is fixed.
    b.box(2.3, 1.75, 0.14, 6.3, 1.95, -5.86, C.dark);
    b.box(2.12, 1.58, 0.02, 6.3, 1.95, -5.78, 0x0f2a3c, { f: 'glow', c: 0 });
    const bone = 0xbfe4ea;
    for (let i = 0; i < 7; i++) b.box(0.13, 0.12, 0.02, 6.3, 1.38 + i * 0.19, -5.76, bone, { f: 'glow', glow: 0.8, c: 0 });
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.ring(0.42 - i * 0.03, 0.022, 6.3, 1.88 + i * 0.17, -5.76, bone, { f: 'glow', glow: 0.75, arc: 1.3, rz: s > 0 ? -0.3 : Math.PI - 1, n: 12 });
    b.when('xray', 'broken', () => b.ball(0.3, 6.45, 1.55, -5.8, 0x31566a, { f: 'glow', n: 14, sy: 0.7 }));
    b.when('xray', 'fixed', () => { b.ball(0.25, 6.5, 1.52, -5.8, 0xffffff, { f: 'glow', glow: 1.7, n: 16, sy: 0.75, rz: 0.5 }); b.tube([[6.33, 2.3, -5.74], [6.34, 1.9, -5.72], [6.4, 1.66, -5.7]], 0.045, 0xffffff, { f: 'glow', glow: 1.7 }); });
    b.machine('xray', 6.5, 2.2, -5.4);
    table(b, 6.5, -3.2, 1.9, 0.8, 0.86, C.white, C.steel);
    b.at(6.5, 0.86, -3.2, () => { monitor(b, -0.4, 0, 0, 0.6, 0x8fd8e8, 'text'); b.on(0.5, 0.03, 0.18, 0.25, 0, 0.2, C.dark); b.cyl(0.05, 0.04, 0.12, 0.7, 0, 0.1, C.red, { n: 10 }); });
    person(b, 6.7, 0, -1.9, { coat: true, top: C.blue, ry: Math.PI * 0.9, pose: 'reach' });
    // Lead apron on its hook, and the screen that glows.
    b.box(0.9, 0.08, 0.1, 4.55, 2.2, -5.86, C.wood);
    b.box(0.66, 1.05, 0.13, 4.55, 1.62, -5.82, 0x3f6fb0, { c: 0.05 });
    b.box(0.3, 0.3, 0.12, 4.55, 2.12, -5.82, 0x3f6fb0, { c: 0.05 });
    b.box(0.68, 0.07, 0.15, 4.55, 1.52, -5.81, C.navy);
    b.spot('apron', 4.55, 1.75, -5.6);
    b.on(0.5, 1.5, 0.4, 1.05, 0, -5.4, C.steel);
    b.box(0.62, 0.72, 0.06, 1.05, 1.55, -5.1, C.dark);
    b.box(0.52, 0.62, 0.02, 1.05, 1.55, -5.06, 0x86f08c, { f: 'glow', glow: 1.1, c: 0 });
    b.spot('screen', 1.05, 1.55, -5);
    plant(b, 8.15, 0, -1.2, 0.9, C.teal);
  });
  b.problemRooms.set('xray', xray);

  const scan = room(b, { x: 9.3, y: F[0], w: 9.2, h: H, wall: 0xf0c9a8, lower: 0xd98f6d, floor: 'tiles', f1: 0xf0e8d8, f2: 0xe2c2a5 }, () => {
    pane(b, 1.4, 2.2, 1.3, 1.2);
    // The scanner: a ring with a bore, a bed that slides in, and the coil visible in a cut-out.
    b.at(5.1, 0, -3.3, () => {
      b.shade(0, 0, 0, 3, 1.8);
      b.lathe([[0.72, -0.95], [0.86, -1.02], [1.5, -1.02], [1.68, -0.86], [1.7, 0], [1.68, 0.86], [1.5, 1.02], [0.86, 1.02], [0.72, 0.95], [0.72, -0.95]], 0, 1.62, 0, C.white, { f: 'gloss', rx: Math.PI / 2, n: 44 });
      b.ring(1.18, 0.05, 0, 1.62, 1.03, C.steel, { f: 'metal', n: 44 });
      b.ring(0.78, 0.035, 0, 1.62, 1.03, C.teal, { n: 40 });
      b.when('scanner', 'broken', () => b.ring(0.98, 0.035, 0, 1.62, 1.04, 0xff5a36, { f: 'glow', glow: 1.7, n: 44 }));
      b.when('scanner', 'fixed', () => b.ring(0.98, 0.035, 0, 1.62, 1.04, 0x66e4ff, { f: 'glow', glow: 2, n: 44 }));
      b.on(2.6, 0.5, 1.5, 0, 0, -0.1, C.paper, { c: 0.1 });
      b.on(0.75, 0.75, 2.2, 0, 0, 1.75, C.white, { c: 0.06 });
      b.box(0.68, 0.1, 2.9, 0, 0.88, 1.3, 0x54718a, { c: 0.04 });
      b.box(0.44, 0.24, 1.4, 0, 1.04, 1.3, C.sea, { c: 0.1 });
      b.ball(0.13, 0, 1.12, 0.48, 0xa86b43, { n: 12 });
      for (let i = 0; i < 3; i++) b.cyl(0.11, 0.11, 0.5, -0.5 + i * 0.5, 3.1, -0.4, C.steel, { f: 'metal', n: 12 });
      b.tube([[-0.5, 3.4, -0.4], [-0.5, 3.66, -0.4]], 0.05, C.copper, { f: 'metal' });
      b.box(0.5, 0.16, 0.05, 1.05, 0.95, 1.05, C.dark);
      b.when('scanner', 'fixed', () => b.box(0.4, 0.09, 0.02, 1.05, 0.95, 1.08, 0x7ff0c0, { f: 'glow', glow: 1.6, c: 0 }));
      b.when('scanner', 'broken', () => b.box(0.4, 0.09, 0.02, 1.05, 0.95, 1.08, 0xff5a36, { f: 'glow', glow: 1.6, c: 0 }));
      b.spot('coil', -1.2, 1.75, 1.1);
      b.machine('scanner', 0, 2.55, 1);
    });
    b.at(8.1, 0, -4.7, () => {
      cupboard(b, 0, 0, 1.5, 0.95, 0.6, C.sea);
      bottle(b, -0.35, 0.95, 0.05, 0.34, 0xdfeff4, C.gold); bottle(b, -0.12, 0.95, 0.12, 0.26, 0xdfeff4, C.gold); bottle(b, 0.35, 0.95, 0, 0.3, C.pink);
      b.spot('injection', -0.25, 1.15, 0.2);
    });
    monitor(b, 1.35, 1.12, -4.75, 0.8, 0x9fe8d8, 'wave');
    cupboard(b, 1.35, -4.75, 1.7, 1.12, 0.6, C.cream);
    person(b, 2.3, 0, -2.2, { coat: true, top: C.red, ry: 0.9 });
  });
  b.problemRooms.set('scanner', scan);

  room(b, { x: 18.8, y: F[0], w: 8.4, h: H, wall: 0x8c9fc8, lower: 0x5f74a6, floor: 'check', f1: 0xe6e2da, f2: 0xaebbd4, light: COOL }, () => {
    // Radiotherapy: a gantry that turns around the patient.
    const g = new THREE.Group(), white = new THREE.MeshStandardMaterial({ color: C.white, roughness: 0.35, emissive: C.white, emissiveIntensity: 0.42 }), dark = new THREE.MeshStandardMaterial({ color: C.navy, roughness: 0.5, emissive: C.navy, emissiveIntensity: 0.5 });
    const part = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); };
    part(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 32).rotateX(Math.PI / 2), white, 0, 0, 0);
    part(new THREE.TorusGeometry(0.62, 0.05, 8, 32), dark, 0, 0, 0.27);
    part(new THREE.BoxGeometry(0.9, 0.5, 1.7), white, 0, 1.12, 0.75);
    part(new THREE.CylinderGeometry(0.32, 0.2, 0.4, 20), dark, 0, 0.75, 1.3);
    b.at(4.2, 1.72, -4.7, () => b.moving(g, (t) => { g.rotation.z = Math.sin(t * 0.22) * 0.75; }));
    b.on(2.3, 2.9, 0.7, 4.2, 0, -5.6, 0xdfe3ea, { c: 0.08 });
    b.on(0.5, 0.72, 1.6, 4.2, 0, -2.6, C.dark, { c: 0.05 });
    b.box(0.66, 0.1, 2.3, 4.2, 0.78, -2.9, C.steel, { c: 0.04 });
    b.box(0.42, 0.22, 1.35, 4.2, 0.93, -2.6, C.sea, { c: 0.1 });
    b.ball(0.13, 4.2, 0.98, -3.45, 0xf1c6a0, { n: 12 });
    b.spot('radiotherapy', 4.2, 2.75, -3.4);
    table(b, 7.2, -3.6, 1.5, 0.8, 0.8, C.cream);
    b.at(7.2, 0.8, -3.6, () => { monitor(b, 0, 0, 0, 0.8, 0xffc56b, 'bars'); });
    chair(b, 7.2, -2.7, C.blue, Math.PI);
    person(b, 7.2, 0, -2.6, { pose: 'sit', top: C.plum, coat: false, ry: Math.PI });
    shelf(b, 1.35, 1.5, -5.75, 1.8, 3, 0.5, C.cream);
    plant(b, 0.9, 0, -4.8, 1.1);
  });

  // ---- first floor ----
  room(b, { x: 0.3, y: F[1], w: 8.7, h: H, wall: 0xf2d9b0, lower: 0xc7a06b, floor: 'boards', f1: 0xc98d5a, f2: 0xb87c4b }, () => {
    pane(b, 2.2, 2.25, 1.5, 1.35); pane(b, 6.6, 2.25, 1.5, 1.35);
    bed(b, 2.4, -3.6, C.teal);
    person(b, 2.3, 0.74, -3.6, { pose: 'lie', skin: 0x7a4a30 });
    bed(b, 6.5, -3.6, C.gold);
    person(b, 6.4, 0.74, -3.6, { pose: 'lie', skin: 0xf1c6a0, hair: 0x9a5b2c });
    // One leg in plaster, held up by a pulley.
    b.tube([[6.7, 0.86, -3.45], [7.1, 1.06, -3.4], [7.5, 1.22, -3.4]], 0.11, 0xffffff, { n: 8 });
    b.tube([[7.4, 1.25, -3.4], [7.42, 2.5, -3.5], [7.7, 2.5, -4]], 0.012, C.steel, { smooth: false });
    b.on(0.05, 2.6, 0.05, 7.7, 0, -4, C.steel, { f: 'metal' });
    b.spot('cast', 7.3, 1.35, -3.2);
    b.cyl(0.022, 0.022, 2.1, 1, 0, -4.1, C.steel, { f: 'metal', n: 8 }); b.cyl(0.24, 0.24, 0.05, 1, 0, -4.1, C.dark);
    b.box(0.5, 0.03, 0.03, 1, 2.1, -4.1, C.steel, { f: 'metal' });
    b.box(0.26, 0.4, 0.1, 0.84, 1.86, -4.08, 0xd8f0f4, { f: 'gloss', c: 0.04 });
    b.tube([[0.84, 1.66, -4.05], [0.9, 1.2, -3.9], [1.5, 0.9, -3.7]], 0.012, 0xd8f0f4);
    b.spot('drip', 0.84, 1.9, -3.95);
    b.cyl(0.12, 0.12, 0.95, 4.4, 0, -5.4, 0x3f8f5a, { f: 'gloss' }); b.ball(0.12, 4.4, 0.95, -5.4, C.white, { f: 'gloss' }); b.cyl(0.04, 0.04, 0.16, 4.4, 1.04, -5.4, C.brass, { f: 'metal' });
    b.spot('oxygen', 4.4, 1.35, -5.2);
    cupboard(b, 4.5, -3.2, 0.7, 0.72, 0.5, C.cream);
    b.on(0.34, 0.2, 0.24, 4.42, 0.72, -3.2, C.white); b.box(0.09, 0.02, 0.2, 4.42, 0.925, -3.2, C.red, { c: 0 }); b.box(0.24, 0.02, 0.07, 4.42, 0.926, -3.2, C.red, { c: 0 });
    b.spot('dressing', 4.45, 0.95, -3);
    b.at(8.1, 0, -1.6, () => { b.on(0.5, 0.8, 0.5, 0, 0, 0, C.sea, { c: 0.05 }); b.on(0.42, 0.34, 0.4, 0, 0.8, 0, C.gold, { c: 0.05 }); b.cyl(0.09, 0.13, 0.2, 0, 1.14, 0, C.dark); b.ring(0.13, 0.02, 0, 0.98, 0.21, C.ink); });
    b.spot('portable', 8.1, 1.15, -1.4);
    person(b, 3.1, 0, -1.7, { top: 0x7cc4b8, legs: 0x5f9c98, ry: -0.7 });
  });

  const theatre = room(b, { x: 9.3, y: F[1], w: 9.2, h: H, wall: 0x8fc7b0, lower: 0x4f9480, floor: 'tiles', f1: 0xdcebe2, f2: 0xa9cfc0, light: WHITE, lamps: [1.5, 7.7] }, () => {
    b.on(0.55, 0.7, 0.55, 4.4, 0, -3.1, C.steel, { f: 'metal' });
    b.box(2.5, 0.14, 0.86, 4.4, 0.8, -3.1, 0x3d5a6c, { c: 0.05 });
    b.box(2.1, 0.26, 0.8, 4.6, 0.98, -3.1, 0x5fb09b, { c: 0.11 });
    person(b, 4.1, 0.85, -3.1, { pose: 'lie', skin: 0xe8b48c });
    // The operating lamp.
    b.tube([[4.4, H, -3.4], [4.4, 3.1, -3.4], [4.9, 2.85, -3.2]], 0.05, C.steel, { f: 'metal' });
    b.cyl(0.62, 0.42, 0.16, 4.95, 2.6, -3.1, C.white, { f: 'gloss', n: 24 });
    for (let i = 0; i < 7; i++) { const a = i * 0.9, r = i ? 0.32 : 0; b.cyl(0.11, 0.11, 0.02, 4.95 + Math.cos(a) * r, 2.585, -3.1 + Math.sin(a) * r, WHITE, { f: 'glow', glow: 3, n: 12 }); }
    b.halo(4.95, 2.5, -2.7, WHITE, 2.4);
    person(b, 3.7, 0, -1.9, { top: 0x4fa08c, legs: 0x4fa08c, hair: 0x5fb09b, mask: true, ry: Math.PI * 0.8, pose: 'reach' });
    person(b, 5.4, 0, -4.4, { top: 0x4fa08c, legs: 0x4fa08c, hair: 0x5fb09b, mask: true, ry: 0.2, pose: 'reach' });
    // A big model of the joint on the wall, with the stem missing until it is fixed.
    b.box(1.7, 2.1, 0.1, 7.75, 1.95, -5.9, C.navy);
    const bone = 0xf3e3c2;
    b.tube([[7.95, 0.98, -5.76], [7.95, 1.6, -5.76], [7.9, 1.95, -5.76]], 0.15, bone, { n: 10 });
    b.lathe([[0, 0], [0.42, 0.06], [0.5, 0.3], [0.38, 0.5], [0, 0.52]], 7.4, 2.35, -5.74, bone, { rz: -0.6, n: 18 });
    b.when('hip', 'broken', () => { b.ball(0.2, 7.5, 2.28, -5.7, 0xc9785a, { n: 14 }); b.tube([[7.9, 1.95, -5.7], [7.75, 2.15, -5.7], [7.6, 2.25, -5.7]], 0.09, 0xc9785a); });
    b.when('hip', 'fixed', () => { b.ball(0.2, 7.5, 2.28, -5.66, 0xeaf2f8, { f: 'metal', n: 18 }); b.tube([[7.95, 1.1, -5.6], [7.93, 1.8, -5.6], [7.75, 2.12, -5.6], [7.55, 2.26, -5.62]], 0.075, 0xcfd9e4, { f: 'metal', n: 16 }); b.halo(7.6, 2.2, -5.4, 0xffe2a0, 1.6); });
    b.machine('hip', 6.6, 2.1, -5.4);
    table(b, 1.4, -3.4, 1.4, 0.6, 0.9, C.steel, C.steel);
    b.on(1.3, 0.02, 0.5, 1.4, 0.9, -3.4, 0x5fb09b, { c: 0 });
    for (let i = 0; i < 6; i++) b.box(0.03, 0.02, 0.3, 0.95 + i * 0.1, 0.93, -3.4, C.steel, { f: 'metal', c: 0 });
    b.box(0.36, 0.02, 0.1, 1.75, 0.94, -3.32, 0x8fa0b4, { f: 'metal' }); for (let i = 0; i < 4; i++) b.cyl(0.02, 0.02, 0.03, 1.62 + i * 0.09, 0.945, -3.32, C.ink, { n: 6 });
    b.spot('plate', 1.75, 1.05, -3.2);
    bottle(b, 0.85, 0.92, -3.5, 0.36, 0x7a3b1d, C.gold);
    b.spot('antiseptic', 0.85, 1.25, -3.35);
    b.on(0.7, 1.7, 0.6, 2.3, 0, -5.4, C.cream, { c: 0.05 }); monitor(b, 2.3, 1.7, -5.3, 0.8, 0x74f09a, 'wave');
  });
  b.problemRooms.set('hip', theatre);

  room(b, { x: 18.8, y: F[1], w: 8.4, h: H, wall: 0xd9a9b8, lower: 0xa86a80, floor: 'check', f1: 0xf0e4e0, f2: 0xd8b6bc }, () => {
    // Nuclear medicine: a camera above a couch, lead pots and a locked cabinet.
    b.on(2, 0.62, 0.8, 3.3, 0, -3, C.white, { c: 0.06 });
    b.box(2.1, 0.12, 0.86, 3.3, 0.68, -3, C.plum, { c: 0.05 });
    b.box(1.35, 0.22, 0.44, 3.45, 0.85, -3, C.cream, { c: 0.1 });
    person(b, 3.2, 0.74, -3, { pose: 'lie', skin: 0x5e3a28 });
    for (const s of [-1, 1]) b.on(0.3, 2.3, 0.4, 3.3 + s * 1.35, 0, -4.2, C.white, { c: 0.06 });
    b.box(1.5, 0.4, 1, 3.3, 1.85, -3.2, C.white, { c: 0.08 }); b.box(1.3, 0.05, 0.85, 3.3, 1.63, -3.2, C.dark);
    b.box(2.6, 0.24, 0.4, 3.3, 2.35, -4.2, C.white, { c: 0.06 });
    cupboard(b, 6.8, -5.2, 2, 0.95, 0.7, C.cream);
    b.cyl(0.17, 0.19, 0.3, 6.3, 0.95, -5.15, 0x6c7484, { f: 'metal' }); b.cyl(0.12, 0.17, 0.08, 6.3, 1.25, -5.15, 0x4c5464, { f: 'metal' }); b.ball(0.05, 6.3, 1.36, -5.15, C.gold);
    b.spot('tracer', 6.3, 1.25, -4.9);
    b.box(1, 1.1, 0.4, 7.3, 2.25, -5.75, C.steel, { f: 'metal', c: 0.04 }); b.box(0.84, 0.94, 0.03, 7.3, 2.25, -5.53, 0xa8d8e8, { f: 'glass' }); b.box(0.14, 0.2, 0.06, 7.72, 2.2, -5.5, C.gold, { f: 'metal' });
    for (let i = 0; i < 4; i++) bottle(b, 7 + i * 0.19, 1.86 + (i % 2) * 0.42, -5.68, 0.26, i === 2 ? 0x8cf0c8 : C.cream, C.red);
    b.box(0.8, 0.02, 0.3, 7.3, 2.27, -5.72, C.steel);
    b.spot('bonecure', 7.3, 2.4, -5.4);
    monitor(b, 1.1, 1.2, -5.2, 0.8, 0xffa07a, 'bars'); cupboard(b, 1.1, -5.2, 1.4, 1.2, 0.6, C.pink);
    person(b, 5.5, 0, -2, { coat: true, top: C.teal, ry: -1, pose: 'reach' });
  });

  // ---- top floor ----
  room(b, { x: 4.6, y: F[2], w: 9, h: H, wall: 0xa9c1e6, lower: 0x6f8fc4, floor: 'boards', f1: 0xd6a878, f2: 0xc59666 }, () => {
    pane(b, 1.6, 2.2, 1.6, 1.3);
    // Heart clinic, with a large model heart.
    b.at(4.7, 0, -4.2, () => {
      b.cyl(0.5, 0.6, 0.8, 0, 0, 0, C.cream, { n: 24 });
      b.ball(0.5, 0, 1.45, 0, 0xc9402f, { f: 'gloss', n: 22, sy: 1.2, rz: 0.35 });
      b.ball(0.36, 0.34, 1.75, 0.05, 0xb03428, { f: 'gloss', n: 18 });
      b.tube([[-0.1, 1.8, 0], [-0.1, 2.35, 0], [0.25, 2.55, 0], [0.5, 2.25, 0]], 0.11, 0xe0644a, { f: 'gloss' });
      b.tube([[0.2, 1.9, 0.12], [0.25, 2.3, 0.1]], 0.1, 0x4f78c0, { f: 'gloss' });
      b.box(0.36, 0.44, 0.12, -0.75, 1.95, 0.2, 0xcfd6de, { f: 'metal', c: 0.05 }); b.box(0.26, 0.16, 0.03, -0.75, 1.88, 0.27, C.teal);
      b.tube([[-0.62, 1.95, 0.24], [-0.3, 2.3, 0.45], [0.1, 1.9, 0.6], [0.15, 1.5, 0.56]], 0.022, C.gold, { f: 'metal' });
      b.ball(0.05, 0.15, 1.47, 0.58, 0xffffff, { f: 'metal', n: 10 });
      b.spot('pacemaker', -0.75, 1.95, 0.4);
      b.spot('lead', 0.2, 1.42, 0.7);
    });
    table(b, 7.5, -3.8, 1.7, 0.8); b.at(7.5, 0.78, -3.8, () => { monitor(b, 0.2, 0, 0, 0.75, 0xff7a6a, 'wave'); b.on(0.24, 0.03, 0.3, -0.5, 0, 0.1, C.white); });
    chair(b, 7.4, -2.7, C.teal, Math.PI); person(b, 7.4, 0, -2.65, { pose: 'sit', coat: true, top: C.navy, ry: Math.PI });
    person(b, 2.4, 0, -2, { top: C.gold, legs: C.plum, ry: 0.8 });
    shelf(b, 1.6, 1, -5.75, 1.7, 1, 0.4, C.cream);
    plant(b, 8.5, 0, -5.3, 1.1);
  });
  room(b, { x: 13.9, y: F[2], w: 7.8, h: H, wall: 0xb8d8e8, lower: 0x7fb0c8, floor: 'tiles', f1: 0xe4eef0, f2: 0xb8d0d8, light: COOL }, () => {
    for (let i = 0; i < 3; i++) {
      const x = 1.4 + i * 1.35;
      b.lathe([[0, 0], [0.48, 0], [0.52, 0.1], [0.52, 1.15], [0.36, 1.35], [0.2, 1.4], [0.2, 1.55], [0, 1.55]], x, 0.1, -4.4, 0xdfe8ee, { f: 'metal', n: 24 });
      b.cyl(0.24, 0.24, 0.1, x, 1.62, -4.4, C.blue, { n: 18 }); b.ring(0.52, 0.02, x, 0.5, -4.4, C.blue, { rx: Math.PI / 2 });
      b.halo(x, 1.8, -4.2, 0xcfeaff, 1.3);
    }
    b.spot('fridge', 2.75, 1.3, -3.8);
    cupboard(b, 6.4, -5, 1.8, 2.3, 0.8, C.white); b.box(0.5, 0.16, 0.03, 6.4, 2, -4.57, 0x7fe0ff, { f: 'glow', glow: 1.3, c: 0 });
    table(b, 5.4, -2.5, 1.9, 0.8, 0.9, C.white, C.steel);
    b.at(5.4, 0.9, -2.5, () => { b.on(0.18, 0.05, 0.26, -0.4, 0, 0, C.dark); b.tube([[-0.4, 0.05, -0.08], [-0.44, 0.3, -0.06], [-0.4, 0.42, 0.06]], 0.035, C.white); b.cyl(0.035, 0.03, 0.18, -0.4, 0.2, 0.08, C.dark, { rx: 0.4, n: 10 }); for (let i = 0; i < 5; i++) b.cyl(0.025, 0.025, 0.15, 0.1 + i * 0.09, 0.02, 0.05, [C.red, C.gold, C.teal, C.pink, C.blue][i], { f: 'gloss', n: 8 }); });
    person(b, 5.2, 0, -3.5, { coat: true, top: C.gold, pose: 'reach', ry: 0.1 });
  });

  // ---- outside ----
  b.box(17.8, 0.4, 6.5, 13.2, 12.25, -3, 0xf2e4c8, { c: 0.05 });
  b.box(9.4, 0.16, 6.2, 24.2, 8.3, -3, 0xe9d8ba); b.box(4.2, 0.16, 6.2, 2.2, 8.3, -3, 0xe9d8ba);
  for (const [x, w] of [[24.6, 5.4], [2.2, 4.1]]) { b.box(w, 0.6, 0.12, x, 8.7, -0.1, C.cream); for (let i = 0; i <= w / 0.9; i++) b.on(0.07, 0.62, 0.14, x - w / 2 + i * 0.9, 8.4, -0.1, C.teal); }
  plant(b, 23, 8.38, -1.2, 1.4); plant(b, 26.2, 8.38, -1.4, 1.5, C.teal);
  b.box(2.2, 0.08, 0.7, 24.6, 8.85, -2.5, C.oak); b.on(0.1, 0.44, 0.6, 23.8, 8.38, -2.5, C.dark); b.on(0.1, 0.44, 0.6, 25.4, 8.38, -2.5, C.dark);
  person(b, 24.9, 8.4, -2.4, { pose: 'sit', top: C.teal, coat: true });
  // Rooftop sign.
  b.box(7.4, 1.3, 0.3, 13.8, 13.3, -0.6, C.ink, { c: 0.06 }); for (const x of [10.8, 16.8]) b.on(0.14, 0.6, 0.14, x, 12.3, -0.7, C.steel);
  b.at(10.95, 13.3, -0.43, () => { b.box(0.8, 0.26, 0.06, 0, 0, 0, 0xff5548, { f: 'glow', glow: 2, c: 0.02 }); b.box(0.26, 0.8, 0.06, 0, 0, 0, 0xff5548, { f: 'glow', glow: 2, c: 0.02 }); });
  b.sign('Hospital', 14.4, 13.3, -0.42, 5, 0.85, '#fff0cc');
  b.on(1.8, 0.9, 1.6, 8, 12.4, -4, C.steel); b.on(1.4, 1.2, 1.4, 19, 12.4, -4.2, C.steel); b.cyl(0.4, 0.4, 0.1, 19, 13.6, -4.2, C.dark);

  // ---- underground ----
  deposit(b, 4, -17.6, 4.4, 2.6, 0xffd070, () => {
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26); b.ball(0.16 + (i % 4) * 0.08, Math.cos(a) * r * 3.3, Math.sin(a) * r * 1.6, 0.1 + (i % 3) * 0.1, i % 5 ? 0xffd98a : 0xfff6d8, { f: i % 5 ? 'glass' : 'gloss', n: 12 }); }
    b.halo(0, 0, 1.2, 0xffd27a, 7);
    b.spot('helium', 0, 0, 1);
  });
  deposit(b, 13.5, -11.2, 3, 1.9, 0xf6e6e0, () => {
    for (let i = 0; i < 15; i++) b.box(0.9 - (i % 3) * 0.2, 0.7 + (i % 4) * 0.2, 0.12, -2 + (i % 8) * 0.56, -0.7 + Math.floor(i / 8) * 0.8, (i % 3) * 0.16, i % 3 ? 0xf4e4da : 0xdcc4c0, { f: 'gloss', rz: (i * 0.7) % 1.2 - 0.6, ry: (i % 5) * 0.2 - 0.4 });
    b.halo(0, 0, 1.2, 0xffe8e0, 4); b.spot('barite', 0, 0, 0.9);
  });
  deposit(b, 23.4, -8, 3.8, 1.2, 0x2c2838, () => {
    for (let i = 0; i < 46; i++) b.rock(0.13 + (i % 3) * 0.05, -3.2 + (i % 16) * 0.42, -0.6 + Math.floor(i / 16) * 0.42 + Math.sin(i) * 0.1, 0.1, i % 4 ? 0x3c3648 : 0x9a5a44, i, { f: i % 4 ? 'metal' : 'gloss' });
    b.spot('sand', 0, 0, 0.9);
  });
  deposit(b, 5.2, -6.6, 3.8, 1, 0xffffff, () => {
    for (let i = 0; i < 24; i++) { const s = 0.3 + (i % 4) * 0.1; b.box(s, s, s, -3 + (i % 12) * 0.54, -0.35 + Math.floor(i / 12) * 0.5, (i % 3) * 0.12, i % 5 ? 0xffffff : 0xffdfe0, { f: 'gloss', rz: i * 0.3, ry: i * 0.5, c: 0.02 }); }
    b.halo(0, 0, 1, 0xffffff, 3.4); b.spot('salt', 0, 0, 0.8);
  });
  deposit(b, 22, -15.6, 3.2, 1.5, 0xf08a5a, () => {
    for (let i = 0; i < 20; i++) { const s = 0.36 + (i % 4) * 0.12; b.box(s * 1.2, s, s, -2.3 + (i % 10) * 0.52, -0.5 + Math.floor(i / 10) * 0.66, (i % 3) * 0.14, i % 3 ? 0xf09a6a : 0xf7c0a8, { f: 'gloss', rz: i * 0.4, ry: i * 0.6, c: 0.03 }); }
    b.halo(0, 0, 1, 0xff9a6a, 3.4); b.spot('potash', 0, 0, 0.9);
  });
}
