import { ELEMENTS } from '../content/elements';
import { PROBLEMS } from '../content/problems';
import { SOURCES } from '../content/sources';
import { SITES, SPOTS, type Spot } from '../content/spots';
import { TABLE, nameOf } from '../content/table';
import type { Grade, Outcome, Problem, SourceId, Sym } from '../content/types';
import type { Progress } from '../game/progress';
import { add, el } from './dom';

export interface Actions {
  tryIt(p: Problem, sym: Sym): void;
  clue(p: Problem): void;
  pick(p: Problem): void;
  openElement(sym: Sym): void;
  openProblem(p: Problem): void;
  showSpot(id: string): void;
  reset(): void;
}

const GRADE_LABEL: Record<Grade, string> = { best: 'Best fit for this job', works: 'Works, with a catch', fails: 'Does not work' };
const GRADE_MARK: Record<Grade, string> = { best: '✓', works: '~', fails: '×' };
const TOTAL = Object.keys(ELEMENTS).length;
const siteName = (id: string) => SITES.find((s) => s.id === id)!.name;

/** Broad families, used to tint tiles. The words are always given too. */
const FAMILY: [RegExp, string, string][] = [
  [/Alkali metal/, 'alkali', 'Alkali metal'], [/Alkaline/, 'earth', 'Alkaline earth metal'], [/Transition/, 'metal', 'Transition metal'], [/Post/, 'post', 'Other metal'],
  [/Metalloid/, 'semi', 'Metalloid'], [/Halogen/, 'halogen', 'Halogen'], [/Noble/, 'noble', 'Noble gas'], [/Lanthanide/, 'rare', 'Rare earth'], [/Actinide/, 'heavy', 'Actinide'], [/./, 'non', 'Non-metal'],
];
const family = (sym: Sym) => FAMILY.find(([r]) => r.test(ELEMENTS[sym].kind))!;

const sourceLink = (id: SourceId) => el('a', { attrs: { href: SOURCES[id].url, target: '_blank', rel: 'noopener noreferrer' } }, SOURCES[id].title);
const badge = (g: Grade) => el('span', { class: 'badge', attrs: { 'aria-hidden': 'true' } }, GRADE_MARK[g]);
const heading = (text: string) => el('h2', { attrs: { tabindex: '-1' } }, text);

export function problemPanel(
  p: Problem, progress: Progress, tried: Map<Sym, Grade>, latest: { sym: Sym; outcome: Outcome } | null, act: Actions,
): HTMLElement[] {
  const fix = progress.fixes[p.id];
  const opened = progress.clues[p.id] ?? 0;
  const out: HTMLElement[] = [
    heading(fix?.grade === 'best' ? p.fixedTitle : p.title),
    el('p', {}, p.story),
    el('p', { class: 'need' }, el('strong', {}, 'The job needs'), p.need),
  ];

  const result = el('div', { class: 'result', attrs: { role: 'status' } });
  if (latest) {
    const { sym, outcome } = latest;
    result.dataset.grade = outcome.grade;
    const left = PROBLEMS.filter((q) => progress.fixes[q.id]?.grade !== 'best');
    const next = left.find((q) => q.site === p.site) ?? left[0];
    add(result,
      el('h3', {}, badge(outcome.grade), `${nameOf(sym)}: ${GRADE_LABEL[outcome.grade].toLowerCase()}`),
      el('p', {}, outcome.text),
      outcome.grade === 'best' && el('p', {}, p.solved),
      outcome.grade === 'works' && el('p', {}, 'It is running, so you can leave it here. A better fit is still out there if you want to look.'),
      outcome.grade === 'best' && !left.length && el('p', { class: 'finale' }, `Every job in the city is done, each with its best fit. ${progress.found.length < TOTAL ? `There are ${TOTAL - progress.found.length} elements still to find.` : 'And you have found all 118 elements.'}`),
      outcome.grade !== 'fails' && el('div', { class: 'links' },
        el('button', { class: 'button', on: () => act.openElement(sym) }, `Read about ${nameOf(sym).toLowerCase()}`),
        outcome.grade === 'best' && next && el('button', { class: 'button quiet', on: () => act.openProblem(next) }, `Next job: ${next.place}`)),
      el('p', { class: 'source' }, 'Checked against ', sourceLink(outcome.src)),
    );
  } else if (fix) {
    result.dataset.grade = fix.grade;
    add(result, el('h3', {}, badge(fix.grade), `Running on ${nameOf(fix.sym).toLowerCase()}`),
      el('p', {}, fix.grade === 'best' ? p.solved : 'It works, with a catch. A better fit is still out there if you want to look.'));
  }
  out.push(result);

  const chips = el('div', { class: 'tray' }, ...[...progress.found].sort((a, b) => ELEMENTS[a].z - ELEMENTS[b].z).map((sym) => {
    const g = tried.get(sym);
    return el('button', { class: `chip ${g ?? ''} fam-${family(sym)[1]}`, on: () => act.tryIt(p, sym), attrs: { 'data-sym': sym, 'data-find': `${nameOf(sym)} ${sym}`.toLowerCase(), 'aria-label': `Try ${nameOf(sym)}${g ? `. Tried: ${GRADE_LABEL[g].toLowerCase()}` : ''}` } },
      el('b', {}, sym), el('span', {}, nameOf(sym)), g && el('i', { attrs: { 'aria-hidden': 'true' } }, GRADE_MARK[g]));
  }));
  const none = el('p', { class: 'hint', attrs: { hidden: '' } }, 'You have not found an element with that name yet.');
  const search = el('input', { attrs: { type: 'search', placeholder: 'Type a name or symbol', 'aria-label': 'Filter your elements by name or symbol', autocomplete: 'off', spellcheck: 'false' } });
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    let any = false;
    for (const c of chips.children as HTMLCollectionOf<HTMLElement>) { const hit = c.dataset.find!.includes(q); c.hidden = !hit; any ||= hit; }
    none.hidden = any;
  });
  out.push(el('h3', {}, fix?.grade === 'best' ? 'Try something else to see what happens' : 'Try an element you have found'));
  if (progress.found.length > 14) out.push(el('div', { class: 'finder' }, search, el('button', { class: 'button quiet', on: () => act.pick(p) }, 'Use the table')));
  out.push(chips, none, el('p', { class: 'hint' }, 'Nothing here fits? Explore the buildings, and the ground below them, to find more elements.'));

  const clues = el('section', { class: 'clues' }, el('h3', {}, 'Clues'));
  if (opened) clues.append(el('ol', {}, ...p.clues.slice(0, opened).map((c) => el('li', {}, c))));
  if (opened < 3) clues.append(el('button', { class: 'button quiet', on: () => act.clue(p), attrs: { 'data-clue': '' } }, opened ? `Show clue ${opened + 1} of 3` : 'Show the first clue'));
  out.push(clues);
  return out;
}

