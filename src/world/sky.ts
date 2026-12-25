import * as THREE from 'three';
import { noise, random } from './builder';

/** Sky colours from dusk (0) to morning (1). */
const STOPS: { at: number; top: number; low: number; sun: number; light: number; fill: number; fillLow: number; far: number; near: number; key: number; amb: number; glow: number }[] = [
  { at: 0, top: 0x1f2458, low: 0xd97a63, sun: 0xffb27a, light: 0x9fa8ff, fill: 0x5563b8, fillLow: 0x7a3f55, far: 0x5a4a86, near: 0x35305f, key: 0.9, amb: 1.05, glow: 1 },
  { at: 0.45, top: 0x3f4a92, low: 0xf2a07e, sun: 0xffc08a, light: 0xffc9a8, fill: 0x7f8fd6, fillLow: 0x8a5560, far: 0x7a6ea6, near: 0x4c4a7c, key: 1.25, amb: 1.1, glow: 0.8 },
  { at: 0.8, top: 0x5f9bd8, low: 0xffd9b0, sun: 0xfff0c8, light: 0xffdfb4, fill: 0xa9c8f0, fillLow: 0x9a7a6a, far: 0x90a9d0, near: 0x6586ab, key: 1.7, amb: 1.05, glow: 0.4 },
  { at: 1, top: 0x58aee6, low: 0xd9f0f6, sun: 0xfffbe6, light: 0xfff0d0, fill: 0xc4e2f7, fillLow: 0xa99278, far: 0x9ec6df, near: 0x6fa3b4, key: 1.95, amb: 1.0, glow: 0.2 },
];

