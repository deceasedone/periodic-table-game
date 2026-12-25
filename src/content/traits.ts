import type { ElementInfo, Outcome } from './types';

export type Named = ElementInfo & { name: string };

export const best = (text: string, src: string): Outcome => ({ grade: 'best', text, src });
export const works = (text: string, src: string): Outcome => ({ grade: 'works', text, src });
export const fails = (text: string, src: string): Outcome => ({ grade: 'fails', text, src });

export const deg = (n: number) => `${n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('en-GB')} °C`;

const set = (s: string) => new Set(s.split(' '));
const TOXIC = set('Be As Cd Hg Tl Pb');
const NONMETAL = set('B C Si P S Ge As Se Sb Te I');
const PRECIOUS = set('Ru Rh Pd Os Ir Pt Au Re');

/** Only ever made a few atoms or specks at a time, or gone within hours. */
export const isFleeting = (e: Named) => e.z >= 99 || e.sym === 'At' || e.sym === 'Fr';
export const isRadioactive = (e: Named) => e.z > 83 || e.sym === 'Tc' || e.sym === 'Pm';
export const isGas = (e: Named) => e.boilC !== null && e.boilC < 20;
export const isLiquid = (e: Named) => !isGas(e) && e.meltC !== null && e.meltC < 20;
export const isNoble = (e: Named) => e.kind === 'Noble gas';
export const isAlkali = (e: Named) => e.kind === 'Alkali metal';
/** Metals that react with water at room temperature. */
export const hatesWater = (e: Named) => isAlkali(e) || ['Ca', 'Sr', 'Ba', 'Ra', 'Eu'].includes(e.sym);
export const isRareEarth = (e: Named) => (e.kind === 'Lanthanide' && e.sym !== 'Pm') || e.sym === 'Sc' || e.sym === 'Y';
export const isToxic = (e: Named) => TOXIC.has(e.sym);
export const isNonmetal = (e: Named) => NONMETAL.has(e.sym);
export const isPrecious = (e: Named) => PRECIOUS.has(e.sym);

export const fleeting = (e: Named, job: string) =>
  fails(`There has never been enough ${e.name.toLowerCase()} in the world to ${job}. It is made in laboratories, a speck or a few atoms at a time, and it decays away.`, e.sym);

/** Rounds a ratio the way a person would say it. */
export const times = (n: number) => (n < 10 ? n.toFixed(1).replace('.0', '') : Math.round(n / (n < 100 ? 1 : 10)) * (n < 100 ? 1 : 10)).toLocaleString('en-GB');
