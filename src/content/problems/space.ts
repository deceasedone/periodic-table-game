import { best, deg, fails, fleeting, hatesWater, isFleeting, isGas, isNonmetal, isRadioactive, works } from '../traits';
import type { Problem } from '../types';

export const space: Problem[] = [
  {
    id: 'probe',
    site: 'space',
    place: 'Probe assembly',
    title: 'The deep space probe has no power',
    fixedTitle: 'The probe has power for decades',
    story: 'This probe is going past Saturn, where sunlight is a hundred times weaker than here. Nobody will ever change its batteries.',
    need: 'Something that gives off steady heat for decades',
    clues: [
      'Atoms that decay give off heat. Decay too fast and the heat is gone in months. Too slow and there is hardly any.',
      'You want something with a half-life of about a human lifetime.',
      'It is not in any rock. It is made inside the reactor at the power station.',
    ],
    best: 'Pu',
    outcomes: {
      Pu: best('A sealed block of plutonium-238 is fitted. It stays hot by itself, and half of its heat will still be there in 88 years. Metal strips turn that heat into electricity.', 'rtg'),
      Am: works('Americium-241 keeps going for centuries, and Europe is building space batteries around it. The catch: it gives about a fifth of the heat, so the probe has to carry more of it.', 'Am'),
      Cm: works('Curium gives plenty of heat. The catch: it is rare, costly, fades within a few decades and needs heavier shielding.', 'Cm'),
      Sr: works('A radioactive form of strontium has powered remote lighthouses in this way. The catch: it fades to half in 29 years and needs more shielding, which is heavy to launch.', 'sr90'),
      Po: fails('A gram of polonium heats itself to about 500 °C. The trouble is that half of it is gone in 138 days. By the time the probe reached Saturn, years later, it would be cold.', 'Po'),
      U: fails('Uranium decays far too slowly. About half of it will still be here when the Sun burns out, so it barely gets warm.', 'U'),
      Th: fails('Thorium decays even more slowly than uranium. A block of it is about as warm as any other metal.', 'Th'),
      Ra: fails('Radium does give off heat for centuries, but also penetrating gamma rays, and it leaks radioactive radon gas. The instruments would suffer.', 'Ra'),
      Co: fails('Radioactive cobalt-60 gives off heat, but half is gone in five years, and its gamma rays need thick lead around them.', 'Co'),
      Pm: fails('Promethium has powered tiny batteries, but the form that is used halves in under three years.', 'Pm'),
      Li: fails('A lithium battery is the best way to store energy, but it has to be charged. There is nowhere to plug it in beyond Saturn.', 'Li'),
      Si: fails('Silicon solar panels would work near Earth. Past Saturn the sunlight is so weak that they would need to be enormous.', 'Si'),
      H: fails('Hydrogen fuel cells powered the Apollo missions, for about two weeks. A tank big enough for decades would never leave the ground.', 'H'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'power a spacecraft');
      if (e.sym === 'Rn') return fails('Radon is gone within weeks, and it is a gas. The probe would be cold before it was launched.', 'Rn');
      if (e.sym === 'Tc' || e.sym === 'Np' || e.sym === 'Pa') return fails(`${e.name} decays too slowly. It lasts for tens of thousands of years or more, so each day it gives off very little heat.`, e.sym);
      if (isRadioactive(e)) return fails(`${e.name} is radioactive enough to be hot, but the world makes far too little of it to fill a power source.`, e.sym);
      return fails(`Ordinary ${e.name.toLowerCase()} is stable enough that its atoms give off no useful heat. The gauge does not move.`, 'rtg');
    },
    solved: 'The probe wakes up. The two Voyager spacecraft have been running on this since 1977, and they are now outside the bubble of the Sun\'s wind.',
  },
  {
    id: 'ion',
    site: 'space',
    place: 'Ion engine test',
    title: 'The ion engine has nothing to push',
    fixedTitle: 'The ion engine is glowing blue',
    story: 'An ion engine strips electrons off atoms and throws them out of the back with electricity. The push is as light as a sheet of paper on your hand, but it can last for years.',
    need: 'Heavy atoms, easy to charge, that will not attack the engine',
    clues: [
      'It has to flow into the engine as a gas, and leave without reacting with anything on the way.',
      'Unreactive gases are all in the last column. The heavier the atom, the harder it pushes.',
      'It is in the air, in tiny amounts. The tall columns outside separate it.',
    ],
    best: 'Xe',
    outcomes: {
      Xe: best('Xenon flows in, and the engine lights up blue. The atoms are heavy, give up an electron easily, and react with nothing. A small tank will last for years.', 'ionThruster'),
      Kr: works('Krypton does the job for less money, and thousands of internet satellites have used it. The catch: lighter atoms and harder to charge, so the engine is less efficient.', 'ionThruster'),
      Ar: works('Argon is cheap and there is plenty in the air. The catch: its atoms are less than a third as heavy, so the engine needs more electricity for the same push.', 'ionThruster'),
      I: works('Iodine packs into a small space as a solid, and turns to vapour when it is warmed. It has been tried in orbit. The catch: it slowly corrodes metal parts.', 'ionThruster'),
      Hg: works('The first ion engine tests used mercury, and it pushes very well. The catch: it is poisonous, and tends to settle on the spacecraft.', 'ionThruster'),
      Cs: works('Caesium gives up an electron more easily than almost anything, and early engines used it. The catch: it attacks many materials and explodes on contact with water.', 'ionThruster'),
      Bi: works('Bismuth atoms are heavy and cheap, and it has worked in test engines. The catch: everything has to be kept very hot, or it sets solid in the pipes.', 'ionThruster'),
      Rn: fails('Radon is the heaviest natural gas, but it is radioactive and mostly gone within weeks. This trip takes years.', 'Rn'),
      He: fails('Helium is unreactive, but its atoms are light and it holds on to its electrons harder than anything else. A lot of electricity, and almost no push.', 'He'),
      Ne: fails('Neon is unreactive, but its atoms are light and hard to charge. The glow is lovely. The push is not.', 'Ne'),
      H: fails('Hydrogen is wonderful in an ordinary rocket, where it burns. Here only weight counts, and it has the lightest atoms there are.', 'H'),
      Rb: fails('Rubidium was considered for ion engines, but caesium turned out to work better, and both react violently with water.', 'Rb'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'fuel an engine');
      if (['O', 'F', 'Cl', 'Br'].includes(e.sym)) return fails(`${e.name} is reactive. It would eat away at the engine that is meant to be firing it.`, e.sym);
      if (e.sym === 'N') return fails('Nitrogen can be used, but its atoms are light and travel in pairs. Energy is wasted splitting them, and the push is weak.', 'N');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. Spraying it out of an engine around the Earth would not be welcome.`, e.sym);
      if (e.boilC === null) return fails(`${e.name} is a solid, and has to be a gas to be used here.`, e.sym);
      return fails(`${e.name} has to be a vapour to work here, and that means heating it to about ${deg(e.boilC)}. Then it would turn back to solid on the first cool part it touched.`, 'pubchem');
    },
    solved: 'The beam is steady. The Dawn spacecraft used an engine like this to visit two worlds in the asteroid belt, one after the other.',
  },
  {
    id: 'nozzle',
    site: 'space',
    place: 'Rocket workshop',
    title: 'The rocket nozzle keeps melting',
    fixedTitle: 'The nozzle glows, and holds',
    story: 'In space there is no air to cool this nozzle and no room for pipes of cold fuel. It has to glow fiercely, and lose its heat as light.',
    need: 'A metal that stays strong while it glows, and is not too heavy',
    clues: [
      'Rule out anything that melts below about 2,000 °C.',
      'Of the metals left, most are very dense. Every kilogram costs a fortune to launch.',
      'It is named after the daughter of Tantalus, and mined with the element named after him.',
    ],
    best: 'Nb',
    outcomes: {
      Nb: best('The niobium alloy nozzle glows, and holds its shape. It melts at about 2,477 °C and weighs less than half as much as tungsten would. The Apollo lunar lander used this alloy in its engine.', 'niobium'),
      W: works('Tungsten has the highest melting point of any metal, so it survives easily. The catch: it is more than twice as dense as niobium, and very hard to shape.', 'W'),
      Re: works('Rhenium is superb when it is this hot, and some small thrusters use it. The catch: it is more than twice as dense as niobium, and one of the rarest metals there is.', 'Re'),
      Ta: works('Tantalum stands the heat and is easy to shape. The catch: it is nearly twice as dense as niobium.', 'Ta'),
      C: works('Carbon does not melt at all here, and carbon nozzles are common. The catch: hot exhaust slowly eats it away, and it can crack.', 'C'),
      Mo: works('Molybdenum melts even higher than niobium. The catch: if hot oxygen reaches it, its oxide boils away and the metal goes with it.', 'Mo'),
      Al: fails('Aluminium makes a good rocket body, but melts at 660 °C. The nozzle is now on the floor.', 'pubchem'),
      Ti: fails('Titanium melts at 1,668 °C and goes soft long before that. It makes a good outer rim, where the nozzle is cooler. Not here.', 'Ti'),
      Fe: fails('Steel nozzles do exist, but they have fuel running through the walls to cool them. Without that, iron softens and burns through.', 'Fe'),
      Ni: fails('Nickel alloys are the usual choice for jet engines, but they give up at around 1,100 °C. This nozzle runs hotter.', 'Ni'),
      Cu: fails('Copper lines the inside of many big engines, with cold fuel rushing behind it. Without the cooling, it melts at 1,085 °C.', 'pubchem'),
      Hf: fails('Hafnium is about a tenth of the alloy you want. By itself it is twice as heavy as it needs to be, and in short supply.', 'niobium'),
      Ir: fails('Iridium shrugs off heat and corrosion, and sometimes coats the inside of a small thruster. A whole nozzle of it would be twice as heavy as lead, and cost a fortune.', 'Ir'),
      Cr: fails('Chromium melts at 1,907 °C, but is brittle. The first shudder of the engine would crack it.', 'Cr'),
      V: fails('Vanadium melts at 1,910 °C, but its oxide melts at under 700 °C and runs off. Hot exhaust would strip it layer by layer.', 'V'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a nozzle');
      if (isGas(e)) return fails(`${e.name} is a gas. It might come out of the nozzle, but it cannot be the nozzle.`, 'pubchem');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive, and the exhaust would carry some of it away. Nobody would let this launch.`, e.sym);
      if (hatesWater(e)) return fails(`${e.name} melts at ${deg(e.meltC!)} and reacts with water, which is most of what comes out of a rocket.`, 'pubchem');
      if (isNonmetal(e)) return fails(`${e.name} is brittle, and the engine shakes. It would crack before heat became the problem.`, e.sym);
      if (e.meltC! < 1200) return fails(`${e.name} melts at ${deg(e.meltC!)}. The nozzle is far hotter than that within seconds.`, 'pubchem');
      if (e.meltC! < 2000) return fails(`${e.name} does not melt until ${deg(e.meltC!)}, but metals lose most of their strength well before they melt. The nozzle would sag like warm plastic.`, 'pubchem');
      return fails(`${e.name} melts at ${deg(e.meltC!)}, so it might survive. But it is one of the rarest metals there is, and very hard to shape.`, e.sym);
    },
    solved: 'The engine burns for its full time and the nozzle is still there. If you watch a launch, look for the upper engine glowing orange. It is meant to.',
  },
];
