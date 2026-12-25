import type { SiteId, SourceId, Sym } from './types';

/** A thing in the city where an element can be found. Its position comes from the 3D scene, under the same id. */
export interface Spot {
  id: string;
  sym: Sym;
  site: SiteId;
  underground: boolean;
  /** What the player sees before knowing what it is. */
  label: string;
  /** What finding it reveals. */
  note: string;
  src: SourceId;
}

export const SITES: { id: SiteId; name: string; short: string }[] = [
  { id: 'space', name: 'Space centre', short: 'Space' },
  { id: 'lab', name: 'Research lab', short: 'Lab' },
  { id: 'hospital', name: 'Hospital', short: 'Hospital' },
  { id: 'street', name: 'Market Street', short: 'Street' },
  { id: 'factory', name: 'Phone factory', short: 'Factory' },
  { id: 'power', name: 'Power station', short: 'Power' },
];

/** id | symbol | label | note | source, when it is not the element's own page */
const ABOVE: Record<SiteId, string> = {
  street: `
sign|Ne|Glowing café sign|A tube of neon gas. Only the red-orange signs are the real thing.
cans|Al|Drinks cans|Aluminium: light, and easy to recycle.
dish|B|Glass oven dish|Boron in the glass lets it go from fridge to oven without cracking.
oven|Ce|Self-cleaning oven|Cerium oxide on the walls helps to burn off the grease.
knife|Zr|White kitchen knife|Not metal at all. It is a hard ceramic made from zirconium.
tin|Sn|Tin of beans|Really a steel can, with a thin coat of tin to stop it rusting.
matches|P|Box of matches|Red phosphorus is in the striking strip on the side, not in the match.
note|Eu|Banknote in the till|Under ultraviolet light, europium in the ink glows red. Forgers find that hard to copy.
fruit|K|Bowl of bananas|Rich in potassium, which your nerves cannot work without.
pencil|C|Order pad and pencil|The lead in a pencil is graphite, which is carbon. There has never been lead in it.
tyre|S|Car tyre|Sulfur links the rubber molecules together, so the tyre springs back.
plug|Ir|Spark plug|The tiny tip is iridium. It lasts far longer than a softer metal would.
exhaust|Rh|Bulge in the exhaust|A catalytic converter. Rhodium inside it turns nitrogen oxides into harmless nitrogen.
exhaust2|Pd|Exhaust pipe|Palladium in the converter helps to burn off the last of the fuel cleanly.
carbattery|Sb|Car battery|The lead plates are stiffened with a little antimony.
spanner|V|Spanner|A pinch of vanadium in the steel stops it snapping.
drill|W|Drill bit|Tipped with tungsten carbide, which is hard enough to cut steel.
headlight|Xe|Bright headlight|A xenon lamp. Electricity jumps through the gas and makes it glow.
grinder|Mg|Power tool|The casing is magnesium alloy, a third lighter than aluminium.
bucket|Zn|Steel bucket|Dipped in molten zinc. The zinc corrodes first, so the steel does not.
alarm|Am|Smoke alarm|A sealed speck of americium charges the air inside. Smoke gets in the way and sets it off.
sofa|Br|Sofa|Some older sofa foam contains bromine compounds, to slow a fire down.
speaker|Nd|Loudspeaker|A small neodymium magnet moves the cone back and forth.
window|Ar|Double-glazed window|The gap is filled with argon, which carries heat more slowly than air does.
lamp|Kr|Energy-saving lamp|Krypton fills the space around the glowing part.
barometer|Hg|Old barometer|Mercury, rising and falling with the weather. New ones do without it.
pen|Os|Fountain pen|The tip is an osmium alloy, hard enough to write for years without wearing down.
vase|Se|Red glass vase|Selenium gives the glass its red.
camera|La|Camera|Lanthanum in the lens glass keeps pictures sharp and free of coloured edges.
stars|Sr|Glowing stars on the wall|Strontium aluminate soaks up light all day and gives it back at night.
safe|Mn|Heavy safe|Steel with a lot of manganese in it is so hard that drills skid off.
toothpaste|F|Toothpaste|Fluoride makes tooth enamel better at resisting acid.
tap|Cl|Running tap|A trace of chlorine keeps the water free of bacteria.
chrome|Cr|Shiny taps|A layer of chromium, a fraction of the width of a hair.
antacid|Bi|Pink medicine|Bismuth compounds settle an upset stomach.
radon|Rn|Small box in the cellar|A radon tester. The gas seeps up out of the ground and can collect in cellars.
bike|Sc|Light bicycle|The frame is aluminium with a little scandium, which makes it stronger.
pump|Lu|Petrol pump|Lutetium is used in some refineries to split heavy oil into lighter fuel.
petrol|Re|Petrol tanker|Rhenium is used in making lead-free, high-octane petrol.
wires|Cu|Junction box|Copper wiring, on its way to every room.
railing|Fe|Iron railing|Painted, because bare iron rusts in damp air.
shades|Er|Pink sunglasses|Erbium gives the glass its pink tint.
oldtv|Y|Old television|A compound of yttrium and europium made the red in the picture.`,
  hospital: `
fridge|N|Frosty storage tank|Liquid nitrogen, keeping cell samples frozen.
dressing|Ag|Box of dressings|Silver in the fabric slows bacteria down.
drip|Na|Drip bag|Salt water. The sodium in it replaces what the body has lost.
oxygen|O|Green cylinder|Oxygen, for patients who need help with breathing.
cast|Ca|Leg in plaster|Plaster is gypsum, a calcium compound. So is most of the bone that is mending inside it.
portable|Tm|Small X-ray machine|Radioactive thulium gives off X-rays by itself, so it needs no power supply.
pacemaker|Li|Pacemaker battery|A lithium and iodine battery, sealed in a titanium case.|pacemaker
lead|Pt|Pacemaker wire|Platinum at the tip, where it touches the heart.|pacemaker
antiseptic|I|Brown bottle|Povidone-iodine, for cleaning skin before surgery.|povidone
plate|Ta|Metal plate and screws|Tantalum, for mending bone. The body does not react to it at all.
apron|Pb|Heavy apron|Lined with lead, to shield the person taking the X-ray.|leadShield
screen|Tb|X-ray screen|Terbium turns X-rays into light, so a shorter exposure is enough.
injection|Gd|Small glass bottle|An injection that contains gadolinium. It makes an MRI scan easier to read.
coil|Nb|Coil inside the scanner|Wire made with niobium. When it is cold enough, it has no electrical resistance at all.
radiotherapy|Co|Radiotherapy machine|Its beam comes from cobalt-60, a radioactive form made in reactors.|cobaltTherapy
tracer|Tc|Lead-lined pot|Technetium. A camera follows its rays through the body, and it is mostly gone by tomorrow.
bonecure|Ra|Locked medicine cabinet|Radium-223. The body mistakes it for calcium and carries it to the bones, where it attacks cancer.`,
  power: `
fuel|U|Glowing blue pool|Uranium fuel. Splitting atoms heat the water, and the steam drives the turbine.
tubes|Zr|Long thin tubes|Zirconium holds the fuel, because it lets neutrons pass straight through.
rods|Hf|Rods above the core|Control rods. Hafnium soaks up neutrons, and lowering the rods slows the reaction.
absorber|Ho|Spare control unit|Holmium also absorbs neutrons, and helps to keep a chain reaction steady.
spent|Pu|Used fuel under water|Uranium that has been in a reactor slowly turns into plutonium.
spent2|Np|Used fuel cask|A little neptunium builds up in used fuel, along with other new elements.
thorium|Th|Sealed sample|Thorium is about three times as common as uranium, and might be a fuel one day.
backup|Cd|Old backup batteries|Nickel-cadmium. They are reliable but poisonous, so they are being replaced.
blades|Mo|Steam turbine|Molybdenum keeps the steel strong at high temperature.
coils|Cu|Generator coils|Kilometres of copper wire, with magnets sweeping past.
hotmagnet|Sm|Pump next to the hot pipe|Its magnets are samarium and cobalt, which stay strong when they are hot.
solar|Te|Dark solar panels|A very thin layer of cadmium telluride turns sunlight into electricity.
nacelle|Dy|Top of the wind turbine|A little dysprosium stops the magnets from fading when they warm up.`,
  factory: `
solder|Sn|Reel of solder|Mostly tin. It melts easily and joins the parts to the board.
capacitor|Ta|Tiny yellow blocks|Tantalum capacitors. They store a lot of charge in very little space.
resistor|Ru|Specks on a circuit board|Chip resistors, made with a paste of ruthenium oxide.
led|Ga|Bright white lights|LEDs. Gallium compounds turn electricity straight into light.
laser|As|Laser in a scanner|Gallium arsenide turns electric current into laser light.|gaas
heatcam|Ge|Heat camera|The lens looks like metal, but infrared light passes through germanium as if it were glass.
gas|P|Locked gas cabinet|A trace of phosphorus gives silicon extra electrons, which carry the current.|semiconductor
static|Po|Bar above the conveyor|Polonium. Its radiation makes the air carry static charge away, so dust falls off.
cutter|Yb|Laser cutter|Ytterbium lasers can be tuned, and cut cleanly through metal.
fibre|Er|Coil of glass fibre|Erbium in the fibre boosts the light that carries phone calls and the internet.|Er-wiki
goggles|Pr|Yellow goggles|Praseodymium in the glass cuts the glare of a flame.
weld|Ar|Welding torch|Argon flows around the arc, and keeps the air off the hot metal.
spring|Be|Springy contacts|Copper with a little beryllium bends a million times and springs back.
sensor|Tl|Infrared sensor|Thallium compounds conduct differently when infrared light falls on them.
board|Br|Green circuit boards|Bromine compounds in the board stop it from catching fire.
buzzer|Nd|Tray of tiny speakers|Each phone speaker has a neodymium magnet the size of a lentil.`,
  space: `
hull|Al|Rocket body|Mostly aluminium alloy, because every kilogram costs a fortune to lift.
tank|H|Frosty fuel tank|Liquid hydrogen. It is the lightest fuel there is.
nose|C|Black nose cap|Carbon fibre, light and stiff, and able to stand a lot of heat.
mirror|Be|Gold-coated mirror|The mirror underneath is beryllium, because it stays the same shape when it is very cold.|webb
rover|Ga|Solar panels on the rover|Gallium arsenide panels work well in weak sunlight, so Mars rovers have used them.
rock|Cm|Rock sensor on the rover|Curium fires particles at a rock. What bounces back shows what the rock is made of.|apxs
nextpower|Am|Test power unit|Americium could power spacecraft one day. Plutonium is hard to come by.
thruster|Re|Small thruster|Rhenium takes the heat. Only tungsten, among metals, has a higher melting point.
airn|N|Tallest column|Nitrogen comes out first. It is 78% of the air.
airo|O|Blue-striped tank|Oxygen, separated from the air and kept cold as a liquid.
airar|Ar|Middle column|Argon. Almost 1% of the air you are breathing.
airne|Ne|Short thin column|Neon. The air holds only 18 parts in a million.
airkr|Kr|Small column|Krypton. One part in every million of the air.
airxe|Xe|Smallest bottle|Xenon. The rarest gas here, at less than one part in ten million.`,
  lab: `
clock|Cs|Humming metal cabinet|An atomic clock. It counts the vibrations of caesium atoms, and that is how a second is defined.
cell|Rb|Small glass bulb|Rubidium vapour. It gives up an electron when light falls on it.
atomic|Pm|Battery like a drawing pin|Promethium. Its radiation is turned into a trickle of electricity.
glow|Ac|Blue glow behind glass|Actinium. It is so radioactive that it makes the air around it shine.
vanish|At|Box with a stopwatch|Astatine. Half of it is gone in 8 hours, so experiments have to be quick.
trap|Fr|Ring of laser beams|A few francium atoms, held still by light. Half of them are gone in 22 minutes.|Fr-wiki
ore|Pa|Locked drawer|Protactinium. It is rare, radioactive and toxic, so it stays in here.
seed|Bk|Tiny green-lit vial|Berkelium. It took months to make, and it will be used to make something heavier.
finder|Cf|Portable metal detector|Californium sends out neutrons, which reveal gold and silver ore.
wall-Es|Es|Detector screen 99|Einsteinium. First found in the debris of a hydrogen bomb test.
wall-Fm|Fm|Detector screen 100|Fermium. A reactor makes only trillionths of a gram at a time.
wall-Md|Md|Detector screen 101|Mendelevium. The first experiment made 17 atoms.
wall-No|No|Detector screen 102|Nobelium. Three laboratories argued over who made it first.
wall-Lr|Lr|Detector screen 103|Lawrencium. Named after the inventor of the kind of machine that made it.
wall-Rf|Rf|Detector screen 104|Rutherfordium. It behaves like hafnium, just above it in the table.
wall-Db|Db|Detector screen 105|Dubnium. Half of its steadiest form is gone in about 16 hours.
wall-Sg|Sg|Detector screen 106|Seaborgium. Named after a scientist who was still alive to enjoy it.
wall-Bh|Bh|Detector screen 107|Bohrium. Only a few atoms have ever been made.
wall-Hs|Hs|Detector screen 108|Hassium. Iron and lead, fused together.
wall-Mt|Mt|Detector screen 109|Meitnerium. The first experiment made a single atom.
wall-Ds|Ds|Detector screen 110|Darmstadtium. Nickel and lead, fused together.
wall-Rg|Rg|Detector screen 111|Roentgenium. It sits directly below gold in the table.
wall-Cn|Cn|Detector screen 112|Copernicium. Zinc and lead, fused together.
wall-Nh|Nh|Detector screen 113|Nihonium. The team in Japan recorded three atoms in nine years.
wall-Fl|Fl|Detector screen 114|Flerovium. It was hoped to last much longer than it does.
wall-Mc|Mc|Detector screen 115|Moscovium. It turns into nihonium.
wall-Lv|Lv|Detector screen 116|Livermorium. Gone in a small fraction of a second.
wall-Ts|Ts|Detector screen 117|Tennessine. Made from berkelium that took months to prepare.
wall-Og|Og|Detector screen 118|Oganesson. One atom, for less than a thousandth of a second. This is where the table ends, so far.`,
};

