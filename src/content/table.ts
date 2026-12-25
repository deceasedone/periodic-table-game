import type { TableCell } from './types';

const NAMES =
  'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Caesium,Ba Barium,La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uranium,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tennessine,Og Oganesson';

/** Column and row in the usual 18-column layout. Rows 8 and 9 hold the two long series. */
function place(z: number): [col: number, row: number] {
  if (z === 1) return [1, 1];
  if (z === 2) return [18, 1];
  if (z <= 18) {
    const row = z <= 10 ? 2 : 3;
    const n = z - (row === 2 ? 2 : 10);
    return [n <= 2 ? n : n + 10, row];
  }
  if (z <= 54) return [((z - 19) % 18) + 1, z <= 36 ? 4 : 5];
  const row = z <= 86 ? 6 : 7;
  const n = z - (row === 6 ? 54 : 86);
  if (n <= 2) return [n, row];
  if (n <= 17) return [n, row + 2];
  return [n - 14, row];
}

export const TABLE: TableCell[] = NAMES.split(',').map((entry, i) => {
  const [sym, name] = entry.split(' ');
  const [col, row] = place(i + 1);
  return { z: i + 1, sym, name, col, row };
});

const BY_SYM = new Map(TABLE.map((c) => [c.sym, c]));

export function nameOf(sym: string): string {
  const cell = BY_SYM.get(sym);
  if (!cell) throw new Error(`Unknown element: ${sym}`);
  return cell.name;
}
