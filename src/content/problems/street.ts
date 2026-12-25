import { best, deg, fails, fleeting, hatesWater, isFleeting, isGas, isLiquid, isNonmetal, isPrecious, isRadioactive, isRareEarth, works } from '../traits';
import type { Problem } from '../types';

export const street: Problem[] = [
  {
    id: 'toast',
    site: 'street',
    place: 'Café kitchen',
    title: 'The toaster has burnt out',
    fixedTitle: 'The toaster glows again',
    story: 'The heating wire snapped in the middle of breakfast. It has to glow orange in open air, thousands of times, without burning away.',
    need: 'A wire that glows red hot in air without corroding',
    clues: [
      'Hot metal reacts with the oxygen in air. You need one that seals itself with a thin, tough skin.',
      'The wire is an alloy. Its main metal is also in many coins.',
      'Look for a greenish ore deep under the street.',
    ],
    best: 'Ni',
    outcomes: {
      Ni: best('Drawn into wire with some chromium, nickel glows orange and stays whole. A skin of chromium oxide forms on the surface and keeps the air out. The alloy is called nichrome.', 'nichrome'),
      Fe: works('Iron on its own would scale and crumble. Mixed with chromium and aluminium it makes good heating wire, and many ovens use it. The catch: without both of those partners, iron crumbles quickly.', 'kanthal'),
      Cr: fails('Chromium is half of the answer. It makes the skin that keeps the air out. On its own it is too brittle to draw into wire.', 'nichrome'),
      Pt: works('Platinum glows happily in air and will not corrode. The catch is a toaster that costs more than the café.', 'Pt'),
      W: fails('Tungsten glowed in light bulbs, but only because there was no air in the bulb. In a toaster it would burn away in a flash of white smoke.', 'W'),
      Cu: fails('Copper carries the current so easily that it hardly warms up. Force it to glow and it turns to black, flaking oxide.', 'Cu'),
      Al: fails('Aluminium melts at 660 °C, just as the wire should be glowing. The toast gets a silver coating.', 'pubchem'),
      C: fails('Carbon glows beautifully, and then burns. The first light bulbs used it, sealed away from the air.', 'C'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a toaster wire');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. Nobody should have to check their breakfast with a Geiger counter.`, e.sym);
      if (isGas(e)) return fails(`${e.name} is a gas at anything above ${deg(e.boilC!)}. There is nothing to make a wire from.`, 'pubchem');
      if (isLiquid(e)) return fails(`${e.name} is a liquid at room temperature, and its vapour is poisonous. It would drip into the crumbs.`, e.sym);
      if (hatesWater(e)) return fails(`${e.name} reacts with damp air at room temperature. Red hot, it would catch fire.`, e.sym);
      if (isNonmetal(e)) return fails(`${e.name} is brittle, so it cannot be drawn into a springy wire.`, e.sym);
      if (e.meltC! < 1100) return fails(`${e.name} melts at ${deg(e.meltC!)}. A toaster wire has to get close to that, over and over, without sagging.`, 'pubchem');
      if (isPrecious(e)) return fails(`${e.name} would not melt, but it is one of the rarest metals there is. A toaster has metres of wire in it.`, e.sym);
      if (isRareEarth(e)) return fails(`${e.name} tarnishes in air even when it is cool. Glowing hot, it would turn to powdery oxide.`, e.sym);
      return fails(`${e.name} melts at ${deg(e.meltC!)}, so melting is not the trouble. Air is: with no protective skin, it would slowly turn to oxide every time it glowed.`, 'nichrome');
    },
    solved: 'Breakfast is back on. Hair dryers and ovens use the same trick: let the metal corrode a little, in a way that stops it corroding any more.',
  },
];