const BELOW: Record<SiteId, string> = {
  hospital: `
helium|He|Gas trapped in the rock|Natural gas, with helium mixed in. It has been collecting here for millions of years.
barite|Ba|Pale, heavy mineral|Barite, which is barium sulfate straight from the ground.|baryte
sand|Ti|Dark, heavy sand|Ilmenite and rutile, the ores of titanium.|sands
salt|Na|White band of crystals|Rock salt, left behind by a sea that dried up.
potash|K|Orange-pink salt|Potash. The same dried-up sea left potassium salts behind.`,
  street: `
nickel|Ni|Green, crumbly ore|Garnierite, an ore of nickel. Some of the nickel on Earth arrived in meteorites.
limestone|Ca|Pale rock full of shells|Limestone, a calcium compound built up from ancient sea creatures.
copper|Cu|Brassy, many-coloured ore|A copper ore. Traces of selenium and tellurium come out when it is refined.
chromite|Cr|Heavy black ore|Chromite, the main ore of chromium.
gold|Au|Glint in a crack|Gold, one of the few metals found pure in the ground.`,
  factory: `
quartz|Si|Sparkling white sand|Quartz sand, which is silicon and oxygen. Together they make up most of the Earth's crust.
zinc|Zn|Dark, shiny crystals|Zinc blende, the main ore of zinc.
indium|In|Silver streaks in the zinc ore|Indium. There is very little of it, and it is collected when the zinc is refined.
greenockite|Cd|Yellow crust on the ore|A cadmium mineral. Most cadmium is collected while refining zinc.
tinstone|Sn|Heavy brown crystals|Cassiterite, the ore of tin.
galena|Pb|Shiny grey cubes|Galena, the main ore of lead.
stibnite|Sb|Bundle of grey needles|Stibnite, an antimony sulfide. Ancient Egyptians used it as eye make-up.
bauxite|Al|Red-brown pebbles|Bauxite, the ore of aluminium.`,
  power: `
monazite|Nd|Brown, heavy rock|Monazite. It holds neodymium and most of its neighbours in the table, all mixed together.
monazite2|Ce|Reddish grains beside it|Cerium, the most common of the rare earths. There is more of it than tin.
lepidolite|Li|Pink, flaky crystals|Lepidolite, a mineral that contains lithium.
lepidolite2|Rb|Lilac layers|The same mineral carries a little rubidium, collected when the lithium is extracted.
phosphate|P|Knobbly grey rock|Phosphate rock. Most of it becomes fertiliser.
pollucite|Cs|Clear, glassy lump|Pollucite, the main ore of caesium.
hematite|Fe|Rust-red bands|Iron ore. The red is the same colour as rust, because it is the same compound.`,
  space: `
columbite|Nb|Black, blade-like crystals|Columbite. Niobium and tantalum are mined from it together.
beryl|Be|Six-sided green crystals|Beryl. A clear green one is an emerald.
wolframite|W|Heavy black slabs|Wolframite, an ore of tungsten.
layer|Ir|Thin dark line in the rock|A layer rich in iridium, found all around the world. It points to the asteroid that may have ended the dinosaurs.
pgm|Pt|Silvery specks in dark rock|Platinum, and its rare relatives rhodium, palladium, ruthenium and osmium.
coal|C|Black seam|Coal is mostly carbon. It was once forest.`,
  lab: `
pitchblende|U|Black, lumpy rock|Pitchblende, the main ore of uranium.
radium|Ra|Faint glow in the ore|Radium. There is a trace of it in all uranium ore.
polonium|Po|Dark vein beside it|Polonium. Marie Curie found it in uranium ore, and named it after Poland.
fluorite|F|Purple and green cubes|Fluorite, the mineral that fluorine is made from.
cinnabar|Hg|Bright red rock|Cinnabar. Heat it and mercury runs out, which is why it is handled with care.
sulfur|S|Yellow crystals|Pure sulfur, left by hot gases from deep below.
thorite|Th|Orange-brown crystals|Thorite, a thorium mineral.
arsenic|As|Silvery, brittle ore|Arsenopyrite, the most common mineral that contains arsenic.`,
};

const read = (table: Record<SiteId, string>, underground: boolean): Spot[] =>
  (Object.entries(table) as [SiteId, string][]).flatMap(([site, text]) =>
    text.trim().split('\n').map((line) => {
      const [id, sym, label, note, src] = line.split('|');
      return { id, sym: sym as Sym, site, underground, label, note, src: src ?? (id.startsWith('wall-') ? `${sym}-wiki` : sym) };
    }));

export const SPOTS: Spot[] = [...read(ABOVE, false), ...read(BELOW, true)];
