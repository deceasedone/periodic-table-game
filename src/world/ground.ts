import * as THREE from 'three';
import { blend, noise, random, type Builder } from './builder';
import { C } from './kit';

/** Where the ground is sliced open, in front of the buildings. */
export const FACE = 4.6;
export const DEEP = -25;

/** A pocket in the rock. `fill` is placed around its middle, at the back of the hollow. */
export function deposit(b: Builder, x: number, y: number, rx: number, ry: number, glow: number, fill: () => void, depth = 1.5) {
  const p = b.world(x, y, 0);
  b.cavities.push({ x: p.x, y: p.y, rx, ry, depth, glow });
  b.scatter = 0.2;
  b.at(x, y, FACE - depth * 0.62, fill);
  b.scatter = 0;
}

const LAYERS: [number, number][] = [[-0.7, 0x5a3b33], [-2.6, 0x9a5f3f], [-5.2, 0xc08a55], [-8.4, 0xa9714c], [-11.5, 0xc9b28a], [-14.6, 0x8c6a62], [-18, 0x6d5468], [-21.5, 0x54415e], [-99, 0x43334f]];

function strata(x: number, y: number): number {
  const bend = y + (noise(x * 0.045, 3) - 0.5) * 4.2 + (noise(x * 0.2, 7) - 0.5) * 0.9;
  let i = 0;
  while (bend < LAYERS[i][0]) i++;
  const top = i ? LAYERS[i - 1][0] : 0, base = LAYERS[i][0], t = i === LAYERS.length - 1 ? 0 : (top - bend) / (top - base);
  let c = LAYERS[i][1];
  // Fine bedding lines, then a dark seam where layers meet.
  c = blend(c, noise(x * 0.12, bend * 3.4) > 0.55 ? 0xffe2b0 : 0x2a1428, 0.12);
  if (t > 0.9 && i < LAYERS.length - 1) c = blend(c, 0x2a1428, 0.32);
  return blend(c, noise(x * 1.7, y * 1.7, 4) > 0.5 ? 0xffffff : 0x000000, 0.045);
}

