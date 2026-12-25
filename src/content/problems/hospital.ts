import { best, deg, fails, fleeting, hatesWater, isFleeting, isGas, isNoble, isNonmetal, isPrecious, isRadioactive, isRareEarth, isToxic, times, works } from '../traits';
import type { Problem } from '../types';

const TITANIUM = 4.5;

export const hospital: Problem[] = [
  {
    id: 'scanner',
    site: 'hospital',
    place: 'Scanner room',
    title: 'The MRI scanner is warming up',
    fixedTitle: 'The MRI scanner is cold again',
    story: 'The magnet only works when its coils are cold enough to carry current with no resistance at all. The coolant has nearly gone.',
    need: 'A liquid that stays at −269 °C',
    clues: [
      'Most things freeze solid long before −269 °C. You need something that is still a liquid there.',
      'Gases with very light atoms that refuse to react are the hardest of all to freeze.',
      'Look deep under the hospital. It collects in the same rock as natural gas.',
    ],
    best: 'He',
    outcomes: {
      He: best('Liquid helium settles around the coils at −269 °C. Their resistance drops to nothing and the magnet holds steady.', 'mri'),
      H: fails('Close, but hydrogen freezes at −259 °C, ten degrees too warm. It would also be a serious fire risk in a hospital.', 'pubchem'),
      Ne: fails('Neon freezes at −249 °C. It makes a fine coolant for other jobs, but it is a solid block at the temperature this magnet needs.', 'pubchem'),
      N: fails('Liquid nitrogen is only as cold as −196 °C to −210 °C, then it freezes. Some magnets do use it, as an outer jacket that slows the helium from boiling away.', 'magnet'),
      Nb: fails('Niobium is what the coils themselves are made of. It carries the current with no resistance, but only while something else keeps it cold.', 'Nb'),
      Gd: fails('Gadolinium does work in this room, in the injection that makes a scan easier to read. It cannot cool the magnet: it is a solid metal.', 'Gd'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'cool a magnet');
      if (e.meltC === null) return fails(`${e.name} is a solid. A coolant has to flow around the coils.`, e.sym);
      if (isGas(e)) return fails(`${e.name} is a gas in this room, but it freezes at ${deg(e.meltC)}. At −269 °C it would be a block of ice, and a coolant has to flow.`, 'pubchem');
      if (e.meltC < 20) return fails(`${e.name} pours well enough in this room, but freezes at ${deg(e.meltC)}. The magnet needs something that is still a liquid at −269 °C.`, 'pubchem');
      return fails(`${e.name} is a solid until ${deg(e.meltC)}. A coolant has to flow around the coils, and at −269 °C this would just sit there.`, 'pubchem');
    },
    solved: 'The scanner is cold and quiet, and patients are being seen again. Most MRI scanners depend on a gas that came out of the ground.',
  },
  {
    id: 'xray',
    site: 'hospital',
    place: 'X-ray room',
    title: 'The stomach will not show up',
    fixedTitle: 'The stomach shows up clearly',
    story: 'Bones are clear on this X-ray, but the stomach is a grey blur. The patient needs to swallow something that makes it stand out.',
    need: 'Something that blocks X-rays and is safe to swallow',
    clues: [
      'X-rays are stopped by atoms with a lot of electrons. Look towards the bottom of the table.',
      'Many heavy elements are poisonous when dissolved. One of them has a compound that will not dissolve at all.',
      'There is a pale, heavy mineral in the rock below the hospital.',
    ],
    best: 'Ba',
    outcomes: {
      Ba: best('The patient drinks a chalky mix of barium sulfate. It coats the stomach, blocks the X-rays, and the outline appears in white. It never dissolves, so it passes through harmlessly.', 'Ba'),
      I: works('Iodine compounds block X-rays too, so you get a picture. The catch: they dissolve in water, so they are mostly injected to show blood vessels and organs, not used to coat a stomach.', 'contrast'),
      Bi: fails('A good idea, and doctors in the 1890s had it too. Bismuth mixtures showed up well, but in the amounts needed they were too toxic. The one you are looking for replaced them.', 'stomach'),
      Ca: fails('Calcium is why the bones show up. Its atoms are heavier than the rest of the body, but not by enough to make a stomach stand out.', 'radiodensity'),
      Pb: fails('Lead blocks X-rays very well, and it is poisonous. It belongs in the apron, not in the patient.', 'Pb'),
      Ag: fails('Silver would leave a shadow, but swallowing silver compounds over time causes argyria, which discolours the skin. This patient would like to keep their colour.', 'Ag'),
      Pt: fails('Platinum is dense enough to show up clearly, but a cupful of one of the rarest metals is not something a hospital can hand out.', 'pubchem'),
      Au: fails('Gold is dense enough to show up clearly. Then someone sees the bill for a cupful of it.', 'pubchem'),
      Cu: fails('You need about 1.2 milligrams of copper a day. Enough to show up on an X-ray would be poisonous.', 'Cu'),
      Co: fails('Your body holds about one milligram of cobalt. Enough to show up on an X-ray would be a harmful dose.', 'Co'),
      Li: fails('Lithium has only 3 electrons per atom, so X-rays pass straight by. The metal would also react with the water in the stomach.', 'Li'),
      Na: fails('Sodium has only 11 electrons per atom, so X-rays mostly pass by. The metal would also react violently with the water in the stomach.', 'Na'),
      Xe: fails('Xenon atoms are heavy enough to block X-rays. But it is a gas, so it would drift out again rather than coat the stomach.', 'Xe'),
      Tc: fails('Technetium does help doctors to see inside a patient, but in a different way. It gives off its own rays for a camera to catch, instead of blocking X-rays.', 'Tc'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'fill a cup');
      if (isRadioactive(e)) return fails(`${e.name} would block X-rays, but it is radioactive. Swallowing it would do far more harm than the X-ray does good.`, e.sym);
      if (e.z < 20) return fails(`${e.name} has only ${e.z} electron${e.z === 1 ? '' : 's'} per atom, about as few as the body around it. X-rays go straight through, and the stomach stays a blur.`, 'radiodensity');
      if (isToxic(e)) return fails(`${e.name} is poisonous. It would show up on the X-ray, and then on the patient.`, e.sym);
      if (e.z < 47) return fails(`${e.name} has ${e.z} electrons per atom. That leaves a faint shadow at best, far weaker than the heavy atoms further down the table.`, 'radiodensity');
      if (hatesWater(e)) return fails(`${e.name} atoms are heavy enough, but the metal reacts with water, and its compounds dissolve and spread through the body.`, e.sym);
      if (isPrecious(e)) return fails(`${e.name} is dense enough to show up clearly, but it is one of the rarest metals on Earth. A hospital needs this by the cupful.`, e.sym);
      if (isRareEarth(e)) return fails(`${e.name} atoms are heavy enough to block X-rays, but its powders dissolve in stomach acid, so some would get into the blood.`, e.sym);
      return fails(`${e.name} has ${e.z} electrons per atom, so it would leave a shadow. But nobody has a form of it that is proven safe to drink by the cupful.`, 'radiodensity');
    },
    solved: 'The stomach shows up in sharp white. The trick is not that barium is harmless, because dissolved barium is poisonous. It is that this compound will not dissolve.',
  },
  {
    id: 'hip',
    site: 'hospital',
    place: 'Operating theatre',
    title: 'A hip joint has worn out',
    fixedTitle: 'The new hip is in place',
    story: 'The surgeon needs a metal stem to fit inside the thigh bone. It has to carry a person around for years, surrounded by warm, salty fluid.',
    need: 'A strong metal that the body does not corrode or reject',
    clues: [
      'Salty fluid attacks many metals. You need one that shrugs it off and is still strong.',
      'Weight matters. A metal much denser than bone makes for a heavy leg.',
      'Dark, heavy sand under the hospital holds the ore.',
    ],
    best: 'Ti',
    outcomes: {
      Ti: best('The titanium stem goes in. It is as strong as steel for much less weight, body fluids do not corrode it, and bone will grow right onto it.', 'titaniumBody'),
      Co: works('Alloyed with chromium, cobalt makes a tough joint that resists wear, and many hips use it. The catch: it is about twice as dense as titanium, and particles worn off metal-on-metal joints can get into the blood.', 'hipSurgery'),
      Ta: works('Tantalum bonds to bone as well as anything does, and the body ignores it. The catch: it is nearly four times as dense as titanium, so it is mostly used as a thin coating or a light foam.', 'tantalum'),
      Zr: works('Zirconium gets on well with the body and is used in some prosthetics and dental implants. The catch: it is heavier than titanium, with little to gain for a long stem inside a bone.', 'Zr-wiki'),
      Fe: fails('Plain iron rusts in damp air, let alone inside a body. Stainless steel, which adds chromium, does much better and is used for surgical instruments.', 'Fe'),
      Al: fails('Aluminium is light and resists corrosion, but it is not strong enough on its own to carry a person with every step.', 'Al'),
      Mg: fails('Magnesium is about as stiff as bone, which is good, but body fluid slowly dissolves it. That suits screws that are meant to vanish once a bone has healed. Not this.', 'magnesiumAlloy'),
      V: fails('Vanadium strengthens titanium when a little is mixed in. On its own it is not something to leave inside a body for years.', 'V'),
      Nb: fails('Niobium gets on well with the body, but the pure metal bends too easily to walk on. It is sometimes mixed into titanium implants instead.', 'Nb'),
      Cr: fails('Chromium stops other metals from corroding, and is mixed into many implants. On its own it is hard but brittle.', 'Cr'),
      Ni: fails('Nickel resists corrosion, but many people are allergic to it. A rash from a watch strap is bad enough.', 'nickel'),
      Pt: fails('Platinum would never corrode, but it is nearly five times as dense as titanium. That is a very heavy and very expensive leg.', 'pubchem'),
      Au: fails('Gold will not corrode, but the pure metal is very soft. The stem would bend.', 'Au'),
      Ag: fails('Silver is a relatively soft metal, and its surface slowly reacts and turns black. Not something to walk on for years.', 'Ag'),
      Cu: fails('Copper bends easily, which is why it makes good wire. Too much of it in the body is also poisonous.', 'Cu'),
      Pb: fails('Lead is soft enough to work into sheets by hand, and it is poisonous. Wrong on both counts.', 'Pb'),
      Ca: fails('Bones are built with calcium, but as a compound. The pure metal is soft and reacts with water, and the body is mostly water.', 'Ca'),
      Zn: fails('Zinc is too weak to carry a person, and salty fluid eats into it. The body needs a little zinc, but not like this.', 'Zn'),
      I: fails('Iodine forms shiny crystals, not a metal. Warm it and it turns into purple vapour.', 'I'),
      C: fails('Carbon is either too soft, as graphite, or too brittle, as diamond. It cannot flex with every step.', 'C'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a hip');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. It would irradiate the patient from the inside for life.`, e.sym);
      if (isGas(e)) return fails(`${e.name} is a gas at anything above ${deg(e.boilC!)}. There is nothing here to stand on.${isNoble(e) ? ' At least the body would not reject it.' : ''}`, 'pubchem');
      if (e.meltC! < 37) return fails(`${e.name} melts at ${deg(e.meltC!)}, and a body is at 37 °C. The new hip would be a liquid.`, 'pubchem');
      if (hatesWater(e)) return fails(`${e.name} is a soft metal that reacts with water, and the body is mostly water.`, e.sym);
      if (isToxic(e)) return fails(`${e.name} is poisonous. Worn-off traces of it would build up in the body.`, e.sym);
      if (isNonmetal(e)) return fails(`${e.name} is brittle. It would crack at the first firm step.`, e.sym);
      if (isRareEarth(e)) return fails(`${e.name} tarnishes in air and corrodes faster in warm, salty fluid. It would not last.`, e.sym);
      if (e.meltC! < 700) return fails(`${e.name} is a soft metal that melts at only ${deg(e.meltC!)}. It would slowly bend out of shape under a person's weight.`, 'pubchem');
      if (e.density! > 9) return fails(`${e.name} is hard to corrode, but it is ${times(e.density! / TITANIUM)} times as dense as titanium, and stiffer or more brittle than bone can live with.`, 'pubchem');
      return fails(`${e.name} is hard, but on its own it is either too brittle for walking or not proven to be safe inside a body for years.`, e.sym);
    },
    solved: 'The patient is already asking when they can walk home. Bone will keep growing onto the metal and lock it in place.',
  },
];
