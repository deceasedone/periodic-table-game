import type { SiteId } from '../content/types';
import { hum, rush, steadyNoise, tone } from './synth';

/** The quiet background of each place, plus the ground and the accelerator tunnel under the lab. */
export type Bed = SiteId | 'city' | 'under' | 'tunnel';
export const BEDS: readonly Bed[] = ['city', 'street', 'hospital', 'power', 'factory', 'space', 'lab', 'under', 'tunnel'];

export const bedFor = (site: SiteId | null, underground: boolean): Bed => (!site ? 'city' : !underground ? site : site === 'lab' ? 'tunnel' : 'under');

/** Starts the part that never stops. Returns what has to be stopped later. */
export function startBed(ctx: BaseAudioContext, out: AudioNode, bed: Bed): AudioScheduledSourceNode[] {
  switch (bed) {
    case 'city': return [...steadyNoise(ctx, out, { type: 'bandpass', f: 420, gain: 0.051, sway: 0.09 }), ...steadyNoise(ctx, out, { f: 180, gain: 0.064 })];
    case 'street': return [...steadyNoise(ctx, out, { f: 240, gain: 0.086, sway: 0.06 }), ...steadyNoise(ctx, out, { type: 'bandpass', f: 700, gain: 0.011 })];
    case 'hospital': return [...steadyNoise(ctx, out, { f: 420, gain: 0.09 }), ...hum(ctx, out, { f: 120, gain: 0.0045 })];
    case 'power': return [...hum(ctx, out, { f: 100, gain: 0.0084 }), ...hum(ctx, out, { f: 200, gain: 0.0036, sway: 0.2 }), ...steadyNoise(ctx, out, { type: 'bandpass', f: 620, gain: 0.042, sway: 0.13 })];
    case 'factory': return [...steadyNoise(ctx, out, { f: 300, gain: 0.099 }), ...hum(ctx, out, { f: 74, gain: 0.007, type: 'triangle' })];
    case 'space': return [...hum(ctx, out, { f: 65, gain: 0.0073, sway: 0.07 }), ...hum(ctx, out, { f: 98, gain: 0.0047, sway: 0.11 }), ...steadyNoise(ctx, out, { type: 'bandpass', f: 1300, gain: 0.018, sway: 0.05 })];
    case 'lab': return [...steadyNoise(ctx, out, { f: 520, gain: 0.08 }), ...hum(ctx, out, { f: 147, gain: 0.004 }), ...hum(ctx, out, { f: 148.3, gain: 0.004 })];
    case 'under': return [...steadyNoise(ctx, out, { f: 130, gain: 0.14, sway: 0.05 }), ...hum(ctx, out, { f: 55, gain: 0.0041, sway: 0.08 })];
    case 'tunnel': return [...hum(ctx, out, { f: 82, gain: 0.011, sway: 0.5 }), ...hum(ctx, out, { f: 164, gain: 0.0046, sway: 0.5 }), ...steadyNoise(ctx, out, { f: 240, gain: 0.079 })];
  }
}

const near = (f: number, by = 0.12) => f * (1 + (Math.random() * 2 - 1) * by);

/** One small, occasional sound. `day` runs from 0 at dusk to 1 in the morning. */
export function playDetail(ctx: BaseAudioContext, out: AudioNode, bed: Bed, t: number, day: number) {
  switch (bed) {
    case 'city':
    case 'street':
      if (bed === 'street' && Math.random() < 0.3) { tone(ctx, out, t, { f: near(2300), len: 0.18, gain: 0.022 }); tone(ctx, out, t, { f: near(3400), len: 0.1, gain: 0.012 }); break; }
      // Crickets in the evening, and birds once the sun is on its way.
      if (day < 0.5) for (let i = 0; i < 6; i++) tone(ctx, out, t, { f: 4200, at: i * 0.055, len: 0.025, gain: 0.014, attack: 0.01 });
      else { const f = near(2500, 0.2); for (let i = 0; i < 3; i++) tone(ctx, out, t, { f: f * (1 + i * 0.08), to: f * (1.35 - i * 0.1), at: i * 0.13, len: 0.09, gain: 0.024, attack: 0.02 }); }
      break;
    case 'hospital': for (let i = 0; i < 3; i++) tone(ctx, out, t, { f: 880, at: i * 0.85, len: 0.09, gain: 0.022, attack: 0.01 }); break;
    case 'power': rush(ctx, out, t, { f: 1500, to: 500, len: 1.1, gain: 0.051, attack: 0.3 }); break;
    case 'factory': for (let i = 0; i < 4; i++) { rush(ctx, out, t, { f: near(1700), at: i * 0.42, len: 0.05, gain: 0.054, q: 4 }); tone(ctx, out, t, { f: 190, to: 120, at: i * 0.42 + 0.05, len: 0.07, gain: 0.03 }); } break;
    case 'space': for (let i = 0; i < 4; i++) tone(ctx, out, t, { f: [1175, 1568, 1319, 1760][Math.floor(Math.random() * 4)], at: i * 0.12, len: 0.06, gain: 0.021, attack: 0.01 }); break;
    case 'lab': for (let i = 0; i < 5; i++) { const f = near(520, 0.3); tone(ctx, out, t, { f, to: f * 1.9, at: i * 0.1 + Math.random() * 0.05, len: 0.06, gain: 0.026, attack: 0.01 }); } break;
    case 'under': { const f = near(900, 0.2); for (const [at, gain] of [[0, 0.04], [0.22, 0.014], [0.44, 0.005]]) tone(ctx, out, t, { f, to: f * 1.7, at, len: 0.07, gain }); break; }
    case 'tunnel': for (let i = 0; i < 5; i++) rush(ctx, out, t, { f: 3600, at: Math.random() * 0.9, len: 0.012, gain: 0.11, q: 3 }); break;
  }
}
