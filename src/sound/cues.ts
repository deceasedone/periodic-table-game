import { bell, rush, tone } from './synth';

/** Short sounds that answer something the player did. */
export type Cue = 'tap' | 'close' | 'known' | 'found' | 'clue' | 'fails' | 'works' | 'best' | 'finished' | 'move';

const SCALE = [0, 2, 4, 7, 9];
const STEPS = 15;
/** A step on a five-note scale, which sounds pleasant in any order. */
const step = (n: number) => 220 * 2 ** (Math.floor(n / 5) + SCALE[n % 5] / 12);

/** Each element has its own note: hydrogen is the highest, and heavier ones are lower. */
export const noteFor = (z: number) => step(STEPS - 1 - Math.floor(((z - 1) / 118) * STEPS));

const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880, C6 = 1046.5, G4 = 392;

/** Plays a cue at time `t`. `z` is the atomic number, for the sounds that depend on the element. */
export function playCue(ctx: BaseAudioContext, out: AudioNode, cue: Cue, t: number, z = 26) {
  const n = noteFor(z);
  switch (cue) {
    case 'tap': tone(ctx, out, t, { f: 540, to: 430, len: 0.08, gain: 0.18 }); break;
    case 'close': tone(ctx, out, t, { f: 400, to: 280, len: 0.1, gain: 0.17 }); break;
    case 'known': bell(ctx, out, t, { f: n, len: 0.35, gain: 0.11 }); break;
    case 'found':
      bell(ctx, out, t, { f: n, len: 0.8, gain: 0.15 });
      bell(ctx, out, t, { f: n * 1.5, at: 0.1, len: 1.1, gain: 0.13 });
      break;
    case 'clue':
      rush(ctx, out, t, { f: 3200, to: 1800, len: 0.12, gain: 0.13, attack: 0.02 });
      tone(ctx, out, t, { f: E5, at: 0.05, len: 0.25, gain: 0.1 });
      break;
    case 'fails':
      // The lights flicker at the same moment, so it crackles.
      for (const [at, f] of [[0, 2600], [0.07, 1900], [0.16, 3000], [0.21, 2200]]) rush(ctx, out, t, { f, at, len: 0.035, gain: 0.3, q: 2 });
      tone(ctx, out, t, { f: 150, to: 58, at: 0.02, len: 0.38, gain: 0.32 });
      tone(ctx, out, t, { f: 196, to: 147, at: 0.02, len: 0.3, gain: 0.08, type: 'triangle' });
      break;
    case 'works':
      // Ends on a note that wants to go somewhere: there is a better answer.
      bell(ctx, out, t, { f: G4, len: 0.5, gain: 0.13 });
      bell(ctx, out, t, { f: C5, at: 0.12, len: 0.5, gain: 0.13 });
      bell(ctx, out, t, { f: D5, at: 0.24, len: 0.9, gain: 0.12 });
      break;
    case 'best':
      tone(ctx, out, t, { f: 65, to: 196, len: 0.9, gain: 0.12, attack: 0.25, type: 'triangle' });
      [C5, E5, G5, C6].forEach((f, i) => bell(ctx, out, t, { f, at: 0.06 + i * 0.09, len: 0.6 + i * 0.25, gain: 0.13 }));
      rush(ctx, out, t, { type: 'highpass', f: 6000, at: 0.3, len: 0.7, gain: 0.025, attack: 0.12 });
      break;
    case 'finished':
      ([[0, [F5, A5, C6]], [0.45, [G5, 987.77, 1174.66]], [0.95, [E5, G5, C6, 1318.51]]] as [number, number[]][]).forEach(([at, chord], i) =>
        chord.forEach((f, j) => bell(ctx, out, t, { f, at: at + j * 0.05, len: i === 2 ? 2.4 : 0.8, gain: 0.085 })));
      tone(ctx, out, t, { f: 130.81, at: 0.95, len: 2.2, gain: 0.12, attack: 0.05, type: 'triangle' });
      break;
    case 'move': rush(ctx, out, t, { f: 380, to: 1300, q: 0.7, len: 0.4, gain: 0.42, attack: 0.16 }); break;
  }
}
