import * as THREE from 'three';
import { PROBLEMS } from '../content/problems';
import { SITES, SPOTS, type Spot } from '../content/spots';
import { nameOf } from '../content/table';
import type { Grade, ProblemId, SiteId } from '../content/types';
import type { Progress } from '../game/progress';
import { el } from '../ui/dom';
import { buildCity, EDGE, PLOTS } from './city';
import { FACE } from './ground';
import { makeMaterials, roomLight } from './materials';
import { Stage } from './stage';

export interface WorldEvents {
  spot(s: Spot, from: HTMLElement): void;
  problem(id: ProblemId): void;
  /** The camera has settled on another place. `site` is null when the whole city is in view. */
  moved(site: SiteId | null, underground: boolean): void;
}
export interface World {
  update(p: Progress): void;
  react(id: ProblemId, grade: Grade): void;
  goTo(spotId: string): void;
  goToProblem(id: ProblemId): void;
  button(id: string): HTMLElement;
  look(site: SiteId, underground?: boolean, jump?: boolean): void;
  overview(): void;
  zoom(factor: number): void;
}

/** Below this many pixels to the metre, small things are too close together to choose between. */
const NEAR = 15;
const STATE = { best: 'Fixed', works: 'Running, with a catch', open: 'Failing' };

export function renderWorld(host: HTMLElement, on: WorldEvents): World {
  const canvas = el('canvas', { attrs: { 'aria-hidden': 'true' } });
  const layer = el('div', { class: 'layer' });
  host.append(canvas, layer);
  const stage = new Stage(host, canvas, EDGE.x1 - EDGE.x0);
  stage.limits = { x0: EDGE.x0 + 4, x1: EDGE.x1 - 4, maxW: EDGE.x1 - EDGE.x0, minW: 7 };

  const small = matchMedia('(pointer: coarse)').matches || innerWidth < 760, began = performance.now();
  const city = buildCity(small ? 0.6 : 1);
  const materials = makeMaterials();
  stage.addWorld(city, city.finish(materials));
  for (const s of city.signs) stage.scene.add(signMesh(s));

  // ---- things that change when a problem is solved ----
  const conditional: THREE.Object3D[] = [...city.root.children.filter((o) => o.userData.when), ...stage.conditional];
  let progress: Progress | null = null;
  const wantRoom = new Float32Array(roomLight.value.length).fill(1);
  const flicker = new Map<number, number>();
  const pipes = new Map<ProblemId, Pipe>();
  const bursts: Burst[] = [];

  // ---- buttons laid over the picture ----
  interface Marker { p: THREE.Vector3; node: HTMLButtonElement; site: SiteId; kind: 'spot' | 'machine' | 'site'; act: () => void; x: number; y: number; shown: boolean }
  const markers: Marker[] = [];
  const byId = new Map<string, Marker>();
  const mark = (id: string, kind: Marker['kind'], p: THREE.Vector3, site: SiteId, act: (n: HTMLElement) => void) => {
    const node = el('button', { class: kind, attrs: { tabindex: '-1' } });
    const m: Marker = { p, node, site, kind, act: () => act(node), x: 0, y: 0, shown: false };
    node.addEventListener('click', (e) => { e.stopPropagation(); m.act(); });
    node.addEventListener('focus', () => { if (node.matches(':focus-visible') && kind !== 'site') centre(m); });
    markers.push(m);
    byId.set(id, m);
    layer.append(node);
    return m;
  };
  for (const { id: site, name } of SITES) {
    const plot = PLOTS.find((q) => q.id === site)!;
    const sign = mark(`site-${site}`, 'site', new THREE.Vector3((plot.x0 + plot.x1) / 2, 17, 0), site, () => look(site));
    sign.node.append(name);
    for (const p of PROBLEMS.filter((q) => q.site === site)) {
      const at = city.machines.get(p.id);
      if (at) mark(p.id, 'machine', at, site, () => on.problem(p.id)).node.append(el('b', { attrs: { 'aria-hidden': 'true' } }), el('span', { class: 'tip', attrs: { 'aria-hidden': 'true' } }, p.title));
    }
    for (const s of SPOTS.filter((q) => q.site === site).sort((a, b) => Number(a.underground) - Number(b.underground))) {
      const at = city.spots.get(s.id);
      if (at) mark(s.id, 'spot', at, site, (n) => on.spot(s, n)).node.append(el('span', { class: 'mark', attrs: { 'aria-hidden': 'true' } }), el('span', { class: 'tip', attrs: { 'aria-hidden': 'true' } }, s.label));
    }
  }

  const out = new THREE.Vector3();
  function layout() {
    const near = stage.pixelsPerMetre >= NEAR, wide = stage.pixelsPerMetre < 12.5;
    const W = host.clientWidth, H = host.clientHeight;
    for (const m of markers) {
      let show = m.kind === 'machine' || (m.kind === 'spot' ? near : wide);
      if (show) {
        stage.project(m.p, out);
        m.x = out.x; m.y = out.y;
        show = m.x > -30 && m.x < W + 30 && m.y > -20 && m.y < H + 40;
      }
      if (show) m.node.style.transform = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`;
      if (show !== m.shown) { m.shown = show; m.node.classList.toggle('on', show); }
    }
    layer.classList.toggle('wide', wide);
  }

  // ---- where the camera is ----
  let place: { site: SiteId | null; underground: boolean } = { site: null, underground: false };
  function settle() {
    const v = stage.target, city = v.w > 90 || (narrow() && v.w > 45);
    const site = city ? null : PLOTS.reduce((a, b) => (Math.abs((a.x0 + a.x1) / 2 - v.x) < Math.abs((b.x0 + b.x1) / 2 - v.x) ? a : b)).id;
    const underground = !city && v.y < -4;
    if (site === place.site && underground === place.underground) return;
    place = { site, underground };
    // Tab moves only through the place on screen, so nobody has to step through the whole city.
    for (const m of markers) m.node.tabIndex = m.kind === 'site' ? (site ? -1 : 0) : m.site === site || (!site && m.kind === 'machine') ? 0 : -1;
    on.moved(site, underground);
  }
  const narrow = () => host.clientWidth < 620;
  function look(site: SiteId, underground = false, jump = false) {
    const p = PLOTS.find((q) => q.id === site)!, ratio = host.clientHeight / host.clientWidth;
    const full = Math.min(p.x1 - p.x0 + 4, 48);
    const w = narrow() ? 15 : Math.max(full, Math.min(17.5 / ratio, 44));
    const first = PROBLEMS.find((q) => q.site === site && progress?.fixes[q.id]?.grade !== 'best') ?? PROBLEMS.find((q) => q.site === site);
    const lead = first && city.machines.get(first.id);
    // Too narrow to show the whole plot, so aim at the broken machine, or below ground at the nearest mineral.
    const ores = SPOTS.filter((s) => s.site === site && s.underground).map((s) => city.spots.get(s.id)!).filter(Boolean);
    const aim = lead && underground && ores.length ? ores.reduce((a, b) => (Math.abs(a.x - lead.x) < Math.abs(b.x - lead.x) ? a : b)) : lead;
    const x = w < p.x1 - p.x0 - 2 && aim ? THREE.MathUtils.clamp(aim.x, p.x0 + w / 2 - 2, p.x1 - w / 2 + 2) : (p.x0 + p.x1) / 2;
    stage.go({ x, w, y: underground ? (site === 'lab' ? -9.6 : -11.2) : narrow() ? Math.max(4, w * ratio * 0.16) : Math.max(5.5, (w * ratio) / 2 - 2.6) }, jump);
    settle();
  }
  function overview() { stage.go({ x: 0, y: 4, w: 260 }); settle(); }
  const centre = (m: Marker) => {
    const w = narrow() ? 11 : Math.min(stage.target.w, 26);
    stage.go({ x: m.p.x, y: m.p.y + (narrow() ? 0 : 0.5), w });
    settle();
  };

  // ---- mouse, touch and keys ----
  const touches = new Map<number, { x: number; y: number }>();
  let dragged = 0, pinch = 0;
  const local = (e: { clientX: number; clientY: number }) => { const r = host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  /** The thing being pointed at. Large things, such as a seam of ore, can be clicked anywhere on them. */
  const nearest = (x: number, y: number, reach: number) => {
    let best: Marker | null = null, gap = reach;
    for (const m of markers) if (m.shown) {
      const lift = m.kind === 'machine' ? 26 : 0, wide = m.kind === 'site' ? 0.35 : 1;
      const d = Math.hypot((m.x - x) * wide, m.y - lift - y) - (m.kind === 'machine' ? 16 : 0) - (m.kind === 'spot' ? stage.pixelsPerMetre * (m.p.y < -7 ? 1.7 : 0.3) : 0);
      if (d < gap) { gap = d; best = m; }
    }
    return best;
  };
  host.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    touches.set(e.pointerId, local(e));
    if (touches.size === 1) dragged = 0;
    pinch = 0;
  });
  addEventListener('pointermove', (e) => {
    const was = touches.get(e.pointerId), now = local(e);
    if (!was) {
      if (e.pointerType === 'mouse' && e.target instanceof Node && host.contains(e.target)) hover(nearest(now.x, now.y, 24));
      return;
    }
    dragged += Math.hypot(now.x - was.x, now.y - was.y);
    touches.set(e.pointerId, now);
    if (touches.size === 1) { if (dragged > 6) { stage.drag(now.x - was.x, now.y - was.y); hover(null); host.classList.add('grab'); } }
    else {
      const [a, b] = [...touches.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) stage.zoom(pinch / d, (a.x + b.x) / 2, (a.y + b.y) / 2);
      pinch = d;
    }
    settle();
  });
  const release = (e: PointerEvent) => {
    if (!touches.delete(e.pointerId)) return;
    host.classList.remove('grab');
    if (e.type === 'pointerup' && dragged <= 8 && touches.size === 0) { const p = local(e); nearest(p.x, p.y, e.pointerType === 'mouse' ? 24 : 34)?.act(); }
    settle();
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  host.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = local(e);
    if (e.shiftKey) stage.drag(-e.deltaY, 0);
    else if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stage.drag(-e.deltaX, 0);
    else stage.zoom(Math.exp(THREE.MathUtils.clamp(e.deltaY, -160, 160) * 0.0016), p.x, p.y);
    settle();
  }, { passive: false });
  host.addEventListener('keydown', (e) => {
    const v = stage.target, s = v.w * 0.12;
    const step: Record<string, () => void> = {
      ArrowLeft: () => stage.go({ x: v.x - s }), ArrowRight: () => stage.go({ x: v.x + s }), ArrowUp: () => stage.go({ y: v.y + s }), ArrowDown: () => stage.go({ y: v.y - s }),
      '+': () => stage.go({ w: v.w * 0.8 }), '=': () => stage.go({ w: v.w * 0.8 }), '-': () => stage.go({ w: v.w * 1.25 }), '0': overview,
    };
    if (!step[e.key] || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    step[e.key]();
    settle();
  });
  let hovered: Marker | null = null;
  function hover(m: Marker | null) {
    if (m === hovered) return;
    hovered?.node.classList.remove('hover');
    m?.node.classList.add('hover');
    hovered = m;
    host.classList.toggle('over', Boolean(m));
  }
  let here: HTMLElement | null = null;
  function point(m: Marker) {
    here?.classList.remove('here');
    here = m.node;
    here.classList.add('here');
    setTimeout(() => m.node.classList.remove('here'), 6000);
  }

  // ---- every frame ----
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  stage.onFrame = (t, dt, moved) => {
    const light = roomLight.value;
    for (let i = 1; i < light.length; i++) {
      const kick = flicker.get(i) ?? 0;
      if (kick > 0) flicker.set(i, kick - dt);
      light[i] += (wantRoom[i] * (kick > 0 && !calm.matches && Math.sin(t * 46) > 0.1 ? 0.35 : 1) - light[i]) * Math.min(1, dt * (kick > 0 ? 24 : 3.2));
    }
    if (!calm.matches) for (const l of city.live) l.tick(t, dt);
    for (const p of pipes.values()) p.tick(t, dt, calm.matches);
    for (let i = bursts.length - 1; i >= 0; i--) if (bursts[i].tick(dt)) { stage.scene.remove(bursts[i].mesh); bursts[i].mesh.dispose(); bursts.splice(i, 1); }
    if (moved) layout();
  };

  const world: World = {
    update(p) {
      progress = p;
      let done = 0;
      for (const q of PROBLEMS) {
        const fix = p.fixes[q.id], state = fix?.grade ?? 'open', best = state === 'best';
        done += best ? 1 : state === 'works' ? 0.6 : 0;
        const room = city.problemRooms.get(q.id);
        if (room !== undefined) wantRoom[room] = best ? 1.06 : state === 'works' ? 0.8 : 0.4;
        for (const o of conditional) if (o.userData.when[0] === q.id) o.visible = (o.userData.when[1] === 'fixed') === Boolean(fix);
        const m = byId.get(q.id);
        if (m) {
          m.node.dataset.state = state;
          m.node.firstElementChild!.textContent = fix ? fix.sym : '?';
          m.node.setAttribute('aria-label', `${q.place}: ${best ? q.fixedTitle : q.title}. ${STATE[state]}`);
        }
        if (best && !pipes.has(q.id)) {
          const from = SPOTS.filter((s) => s.sym === q.best && city.spots.has(s.id)).sort((a, b) => Number(b.underground) - Number(a.underground) || Number(b.site === q.site) - Number(a.site === q.site))[0];
          const to = city.machines.get(q.id);
          if (from && to) { const pipe = new Pipe(city.spots.get(from.id)!, to); pipes.set(q.id, pipe); stage.scene.add(pipe.root); }
        } else if (!best && pipes.has(q.id)) { stage.scene.remove(pipes.get(q.id)!.root); pipes.delete(q.id); }
      }
      for (const s of SPOTS) {
        const m = byId.get(s.id);
        if (!m) continue;
        const known = p.found.includes(s.sym);
        m.node.classList.toggle('known', known);
        m.node.firstElementChild!.textContent = known ? s.sym : '';
        m.node.setAttribute('aria-label', known ? `${s.label}: ${nameOf(s.sym)}` : `${s.label}. Not explored yet`);
      }
      stage.wantDay = done / PROBLEMS.length;
      stage.refreshShadows();
      layout();
    },
    react(id, grade) {
      const m = byId.get(id), room = city.problemRooms.get(id);
      if (!m) return;
      if (grade === 'fails') { if (room !== undefined) flicker.set(room, 0.55); if (!calm.matches) stage.shake = 1; }
      else if (!calm.matches) { const b = new Burst(m.p, grade === 'best' ? 0xffc23d : 0xfff0cc); bursts.push(b); stage.scene.add(b.mesh); }
      const name = grade === 'fails' ? 'no' : 'yes';
      m.node.classList.remove('no', 'yes');
      void m.node.offsetWidth;
      m.node.classList.add(name);
    },
    goTo(id) { const m = byId.get(id); if (m) { centre(m); point(m); } },
    goToProblem(id) { const m = byId.get(id); if (m) { stage.go({ x: m.p.x, y: m.p.y - 1.2, w: narrow() ? 11 : 17 }); settle(); } },
    button: (id) => byId.get(id)?.node ?? host,
    look, overview,
    zoom(f) { stage.go({ w: stage.target.w * f }); settle(); },
  };
  const buildTime = Math.round(performance.now() - began);
  stage.start(roomLight.value);
  /** Lists spots that something stands in front of, seen from where the camera is. */
  const hidden = (site: SiteId) => {
    const ray = new THREE.Raycaster();
    const solid = city.root.children.filter((o) => (o as THREE.Mesh).isMesh && o.visible && !/glass|glow/.test(o.name));
    return markers.filter((m) => m.site === site && m.kind !== 'site' && m.shown).flatMap((m) => {
      const d = m.p.clone().sub(stage.camera.position), far = d.length();
      ray.set(stage.camera.position, d.normalize());
      const hit = ray.intersectObjects(solid, false)[0];
      return hit && hit.distance < far - 0.35 ? [`${[...byId].find(([, v]) => v === m)![0]} ${(far - hit.distance).toFixed(1)} ${hit.object.name}`] : [];
    });
  };
  /** Milliseconds to draw one frame, waiting for the graphics chip to finish. */
  const cost = (n = 25) => {
    const gl = stage.renderer.getContext(), px = new Uint8Array(4), times: number[] = [];
    for (let i = 0; i < n; i++) {
      const t0 = performance.now();
      stage.frame(performance.now(), roomLight.value);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      times.push(performance.now() - t0);
    }
    times.sort((a, b) => a - b);
    return { typical: +times[n >> 1].toFixed(1), slow: +times[Math.floor(n * 0.9)].toFixed(1) };
  };
  // For measuring from the console.
  if (import.meta.env.DEV) Object.assign(window, { __city: { stage, city, hidden, cost, buildTime, info: () => ({ calls: stage.renderer.info.render.calls, triangles: stage.renderer.info.render.triangles, geometries: stage.renderer.info.memory.geometries, textures: stage.renderer.info.memory.textures }) } });
  return world;
}

/** The route an element takes from where it was found to the machine it fixed. */
class Pipe {
  readonly root = new THREE.Group();
  private beads: THREE.InstancedMesh;
  private path: THREE.CurvePath<THREE.Vector3>;
  private grown = 0;
  private tube: THREE.Mesh;
  private total: number;
  constructor(from: THREE.Vector3, to: THREE.Vector3) {
    const z = FACE + 0.35, low = -0.75, front = 0.42, side = to.x + (from.x < to.x ? -1.1 : 1.1);
    const points = from.y < 0
      ? [new THREE.Vector3(from.x, from.y, z), new THREE.Vector3(from.x, low, z), new THREE.Vector3(side, low, z), new THREE.Vector3(side, 0.14, z), new THREE.Vector3(side, 0.14, front), new THREE.Vector3(side, to.y - 0.25, front), new THREE.Vector3(to.x, to.y - 0.25, front)]
      : [from.clone(), new THREE.Vector3(from.x, from.y, front + 0.5), new THREE.Vector3(from.x, 0.14, front + 0.5), new THREE.Vector3(side, 0.14, front + 0.5), new THREE.Vector3(side, to.y - 0.25, front + 0.5), new THREE.Vector3(to.x, to.y - 0.25, front + 0.5)];
    this.path = new THREE.CurvePath();
    for (let i = 1; i < points.length; i++) if (points[i].distanceTo(points[i - 1]) > 0.01) this.path.add(new THREE.LineCurve3(points[i - 1], points[i]));
    this.total = this.path.getLength();
    this.tube = new THREE.Mesh(new THREE.TubeGeometry(this.path, Math.max(40, Math.min(1200, Math.round(this.total * 6))), 0.09, 7), new THREE.MeshStandardMaterial({ color: 0xffb92e, roughness: 0.35, metalness: 0.5, emissive: 0xff9a1e, emissiveIntensity: 0.55 }));
    this.beads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.27, 0.27, 0.27), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1) }), Math.max(3, Math.round(this.total / 2.6)));
    this.beads.frustumCulled = false;
    this.root.add(this.tube, this.beads);
  }
  tick(t: number, dt: number, still: boolean) {
    this.grown = still ? 1 : Math.min(1, this.grown + dt * 0.75);
    const g = this.tube.geometry, ease = 1 - (1 - this.grown) ** 3;
    g.setDrawRange(0, Math.floor((g.index!.count * ease) / 3) * 3);
    if (still && this.beads.userData.set) return;
    this.beads.userData.set = true;
    const m = new THREE.Matrix4(), n = this.beads.count;
    for (let i = 0; i < n; i++) {
      const u = (i / n + (t * 1.5) / this.total) % 1;
      const p = this.path.getPointAt(Math.min(u, ease * 0.999));
      m.makeRotationZ(t + i).setPosition(p.x, p.y, p.z + 0.02);
      this.beads.setMatrixAt(i, m);
    }
    this.beads.instanceMatrix.needsUpdate = true;
  }
}

/** A handful of element tiles thrown from a machine that has just started working. */
class Burst {
  readonly mesh: THREE.InstancedMesh;
  private age = 0;
  private bits: { p: THREE.Vector3; v: THREE.Vector3; r: number }[] = [];
  constructor(at: THREE.Vector3, color: number) {
    const n = 46;
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.7) }), n);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < n; i++) {
      const a = i * 2.399, up = 1.6 + (i % 7) * 0.62;
      this.bits.push({ p: at.clone().add(new THREE.Vector3(0, -0.4, 0.4)), v: new THREE.Vector3(Math.cos(a) * (1.3 + (i % 5) * 0.55), up, Math.sin(a) * 1.4 + 1.3), r: i });
    }
  }
  tick(dt: number): boolean {
    this.age += dt;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = Math.max(0, 1 - this.age / 1.7), size = new THREE.Vector3(s, s, s);
    this.bits.forEach((b, i) => {
      b.v.y -= 6.2 * dt;
      b.p.addScaledVector(b.v, dt);
      m.compose(b.p, q.setFromEuler(e.set(b.r + this.age * 5, b.r * 2 + this.age * 4, 0)), size);
      this.mesh.setMatrixAt(i, m);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    return this.age > 1.7;
  }
}

function signMesh(s: { text: string; p: THREE.Vector3; w: number; h: number; color: string; font: string }): THREE.Mesh {
  const c = document.createElement('canvas'), k = 96;
  c.width = Math.round(s.w * k); c.height = Math.round(s.h * k);
  const g = c.getContext('2d')!;
  g.fillStyle = s.color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let size = c.height * 0.86;
  const font = () => { g.font = `${s.font} ${size}px Bahnschrift, 'DIN Alternate', 'Segoe UI', system-ui, sans-serif`; };
  font();
  while (g.measureText(s.text).width > c.width * 0.98 && size > 8) { size *= 0.95; font(); }
  g.fillText(s.text, c.width / 2, c.height * 0.53);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h), new THREE.MeshBasicMaterial({ map, transparent: true }));
  m.position.copy(s.p);
  return m;
}
