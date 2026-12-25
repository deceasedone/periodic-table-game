import { ELEMENTS } from '../content/elements';
import { nameOf } from '../content/table';
import type { Outcome, Problem, Sym } from '../content/types';

/** What happens when this element goes into this machine. */
export function tryElement(problem: Problem, sym: Sym): Outcome {
  return problem.outcomes[sym] ?? problem.otherwise({ ...ELEMENTS[sym], name: nameOf(sym) });
}