const deg = (n: number) => `${n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('en-GB')} °C`;

export function elementPanel(sym: Sym, progress: Progress, arrived: { spot: Spot; isNew: boolean } | null, act: Actions): HTMLElement[] {
  const e = ELEMENTS[sym], name = nameOf(sym), [, fam, famName] = family(sym);
  const out: HTMLElement[] = [];
  if (arrived) out.push(el('div', { class: arrived.isNew ? 'arrived new' : 'arrived' },
    el('strong', {}, arrived.isNew ? `Found ${name.toLowerCase()}` : arrived.spot.label),
    el('p', {}, arrived.isNew ? `${arrived.spot.label}. ${arrived.spot.note}` : arrived.spot.note)));
  out.push(
    el('div', { class: 'title' }, el('div', { class: `bigtile fam-${fam}`, attrs: { 'aria-hidden': 'true' } }, el('small', {}, String(e.z)), e.sym),
      el('div', {}, heading(name), el('p', {}, `Element ${e.z}. ${famName}`))),
    el('p', { class: 'headline' }, e.headline.text),
    el('h3', {}, 'Where it comes from'), el('p', {}, e.origin.text),
    el('h3', {}, 'What it is used for'), el('ul', {}, ...e.uses.map((u) => el('li', {}, u.text))),
  );

  const places = SPOTS.filter((s) => s.sym === sym);
  const jobs = PROBLEMS.filter((p) => progress.fixes[p.id]?.sym === sym);
  if (places.length || jobs.length) out.push(el('h3', {}, 'In this city'), el('div', { class: 'links' },
    ...places.map((s) => el('button', { class: 'link', on: () => act.showSpot(s.id) }, s.label)),
    ...jobs.map((p) => el('button', { class: 'link', on: () => act.openProblem(p) }, `At work: ${p.place.toLowerCase()}`))));

  const melts = e.meltC !== null ? deg(e.meltC) : sym === 'He' ? 'Never freezes at normal pressure' : 'Not known';
  const density = e.density === null ? 'Not known' : e.density < 0.02 ? `${Number((e.density * 1000).toPrecision(3))} g per litre` : `${e.density} g per cm³`;
  out.push(el('h3', {}, 'Why it works'), el('ul', {}, ...e.why.map((w) => el('li', {}, w.text))),
    el('dl', {}, el('dt', {}, 'Melts at'), el('dd', {}, melts), el('dt', {}, 'Boils at'), el('dd', {}, e.boilC === null ? 'Not known' : deg(e.boilC)), el('dt', {}, 'Density'), el('dd', {}, density)));

  out.push(el('h3', {}, 'Follow a trail'), el('div', { class: 'trails' }, ...e.trails.map((t) => {
    const known = progress.found.includes(t.to), spot = SPOTS.find((s) => s.sym === t.to);
    return el('button', { class: known ? 'trail' : 'trail unknown', on: () => (known || !spot ? act.openElement(t.to) : act.showSpot(spot.id)) },
      el('b', {}, known ? t.to : '?'),
      el('span', {}, el('strong', {}, nameOf(t.to)), el('span', {}, t.because), !known && el('em', {}, 'Not found yet. Show me where to look')));
  })));

  const ids = [...new Set([e.headline, e.origin, ...e.uses, ...e.why].map((c) => c.src).concat(arrived ? arrived.spot.src : [], 'pubchem'))];
  out.push(el('details', { class: 'sources' }, el('summary', {}, 'Sources'), el('ul', {}, ...ids.map((id) => el('li', {}, sourceLink(id))))));
  return out;
}

