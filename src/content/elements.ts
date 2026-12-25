import { MORE, RARE } from './more';
import { PROPS } from './props';
import { nameOf } from './table';
import type { Claim, ElementInfo, SourceId, Sym } from './types';

const c = (text: string, src: SourceId): Claim => ({ text, src });

/** What the player already knows on the first visit. */
export const START: Sym[] = ['H', 'N', 'Al', 'Fe', 'Cu', 'Au'];

type Written = Omit<ElementInfo, 'z' | 'kind' | 'meltC' | 'boilC' | 'density'>;

const list: Written[] = [
  {
    sym: 'H',
    headline: c('Helps make the fertiliser that grows much of our food.', 'H'),
    origin: c('Mostly made by heating natural gas with steam. On Earth, most hydrogen is locked up in water.', 'H'),
    uses: [
      c('Reacted with nitrogen to make ammonia for fertiliser', 'H'),
      c('Runs fuel cells in some buses and cars', 'H'),
    ],
    why: [
      c('It is the lightest gas of all, which once made it the obvious choice for airships.', 'H'),
      c('It also reacts vigorously with oxygen, which is why airships stopped using it after the Hindenburg fire.', 'H'),
    ],
    trails: [
      { to: 'N', because: 'Its partner in making ammonia' },
      { to: 'He', because: 'The gas that replaced it in airships' },
    ],
  },
  {
    sym: 'He',
    headline: c('Keeps the magnets in MRI scanners cold enough to work.', 'He'),
    origin: c('It forms underground as radioactive elements decay, and collects in natural gas.', 'He'),
    uses: [
      c('Cools MRI scanners and the Large Hadron Collider', 'He'),
      c('Lifts weather balloons and airships', 'He'),
    ],
    why: [
      c('Liquid helium boils at about −269 °C, colder than any other liquid.', 'pubchem'),
      c('It does not react with anything, so it is safe where hydrogen would burn.', 'He'),
      c('There is too little in the air to be worth extracting, so nearly all of it comes from gas wells.', 'He'),
    ],
    trails: [
      { to: 'N', because: 'Wraps around it in some magnets, as a cheaper outer layer of cold' },
      { to: 'Ne', because: 'Next one down in the same column: also refuses to react' },
    ],
  },
  {
    sym: 'Li',
    headline: c('Stores the energy in your phone, and in a pacemaker.', 'Li'),
    origin: c('Mostly from salty underground water in Chile, and from minerals such as spodumene.', 'Li'),
    uses: [
      c('Rechargeable batteries for phones, laptops and electric cars', 'Li'),
      c('Long-life pacemaker batteries, paired with iodine', 'pacemaker'),
      c('Lithium carbonate is a medicine for bipolar disorder', 'Li'),
    ],
    why: [
      c('It is the least dense of all metals, so batteries built around it are light.', 'Li'),
      c('The metal reacts vigorously with water, so batteries must be sealed.', 'Li'),
    ],
    trails: [
      { to: 'I', because: 'The other half of a pacemaker battery' },
      { to: 'Na', because: 'Next one down in the same column: just as fond of reacting with water' },
    ],
  },
  {
    sym: 'N',
    headline: c('Keeps cells and food frozen, and crisps from going stale.', 'N'),
    origin: c('It makes up 78% of the air, and is separated out by chilling air until it turns to liquid.', 'N'),
    uses: [
      c('Liquid nitrogen stores eggs, sperm and other cells', 'N'),
      c('Fertiliser, by way of ammonia', 'N'),
      c('An unreactive gas for packing food', 'N'),
    ],
    why: [
      c('Its boiling point of −196 °C is very cold, and it is far cheaper than helium.', 'magnet'),
      c('It is part of the building blocks of DNA and protein.', 'N'),
    ],
    trails: [
      { to: 'He', because: 'Takes over where nitrogen is not cold enough' },
      { to: 'Ne', because: 'Separated from liquid air in the same way' },
    ],
  },
  {
    sym: 'Ne',
    headline: c('Gives real neon signs their red-orange glow.', 'Ne'),
    origin: c('Taken from liquid air. Only 18 in every million parts of air are neon.', 'Ne'),
    uses: [
      c('Red-orange signs. Other colours use other gases', 'Ne'),
      c('Lasers and high-voltage indicators', 'Ne'),
    ],
    why: [
      c('Electricity passing through neon at low pressure makes it glow.', 'Ne'),
      c('It will not react with any other substance, so a sealed tube stays unchanged.', 'Ne'),
    ],
    trails: [
      { to: 'He', because: 'Comes out of liquid air mixed with it' },
      { to: 'N', because: 'The main gas in the air it is taken from' },
    ],
  },
  {
    sym: 'Na',
    headline: c('Helps your nerves send signals.', 'Na'),
    origin: c('From salt beds left behind when ancient seas dried up.', 'Na'),
    uses: [
      c('Table salt and road salt, as sodium chloride', 'Na'),
      c('Carries heat in some nuclear reactors, as liquid metal', 'Na'),
    ],
    why: [
      c('Your body holds about 100 grams of it, and keeps losing some, so it has to be topped up.', 'Na'),
      c('The pure metal reacts vigorously with water. Joined to chlorine, it becomes ordinary salt.', 'Na'),
    ],
    trails: [
      { to: 'Li', because: 'Next one up in the same column' },
      { to: 'I', because: 'Added to table salt in tiny amounts' },
    ],
  },
  {
    sym: 'Al',
    headline: c('Makes things light: drinks cans, window frames and aircraft.', 'Al'),
    origin: c('From minerals such as bauxite. Separating it takes a great deal of electricity.', 'Al'),
    uses: [
      c('Cans, foil, window frames and aircraft parts', 'Al'),
      c('Overhead power lines', 'Al'),
      c('Mirror coatings in telescopes', 'Al'),
    ],
    why: [
      c('Weight for weight it conducts almost twice as well as copper, and it costs less.', 'Al'),
      c('Pure aluminium is not very strong, so aircraft use alloys with copper, magnesium and others.', 'Al'),
    ],
    trails: [
      { to: 'Cu', because: 'Its rival for carrying electricity' },
      { to: 'Ti', because: 'The next step up when light also has to be strong' },
    ],
  },
  {
    sym: 'Ti',
    headline: c('Replaces worn hips, and holds aircraft together.', 'Ti'),
    origin: c('From minerals such as ilmenite and rutile, often found in heavy sands.', 'sands'),
    uses: [
      c('Hip joints and tooth implants', 'Ti'),
      c('Aircraft and spacecraft, as an alloy', 'Ti'),
      c('White paint and sunscreen, as titanium dioxide', 'Ti'),
    ],
    why: [
      c('It is as strong as steel but much less dense.', 'Ti'),
      c('Body fluids do not corrode it, and bone can grow directly onto its surface.', 'titaniumBody'),
    ],
    trails: [
      { to: 'Co', because: 'The other metal used in replacement hips' },
      { to: 'Pt', because: 'Shares a pacemaker with it: titanium makes the case' },
    ],
  },
  {
    sym: 'Fe',
    headline: c('Holds up almost everything we build, as steel.', 'Fe'),
    origin: c('From ores such as haematite, heated with carbon in a blast furnace.', 'Fe'),
    uses: [
      c('Steel for bridges, buildings and tools', 'Fe'),
      c('Surgical instruments, as stainless steel', 'Fe'),
    ],
    why: [
      c('About 90% of all the metal refined today is iron.', 'Fe'),
      c('It rusts in damp air. Adding at least 10.5% chromium makes stainless steel, which resists that.', 'Fe'),
    ],
    trails: [
      { to: 'Co', because: 'Its neighbour in the table: also magnetic' },
      { to: 'Ti', because: 'As strong as steel, for much less weight' },
    ],
  },
  {
    sym: 'Co',
    headline: c('Treats cancer, and turns glass deep blue.', 'Co'),
    origin: c('Mostly a by-product of refining nickel.', 'Co'),
    uses: [
      c('Radiotherapy, using the radioactive form cobalt-60', 'cobaltTherapy'),
      c('Artificial hips and knees, alloyed with chromium', 'cobaltChrome'),
      c('Blue colour in glass, paint and pottery', 'Co'),
    ],
    why: [
      c('Cobalt-60 gives off gamma rays strong enough to kill tumour tissue. It is made in reactors.', 'cobaltTherapy'),
      c('Your body needs a trace of it, in vitamin B12.', 'Co'),
    ],
    trails: [
      { to: 'Ti', because: 'The other metal used in replacement hips' },
      { to: 'Pb', because: 'What you stand behind when cobalt-60 is in use' },
    ],
  },
  {
    sym: 'Cu',
    headline: c('Carries electricity through the walls of your home.', 'Cu'),
    origin: c('Mostly from ores such as chalcopyrite. Chile, Peru and China mine the most.', 'Cu'),
    uses: [
      c('Wiring and electric motors', 'Cu'),
      c('Plumbing and roofing', 'Cu'),
    ],
    why: [
      c('It conducts heat and electricity very well, and is easily drawn into wire.', 'Cu'),
      c('You need about 1.2 milligrams a day. Too much is poisonous.', 'Cu'),
    ],
    trails: [
      { to: 'Al', because: 'Its lighter, cheaper rival for power lines' },
      { to: 'Ag', because: 'Next one down in the same column' },
    ],
  },
  {
    sym: 'Ag',
    headline: c('Fights bacteria, and makes the brightest mirrors.', 'Ag'),
    origin: c('Mostly a by-product of mining lead, zinc, copper and gold.', 'Ag'),
    uses: [
      c('Antibacterial fabrics', 'Ag'),
      c('Mirrors, jewellery and electrical contacts', 'Ag'),
    ],
    why: [
      c('It reflects visible light better than any other metal.', 'Ag'),
      c('It slowly tarnishes, as sulfur compounds in the air turn its surface black.', 'Ag'),
    ],
    trails: [
      { to: 'Au', because: 'Next one down in the same column: does not tarnish' },
      { to: 'Pb', because: 'Often mined from the same ore' },
    ],
  },
  {
    sym: 'I',
    headline: c('Cleans skin before surgery, and keeps your thyroid working.', 'povidone'),
    origin: c('From natural brines and minerals. It used to be collected from seaweed.', 'I'),
    uses: [
      c('Antiseptic for skin, as povidone-iodine', 'povidone'),
      c('Shows up blood vessels on X-rays', 'contrast'),
      c('Added to table salt to prevent goitre', 'I'),
    ],
    why: [
      c('Its atoms are heavy enough to block X-rays, and its compounds can dissolve in blood.', 'contrast'),
      c('You need about 0.1 milligrams of iodide a day.', 'I'),
    ],
    trails: [
      { to: 'Ba', because: 'The other element that shows up on X-rays' },
      { to: 'Li', because: 'The other half of a pacemaker battery' },
    ],
  },
  {
    sym: 'Ba',
    headline: c('Lets doctors see your stomach on an X-ray.', 'Ba'),
    origin: c('From barite, a pale and surprisingly heavy mineral made of barium sulfate.', 'baryte'),
    uses: [
      c('The "barium meal" for X-rays, as barium sulfate', 'Ba'),
      c('Heavy fluid for drilling oil and gas wells', 'Ba'),
      c('Green fireworks, as barium nitrate', 'Ba'),
    ],
    why: [
      c('Each atom has 56 electrons, which scatter X-rays well.', 'Ba'),
      c('Dissolved barium is poisonous. Barium sulfate does not dissolve, so it passes straight through you.', 'bariumSulfate'),
    ],
    trails: [
      { to: 'I', because: 'Does the same job in blood vessels' },
      { to: 'Pb', because: 'Also stops X-rays, but from outside the body' },
    ],
  },
  {
    sym: 'Pt',
    headline: c('Cleans up car exhausts, and helps treat cancer.', 'Pt'),
    origin: c('Mostly from South Africa, from an ore called cooperite.', 'Pt'),
    uses: [
      c('Catalytic converters in cars and buses', 'Pt'),
      c('Parts of pacemakers', 'Pt'),
      c('Chemotherapy drugs, as platinum compounds', 'Pt'),
    ],
    why: [
      c('It resists corrosion as well as gold does, and is not toxic.', 'Pt'),
      c('It speeds up reactions without being used up, turning exhaust into less harmful gases.', 'Pt'),
    ],
    trails: [
      { to: 'Au', because: 'Its neighbour in the table: equally hard to corrode' },
      { to: 'Li', because: 'Powers the pacemaker it is part of' },
    ],
  },
  {
    sym: 'Au',
    headline: c('Keeps electrical connectors working for years.', 'Au'),
    origin: c('One of the few elements found as pure metal, in veins and river gravel.', 'Au'),
    uses: [
      c('Thin coatings on electrical connectors', 'Au'),
      c('Dental fillings, as an alloy', 'Au'),
      c('Jewellery and bullion', 'Au'),
    ],
    why: [
      c('It conducts well and does not corrode, so the contact is never broken by a layer of rust or tarnish.', 'Au'),
      c('Pure gold is very soft, so jewellery usually mixes it with other metals.', 'Au'),
    ],
    trails: [
      { to: 'Ag', because: 'Next one up in the same column' },
      { to: 'Pt', because: 'Its neighbour in the table' },
    ],
  },
  {
    sym: 'Pb',
    headline: c('Shields people from X-rays.', 'leadShield'),
    origin: c('From an ore called galena. Much of it is now recycled from old batteries.', 'Pb'),
    uses: [
      c('Aprons and screens in X-ray rooms', 'leadShield'),
      c('Car batteries', 'Pb'),
    ],
    why: [
      c('It is dense and each atom has 82 electrons, so X-rays rarely get through.', 'leadShield'),
      c('It builds up in the body and is poisonous, so its use in paint, petrol and pipes has been stopped or discouraged.', 'Pb'),
    ],
    trails: [
      { to: 'Ba', because: 'Also stops X-rays, from inside the body' },
      { to: 'Co', because: 'A source of the rays it protects against' },
    ],
  },
];