/** Rock layers, drawn per pixel so their edges stay crisp at any zoom. */
function rockMaterial() {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
  const vec = (c: number) => { const k = new THREE.Color(c); return `vec3(${k.r.toFixed(4)}, ${k.g.toFixed(4)}, ${k.b.toFixed(4)})`; };
  const steps = LAYERS.slice(0, -1).map(([y], i) => `
    e = smoothstep(-w, w, ${y.toFixed(2)} - bend + (vn(vec2(p.x * 1.3, ${i}.0)) - 0.5) * 0.3);
    seam = max(seam * (1.0 - e), e * (1.0 - smoothstep(0.0, 0.32, ${y.toFixed(2)} - bend)));
    c = mix(c, ${vec(LAYERS[i + 1][1])}, e);`).join('');
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 tint;\nvarying vec4 vTint;\nvarying vec2 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = tint; vAt = position.xy;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vTint; varying vec2 vAt;
      float hs(vec2 p){ p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
      vec3 rock(vec2 q){
        vec2 p = q + 400.0;
        float bend = q.y + (vn(vec2(p.x * 0.045, 3.0)) - 0.5) * 3.6 + (vn(vec2(p.x * 0.2, 7.0)) - 0.5) * 0.9, w = max(fwidth(bend), 0.02), e = 0.0, seam = 0.0;
        vec3 c = ${vec(LAYERS[0][1])};${steps}
        float fine = clamp(1.0 - w * 2.2, 0.0, 1.0);
        float bed = vn(vec2(p.x * 0.14, bend * 3.1 + 900.0));
        c *= 1.0 + 0.3 * (smoothstep(0.5, 0.54, bed) - 0.5) * 0.7;
        c *= 1.0 - 0.32 * seam;
        c *= 1.0 + fine * 0.16 * (vn(p * vec2(2.6, 4.2)) - 0.5);
        c = mix(c, c * 1.45, fine * smoothstep(0.86, 0.9, vn(p * vec2(4.5, 6.5) + 50.0)) * 0.5);
        c = mix(c, c * 0.5, fine * smoothstep(0.88, 0.92, vn(p * vec2(3.4, 5.0) + 150.0)) * 0.6);
        return c;
      }`).replace('#include <color_fragment>', 'diffuseColor.rgb = mix(rock(vAt), vTint.rgb, vTint.a) ;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (0.16 + vTint.a * 0.35);');
  };
  m.customProgramCacheKey = () => 'rock';
  return m;
}

const N = new THREE.Vector3();
/** How far a point is from the middle of a hollow. About 1 is the rim. */
const hollow = (c: { x: number; y: number; rx: number; ry: number }, x: number, y: number) => ((x - c.x) / c.rx) ** 2 + ((y - c.y) / c.ry) ** 2 + (noise(x * 0.9, y * 0.9, 9) - 0.5) * 0.45;

export function buildGround(b: Builder, x0: number, x1: number) {
  const W = x1 - x0, H = -DEEP, step = 0.45, ny = Math.round(H / step), parts = 7;
  const inHole = (x: number, y: number, by = 0) => b.holes.some((h) => x > h.x0 - by && x < h.x1 + by && y > h.y0 - by && y < h.y1 + by);
  const glow = new THREE.Color(), dark = new THREE.Color(0x24152c), material = rockMaterial();
  const height = (x: number, y: number) => {
    let z = FACE + (noise(x * 0.5, y * 0.8, 2) - 0.5) * 0.55 + (noise(x * 1.6, y * 2.2, 5) - 0.5) * 0.2;
    for (const c of b.cavities) if (Math.abs(x - c.x) < c.rx * 1.6 && Math.abs(y - c.y) < c.ry * 1.6) z -= c.depth * THREE.MathUtils.smoothstep(1.2 - hollow(c, x, y), 0, 0.42);
    return y > -0.3 || inHole(x, y, 0.8) ? FACE - 0.05 : z;
  };
  // In several pieces, so that only the ones in view are drawn.
  for (let part = 0; part < parts; part++) {
    const from = x0 + (part / parts) * W, w = W / parts, nx = Math.round(w / step);
    const pos: number[] = [], nor: number[] = [], tint: number[] = [], idx: number[] = [];
    for (let j = 0; j <= ny + 1; j++) for (let i = 0; i <= nx; i++) {
      const x = from + (i / nx) * w, y = j > ny ? -80 : -(j / ny) * H;
      let inside = 0;
      for (const c of b.cavities) {
        if (Math.abs(x - c.x) > c.rx * 1.6 || Math.abs(y - c.y) > c.ry * 1.6) continue;
        // A hollow is dark, with a little of the mineral's own colour towards the middle.
        const d = hollow(c, x, y), k = 1 - THREE.MathUtils.smoothstep(d, 0.86, 1.2);
        if (k > inside) { inside = k; glow.set(c.glow).lerp(dark, 0.62 + 0.3 * Math.min(1, Math.max(0, d))); }
      }
      const z = height(x, y);
      pos.push(x, y, z);
      // Worked out from the slope, so that neighbouring pieces match along their edges.
      N.set(z - height(x + 0.3, y), z - height(x, y + 0.3), 0.3).normalize();
      nor.push(N.x, N.y, N.z);
      tint.push(glow.r, glow.g, glow.b, inside * 0.93);
    }
    for (let j = 0; j <= ny; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, c = a + nx + 1;
      if (inHole(pos[a * 3] + step / 2, pos[a * 3 + 1] - step / 2)) continue;
      idx.push(a, c, c + 1, a, c + 1, a + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 4));
    g.setIndex(idx);
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    const face = new THREE.Mesh(g, material);
    face.receiveShadow = true;
    face.name = 'rock';
    b.root.add(face);
  }

  // Loose stones set into the face.
  const r = random(21);
  const piece = (x: number) => b.begin(`ground${Math.floor(((x - x0) / W) * parts)}`, 0);
  for (let i = 0; i < W * 3; i++) {
    const x = x0 + r() * W, y = -1.2 - r() * (H - 2), s = 0.1 + r() * r() * 0.4;
    if (inHole(x, y) || b.cavities.some((c) => Math.hypot((x - c.x) / c.rx, (y - c.y) / c.ry) < 1.2)) continue;
    piece(x);
    const geo = new THREE.IcosahedronGeometry(s, 0);
    geo.scale(1.25, 0.8, 0.8);
    b.add(geo, x, y, FACE - s * 0.05, blend(strata(x, y), r() > 0.5 ? 0xffe8c8 : 0x2a1a30, 0.28), { rz: r() * 3, rx: r() * 3 });
  }

  b.begin('ground', 0);
  // The surface: kerb, pavement, road, then grass behind the buildings.
  b.box(W, 0.5, 0.5, x0 + W / 2, -0.2, FACE - 0.1, 0xd8c8b4, { c: 0.06 });
  b.plane('floor', x0 + W / 2, 0.01, FACE - 1.9, W, 3.4, (u, v) => ((Math.floor(u / 1) + Math.floor(v / 0.85)) % 2 ? 0xc9b9a8 : 0xbdac9c), 0.95);
  b.box(W, 0.3, 40, x0 + W / 2, -0.17, -18, 0x6f8f55, { c: 0 });
  b.plane('floor', x0 + W / 2, 0.012, -0.35, W, 0.7, () => 0xa89888, 2);
  for (let i = 0; i < W / 2.2; i++) {
    const x = x0 + r() * W, z = -9 - r() * 22, s = 0.7 + r() * 0.9;
    piece(x);
    b.cyl(0.1 * s, 0.14 * s, 1.1 * s, x, 0, z, C.wood, { n: 6 });
    for (let k = 0; k < 3; k++) b.add(new THREE.IcosahedronGeometry((1.05 - k * 0.2) * s, 1), x + (r() - 0.5) * 0.6, (1.6 + k * 0.75) * s, z, blend(0x4a7a48, 0x86a850, r()));
  }
}
