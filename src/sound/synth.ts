/** Small building blocks. Every sound in the game is made from these, so there are no audio files. */
export interface Note {
  /** Pitch in hertz, and where it slides to, if anywhere. */
  f: number;
  to?: number;
  /** Seconds after the sound begins. */
  at?: number;
  /** Seconds to fade away. */
  len?: number;
  gain?: number;
  attack?: number;
  type?: OscillatorType;
}

/** Fades in and out without a click. */
function envelope(ctx: BaseAudioContext, out: AudioNode, t: number, gain: number, attack: number, len: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + len);
  g.connect(out);
  return g;
}

export function tone(ctx: BaseAudioContext, out: AudioNode, t: number, { f, to, at = 0, len = 0.2, gain = 0.1, attack = 0.004, type = 'sine' }: Note) {
  const o = ctx.createOscillator(), from = t + at, end = from + attack + len;
  o.type = type;
  o.frequency.setValueAtTime(f, from);
  if (to) o.frequency.exponentialRampToValueAtTime(to, end);
  o.connect(envelope(ctx, out, from, gain, attack, len));
  o.start(from);
  o.stop(end + 0.02);
}

/** A struck bell: the note with two quieter, shorter ones above it. */
export function bell(ctx: BaseAudioContext, out: AudioNode, t: number, note: Note) {
  const { f, len = 0.9, gain = 0.1 } = note;
  tone(ctx, out, t, { ...note, len, gain });
  tone(ctx, out, t, { ...note, f: f * 2, len: len * 0.5, gain: gain * 0.3 });
  tone(ctx, out, t, { ...note, f: f * 3.01, len: len * 0.25, gain: gain * 0.14 });
}

const hiss = new WeakMap<BaseAudioContext, AudioBuffer>();
/** Three seconds of white noise, made once and shared. */
function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  let b = hiss.get(ctx);
  if (!b) {
    b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    hiss.set(ctx, b);
  }
  return b;
}

export interface Rush { type?: BiquadFilterType; f: number; to?: number; q?: number; at?: number; len?: number; gain?: number; attack?: number }
/** A short burst of filtered noise: a click, a crackle or a whoosh. */
export function rush(ctx: BaseAudioContext, out: AudioNode, t: number, { type = 'bandpass', f, to, q = 1, at = 0, len = 0.1, gain = 0.1, attack = 0.003 }: Rush) {
  const s = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), from = t + at, end = from + attack + len;
  s.buffer = noiseBuffer(ctx);
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(f, from);
  if (to) filter.frequency.exponentialRampToValueAtTime(to, end);
  s.connect(filter).connect(envelope(ctx, out, from, gain, attack, len));
  s.start(from, Math.random() * 2);
  s.stop(end + 0.02);
}

/** Steady noise that runs until it is stopped. `sway` makes it swell and fade, like wind. */
export function steadyNoise(ctx: BaseAudioContext, out: AudioNode, o: { type?: BiquadFilterType; f: number; q?: number; gain: number; sway?: number }): AudioScheduledSourceNode[] {
  const s = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuffer(ctx);
  s.loop = true;
  filter.type = o.type ?? 'lowpass';
  filter.frequency.value = o.f;
  filter.Q.value = o.q ?? 0.5;
  g.gain.value = o.gain;
  s.connect(filter).connect(g).connect(out);
  s.start();
  return o.sway ? [s, wobble(ctx, g.gain, o.sway, o.gain * 0.6)] : [s];
}

/** A steady note that runs until it is stopped. */
export function hum(ctx: BaseAudioContext, out: AudioNode, o: { f: number; gain: number; type?: OscillatorType; sway?: number }): AudioScheduledSourceNode[] {
  const s = ctx.createOscillator(), g = ctx.createGain();
  s.type = o.type ?? 'sine';
  s.frequency.value = o.f;
  g.gain.value = o.gain;
  s.connect(g).connect(out);
  s.start();
  return o.sway ? [s, wobble(ctx, g.gain, o.sway, o.gain * 0.5)] : [s];
}

function wobble(ctx: BaseAudioContext, param: AudioParam, rate: number, depth: number): OscillatorNode {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.value = rate;
  g.gain.value = depth;
  o.connect(g).connect(param);
  o.start();
  return o;
}

/** Evens out moments when many sounds land together, so nothing distorts. */
export function limiter(ctx: BaseAudioContext, out: AudioNode): AudioNode {
  const l = ctx.createDynamicsCompressor();
  l.threshold.value = -10;
  l.knee.value = 6;
  l.ratio.value = 12;
  l.connect(out);
  return l;
}
