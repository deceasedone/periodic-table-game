import * as THREE from 'three';

/** Surface families. Everything in one family and one site is merged into a single draw call. */
export type Finish = 'matte' | 'metal' | 'gloss' | 'glow' | 'glass';

interface Bucket { pos: number[]; nor: number[]; col: number[]; bake: number[]; room: number[]; idx: number[] }
export interface Light { x: number; y: number; z: number; color: THREE.Color; power: number }
export interface Room { index: number; x0: number; x1: number; y0: number; y1: number; z0: number; lights: Light[] }
interface Opts { f?: Finish; c?: number; rx?: number; ry?: number; rz?: number; glow?: number }

export const MAX_ROOMS = 48;

const bucket = (): Bucket => ({ pos: [], nor: [], col: [], bake: [], room: [], idx: [] });
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), N = new THREE.Vector3();
const COLOR = new THREE.Color();

/** A box with a small bevel, so its edges catch the light. 44 triangles. */
function bevelBox(w: number, h: number, d: number, c: number): THREE.BufferGeometry {
  const x = w / 2, y = h / 2, z = d / 2, b = Math.min(c, x * 0.9, y * 0.9, z * 0.9);
  const pos: number[] = [];
  const tri = (...p: number[][]) => { for (const q of p) pos.push(...q); };
  const quad = (a: number[], q: number[], r: number[], s: number[]) => { tri(a, q, r); tri(a, r, s); };
  const X = x - b, Y = y - b, Z = z - b;
  for (const s of [1, -1]) {
    const f = (...q: number[][]) => (s > 0 ? quad(q[0], q[1], q[2], q[3]) : quad(q[3], q[2], q[1], q[0]));
    f([-X, -Y, s * z], [X, -Y, s * z], [X, Y, s * z], [-X, Y, s * z]);
    f([s * x, -Y, Z], [s * x, -Y, -Z], [s * x, Y, -Z], [s * x, Y, Z]);
    f([-X, s * y, Z], [X, s * y, Z], [X, s * y, -Z], [-X, s * y, -Z]);
    for (const t of [1, -1]) {
      const g = (...q: number[][]) => (s * t > 0 ? quad(q[0], q[1], q[2], q[3]) : quad(q[3], q[2], q[1], q[0]));
      g([s * X, t * y, Z], [s * x, t * Y, Z], [s * x, t * Y, -Z], [s * X, t * y, -Z]);
      g([-X, s * Y, t * z], [X, s * Y, t * z], [X, s * y, t * Z], [-X, s * y, t * Z]);
      g([s * X, -Y, t * z], [s * x, -Y, t * Z], [s * x, Y, t * Z], [s * X, Y, t * z]);
      for (const u of [1, -1]) {
        const a = [s * X, t * Y, u * z], k = [s * x, t * Y, u * Z], m = [s * X, t * y, u * Z];
        if (s * t * u > 0) tri(a, k, m); else tri(a, m, k);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/**
 * Collects coloured shapes and merges them. Light from the lamps in each room is worked out once, here,
 * and stored on the vertices. That gives every room soft light and contact shadow at no cost per frame.
 */
export class Builder {
  /** Below 1, round things get fewer sides. Used on phones. */
  constructor(private detail = 1) {}
  private sides(n: number) { return Math.max(5, Math.round(n * this.detail)); }
  readonly spots = new Map<string, THREE.Vector3>();
  readonly machines = new Map<string, THREE.Vector3>();
  readonly halos: { p: THREE.Vector3; color: THREE.Color; size: number; room: number; when: string[] | null }[] = [];
  readonly rooms: Room[] = [];
  /** Which room goes dark while a problem is unsolved. */
  readonly problemRooms = new Map<string, number>();
  readonly cavities: { x: number; y: number; rx: number; ry: number; depth: number; glow: number }[] = [];
  readonly holes: { x0: number; x1: number; y0: number; y1: number }[] = [];
  readonly live: { object: THREE.Object3D; tick: (t: number, dt: number) => void }[] = [];
  readonly root = new THREE.Group();
  private stack: THREE.Matrix4[] = [new THREE.Matrix4()];
  private room: Room | null = null;
  private shades: { x: number; z: number; y: number; w: number; d: number }[] = [];
  private buckets = new Map<string, Bucket>();
  private site = '';
  private condition = '';
  /** While set, everything added is nudged about by this much, so that heaps do not look stacked. */
  scatter = 0;
  private count = 0;
  private cache = new Map<string, THREE.BufferGeometry>();

  begin(site: string, x: number) { this.site = site; this.stack = [new THREE.Matrix4().makeTranslation(x, 0, 0)]; this.room = null; }

  /** Runs `fn` in a frame moved to (x, y, z), turned by `ry` and scaled by `s`. */
  at(x: number, y: number, z: number, fn: () => void, ry = 0, s = 1) {
    const top = this.stack[this.stack.length - 1];
    this.stack.push(top.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s))));
    fn();
    this.stack.pop();
  }
  /** Builds things that are only there while a problem is `broken`, or once it is `fixed`. */
  when(problem: string, state: 'broken' | 'fixed', fn: () => void) {
    const before = this.condition;
    this.condition = `${problem}:${state}`;
    fn();
    this.condition = before;
  }
  world(x: number, y: number, z: number) { return new THREE.Vector3(x, y, z).applyMatrix4(this.stack[this.stack.length - 1]); }
  spot(id: string, x: number, y: number, z: number) { this.spots.set(id, this.world(x, y, z)); }
  machine(id: string, x: number, y: number, z: number) { this.machines.set(id, this.world(x, y, z)); }

  halo(x: number, y: number, z: number, color: number, size: number) {
    this.halos.push({ p: this.world(x, y, z), color: new THREE.Color(color), size, room: this.room?.index ?? 0, when: this.condition ? this.condition.split(':') : null });
  }

  readonly signs: { text: string; p: THREE.Vector3; w: number; h: number; color: string; font: string }[] = [];
  /** Lettering. Drawn as a picture later, because that needs a browser. */
  sign(text: string, x: number, y: number, z: number, w: number, h: number, color = '#fff0cc', font = '700') {
    this.signs.push({ text, p: this.world(x, y, z), w, h, color, font });
  }

  /** Adds a separate, moving object. It keeps its own position, relative to the current frame. */
  moving(object: THREE.Object3D, tick: (t: number, dt: number) => void) {
    const holder = new THREE.Group();
    holder.matrixAutoUpdate = false;
    holder.matrix.copy(this.stack[this.stack.length - 1]);
    holder.add(object);
    this.root.add(holder);
    this.live.push({ object, tick });
  }

  /** Anything built inside `fn` is lit by these lamps. Room 0 is outdoors. */
  inRoom(box: { x: number; y: number; w: number; h: number; d: number }, lamps: { x: number; y: number; z: number; color: number; power: number }[], fn: (r: Room) => void) {
    const a = this.world(box.x, box.y, -box.d);
    const room: Room = {
      index: this.rooms.length + 1, x0: a.x, x1: a.x + box.w, y0: a.y, y1: a.y + box.h, z0: a.z,
      lights: lamps.map((l) => { const p = this.world(l.x, l.y, l.z); return { x: p.x, y: p.y, z: p.z, color: new THREE.Color(l.color), power: l.power }; }),
    };
    if (room.index >= MAX_ROOMS) throw new Error('Too many rooms');
    this.rooms.push(room);
    const before = this.room;
    this.room = room;
    this.shades = [];
    fn(room);
    this.room = before;
    return room;
  }

  /** Darkens the floor under a thing. Floors are added after everything that stands on them. */
  shade(x: number, y: number, z: number, w: number, d: number) {
    const p = this.world(x, y, z);
    this.shades.push({ x: p.x, y: p.y, z: p.z, w: w / 2, d: d / 2 });
  }

  private grounded(x: number, y: number, z: number, w: number, d: number) {
    if (this.room && Math.abs(this.world(x, y, z).y - this.room.y0) < 0.15 && w < this.room.x1 - this.room.x0) this.shade(x, y, z, w, d);
  }

  box(w: number, h: number, d: number, x: number, y: number, z: number, color: number, o: Opts = {}) {
    const c = o.c ?? Math.min(0.03, Math.min(w, h, d) * 0.2);
    const key = `b${w},${h},${d},${c}`;
    this.add(this.cached(key, () => (c > 0 ? bevelBox(w, h, d, c) : new THREE.BoxGeometry(w, h, d))), x, y, z, color, o);
  }
  /** Same as `box`, with `y` at the bottom instead of the middle. */
  on(w: number, h: number, d: number, x: number, y: number, z: number, color: number, o: Opts = {}) {
    this.grounded(x, y, z, w, d);
    this.box(w, h, d, x, y + h / 2, z, color, o);
  }
  cyl(r1: number, r2: number, h: number, x: number, y: number, z: number, color: number, o: Opts & { n?: number; open?: boolean } = {}) {
    const n = (o.n ?? 16) < 8 ? o.n! : this.sides(o.n ?? 16);
    if (!o.rx && !o.rz) this.grounded(x, y, z, r2 * 2, r2 * 2);
    this.add(this.cached(`c${r1},${r2},${h},${n},${o.open}`, () => new THREE.CylinderGeometry(r1, r2, h, n, 1, o.open ?? false)), x, y + h / 2, z, color, o);
  }
  ball(r: number, x: number, y: number, z: number, color: number, o: Opts & { n?: number; sy?: number } = {}) {
    const n = this.sides(o.n ?? 12);
    this.add(this.cached(`s${r},${n},${o.sy}`, () => { const g = new THREE.SphereGeometry(r, n, Math.max(6, Math.round(n * 0.7))); if (o.sy) g.scale(1, o.sy, 1); return g; }), x, y, z, color, o);
  }
  ring(r: number, t: number, x: number, y: number, z: number, color: number, o: Opts & { arc?: number; n?: number } = {}) {
    this.add(this.cached(`t${r},${t},${o.arc},${o.n}`, () => new THREE.TorusGeometry(r, t, r < 0.3 || this.detail < 1 ? 6 : 8, this.sides(o.n ?? 28), o.arc ?? Math.PI * 2)), x, y, z, color, o);
  }
  lathe(points: [number, number][], x: number, y: number, z: number, color: number, o: Opts & { n?: number } = {}) {
    this.add(new THREE.LatheGeometry(points.map(([a, b]) => new THREE.Vector2(a, b)), this.sides(o.n ?? 20)), x, y, z, color, o);
  }
  tube(points: [number, number, number][], r: number, color: number, o: Opts & { smooth?: boolean; n?: number } = {}) {
    const v = points.map((p) => new THREE.Vector3(...p));
    const curve = o.smooth === false ? polyline(v) : new THREE.CatmullRomCurve3(v, false, 'catmullrom', 0.3);
    this.add(new THREE.TubeGeometry(curve, o.n ?? Math.max(4, Math.round(points.length * 6 * this.detail)), r, r < 0.03 ? 4 : this.detail < 1 ? 5 : 7), 0, 0, 0, color, o);
  }
  /** Extrudes a flat outline towards the viewer. */
  slab(outline: [number, number][], depth: number, x: number, y: number, z: number, color: number, o: Opts = {}) {
    const s = new THREE.Shape(outline.map(([a, b]) => new THREE.Vector2(a, b)));
    const c = o.c ?? 0.03;
    this.add(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: c > 0, bevelSize: c, bevelThickness: c, bevelSegments: 1, curveSegments: 6 }), x, y, z, color, o);
  }
  /** A lump of rock or crystal. The same seed always gives the same shape. */
  rock(r: number, x: number, y: number, z: number, color: number, seed: number, o: Opts & { rough?: number; sy?: number } = {}) {
    const g = new THREE.IcosahedronGeometry(r, this.detail < 1 && r < 0.35 ? 0 : 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      V.fromBufferAttribute(p, i);
      const k = 1 + (noise(V.x / r * 1.7 + seed * 3.1, V.y / r * 1.7 + seed, V.z / r * 1.7) - 0.5) * (o.rough ?? 0.7);
      p.setXYZ(i, V.x * k, V.y * k * (o.sy ?? 1), V.z * k);
    }
    g.computeVertexNormals();
    this.add(g, x, y, z, color, o);
  }
  crystal(r: number, h: number, x: number, y: number, z: number, color: number, o: Opts & { n?: number } = {}) {
    const n = o.n ?? 6;
    this.add(this.cached(`x${r},${h},${n}`, () => {
      const g = new THREE.LatheGeometry([new THREE.Vector2(r * 0.8, 0), new THREE.Vector2(r, h * 0.2), new THREE.Vector2(r, h * 0.78), new THREE.Vector2(0, h)], n).toNonIndexed();
      g.computeVertexNormals();
      return g;
    }), x, y, z, color, o);
  }

  /** A wall, floor or ceiling: finely divided, so baked light and contact shadow show up on it. */
  plane(kind: 'floor' | 'ceiling' | 'back' | 'left' | 'right', x: number, y: number, z: number, w: number, h: number, paint: (u: number, v: number) => number, step = 0.4) {
    const nx = Math.max(2, Math.round(w / step)), ny = Math.max(2, Math.round(h / step));
    const g = new THREE.PlaneGeometry(w, h, nx, ny).toNonIndexed();
    const p = g.attributes.position;
    const colors = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i += 3) {
      const u = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3 + w / 2, v = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 + h / 2;
      COLOR.set(paint(Math.floor(u / (w / nx)) * (w / nx), Math.floor(v / (h / ny)) * (h / ny)));
      for (let k = 0; k < 3; k++) COLOR.toArray(colors, (i + k) * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const r = { floor: [-Math.PI / 2, 0], ceiling: [Math.PI / 2, 0], back: [0, 0], left: [0, Math.PI / 2], right: [0, -Math.PI / 2] }[kind];
    this.add(g, x, y, z, 0xffffff, { rx: r[0], ry: r[1] });
  }

  private cached(key: string, make: () => THREE.BufferGeometry) {
    let g = this.cache.get(key);
    if (!g) this.cache.set(key, (g = make()));
    return g;
  }

  add(g: THREE.BufferGeometry, x: number, y: number, z: number, color: number, o: Opts = {}) {
    const f = o.f ?? 'matte';
    const key = `${this.site}|${f}|${this.condition}`;
    let b = this.buckets.get(key);
    if (!b) this.buckets.set(key, (b = bucket()));
    const loose = this.scatter && g.type !== 'TorusGeometry' && g.type !== 'TubeGeometry' ? this.scatter : 0, n = ++this.count;
    const nudge = (k: number) => loose * (hash(n, k, 3) - 0.5) * 2;
    M.compose(V.set(x + nudge(1), y + nudge(2) * 0.8, z + nudge(3) * 0.4), Q.setFromEuler(E.set((o.rx ?? 0) + nudge(4), (o.ry ?? 0) + nudge(5) * 2, (o.rz ?? 0) + nudge(6) * 1.6)), N.setScalar(1 + nudge(7) * 0.9));
    M.premultiply(this.stack[this.stack.length - 1]);
    const nm = new THREE.Matrix3().getNormalMatrix(M);
    const pos = g.attributes.position, nor = g.attributes.normal, own = g.attributes.color, base = b.pos.length / 3;
    COLOR.set(color);
    const k = f === 'glow' ? o.glow ?? 1 : 1;
    for (let i = 0; i < pos.count; i++) {
      V.fromBufferAttribute(pos, i).applyMatrix4(M);
      N.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
      b.pos.push(V.x, V.y, V.z);
      b.nor.push(N.x, N.y, N.z);
      if (own) b.col.push(own.getX(i), own.getY(i), own.getZ(i)); else b.col.push(COLOR.r * k, COLOR.g * k, COLOR.b * k);
      const l = this.bake(V, N);
      b.bake.push(l[0], l[1], l[2]);
      b.room.push(this.room?.index ?? 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) b.idx.push(base + g.index.getX(i));
    else for (let i = 0; i < pos.count; i++) b.idx.push(base + i);
  }

  private bake(p: THREE.Vector3, n: THREE.Vector3): [number, number, number] {
    const r = this.room;
    if (!r) return [0, 0, 0];
    let R = 0, G = 0, B = 0;
    for (const l of r.lights) {
      const dx = l.x - p.x, dy = l.y - p.y, dz = l.z - p.z, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2) + 1e-4;
      const facing = Math.max(0, (dx * n.x + dy * n.y + dz * n.z) / d * 0.75 + 0.25);
      const e = l.power * facing / (1 + d2 * 0.16);
      R += l.color.r * e; G += l.color.g * e; B += l.color.b * e;
    }
    // Light bounced around the room, tinted by its lamps, and darker in the corners.
    const lamp = r.lights[0];
    const near = Math.min(p.x - r.x0, r.x1 - p.x) , low = p.y - r.y0, high = r.y1 - p.y, back = p.z - r.z0;
    const open = (v: number) => 0.45 + 0.55 * Math.min(1, Math.max(0, v) / 1.1);
    let ao = open(near) * open(back);
    ao *= Math.abs(n.y) > 0.5 ? 1 : open(low) * (0.6 + 0.4 * open(high));
    if (n.y > 0.5) for (const s of this.shades) {
      const h = p.y - s.y;
      if (h > 0.2 || h < -0.2) continue;
      const ex = Math.max(0, Math.abs(p.x - s.x) - s.w), ez = Math.max(0, Math.abs(p.z - s.z) - s.d);
      ao *= 1 - 0.62 * Math.max(0, 1 - Math.hypot(ex, ez) / 0.55);
    }
    const bounce = 0.32;
    if (lamp) { R += lamp.color.r * bounce; G += lamp.color.g * bounce; B += lamp.color.b * bounce; }
    return [R * ao, G * ao, B * ao];
  }

  /** Turns everything collected so far into meshes. */
  finish(materials: Record<Finish, THREE.Material>): THREE.Group {
    for (const [key, b] of this.buckets) {
      const [site, f, condition] = key.split('|') as [string, Finish, string];
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
      g.setAttribute('bake', new THREE.Float32BufferAttribute(b.bake, 3));
      g.setAttribute('room', new THREE.Float32BufferAttribute(b.room, 1));
      g.setIndex(b.idx);
      const mesh = new THREE.Mesh(g, materials[f]);
      mesh.name = `${site}-${f}`;
      mesh.castShadow = f !== 'glow' && f !== 'glass';
      mesh.receiveShadow = f !== 'glow' && f !== 'glass';
      if (f === 'glass') mesh.renderOrder = 2;
      if (condition) mesh.userData.when = condition.split(':');
      this.root.add(mesh);
    }
    this.buckets.clear();
    this.cache.clear();
    return this.root;
  }
}

function polyline(points: THREE.Vector3[]) {
  const path = new THREE.CurvePath<THREE.Vector3>();
  for (let i = 1; i < points.length; i++) path.add(new THREE.LineCurve3(points[i - 1], points[i]));
  return path;
}

const hash = (x: number, y: number, z: number) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Smooth repeatable noise from 0 to 1. */
export function noise(x: number, y: number, z = 0): number {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  const s = (t: number) => t * t * (3 - 2 * t), u = s(x - X), v = s(y - Y), w = s(z - Z);
  const at = (i: number, j: number, k: number) => hash(X + i, Y + j, Z + k);
  return mix(mix(mix(at(0, 0, 0), at(1, 0, 0), u), mix(at(0, 1, 0), at(1, 1, 0), u), v), mix(mix(at(0, 0, 1), at(1, 0, 1), u), mix(at(0, 1, 1), at(1, 1, 1), u), v), w);
}
export const random = (seed: number) => () => { seed = (seed * 16807 + 11) % 2147483647; return seed / 2147483647; };
/** Mixes two colours. */
export const blend = (a: number, b: number, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