const lines = (text: string) => text.trim().split('\n').map((line) => line.split('|'));
const claims = (text: string, src: SourceId) => text.split(';').map((s) => c(s, src));
const trails = (text: string) => text.split(';').map((t) => {
  const cut = t.indexOf(':');
  return { to: t.slice(0, cut) as Sym, because: t.slice(cut + 1) };
});

const more: Written[] = lines(MORE).map(([sym, headline, origin, uses, why, trail]) => ({
  sym: sym as Sym, headline: c(headline, sym), origin: c(origin, sym), uses: claims(uses, sym), why: claims(why, sym), trails: trails(trail),
}));

const rare: Written[] = lines(RARE).map(([sym, after, made, note, trail]) => ({
  sym: sym as Sym,
  headline: c(`Has no practical use. ${nameOf(sym)} exists only in laboratories.`, sym),
  origin: c(`Made by ${made}. It is not found in nature.`, sym),
  uses: [c('Research into how large an atom can be', sym)],
  why: [c(`It is named after ${after}.`, sym), c(note, `${sym}-wiki`)],
  trails: trails(trail),
}));

const written = [...list, ...more, ...rare].map((w): ElementInfo => {
  const [z, meltC, boilC, density, kind] = PROPS[w.sym];
  // PubChem lists helium's melting point under pressure. At normal pressure it never freezes.
  return { ...w, z, kind, meltC: w.sym === 'He' ? null : meltC, boilC, density };
}).sort((a, b) => a.z - b.z);

export const ELEMENTS = Object.fromEntries(written.map((e) => [e.sym, e])) as Record<Sym, ElementInfo>;
export const SYMS = written.map((e) => e.sym);
