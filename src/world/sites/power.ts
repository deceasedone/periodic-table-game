import * as THREE from 'three';
import type { Builder } from '../builder';
import { deposit } from '../ground';
import { C, COOL, WHITE, crate, cupboard, monitor, person, pipeRun, room, table, tree } from '../kit';

const Y = 0.2;

export function power(b: Builder) {
  // ---- the reactor hall: one tall room ----
  room(b, { x: 0.4, y: Y, w: 12.6, h: 9.4, wall: 0x8fb8c4, lower: 0x4f7f90, floor: 'plain', f1: 0x9fb0b4, light: COOL, lamps: [2.4, 6.3, 10.4], power: 1.7 }, () => {
    // The core, sliced open and glowing under water.
    b.at(4.4, 0, -3.4, () => {
      b.on(5, 0.5, 3, 0, 0, 0, C.stone); for (const s of [-1, 1]) b.on(0.45, 4.2, 3, s * 2.35, 0.4, 0, C.stone, { c: 0.05 }); b.on(4.4, 4.2, 0.35, 0, 0.4, -1.3, 0x7f9298);
      b.box(4.24, 3.7, 2.3, 0, 2.4, 0.1, 0x3aa8e8, { f: 'glass', c: 0 }); b.box(4.24, 3.6, 0.02, 0, 2.35, -1.1, 0x1f6fc0, { f: 'glow', glow: 0.8, c: 0 });
      for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) { const x = -1.5 + i * 0.3, z = -0.35 + j * 0.6; b.cyl(0.075, 0.075, 1.9, x, 0.75, z, 0x8ae0ff, { f: 'glow', glow: i % 2 ? 1.5 : 2.1, n: 8 }); }
      b.box(3.6, 0.12, 1.4, 0, 0.72, 0, C.steel, { f: 'metal' }); b.box(3.6, 0.1, 1.4, 0, 2.72, 0, C.steel, { f: 'metal' });
      b.halo(0, 1.7, 1.2, 0x4ab8ff, 6); b.halo(0, 1.7, 1, 0x7ad8ff, 3);
      b.spot('fuel', -0.6, 1.5, 1.3); b.spot('tubes', 1.2, 2.45, 1.2);
      for (let i = 0; i < 5; i++) b.cyl(0.06, 0.06, 3, -1.35 + i * 0.67, 2.9 + (i % 2) * 0.25, 0.1, 0x3a4152, { f: 'metal', n: 10 });
      b.box(3.8, 0.26, 0.9, 0, 6.2, 0.1, C.gold); for (const s of [-1.7, 1.7]) b.on(0.14, 1.9, 0.14, s, 4.4, 0.1, C.gold); b.spot('rods', 0.65, 4.9, 0.5);
    });
    b.box(12.4, 0.35, 0.5, 6.3, 8.4, -2.6, C.gold); b.box(1.1, 0.5, 1, 9.6, 8.1, -2.6, C.red); b.cyl(0.025, 0.025, 2.1, 9.6, 5.8, -2.6, C.dark, { n: 6 });
    // Used fuel store and flask.
    b.at(10.2, 0, -3.8, () => {
      b.on(3.1, 0.3, 2.4, 0, 0, 0, C.stone); for (const s of [-1.45, 1.45]) b.on(0.24, 1.7, 2.4, s, 0.2, 0, C.stone); b.on(2.8, 1.7, 0.2, 0, 0.2, -1.1, 0x7f9298); b.box(2.66, 1.4, 2, 0, 1, 0.1, 0x46b8d8, { f: 'glass', c: 0 });
      for (let i = 0; i < 5; i++) b.on(0.3, 0.95, 0.3, -1 + i * 0.5, 0.35, 0, 0x7fd8f0, { f: 'glow', glow: 0.75, c: 0.02 }); b.halo(0, 0.8, 1.1, 0x5ac8e8, 2.6);
      b.spot('spent', 0, 1, 1.3);
    });
    b.cyl(0.42, 0.42, 1.35, 9.6, 4.45, -2.6, C.white, { n: 22, f: 'gloss' }); b.cyl(0.46, 0.46, 0.14, 9.6, 5.7, -2.6, C.red, { n: 22 }); b.cyl(0.46, 0.46, 0.14, 9.6, 4.4, -2.6, C.red, { n: 22 }); b.spot('spent2', 9.6, 5.1, -2.1);
    // A gallery along the back wall.
    b.box(5, 0.14, 1.5, 10, 4, -5.2, C.steel); for (let i = 0; i < 8; i++) b.on(0.04, 0.9, 0.04, 7.6 + i * 0.68, 4.07, -4.5, C.gold); b.box(4.9, 0.05, 0.05, 10, 4.97, -4.5, C.gold);
    b.at(0, 4.07, 0, () => { cupboard(b, 8.4, -5.6, 1.2, 1, 0.5, C.cream); b.cyl(0.13, 0.13, 0.34, 8.4, 1, -5.55, 0xcfeaf0, { f: 'glass' }); b.rock(0.09, 8.4, 1.12, -5.55, 0x8a8a94, 3, { f: 'metal' }); b.spot('thorium', 8.4, 1.25, -5.3); b.at(11.6, 0, -5.5, () => { b.on(0.9, 0.12, 0.5, 0, 0, 0, C.dark); for (let i = 0; i < 4; i++) b.cyl(0.05, 0.05, 1.5, -0.3 + i * 0.2, 0.1, 0, 0xb8a8d8, { f: 'metal', n: 10 }); b.box(0.9, 0.1, 0.3, 0, 1.55, 0, C.dark); }); b.spot('absorber', 11.6, 1.1, -5.1); person(b, 10.4, 0, -5, { top: C.gold, hat: C.white, ry: -0.4 }); });
    b.box(2.3, 1.2, 0.1, 10.3, 6.95, -5.88, C.dark); b.box(2.1, 1, 0.02, 10.3, 6.95, -5.81, 0x17404a, { f: 'glow', c: 0 }); for (let i = 0; i < 7; i++) b.box(0.18, 0.2 + ((i * 7) % 5) * 0.13, 0.02, 9.5 + i * 0.27, 6.7 + ((i * 7) % 5) * 0.065, -5.79, i === 4 ? C.gold : 0x7fe0d0, { f: 'glow', glow: 1.3, c: 0 });
    person(b, 7.9, 0, -1.7, { top: C.gold, hat: C.white, ry: 2.4, pose: 'reach' }); person(b, 1.0, 0, -1.4, { coat: true, top: C.red, ry: 0.6 });
  });
  b.at(0, 0, 0, () => pipeRun(b, [[8, 6.6, -0.3], [13.2, 6.6, -0.3]].map((p) => [p[0], p[1], p[2] - 5]) as [number, number, number][], 0.2, C.red));

  // ---- the turbine hall ----
  room(b, { x: 13.4, y: Y, w: 13.4, h: 4.6, wall: 0xdcb27a, lower: 0x9a5f45, floor: 'tiles', f1: 0xc8bcae, f2: 0xa89888, lamps: [2, 6.7, 11.4], power: 1.35 }, () => {
    // Steam turbine with its casing off, then the generator.
    b.on(7.6, 0.55, 2, 4.8, 0, -3.6, C.stone); b.on(3.4, 0.55, 2, 10.6, 0, -3.6, C.stone);
    const g = new THREE.Group(), steel = new THREE.MeshStandardMaterial({ color: 0xc4ced8, metalness: 0.8, roughness: 0.32, emissive: 0x6a7078, emissiveIntensity: 0.4 }), dark = new THREE.MeshStandardMaterial({ color: 0x59616e, metalness: 0.7, roughness: 0.4, emissive: 0x30343c, emissiveIntensity: 0.4 });
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 10.2, 16).rotateZ(Math.PI / 2), dark));
    const bladeGeo = new THREE.BoxGeometry(0.1, 1, 0.13).translate(0, 0.5, 0), blades: THREE.Matrix4[] = [];
    for (let s = 0; s < 9; s++) { const x = -4.3 + s * 0.62, r = 0.62 + s * 0.085; g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.3 + s * 0.02, 0.3 + s * 0.02, 0.2, 20).rotateZ(Math.PI / 2).translate(x, 0, 0), dark)); for (let i = 0; i < 18; i++) blades.push(new THREE.Matrix4().makeRotationX((i / 18) * Math.PI * 2).setPosition(x, 0, 0).multiply(new THREE.Matrix4().makeRotationY(0.6)).multiply(new THREE.Matrix4().makeScale(1, r + 0.2, 1))); }
    const many = new THREE.InstancedMesh(bladeGeo, steel, blades.length); blades.forEach((m, i) => many.setMatrixAt(i, m)); many.computeBoundingSphere(); g.add(many);
    b.at(6.4, 2, -3.6, () => b.moving(g, (t) => { g.rotation.x = t * 2.2; }));
    for (const x of [1.6, 7.9]) { b.on(0.5, 1.5, 1, x, 0.5, -3.6, C.teal, { c: 0.06 }); }
    b.slab([[-0.2, 0], [6, 0], [6, 1.75], [0, 1.25]], 0.3, 1.8, 2, -5, C.teal, { c: 0.05, f: 'gloss' }); b.spot('blades', 4.6, 2.5, -2.6);
    b.cyl(1.35, 1.35, 2.7, 10.6, 0.65, -3.6, C.gold, { rz: Math.PI / 2, n: 32, open: true }); for (let i = 0; i < 9; i++) b.ring(1.22, 0.1, 9.45 + i * 0.29, 2, -3.6, C.copper, { f: 'metal', ry: Math.PI / 2, n: 26 }); for (const s of [-1.4, 1.4]) b.ring(1.35, 0.1, 10.6 + s, 2, -3.6, C.dark, { ry: Math.PI / 2, n: 30 });
    b.box(2.3, 0.12, 0.1, 10.6, 2.3, -2.2, C.copper, { f: 'metal' }); b.spot('coils', 10.6, 2, -2.1);
    // A hot pipe, and the pump beside it.
    pipeRun(b, [[0.1, 3.7, -4.9], [2.2, 3.7, -4.9], [2.2, 2.6, -4.6]], 0.17, C.red); pipeRun(b, [[12.9, 0.5, -1.4], [12.9, 3.4, -5.4], [13.3, 3.4, -5.4]], 0.13, C.red);
    b.at(12.3, 0, -1.6, () => { b.on(0.9, 0.16, 0.6, 0, 0, 0, C.dark); b.cyl(0.27, 0.27, 0.7, 0, 0.14, 0, C.blue, { rz: Math.PI / 2, n: 18 }); for (let i = 0; i < 5; i++) b.ring(0.28, 0.02, -0.2 + i * 0.1, 0.49, 0, C.navy, { ry: Math.PI / 2, n: 18 }); }); b.spot('hotmagnet', 12.3, 0.7, -1.2);
    person(b, 8.3, 0, -1.6, { top: C.gold, hat: C.white, ry: 2.8, pose: 'reach' });
  });

  // ---- the battery hall ----
  const store = room(b, { x: 13.4, y: 5.1, w: 13.4, h: 3.9, wall: 0x86a8a0, lower: 0x44706a, floor: 'plain', f1: 0xb4b8b0, light: WHITE, lamps: [2, 6.7, 11.4] }, () => {
    for (let i = 0; i < 6; i++) {
      const x = 1.4 + i * 1.35;
      b.on(1.15, 2.4, 0.9, x, 0, -4.7, 0xe4e8e4, { c: 0.04 }); for (let k = 0; k < 4; k++) b.box(0.95, 0.42, 0.04, x, 0.42 + k * 0.52, -4.23, 0x39424e, { c: 0.02 });
      b.when('store', 'broken', () => { for (let k = 0; k < 4; k++) b.box(0.1, 0.1, 0.02, x + 0.36, 0.42 + k * 0.52, -4.2, 0x7a3428, { c: 0 }); });
      b.when('store', 'fixed', () => { for (let k = 0; k < 4; k++) b.box(0.56, 0.12, 0.02, x + 0.05, 0.42 + k * 0.52, -4.2, 0x6af0a0, { f: 'glow', glow: 1.9, c: 0 }); b.halo(x, 1.3, -3.9, 0x6af0a0, 2.4); });
    }
    b.machine('store', 4.8, 2.35, -4);
    b.box(2.3, 1.3, 0.1, 10.7, 2.35, -5.88, C.dark); b.when('store', 'broken', () => b.box(2.1, 1.1, 0.02, 10.7, 2.35, -5.82, 0x3a1c24, { f: 'glow', c: 0 })); b.when('store', 'fixed', () => { b.box(2.1, 1.1, 0.02, 10.7, 2.35, -5.82, 0x174a3a, { f: 'glow', c: 0 }); b.box(0.9, 0.44, 0.02, 10.6, 2.35, -5.8, 0x7af0a8, { f: 'glow', glow: 1.6, c: 0 }); });
    // The old nickel-cadmium shelf.
    b.on(2.4, 0.1, 0.8, 11.2, 0.5, -3.6, C.wood); b.on(2.4, 0.1, 0.8, 11.2, 0, -3.6, C.wood); for (const s of [-1.1, 1.1]) b.on(0.1, 0.55, 0.7, 11.2 + s, 0, -3.6, C.wood); for (let i = 0; i < 6; i++) { b.on(0.3, 0.42, 0.42, 10.3 + i * 0.36, 0.6, -3.6, i % 2 ? 0x8a6a3a : 0x7a7f52); for (const s of [-0.07, 0.07]) b.cyl(0.03, 0.03, 0.06, 10.3 + i * 0.36 + s, 1.02, -3.6, C.steel, { f: 'metal', n: 8 }); } b.spot('backup', 11.2, 1, -3.2);
    table(b, 8.9, -2, 1.2, 0.6); b.at(8.9, 0.78, -2, () => monitor(b, 0, 0, 0, 0.62, 0x7af0a8, 'wave')); person(b, 8.2, 0, -2.9, { top: C.gold, hat: C.white, ry: -2, pose: 'reach' });
  });
  b.problemRooms.set('store', store);

  // ---- a solar roof, a sign, a cooling tower behind ----
  b.box(14.1, 0.36, 6.5, 20.1, 9.45, -3, 0xf2e4c8, { c: 0.05 }); b.box(13.4, 0.4, 6.5, 6.7, 10.05, -3, 0xf2e4c8, { c: 0.05 });
  for (let i = 0; i < 5; i++) { const x = 15.1 + i * 2.5; b.box(2.2, 0.08, 2.3, x, 10.55, -2.2, 0x1c2348, { rx: 0.62, f: 'gloss', c: 0.02 }); for (let k = -2; k <= 2; k++) b.box(0.025, 0.09, 2.3, x + k * 0.44, 10.555, -2.19, 0x6a7ab0, { rx: 0.62, c: 0 }); b.box(2.26, 0.09, 0.05, x, 9.88, -1.26, C.steel); for (const s of [-0.8, 0.8]) b.on(0.07, 1.4, 0.07, x + s, 9.6, -3, C.steel); }
  b.spot('solar', 20.1, 10.6, -1.6);
  b.box(7.6, 1.2, 0.28, 6.7, 11.25, -0.5, C.ink, { c: 0.06 }); for (const x of [3.6, 9.8]) b.on(0.14, 0.7, 0.14, x, 10.2, -0.6, C.steel); b.sign('Power station', 6.7, 11.25, -0.34, 6.8, 0.84);
  for (const [x, s] of [[3, 1], [11.5, 0.82]]) { b.lathe([[4.9 * s, 0], [3.7 * s, 6 * s], [3.1 * s, 10.5 * s], [3.25 * s, 13.5 * s], [3.7 * s, 16 * s], [3.5 * s, 16 * s]], x, 0, -15, 0xcbbfb8, { n: 40 }); b.lathe([[3.27 * s, 13.6 * s], [3.44 * s, 14.4 * s]], x, 0, -14.99, C.red, { n: 40 }); }
  const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false });
  for (const [x, y] of [[3, 16], [11.5, 13]]) for (let i = 0; i < 6; i++) { const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), steamMat); b.at(x, y, -15, () => b.moving(puff, (t) => { const k = (t * 0.07 + i / 6) % 1; puff.position.set(k * 4 + Math.sin(i * 3) * 0.7, k * 9, 0); puff.scale.setScalar((2 + k * 2.6) * Math.sin(Math.min(1, k * 5) * Math.PI / 2) * (1 - k * k)); })); }

  // ---- the wind turbine, with its housing cut open ----

  b.cyl(0.42, 0.85, 14.6, 32.2, 0, -2, C.white, { n: 26, f: 'gloss' }); b.cyl(1.2, 1.3, 0.35, 32.2, 0, -2, C.stone, { n: 26 }); b.on(0.5, 1.1, 0.08, 32.2, 0.35, -1.12, C.teal);
  b.at(32.2, 15.4, -2, () => {
    const mag = b.inRoom({ x: -2.2, y: -0.85, w: 4.6, h: 1.8, d: 1.6 }, [{ x: 0, y: 0.75, z: 0.4, color: WHITE, power: 1.8 }], () => {
      b.on(4.6, 0.18, 1.7, 0.1, -0.85, 0, C.white, { c: 0.05 }); b.on(4.6, 1.8, 0.16, 0.1, -0.85, -0.8, 0x93a8ba); b.box(4.6, 0.16, 1.7, 0.1, 1.02, 0, C.white, { c: 0.05 }); b.box(0.18, 1.9, 1.7, 2.4, 0.08, 0, C.white, { c: 0.05 });
      b.cyl(0.13, 0.13, 3.4, -0.5, -1.62, 0, C.steel, { f: 'metal', rz: Math.PI / 2 }); b.cyl(0.62, 0.62, 1.05, 0.3, -0.44, 0, 0x4c5a6c, { rz: Math.PI / 2, n: 26 });
      for (const [state, a, k] of [['broken', 0x6a5a5e, 'matte'], ['fixed', 0xffc93d, 'metal']] as const) b.when('magnet', state, () => { for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; b.box(0.95, 0.24, 0.12, 0.3, 0.08 + Math.sin(t) * 0.68, Math.cos(t) * 0.68, i % 2 ? a : state === 'fixed' ? 0xe8502f : 0x5a4c52, { rx: -t, f: k }); } if (state === 'fixed') b.halo(0.3, 0.1, 0.9, 0xffd060, 3); });
      b.on(0.7, 0.85, 0.9, 1.65, -0.67, -0.1, C.teal); b.box(0.4, 0.2, 0.02, 1.65, 0, 0.36, 0x7fe0d0, { f: 'glow', c: 0 });
      b.spot('nacelle', 1.65, 0.35, 0.6);
    });
    b.problemRooms.set('magnet', mag.index);
    b.machine('magnet', 0.3, 1.1, 0.8);
    const rotor = new THREE.Group(), white = new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.4, emissive: 0xf6f3ec, emissiveIntensity: 0.16 });
    rotor.add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 22, 16), white));
    const s = new THREE.Shape(); s.moveTo(-0.16, 0.3); s.quadraticCurveTo(-0.62, 1.8, -0.06, 7.6); s.lineTo(0.08, 7.6); s.quadraticCurveTo(0.36, 2.4, 0.18, 0.3);
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 2 }), white); m.rotation.z = (i / 3) * Math.PI * 2; m.castShadow = true; rotor.add(m); }
    // Turned towards the viewer a little, so the blades read as blades.
    const holder = new THREE.Group(); holder.add(rotor); holder.rotation.y = -0.95; holder.position.set(-2.95, 0.08, 0.35);
    b.moving(holder, (t) => { rotor.rotation.z = -t * 0.55; });
  });

  // ---- pylons and the long cable ----
  const pylon = (x: number, z: number, s: number) => b.at(x, 0, z, () => {
    const leg = (x0: number, y0: number, x1: number, y1: number, r = 0.06) => b.tube([[x0, y0, 0], [x1, y1, 0]], r, 0x8a93a2, { f: 'metal', smooth: false, n: 1 });
    leg(-1.3, 0, -0.35, 7, 0.09); leg(1.3, 0, 0.35, 7, 0.09); leg(-0.35, 7, 0, 11, 0.08); leg(0.35, 7, 0, 11, 0.08);
    for (let i = 0; i < 6; i++) { const w = (k: number) => 1.3 - (k / 6) * 0.95, y0 = (i * 7) / 6, y1 = ((i + 1) * 7) / 6; leg(-w(i), y0, w(i + 1), y1, 0.035); leg(w(i), y0, -w(i + 1), y1, 0.035); }
    for (const [y, w] of [[7, 2.2], [9, 1.6]]) { leg(-w, y, w, y, 0.07); leg(-w, y, 0, y + 1, 0.045); leg(w, y, 0, y + 1, 0.045); for (const q of [-w, w]) for (let k = 0; k < 4; k++) b.cyl(0.1, 0.1, 0.07, q, y - 0.2 - k * 0.14, 0, 0x7a4a3a, { n: 10 }); }
  }, 0, s);
  pylon(39.4, -2.5, 1); pylon(47.4, -2.5, 1); pylon(58, -20, 1.2);
  const span = (x0: number, x1: number, y: number, z0: number, z1: number, sag: number, color: number) => { const p: [number, number, number][] = []; for (let i = 0; i <= 14; i++) { const k = i / 14; p.push([x0 + (x1 - x0) * k, y - Math.sin(k * Math.PI) * sag, z0 + (z1 - z0) * k]); } b.tube(p, 0.045, color, { f: 'metal', n: 28 }); };
  for (const s of [-1.6, 1.6]) { span(26.9, 39.4 + s, 8.3, -3, -2.5, 0.4, 0x4a5060); }
  span(41.6, 45.2, 6.3, -2.5, -2.5, 0.4, 0x4a5060);
  b.when('cable', 'broken', () => { b.tube([[41, 8.3, -2.5], [41.2, 5, -2.3], [41.5, 1.4, -1.8], [42.3, 0.15, -1.2], [43.6, 0.08, -0.6]], 0.06, 0x7a4a3a, { n: 30 }); b.tube([[45.8, 8.3, -2.5], [45.6, 5, -2.4], [45.4, 1.8, -2], [44.7, 0.1, -1.4]], 0.06, 0x7a4a3a, { n: 30 }); });
  b.when('cable', 'fixed', () => { span(41, 45.8, 8.3, -2.5, -2.5, 0.5, 0xe8eef6); span(49, 59, 8.3, -2.5, -20, 0.6, 0xe8eef6); for (let i = 0; i < 4; i++) b.halo(41.6 + i * 1.2, 7.95, -2.2, 0xffe8a0, 1.4); });
  b.machine('cable', 43.4, 7.6, -2.2);
  b.on(2.4, 1.4, 1.2, 36, 0, -1.6, 0x7a8a94); for (let i = 0; i < 3; i++) { b.cyl(0.1, 0.14, 0.8, 35.3 + i * 0.7, 1.4, -1.6, 0x7a4a3a, { n: 12 }); b.ball(0.1, 35.3 + i * 0.7, 2.25, -1.6, C.steel, { f: 'metal' }); } for (let i = 0; i < 6; i++) b.on(0.06, 1.1, 0.06, 35 + i * 0.4, 0.1, -0.95, C.dark);
  b.at(44.3, 0, 2, () => { b.cyl(0.75, 0.75, 0.12, 0, 0.05, -0.45, C.wood, { rx: Math.PI / 2, n: 24 }); b.cyl(0.75, 0.75, 0.12, 0, 0.05, 0.45, C.wood, { rx: Math.PI / 2, n: 24 }); for (let i = 0; i < 6; i++) b.ring(0.5, 0.07, 0, 0.75, -0.3 + i * 0.13, 0x9aa4b0, { f: 'metal', n: 22 }); });
  person(b, 42.2, 0, 1.6, { top: C.gold, hat: C.red, ry: 0.4 }); person(b, 40.6, 0, 1.2, { top: C.gold, hat: C.white, ry: 0.9, pose: 'reach' });
  crate(b, 28.6, 0, -0.6, 0.9); crate(b, 29.5, 0, -1.1, 0.7, C.sea); tree(b, 47.6, 0.6, 1.1);

  // ---- underground ----
  deposit(b, 7, -7.8, 5, 1.9, 0xd89060, () => {
    for (let i = 0; i < 34; i++) b.rock(0.36 + (i % 4) * 0.1, -3.6 + ((i * 0.618) % 1) * 5, -0.8 + (i % 3) * 0.75, (i % 3) * 0.12, [0x8a5434, 0x6f3f2c, 0xa86a3e][i % 3], i, { rough: 0.8 }); b.halo(-1.4, 0, 1, 0xffa860, 3.6); b.spot('monazite', -1.4, 0, 0.9);
    for (let i = 0; i < 18; i++) b.rock(0.18, 1.9 + ((i * 0.618) % 1) * 1.7, -0.7 + (i % 4) * 0.42, 0.3, i % 2 ? 0xd8603c : 0xe88a50, i, { f: 'gloss' }); b.spot('monazite2', 2.7, 0, 0.9);
  });
  deposit(b, 20.4, -7.4, 5, 2, 0xf0a0d0, () => {
    for (let i = 0; i < 24; i++) { const x = -3.2 + (i % 8) * 0.6; for (let k = 0; k < 3; k++) b.cyl(0.4 - k * 0.05, 0.4 - k * 0.05, 0.05, x, -0.85 + Math.floor(i / 8) * 0.7 + k * 0.08, (i % 3) * 0.16, [0xf088c0, 0xe070b0, 0xffb0d8][k], { f: 'gloss', n: 6, rx: 0.5 + (i % 3) * 0.3, rz: (i % 5) * 0.3 - 0.6 }); } b.halo(-1, 0, 1.1, 0xff9ad8, 4.2); b.spot('lepidolite', -1.1, 0, 1);
    for (let i = 0; i < 8; i++) b.box(1.3 - (i % 3) * 0.2, 0.12, 0.4, 2.5, -0.65 + i * 0.18, 0.35, i % 2 ? 0xb8a0f0 : 0x9a80d8, { f: 'gloss', rz: 0.1 }); b.spot('lepidolite2', 2.5, 0.1, 0.9);
  });
  deposit(b, 33, -7, 3.6, 1.5, 0xc8c4c0, () => { for (let i = 0; i < 28; i++) b.ball(0.3 + (i % 4) * 0.07, -2.4 + ((i * 0.618) % 1) * 4.8, -0.5 + (i % 3) * 0.5, (i % 3) * 0.12, [0xb0aca8, 0x94908e, 0xc8c0b0][i % 3], { n: 10 }); b.spot('phosphate', 0, 0, 0.9); });
  deposit(b, 13.4, -15, 2.9, 1.5, 0xd8f0ff, () => { b.rock(0.95, 0, 0, 0.2, 0xe8f6ff, 4, { f: 'glass', rough: 0.6 }); b.rock(0.7, 0, 0, 0.15, 0xd0ecff, 4, { f: 'gloss', rough: 0.6 }); for (let i = 0; i < 6; i++) b.rock(0.32, Math.cos(i) * 1.5, Math.sin(i * 1.7) * 0.6, 0, 0xc8e4f8, i, { f: 'gloss' }); b.halo(0, 0, 1.2, 0xd8f0ff, 3.4); b.spot('pollucite', 0, 0, 1.1); });
  deposit(b, 27.8, -14.6, 5.2, 1.7, 0xf07040, () => { for (let k = 0; k < 6; k++) for (let i = 0; i < 9; i++) b.box(0.95, 0.24, 0.5, -3.4 + i * 0.85 + (k % 2) * 0.3, -0.85 + k * 0.31, (i % 2) * 0.1, k % 2 ? 0xb8381e : 0x6a2a26, { rz: Math.sin(i * 1.4 + k) * 0.1, f: k % 2 ? 'matte' : 'metal' }); b.spot('hematite', 0, 0, 0.9); });
}
