import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { Builder } from './builder';
import { DEEP } from './ground';
import { Sky } from './sky';

export interface View { x: number; y: number; /** How many metres of the city fit across the picture. */ w: number }

const FOV = 24, TILT = 0.105;
const still = matchMedia('(prefers-reduced-motion: reduce)');

/** Camera, lights and drawing. Knows nothing about elements. */
export class Stage {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(FOV, 1, 1, 600);
  readonly renderer: THREE.WebGLRenderer;
  readonly sky: Sky;
  view: View = { x: 0, y: 6, w: 60 };
  limits = { x0: -100, x1: 100, maxW: 240, minW: 7 };
  onFrame: (t: number, dt: number, moved: boolean) => void = () => {};
  /** Smoothed progress of the day. */
  day = 0;
  wantDay = 0;
  shake = 0;
  private want: View = { ...this.view };
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private size = { w: 1, h: 1 };
  private lean = { x: 0, y: 0, tx: 0, ty: 0 };
  private shadowAt = NaN;
  private slow = 0;
  private frames = 0;
  private last = 0;
  /** Glows that only show before or after a problem is solved. */
  readonly conditional: THREE.Object3D[] = [];
  private halos: { s: THREE.Sprite; base: number; room: number }[] = [];

  constructor(private host: HTMLElement, canvas: HTMLCanvasElement, width: number) {
    const small = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: small, powerPreference: 'high-performance' });
    const r = this.renderer;
    r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.12;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.info.autoReset = false;
    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.42;
    pm.dispose();
    this.scene.fog = new THREE.Fog(0xffffff, 90, 420);
    this.sky = new Sky(width);
    const s = this.sky.key.shadow;
    s.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    s.camera.near = 10; s.camera.far = 220;
    Object.assign(s.camera, { left: -42, right: 42, top: 42, bottom: -34 });
    s.bias = -0.0006; s.normalBias = 0.06; s.radius = 4;
    this.scene.add(this.sky.root);
    if (!small) this.addBloom();
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
    host.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || still.matches) return;
      const b = host.getBoundingClientRect();
      this.lean.tx = (e.clientX - b.left) / b.width - 0.5;
      this.lean.ty = (e.clientY - b.top) / b.height - 0.5;
    });
  }

  private addBloom() {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, target);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.34, 0.5, 1.15);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  addWorld(b: Builder, root: THREE.Object3D) {
    this.scene.add(root);
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!, grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,.75)'); grad.addColorStop(0.25, 'rgba(255,255,255,.26)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    const map = new THREE.CanvasTexture(c);
    const kinds = new Map<string, THREE.SpriteMaterial>();
    for (const h of b.halos) {
      const key = h.color.getHexString() + h.room;
      let m = kinds.get(key);
      if (!m) kinds.set(key, (m = new THREE.SpriteMaterial({ map, color: h.color, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })));
      const s = new THREE.Sprite(m);
      s.position.copy(h.p);
      s.scale.setScalar(h.size);
      if (h.when) { s.userData.when = h.when; this.conditional.push(s); }
      this.halos.push({ s, base: 0.5, room: h.room });
      this.scene.add(s);
    }
  }

  resize() {
    const w = Math.max(1, this.host.clientWidth), h = Math.max(1, this.host.clientHeight);
    this.size = { w, h };
    this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(this.renderer.getPixelRatio());
    this.composer?.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.want = this.clamp(this.want);
    this.dirty = true;
  }
  private dirty = true;

  get pixelsPerMetre() { return this.size.w / this.view.w; }
  get target(): Readonly<View> { return this.want; }

  clamp(v: View): View {
    const { x0, x1, maxW, minW } = this.limits, ratio = this.size.h / this.size.w;
    const w = THREE.MathUtils.clamp(v.w, minW, Math.min(maxW, 52 / ratio + 48));
    const half = (w * ratio) / 2, pad = Math.min(w / 2 - 3, (x1 - x0) / 2);
    // In a tall view the minerals still have to be in reach, but never the bottom edge of the rock.
    const low = Math.min(DEEP + half + 0.5, Math.max(-11.2, half - 79));
    return { w, x: THREE.MathUtils.clamp(v.x, x0 + pad, x1 - pad), y: THREE.MathUtils.clamp(v.y, Math.min(low, 4), Math.max(31 - half, 5)) };
  }
  go(v: Partial<View>, jump = false) {
    this.want = this.clamp({ ...this.want, ...v });
    if (jump || still.matches) { this.view = { ...this.want }; this.dirty = true; }
  }
  /** Moves by a distance in pixels, straight away. */
  drag(dx: number, dy: number) {
    const k = 1 / this.pixelsPerMetre;
    this.want = this.clamp({ w: this.want.w, x: this.view.x - dx * k, y: this.view.y + dy * k });
    this.view = { ...this.view, x: this.want.x, y: this.want.y };
    this.dirty = true;
  }
  /** Zooms, keeping the point under the pointer still. */
  zoom(factor: number, px: number, py: number) {
    const u = px / this.size.w - 0.5, v = (0.5 - py / this.size.h) * (this.size.h / this.size.w), a = this.want;
    const w = this.clamp({ ...a, w: a.w * factor }).w;
    this.go({ w, x: a.x + u * (a.w - w), y: a.y + v * (a.w - w) });
  }

  private place() {
    const { x, y, w } = this.view, cam = this.camera;
    const dist = w / (2 * Math.tan((FOV * Math.PI) / 360) * cam.aspect);
    const j = this.shake > 0 ? Math.sin(performance.now() * 0.06) * this.shake * w * 0.006 : 0;
    const yaw = this.lean.x * 0.1, up = TILT - this.lean.y * 0.04;
    cam.position.set(x + Math.sin(yaw) * dist + j, y + Math.sin(up) * dist, Math.cos(yaw) * Math.cos(up) * dist);
    cam.lookAt(x + j, y, 0);
    cam.updateMatrixWorld();
    cam.near = Math.max(1, dist * 0.3); cam.far = dist + 260;
    cam.updateProjectionMatrix();
    const fog = this.scene.fog as THREE.Fog;
    fog.near = dist + 14; fog.far = dist + 240;
  }

  /** Where a point in the city falls on the picture, in pixels. */
  project(p: THREE.Vector3, out: THREE.Vector3) {
    out.copy(p).project(this.camera);
    out.x = (out.x * 0.5 + 0.5) * this.size.w;
    out.y = (0.5 - out.y * 0.5) * this.size.h;
    return out;
  }

  refreshShadows() { this.shadowAt = NaN; }

  start(room: Float32Array) {
    const tick = (ms: number) => { requestAnimationFrame(tick); this.frame(ms, room); };
    requestAnimationFrame(tick);
  }

  frame(ms: number, room: Float32Array) {
    const dt = Math.min(0.1, Math.max(0.001, (ms - this.last) / 1000)), t = ms / 1000;
    if (this.last) this.watchSpeed(ms - this.last);
    this.last = ms;
    const k = 1 - Math.exp(-dt * 6.5), v = this.view, w = this.want;
    const far = Math.abs(v.x - w.x) + Math.abs(v.y - w.y) + Math.abs(v.w - w.w);
    let moved = this.dirty || far > 0.004 || this.shake > 0;
    this.view = far > 0.004 ? { x: v.x + (w.x - v.x) * k, y: v.y + (w.y - v.y) * k, w: v.w + (w.w - v.w) * k } : { ...w };
    const l = this.lean, lx = (l.tx - l.x) * k * 0.6, ly = (l.ty - l.y) * k * 0.6;
    if (Math.abs(lx) + Math.abs(ly) > 0.0002) { l.x += lx; l.y += ly; moved = true; }
    this.shake = Math.max(0, this.shake - dt * 2.4);
    if (moved) this.place();
    this.dirty = false;
    if (Math.abs(this.wantDay - this.day) > 0.001 || Number.isNaN(this.shadowAt)) {
      this.day += (this.wantDay - this.day) * (still.matches ? 1 : 1 - Math.exp(-dt * 1.4));
      this.sky.set(this.day, this.scene.fog as THREE.Fog);
      // By day, only real lamps should glow, not white paint.
      if (this.bloom) { this.bloom.threshold = 1.15 + this.day * 0.75; this.bloom.strength = 0.34 - this.day * 0.12; }
      this.scene.environmentIntensity = 0.42 - this.day * 0.1;
    }
    const snap = Math.round(this.view.x / 10) * 10;
    if (snap !== this.shadowAt) {
      this.shadowAt = snap;
      const s = this.sky.key;
      s.position.set(snap + 34, 62, 70);
      s.target.position.set(snap, 2, 0);
      s.target.updateMatrixWorld();
      this.renderer.shadowMap.needsUpdate = true;
    }
    if (!still.matches) this.sky.tick(t);
    for (const h of this.halos) (h.s.material as THREE.SpriteMaterial).opacity = h.room ? h.base * room[h.room] : h.base * (0.35 + 0.65 * this.sky.glow);
    this.onFrame(t, dt, moved);
    this.renderer.info.reset();
    if (this.composer) this.composer.render(); else this.renderer.render(this.scene, this.camera);
  }

  /** On a slow computer, gives up sharpness first and glow second. */
  private watchSpeed(ms: number) {
    if (document.hidden || ms > 400) return;
    this.frames++;
    this.slow = this.slow * 0.97 + (ms > 26 ? 0.03 : 0);
    if (this.frames < 90 || this.slow < 0.6) return;
    this.frames = 0; this.slow = 0;
    const r = this.renderer, ratio = r.getPixelRatio();
    if (ratio > 1) r.setPixelRatio(Math.max(1, ratio - 0.5));
    else if (this.composer) { this.composer.dispose(); this.composer = null; }
    this.resize();
  }
}
