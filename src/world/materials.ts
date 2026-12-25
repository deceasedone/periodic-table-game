import * as THREE from 'three';
import { MAX_ROOMS, type Finish } from './builder';

/** One brightness per room. Room 0 is outdoors and stays at 1. Shared by every material. */
export const roomLight = { value: new Float32Array(MAX_ROOMS).fill(1) };

/** Adds the light that was worked out when the scene was built. */
function baked<T extends THREE.MeshStandardMaterial>(m: T, key: string): T {
  m.onBeforeCompile = (s) => {
    s.uniforms.uRoom = roomLight;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec3 bake;\nattribute float room;\nuniform float uRoom[${MAX_ROOMS}];\nvarying vec3 vBake;\nvarying float vDay;`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBake = bake * uRoom[int(room + 0.5)];\nvDay = room < 0.5 ? 1.0 : 0.12 + 0.42 * uRoom[int(room + 0.5)];');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vBake;\nvarying float vDay;')
      // Little daylight reaches indoors, so a room goes dark when its lamps do.
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse *= vDay; reflectedLight.indirectDiffuse *= vDay; reflectedLight.directSpecular *= vDay; reflectedLight.indirectSpecular *= vDay;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vBake * 1.12;');
  };
  m.customProgramCacheKey = () => `baked-${key}`;
  return m;
}

export function makeMaterials(): Record<Finish, THREE.Material> {
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  glow.onBeforeCompile = (s) => {
    s.uniforms.uRoom = roomLight;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nattribute float room;\nuniform float uRoom[${MAX_ROOMS}];`)
      .replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb *= 0.12 + 0.88 * uRoom[int(room + 0.5)];');
  };
  glow.customProgramCacheKey = () => 'glow-room';
  return {
    matte: baked(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0 }), 'm'),
    metal: baked(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.85, envMapIntensity: 1.5 }), 'm'),
    gloss: baked(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0.02, envMapIntensity: 1.1 }), 'm'),
    glow,
    glass: baked(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.3, depthWrite: false, envMapIntensity: 1.8 }), 'm'),
  };
}
