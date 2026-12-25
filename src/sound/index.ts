import type { SiteId } from '../content/types';
import type { Store } from '../game/progress';
import { bedFor, playDetail, startBed, type Bed } from './ambience';
import { playCue, type Cue } from './cues';
import { limiter } from './synth';

const KEY = 'element-city-sound';

/** Sound is on unless the player has turned it off before. */
export function loadSound(store: Store): boolean {
  try { return store.getItem(KEY) !== 'off'; } catch { return true; }
}
export function saveSound(store: Store, on: boolean) {
  try { store.setItem(KEY, on ? 'on' : 'off'); } catch { /* it lasts until the page closes */ }
}

/** Plays everything. If the browser cannot, every call quietly does nothing. */
export class Sound {
  on: boolean;
  /** 0 at dusk, 1 in the morning. */
  day = 0;
  readonly available = typeof AudioContext !== 'undefined';
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private bed: Bed = 'city';
  private running: { bed: Bed; gain: GainNode; nodes: AudioScheduledSourceNode[] } | null = null;
  private timer = 0;
  private sleep = 0;

  constructor(private store: Store) {
    this.on = loadSound(store);
    if (!this.available) return;
    // Browsers allow sound only after the player has clicked, tapped or pressed a key.
    for (const type of ['pointerup', 'click', 'keydown']) addEventListener(type, () => this.wake(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) void this.ctx?.suspend(); else if (this.ctx) this.wake(); });
  }

  /** What is going on, for checking. */
  get state() { return { on: this.on, context: this.ctx?.state ?? 'none', bed: this.running?.bed ?? null }; }

  private wake() {
    if (!this.on || document.hidden) return;
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
        this.master = this.ctx.createGain();
        this.master.connect(limiter(this.ctx, this.ctx.destination));
      }
      if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
      if (!this.running) this.startBed();
    } catch {
      this.ctx = null;
    }
  }

  play(cue: Cue, z?: number) {
    if (this.on && this.ctx) playCue(this.ctx, this.master, cue, this.ctx.currentTime + 0.005, z);
  }

  /** Changes the background to suit where the player is looking. */
  place(site: SiteId | null, underground: boolean) {
    this.bed = bedFor(site, underground);
    if (this.running && this.running.bed !== this.bed) this.startBed();
  }

  private startBed() {
    const ctx = this.ctx!, now = ctx.currentTime;
    this.stopBed();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + 1.6);
    gain.connect(this.master);
    this.running = { bed: this.bed, gain, nodes: startBed(ctx, gain, this.bed) };
    this.next();
  }

  private stopBed() {
    clearTimeout(this.timer);
    if (!this.running) return;
    const { gain, nodes } = this.running, now = this.ctx!.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0, now, 0.3);
    for (const n of nodes) n.stop(now + 1.8);
    nodes[0].onended = () => gain.disconnect();
    this.running = null;
  }

  private next() {
    this.timer = window.setTimeout(() => {
      if (this.running && this.ctx?.state === 'running') playDetail(this.ctx, this.running.gain, this.running.bed, this.ctx.currentTime + 0.02, this.day);
      this.next();
    }, 3000 + Math.random() * 6000);
  }

  toggle() {
    this.on = !this.on;
    saveSound(this.store, this.on);
    clearTimeout(this.sleep);
    if (this.on) {
      this.wake();
      if (this.ctx) this.master.gain.setTargetAtTime(1, this.ctx.currentTime, 0.02);
      this.play('works');
    } else if (this.ctx) {
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      this.stopBed();
      this.sleep = window.setTimeout(() => { if (!this.on) void this.ctx?.suspend(); }, 400);
    }
  }
}
