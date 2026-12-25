import { RESISTIVITY } from '../resistivity';
import { best, deg, fails, fleeting, hatesWater, isFleeting, isGas, isLiquid, isNoble, isNonmetal, isRadioactive, isRareEarth, isToxic, times, works } from '../traits';
import type { Problem } from '../types';

export const power: Problem[] = [
  {
    id: 'cable',
    site: 'power',
    place: 'Transmission line',
    title: 'The long cable is down',
    fixedTitle: 'Power is crossing the hills',
    story: 'The city needs power from 300 kilometres away. The cable hangs between towers, so every kilogram has to be held up.',
    need: 'A light, affordable metal that carries current well',
    clues: [
      'The best conductor is not the best cable. Think about what the towers have to hold.',
      'It is the most common metal in the Earth\'s crust.',
      'You may already have it. Somebody has been drinking out of it.',
    ],
    best: 'Al',
    outcomes: {
      Al: best('The aluminium cable goes up. It carries less current than copper of the same thickness, but weighs about half as much for the same job, and costs less. A steel core takes the strain.', 'powerLine'),
      Cu: works('Copper conducts better than aluminium, and the lights come on. The catch: the cable is about twice as heavy for the same job, so it needs more and stronger towers, and it costs more.', 'powerLine'),
      Ag: works('Silver is the best conductor of any metal, so this works perfectly. The catch: 300 kilometres of silver, hanging in the open, at night.', 'resistivity'),
      Au: fails('Gold conducts well, but not as well as copper, and it weighs seven times as much as aluminium. The cable could not hold itself up, and it would not be there in the morning.', 'resistivity'),
      Fe: fails('Iron carries electricity 3.6 times less well than aluminium, so far more of the power would be lost as heat. It does have a job here: a steel core gives aluminium cables their strength.', 'powerLine'),
      Na: fails('Sodium is light and conducts quite well, so engineers have looked at it. Then it rains. Sodium reacts vigorously with water.', 'Na'),
      Nb: fails('Cooled close to −269 °C, niobium alloys lose all their resistance. Keeping 300 kilometres of cable that cold would take more trouble than it saves.', 'Nb'),
      C: fails('Graphite does conduct, but hundreds of times less well than aluminium, and it snaps. Carbon fibre is sometimes used as a strong core inside an aluminium cable.', 'C'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a cable');
      if (isGas(e)) return fails(`${e.name} is a gas at anything above ${deg(e.boilC!)}. You cannot hang it between towers.`, 'pubchem');
      if (isLiquid(e)) return fails(`${e.name} is a liquid at room temperature. The cable would be a puddle, and a poisonous one.`, e.sym);
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. That would put a hazard over every field between here and the power station.`, e.sym);
      if (e.sym === 'Ga') return fails('Gallium melts at about 30 °C. On a hot afternoon the cable would drip off the towers.', 'pubchem');
      const r = RESISTIVITY[e.sym];
      if (!r || isNonmetal(e)) return fails(`${e.name} is not a metal, and carries electricity very poorly next to one. Almost none of the power would reach the far end.`, 'resistivity');
      const worse = times(r / RESISTIVITY.Al!);
      const loss = `${e.name} carries electricity ${worse} times less well than aluminium, so far more of the power would be lost as heat on the way.`;
      if (hatesWater(e)) return fails(`${loss} It also reacts with water, which is a problem for anything left out in the rain.`, 'resistivity');
      if (isToxic(e)) return fails(`${loss} It is also poisonous, and this cable hangs over farmland.`, 'resistivity');
      if (e.density! > 10) return fails(`${loss} It is also ${times(e.density! / 2.7)} times as dense, so the towers would be holding up a very heavy wire.`, 'resistivity');
      return fails(loss, 'resistivity');
    },
    solved: 'The far side of the city lights up. Most of the long cables you see from a train are aluminium, wrapped around steel.',
  },
  {
    id: 'magnet',
    site: 'power',
    place: 'Wind turbine',
    title: 'The generator is too weak',
    fixedTitle: 'The turbine is generating',
    story: 'The turbine turns, but the magnets inside have lost their strength. There is only a small space at the top of the tower for new ones.',
    need: 'A very strong magnet that fits in a small space',
    clues: [
      'Iron is magnetic, but iron alone forgets which way it was magnetised. It needs a partner to hold it in place.',
      'Look in the long row that is usually printed below the table.',
      'Its ore is a brown, heavy rock under the power station that holds many similar metals at once.',
    ],
    best: 'Nd',
    outcomes: {
      Nd: best('Mixed with iron and a little boron, neodymium makes the strongest permanent magnets you can buy. A block the size of a book does the work of a much bigger one, and the needle swings up.', 'neoMagnet'),
      Sm: works('With cobalt, samarium makes a magnet nearly as strong that copes with much more heat. The catch: it is expensive, brittle and chips easily.', 'smcoMagnet'),
      Pr: works('Praseodymium is so like neodymium that the two are often used together in magnets. The catch: there is much less of it to go around.', 'Pr'),
      Fe: fails('Iron is strongly magnetic, but on its own it loses its magnetism easily. In the best magnets it does most of the pulling, while another element holds the direction steady.', 'neoMagnet'),
      Co: fails('Cobalt is magnetic, and stays that way when hot. On its own it is still too weak for this space. It makes a far better magnet with samarium.', 'smcoMagnet'),
      Ni: fails('Nickel is magnetic, but weaker than iron. It ends up on the outside of strong magnets, as plating to stop them rusting.', 'neoMagnet'),
      Dy: fails('Dysprosium helps. A little added to a neodymium magnet keeps it strong when it warms up. It cannot do the job alone.', 'neoMagnet'),
      Tb: fails('Terbium helps a neodymium magnet to cope with heat, but it is too scarce to build the whole thing from.', 'neoMagnet'),
      Gd: fails('Gadolinium is magnetic only when it is cool. At about 20 °C it stops, so this turbine would fail on a mild day.', 'curie'),
      Sr: fails('Strontium goes into ferrite, the cheap grey magnet on a fridge door. It works, but it is far too weak for a space this small.', 'ferrite'),
      Ba: fails('Barium goes into ferrite, a cheap ceramic magnet. It is far too weak for a space this small.', 'ferrite'),
      B: fails('Boron is part of the strongest magnets, but only about one atom in seventeen. It holds the crystal together. The pull comes from its partners.', 'neoMagnet'),
      Cu: fails('Copper is not magnetic. It has the other job in a generator: the coils of wire that the magnets sweep past.', 'Cu'),
      Al: fails('Aluminium does not stick to a magnet, and cannot be made into one by itself.', 'Al'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a magnet');
      if (isGas(e)) return fails(`${e.name} is a gas. It has no way to hold a permanent magnetic field.`, 'pubchem');
      if (isRadioactive(e)) return fails(`${e.name} is radioactive, and it is not a permanent magnet. That is two problems at the top of an eighty-metre tower.`, e.sym);
      if (isRareEarth(e)) return fails(`${e.name} comes from the same rocks as the element you want, but on its own it is not a permanent magnet at everyday temperatures.`, e.sym);
      return fails(`${e.name} does not hold a magnetic field of its own at everyday temperatures. The blades turn, and the needle stays at zero.`, 'curie');
    },
    solved: 'The blades turn and the meter climbs. The same kind of magnet, much smaller, moves the loudspeaker in your phone.',
  },
  {
    id: 'store',
    site: 'power',
    place: 'Battery hall',
    title: 'The solar power runs out at sunset',
    fixedTitle: 'The sun is stored for the night',
    story: 'The panels make plenty of power at noon and none at night. The hall needs batteries that can be filled and emptied every day for years.',
    need: 'A battery that packs a lot of energy into a small room',
    clues: [
      'Batteries work by moving charged atoms back and forth. Small, light atoms move most easily.',
      'It is the lightest metal of all.',
      'There is some in the hospital, keeping a heartbeat steady. The ore is under the power station, in pink crystals.',
    ],
    best: 'Li',
    outcomes: {
      Li: best('Lithium batteries fill the racks. They hold more energy for their size than the alternatives, and can be charged thousands of times. The streetlights stay on past midnight.', 'liIon'),
      Na: works('Sodium batteries work in much the same way, and sodium is everywhere: it is in salt. The catch: they hold less energy, so the hall would need more of them.', 'naIon'),
      Pb: works('Lead-acid batteries have started cars for over a century, and they are cheap. The catch: they are heavy and hold much less, so this room would store only a small part of the day.', 'leadAcid'),
      V: works('Vanadium batteries store energy in tanks of coloured liquid, and last for decades. The catch: they are bulky, so they suit a field more than a hall.', 'flowBattery'),
      Ni: works('Nickel batteries powered the first hybrid cars. The catch: they are heavier than lithium ones, and lose charge while they sit.', 'nimh'),
      Cd: works('Nickel-cadmium batteries survive years of hard use. The catch: cadmium is poisonous, which is why they are being phased out.', 'nicd'),
      H: works('Spare power can split water into hydrogen, and a fuel cell can turn it back later. The catch: well over half of the energy is lost along the way.', 'gridStorage'),
      S: works('Paired with sodium, sulfur makes large batteries for power grids. The catch: they have to be kept at around 300 °C to work.', 'nas'),
      Fe: works('Nickel and iron make a battery so tough that some have lasted for decades. The catch: it is heavy, slow to charge and leaks away its charge while it waits.', 'nife'),
      Br: works('Bromine and zinc can store power for a grid in tanks of liquid. The catch: bromine is toxic and corrosive, so the tanks need careful handling.', 'znbr'),
      Ag: fails('Silver and zinc make a very light battery, and one powered the Apollo lunar lander. It wears out after about a hundred charges. This hall needs thousands.', 'silverZinc'),
      La: fails('Lanthanum helps in some nickel batteries, in an alloy that soaks up hydrogen like a sponge. It does not carry the charge by itself.', 'nimh'),
      Zn: fails('Zinc is in most throwaway batteries. Recharging is the trouble: it grows back as spikes, which cut through the battery after a while.', 'Zn'),
      Au: fails('Gold is a fine store of money, not of electricity. It gives up its electrons so unwillingly that it makes a poor battery.', 'Au'),
      Co: fails('Cobalt is a useful part of many lithium batteries, but it does not carry the charge back and forth. You need its partner.', 'Co'),
      K: fails('Potassium batteries are being studied, but its atoms are bigger than sodium\'s and put more strain on the battery each time.', 'K'),
      C: fails('Carbon is already in the battery, as the graphite that holds the charged atoms. It needs something light to hold.', 'liIon'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'fill a battery');
      if (isNoble(e)) return fails(`A battery runs on a chemical reaction, and ${e.name.toLowerCase()} avoids those. Nothing happens at all.`, e.sym);
      if (isRadioactive(e)) return fails(`${e.name} is radioactive. It could give out a trickle of power by decaying, but it cannot be recharged, and nobody wants a hall full of it.`, e.sym);
      if (isGas(e)) return fails(`${e.name} is a gas that reacts eagerly, but it is hard to store safely and harder to turn back again every night.`, e.sym);
      const heavier = e.z > 11 ? ' Its atoms are also far heavier than those of the element this job wants.' : '';
      return fails(`No widely used rechargeable battery is built around ${e.name.toLowerCase()}. It does not give up its charge and take it back easily enough, thousands of times over.${heavier}`, 'gridStorage');
    },
    solved: 'The city runs on noon at midnight. The battery in your phone works in the same way, and weighs less than a bar of soap.',
  },
];