export function jobsPanel(progress: Progress, act: Actions): HTMLElement[] {
  const done = PROBLEMS.filter((p) => progress.fixes[p.id]).length;
  const out: HTMLElement[] = [heading('Jobs in the city'), el('p', {}, done ? `${done} of ${PROBLEMS.length} are running. Do them in any order.` : `${PROBLEMS.length} things have stopped working. Each needs an element. Do them in any order.`)];
  for (const s of [...SITES].sort((a, b) => PROBLEMS.findIndex((p) => p.site === a.id) - PROBLEMS.findIndex((p) => p.site === b.id))) {
    out.push(el('h3', {}, s.name), el('div', { class: 'trails' }, ...PROBLEMS.filter((p) => p.site === s.id).map((p) => {
      const fix = progress.fixes[p.id];
      return el('button', { class: `trail job ${fix?.grade ?? 'open'}`, on: () => act.openProblem(p) }, el('b', { attrs: { 'aria-hidden': 'true' } }, fix ? fix.sym : '?'),
        el('span', {}, el('strong', {}, fix?.grade === 'best' ? p.fixedTitle : p.title), el('span', {}, fix ? (fix.grade === 'best' ? `Fixed with ${nameOf(fix.sym).toLowerCase()}` : `Running on ${nameOf(fix.sym).toLowerCase()}, with a catch`) : p.need)));
    })));
  }
  return out;
}

/** The whole table. With `job`, found elements are tried in that machine instead of opened. */
export function tableView(progress: Progress, act: Actions, job: { p: Problem; tried: Map<Sym, Grade> } | null): HTMLElement[] {
  const used = new Set<Sym>(Object.values(progress.fixes).map((f) => f.sym));
  const caption = el('p', { class: 'caption', attrs: { role: 'status' } }, job ? `The job needs: ${job.p.need.toLowerCase()}` : 'Choose an element to read about it.');
  const grid = el('div', { class: 'ptable' }, ...TABLE.map((c) => {
    const sym = c.sym as Sym, found = progress.found.includes(sym), state = used.has(sym) ? 'used' : found ? 'found' : 'hidden', g = job?.tried.get(sym);
    const where = SPOTS.filter((s) => s.sym === sym);
    const words = found ? (g ? `Tried: ${GRADE_LABEL[g].toLowerCase()}` : used.has(sym) ? 'found, and at work in the city' : 'found') : `not found yet. ${where.length ? `Try the ${where[0].underground ? 'ground under the ' : ''}${siteName(where[0].site).toLowerCase()}` : ''}`;
    const say = () => { caption.textContent = `${c.name}, element ${c.z}: ${words}.`.replace('..', '.'); };
    const b = el('button', { class: `cell ${state} ${found ? `fam-${family(sym)[1]}` : ''}`, on: () => (found ? (job ? act.tryIt(job.p, sym) : act.openElement(sym)) : say()), attrs: { 'aria-label': `${c.name}, ${c.z}, ${words}`, style: `grid-column:${c.col};grid-row:${c.row > 7 ? c.row + 1 : c.row}` } },
      el('small', {}, String(c.z)), el('b', {}, c.sym), el('span', { class: c.name.length > 10 ? 'long' : '' }, c.name), g && el('i', { attrs: { 'aria-hidden': 'true' } }, GRADE_MARK[g]));
    b.addEventListener('pointerenter', say);
    b.addEventListener('focus', say);
    return b;
  }));

  const again = el('div', { class: 'again' });
  const ask = () => { again.replaceChildren(el('span', {}, 'Lose all your finds and fixes?'), el('button', { class: 'button', on: act.reset }, 'Start again'), el('button', { class: 'button quiet', on: rest }, 'Keep playing')); again.querySelector('button')?.focus(); };
  function rest() { again.replaceChildren(el('button', { class: 'button quiet', on: ask }, 'Start again')); }
  rest();

  const out = [
    heading(job ? `Choose an element for the ${job.p.place.toLowerCase()}` : 'Your periodic table'),
    el('p', {}, progress.found.length === TOTAL ? 'You have found all 118 elements.' : `You have found ${progress.found.length} of 118. ${job ? 'Only those can be tried.' : 'Choose a missing one for a hint.'}`),
    caption,
    el('div', { class: 'scroller', attrs: { tabindex: '0', role: 'group', 'aria-label': 'Periodic table' } }, grid),
    el('ul', { class: 'key' },
      ...FAMILY.map(([, c, words]) => el('li', {}, el('i', { class: `fam-${c}` }), words)),
      el('li', {}, el('i', { class: 'atwork' }), 'At work in the city')),
  ];
  if (!job) out.push(again);
  return out;
}