export class Sky {
  readonly root = new THREE.Group();
  readonly key = new THREE.DirectionalLight(0xffffff, 1);
  readonly fill = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
  /** How strongly outdoor lamps glow. */
  glow = 1;
  private uniforms = { uTop: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uSunPos: { value: new THREE.Vector2(0.62, 0.2) }, uStars: { value: 1 }, uTime: { value: 0 } };
  private hills: THREE.MeshBasicMaterial[] = [];
  private windows: THREE.MeshBasicMaterial;
  private clouds: THREE.Mesh[] = [];
  private cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, fog: false });

  constructor(width: number) {
    const dome = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      depthWrite: false, depthTest: false, uniforms: this.uniforms,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }',
      fragmentShader: `varying vec2 vUv; uniform vec3 uTop, uLow, uSun; uniform vec2 uSunPos; uniform float uStars, uTime;
        float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        void main(){
          vec3 c = mix(uLow, uTop, smoothstep(0.18, 0.95, vUv.y));
          float d = distance(vUv * vec2(1.7, 1.0), uSunPos * vec2(1.7, 1.0));
          c += uSun * (exp(-d * 5.0) * 0.35 + exp(-d * 1.8) * 0.12);
          vec2 g = vUv * vec2(170.0, 100.0); vec2 id = floor(g);
          float s = h21(id); vec2 o = fract(g) - 0.5 - (vec2(h21(id + 7.0), h21(id + 3.0)) - 0.5) * 0.6;
          c += uStars * step(0.965, s) * smoothstep(0.14, 0.0, length(o)) * smoothstep(0.45, 0.8, vUv.y) * (0.6 + 0.4 * sin(uTime * 1.3 + s * 900.0));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    }));
    dome.frustumCulled = false;
    dome.renderOrder = -10;
    this.root.add(dome);

    // Two ranges of hills, then a far skyline with lit windows.
    for (const [z, base, high, seed] of [[-120, 6, 20, 3], [-70, 1, 11, 8]] as const) {
      const shape: number[] = [], n = 90, w = width * 1.9;
      for (let i = 0; i < n; i++) {
        const at = (k: number) => [-w / 2 + (k / n) * w, base + noise(k * 0.13 + seed, seed) * high + noise(k * 0.5, seed * 2) * high * 0.22];
        const [x0, y0] = at(i), [x1, y1] = at(i + 1);
        shape.push(x0, -30, 0, x1, -30, 0, x1, y1, 0, x0, -30, 0, x1, y1, 0, x0, y0, 0);
      }
      const m = new THREE.MeshBasicMaterial({ fog: false });
      const mesh = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(shape, 3)), m);
      mesh.position.set(0, 0, z);
      this.hills.push(m);
      this.root.add(mesh);
    }
    const r = random(4), towers: number[] = [], lit: number[] = [];
    const rect = (out: number[], x: number, y: number, w: number, h: number, z: number) => out.push(x, y, z, x + w, y, z, x + w, y + h, z, x, y, z, x + w, y + h, z, x, y + h, z);
    for (let x = -width * 0.72; x < width * 0.72;) {
      const w = 3 + r() * 5, h = 4 + r() * 13 * (0.4 + noise(x * 0.03, 9));
      rect(towers, x, -20, w, 20 + h, 0);
      if (r() > 0.6) rect(towers, x + w * 0.45, h, 0.25, 2 + r() * 2, 0);
      for (let u = 0.5; u < w - 0.8; u += 1) for (let v = 1; v < h - 0.8; v += 1.3) if (r() > 0.55) rect(lit, x + u, v, 0.45, 0.65, 0.05);
      x += w + r() * 3;
    }
    const mesh = (p: number[], m: THREE.Material, z: number) => { const o = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), m); o.position.z = z; this.root.add(o); };
    const city = new THREE.MeshBasicMaterial({ fog: false });
    this.hills.push(city);
    mesh(towers, city, -45);
    this.windows = new THREE.MeshBasicMaterial({ color: 0xffd48a, transparent: true, fog: false });
    mesh(lit, this.windows, -44.9);

    for (let i = 0; i < 9; i++) {
      const g = new THREE.Group(), c = r;
      const puffs = 4 + Math.floor(c() * 4);
      for (let k = 0; k < puffs; k++) {
        const m = new THREE.Mesh(new THREE.CircleGeometry(2 + c() * 2.6, 22), this.cloudMat);
        m.position.set(k * 3 - puffs * 1.4, c() * 1.4, k * 0.01);
        m.scale.y = 0.5;
        this.clouds.push(m);
        g.add(m);
      }
      g.position.set(-width * 0.7 + i * width * 0.17 + c() * 10, 26 + c() * 16, -100);
      this.root.add(g);
    }

    const s = this.key;
    s.position.set(40, 70, 60);
    s.castShadow = true;
    this.root.add(s, s.target, this.fill);
  }

  /** `day` runs from 0 at dusk to 1 in the morning. */
  set(day: number, fog: THREE.Fog) {
    let i = 0;
    while (i < STOPS.length - 2 && day > STOPS[i + 1].at) i++;
    const a = STOPS[i], b = STOPS[i + 1], t = THREE.MathUtils.clamp((day - a.at) / (b.at - a.at), 0, 1);
    const mix = (k: 'top' | 'low' | 'sun' | 'light' | 'fill' | 'fillLow' | 'far' | 'near', out: THREE.Color) => out.set(a[k]).lerp(new THREE.Color(b[k]), t);
    const num = (k: 'key' | 'amb' | 'glow') => a[k] + (b[k] - a[k]) * t;
    mix('top', this.uniforms.uTop.value); mix('low', this.uniforms.uLow.value); mix('sun', this.uniforms.uSun.value);
    this.uniforms.uSunPos.value.set(0.74 - day * 0.12, 0.3 + day * 0.42);
    this.uniforms.uStars.value = Math.max(0, 1 - day * 1.7);
    mix('far', this.hills[0].color); mix('near', this.hills[1].color);
    this.hills[2].color.copy(this.hills[1].color).multiplyScalar(0.72);
    this.windows.opacity = Math.max(0, 0.9 - day * 0.95);
    mix('light', this.key.color); this.key.intensity = num('key');
    mix('fill', this.fill.color); mix('fillLow', this.fill.groundColor); this.fill.intensity = num('amb');
    this.cloudMat.opacity = 0.1 + day * 0.4;
    mix('low', fog.color);
    this.glow = num('glow');
  }
  tick(t: number) { this.uniforms.uTime.value = t; }
}
