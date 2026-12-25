import { TABLE } from '../table';
import { best, fails, fleeting, isFleeting } from '../traits';
import type { Problem } from '../types';

const TARGET = 98;

export const lab: Problem[] = [
  {
    id: 'beam',
    site: 'lab',
    place: 'Particle accelerator',
    title: 'The last element is missing',
    fixedTitle: 'Element 118 flickers into being',
    story: 'The target is californium, with 98 protons in every atom. Fire another element at it, and once in a very long while two atoms stick and their protons add up. The goal is 118.',
    need: 'A beam of atoms that brings the total to 118 protons',
    clues: [
      'An element is defined by how many protons it has. This is a sum.',
      '98 plus something is 118.',
      'The beam you need is made of the same element as your bones.',
    ],
    best: 'Ca',
    outcomes: {
      Ca: best('Calcium has 20 protons, and 98 plus 20 is 118. After months of firing, a detector clicks. One atom of oganesson existed for less than a thousandth of a second.', 'oganesson'),
      Cf: fails('Californium is already the target. Two of them would add up to 196 protons, far more than any nucleus can hold together.', 'oganesson'),
    },
    otherwise: (e) => {
      if (isFleeting(e)) return fleeting(e, 'make a beam');
      const sum = TARGET + e.z;
      if (sum < 118) {
        const made = TABLE[sum - 1];
        return fails(`${e.name} has ${e.z} proton${e.z === 1 ? '' : 's'}, and 98 plus ${e.z} is ${sum}. If they stuck, that would be ${made.name.toLowerCase()}. You are ${118 - sum} short.`, 'oganesson');
      }
      if (sum <= 122) return fails(`${e.name} has ${e.z} protons, which would make element ${sum}. Nobody has ever made one. Several teams are trying, but it is not the job today.`, 'oganesson');
      return fails(`${e.name} has ${e.z} protons, which would make element ${sum}. The two nuclei push each other apart so hard that they would never stick.`, 'oganesson');
    },
    solved: 'The table is complete, for now. Oganesson has no use at all, and yet people spent years making a handful of atoms, to find out where the table ends.',
  },
];
