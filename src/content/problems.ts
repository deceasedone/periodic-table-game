import { factory } from './problems/factory';
import { hospital } from './problems/hospital';
import { lab } from './problems/lab';
import { power } from './problems/power';
import { space } from './problems/space';
import { street } from './problems/street';
import type { Problem } from './types';

/** In the order they are listed, from the street outwards. */
export const PROBLEMS: Problem[] = [...street, ...hospital, ...power, ...factory, ...space, ...lab];
