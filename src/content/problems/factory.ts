import { RESISTIVITY } from '../resistivity';
import { best, deg, fails, fleeting, hatesWater, isFleeting, isGas, isLiquid, isNonmetal, isPrecious, isRadioactive, isRareEarth, isToxic, times, works } from '../traits';
import type { Problem } from '../types';

export const factory: Problem[] = [
  {
    id: 'glass',
    site: 'factory',
    place: 'Screen workshop',
    title: 'The touchscreen feels nothing',
    fixedTitle: 'The screen feels every tap',
    story: 'A touchscreen needs an electric layer across its glass to sense a finger. The picture is behind it, so the layer has to be invisible.',
    need: 'A coating that conducts electricity but lets light through',
    clues: [
      'Metals conduct but are not see-through. Glass is see-through but does not conduct. Look for a compound that manages both.',
      'It is an oxide made from two metals. One of them also coats food cans.',
      'The other is a soft, scarce metal, collected when zinc ore is refined.',
    ],
    best: 'In',
    outcomes: {
      In: best('A film of indium tin oxide goes on, thinner than a wavelength of light. You cannot see it, but the glass now feels your finger.', 'ito'),
      Sn: works('Tin is already in the coating, but most of it is something else. Tin oxide alone, with a little fluorine, does work and is used on solar panels. The catch: the surface is rougher and harder to pattern finely.', 'touch'),
      Ag: works('A net of silver wires, far too thin to see, does the job and can even bend. The catch: it can look slightly hazy, and silver slowly tarnishes.', 'touch'),
      C: works('A sheet of carbon one atom thick, called graphene, is clear and conducts. The catch: it is hard to make large, flawless sheets of it.', 'touch'),
      Zn: works('Zinc oxide with a little aluminium is clear and conducts, and it costs less. The catch: moisture wears it down sooner.', 'touch'),
      Au: works('Gold can be made thin enough to see through. The catch: it still blocks some of the light, and what gets through has a green tint.', 'touch'),
      Cu: works('A net of fine copper wires conducts well and is mostly gaps, so light gets through. The catch: up close the wires can be seen, and they have to be sealed against corrosion.', 'touch'),
      Al: fails('Aluminium conducts, but even a thin layer is a mirror. The phone is now very good for checking your hair.', 'Al'),
      Si: fails('Silicon is half of the glass already. As glass it is clear but does not conduct. As a pure element it conducts a little, but it is grey and shiny.', 'Si'),
      Cd: fails('Cadmium oxide can be made clear and conducting, but cadmium is poisonous. This is something people hold against their face.', 'Cd'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'coat a screen');
      if (isGas(e)) return fails(`${e.name} is a gas. It is certainly see-through, but it floats away and does not conduct at this pressure.`, 'pubchem');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. People hold these for hours a day.`, e.sym);
      if (isLiquid(e)) return fails(`${e.name} is a toxic liquid. It rolls off the glass and nobody wants to touch it.`, e.sym);
      if (hatesWater(e)) return fails(`${e.name} would react with the damp on a fingertip. Its compounds are stable, but they do not conduct.`, e.sym);
      if (isNonmetal(e)) return fails(`${e.name} gives you a choice of dark or insulating. This layer has to be neither.`, e.sym);
      if (isRareEarth(e)) return fails(`${e.name} gives you a choice. As a metal it conducts, but blocks the light. As an oxide it lets light through, but does not conduct.`, e.sym);
      return fails(`${e.name} conducts, but a layer of it thick enough to work is also thick enough to block the picture behind it.`, 'touch');
    },
    solved: 'The screen answers to a fingertip. You are probably touching this element right now, or you will within the hour.',
  },
  {
    id: 'chip',
    site: 'factory',
    place: 'Chip clean room',
    title: 'The chips have no switches',
    fixedTitle: 'The switches are working',
    story: 'A phone chip is billions of tiny switches. Each needs a material that carries current when told to, and stops when told to.',
    need: 'A material whose current can be switched on and off',
    clues: [
      'Metals are always on. Most other solids are always off. The switches live in between.',
      'Look along the staircase in the table that divides metals from non-metals.',
      'It is under your feet at the beach.',
    ],
    best: 'Si',
    outcomes: {
      Si: best('A polished silicon wafer goes in. A trace of another element turns some areas into channels, and a small voltage opens and closes them. It is also cheap, and its own oxide makes a perfect insulator.', 'semiconductor'),
      Ge: works('The first transistor was made of germanium, and it still switches well. The catch: it leaks current as it warms up, and a phone in a pocket gets warm.', 'Ge'),
      Ga: works('Joined with arsenic or nitrogen, gallium makes switches that are faster than silicon ones. Your charger may contain some. The catch: the wafers cost far more and are harder to build billions of switches on.', 'gaas'),
      As: works('Joined with gallium, arsenic makes very fast switches for radio signals. The catch: the wafers are expensive and brittle, and arsenic is poisonous.', 'gaas'),
      C: fails('Not yet. Tiny tubes of carbon make superb switches in the laboratory. Nobody can lay down billions of them in exactly the right places.', 'C'),
      P: fails('Phosphorus is a useful trace. A few atoms of it give silicon extra electrons to carry current. By itself it makes no switch.', 'semiconductor'),
      B: fails('Boron is a useful trace. A few atoms of it leave gaps in silicon that current can move through. By itself it makes no practical switch.', 'semiconductor'),
      Se: fails('Selenium conducts better in the light than in the dark. That makes a light sensor, not a switch you can control with a voltage.', 'Se'),
      Cu: fails('Copper always conducts. It makes the wires between the switches, but a switch that is always on is only a wire.', 'semiconductor'),
      Br: fails('Bromine is a dark red liquid that gives off choking fumes. A chip needs a solid crystal with its atoms in neat rows.', 'Br'),
      Hf: fails('Hafnium has a part to play. Its oxide insulates the control side of the smallest switches. It cannot be the switch.', 'Hf'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a chip');
      if (isGas(e)) return fails(`${e.name} is a gas. A chip needs a solid crystal with its atoms in neat rows.`, 'pubchem');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. Its own radiation would flip switches at random.`, e.sym);
      if (e.sym === 'S' || e.sym === 'I') return fails(`${e.name} does not carry current at all in any useful way. The switch is stuck on off.`, e.sym);
      if (e.sym === 'Te' || e.sym === 'Sb') return fails(`${e.name} lies on the border between metals and non-metals, but it conducts too readily to be switched fully off.`, e.sym);
      return fails(`${e.name} is a metal, so it always conducts. The switch is stuck on.`, 'semiconductor');
    },
    solved: 'Billions of switches come to life. The raw material is sand, and the skill is in making it pure enough.',
  },
  {
    id: 'contacts',
    site: 'factory',
    place: 'Connector line',
    title: 'The charging plugs keep failing',
    fixedTitle: 'The plugs connect every time',
    story: 'Bare copper contacts work on the first day, then sweat and damp air build up a dull layer on them. The phones stop charging.',
    need: 'A thin coating that conducts well and never corrodes',
    clues: [
      'The coating is a fraction of the width of a hair, so price matters less than you would think.',
      'You want something that comes out of the ground as shiny as it went in.',
      'You had it from the start. Coins and rings are made of it.',
    ],
    best: 'Au',
    outcomes: {
      Au: best('A layer of gold goes on, thinner than a hair. It conducts very well and nothing in the air or in sweat attacks it. There is a little in almost every phone.', 'goldPlating'),
      Pt: works('Platinum does not corrode either. The catch: it conducts nearly five times less well than gold, so it is saved for harsher places.', 'resistivity'),
      Pd: works('Palladium is used on many connectors, often with a thin flash of gold on top. The catch: it conducts nearly five times less well than gold, and finger grease can build up on it.', 'Pd'),
      Rh: works('Rhodium is harder than gold and very resistant to corrosion, so it suits contacts that slide a lot. The catch: it is rarer than gold and conducts half as well.', 'Rh'),
      Ag: works('Silver is the best conductor of all, and is used in many switches. The catch: sulfur in the air slowly turns it black, and this contact has to stay clean.', 'Ag'),
      Cu: fails('Copper is what is underneath already. It conducts very well until sweat and damp air cover it with a dull layer.', 'Cu'),
      Fe: fails('The iron contact conducts, then rusts. After a month in a pocket it is orange.', 'Fe'),
      Ni: fails('Nickel resists corrosion, but grows a thin skin that gets in the way of small currents. That is why it goes underneath gold, as a barrier.', 'goldPlating'),
      Sn: fails('Tin is cheap and fine for a plug you connect once. Slide it in and out every day and the coating wears and turns to oxide.', 'electricContact'),
      Os: fails('Osmium is hard-wearing, but reacts slowly with air to give off a poisonous oxide. Not on something you handle every day.', 'Os'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'plate a plug');
      if (isGas(e)) return fails(`${e.name} is a gas. It cannot coat anything at room temperature.`, 'pubchem');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. It would make a memorable phone charger.`, e.sym);
      if (isLiquid(e)) return fails(`${e.name} is a poisonous liquid, and it would run out of the socket.`, e.sym);
      if (hatesWater(e)) return fails(`${e.name} reacts with water. One damp thumb and the coating is gone.`, e.sym);
      const r = RESISTIVITY[e.sym];
      if (isPrecious(e) && r) return works(`${e.name} resists corrosion, so the plugs keep working. The catch: it conducts ${times(r / RESISTIVITY.Au!)} times less well than gold, and it is so hard and scarce that coating with it is difficult.`, 'resistivity');
      if (isToxic(e)) return fails(`${e.name} is poisonous, and people touch these contacts every day.`, e.sym);
      if (isNonmetal(e)) return fails(`${e.name} is a very poor conductor next to a metal. The plug fits, and nothing charges.`, 'resistivity');
      if (isRareEarth(e)) return fails(`${e.name} tarnishes in air, so it would fail sooner than the bare copper did.`, e.sym);
      if (r) return fails(`${e.name} conducts ${times(r / RESISTIVITY.Au!)} times less well than gold, and air puts a skin of oxide on it. Small currents struggle to get through.`, 'resistivity');
      return fails(`${e.name} is too soft and melts at only ${deg(e.meltC!)}. The coating would wipe off in a warm pocket.`, 'pubchem');
    },
    solved: 'Every plug clicks home and charges. A tonne of old phones holds far more gold than a tonne of ore from a mine.',
  },
];
