import './style.css';
import { ELEMENTS } from './content/elements';
import { PROBLEMS } from './content/problems';
import { SITES, SPOTS, type Spot } from './content/spots';
import type { Grade, Outcome, Problem, ProblemId, SiteId, Sym } from './content/types';
import { find, load, newProgress, openClue, record, save, type Progress, type Store } from './game/progress';
import { tryElement } from './game/rules';
import { Sound } from './sound';
import { el } from './ui/dom';
import { elementPanel, jobsPanel, problemPanel, tableView, type Actions } from './ui/panels';
import { renderWorld, type World } from './world';

/** Some browsers throw on the mere mention of localStorage, so reach for it carefully. */
function storage(): Store {
  try {
    return window.localStorage;
  } catch {
    return { getItem: () => null, setItem: () => { throw new Error('no storage'); }, removeItem: () => {} };
  }
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const view = $('view'), panel = $('panel'), body = $('panel-body'), table = $<HTMLDialogElement>('table'), places = $('places'), level = $('level');
/** On these screens the panel is a sheet that covers the lower part of the city. Matches style.css. */
const sheet = matchMedia('(max-width: 760px), (max-width: 1000px) and (orientation: portrait)');
const store = storage();
const sound = new Sound(store);
let progress: Progress = load(store);
let opener: HTMLElement | null = null;
let latest: { sym: Sym; outcome: Outcome } | null = null;
let current: { kind: 'problem'; p: Problem } | { kind: 'element'; sym: Sym } | { kind: 'jobs' } | null = null;
let place: { site: SiteId | null; underground: boolean } = { site: null, underground: false };
const tried = new Map<ProblemId, Map<Sym, Grade>>(PROBLEMS.map((p) => [p.id, new Map()]));

const events = {
  spot(s: Spot, from: HTMLElement) {
    // The last screen stays blank until the accelerator has made something to show on it.
    if (s.id === 'wall-Og' && !progress.found.includes('Og')) { openProblem(PROBLEMS.find((p) => p.id === 'beam')!); return; }
    const isNew = !progress.found.includes(s.sym);
    commit(find(progress, s.sym));
    sound.play(isNew ? 'found' : 'known', ELEMENTS[s.sym].z);
    openElement(s.sym, { spot: s, isNew }, from);
  },
  problem: (id: ProblemId) => openProblem(PROBLEMS.find((p) => p.id === id)!),
  moved(site: SiteId | null, underground: boolean) { place = { site, underground }; sound.place(site, underground); showPlace(); },
};

/** Without 3D graphics the city becomes a list, and everything else still works. */
function plainCity(): World {
  const list = el('div', { class: 'plain' }, el('p', {}, 'This browser cannot draw the 3D city, so here it is as a list. Everything in it still works.'));
  const nodes = new Map<string, HTMLButtonElement>();
  for (const s of SITES) {
    const row = el('div', { class: 'links' });
    for (const p of PROBLEMS.filter((q) => q.site === s.id)) { const n = el('button', { class: 'link', on: () => events.problem(p.id) }, `Job: ${p.title}`); nodes.set(p.id, n); row.append(n); }
    for (const q of SPOTS.filter((t) => t.site === s.id)) { const n: HTMLButtonElement = el('button', { class: 'link', on: () => { events.spot(q, n); } }, q.label); nodes.set(q.id, n); row.append(n); }
    const h = el('h2', {}, s.name); nodes.set(`site-${s.id}`, row as never); list.append(h, row);
  }
  view.replaceChildren(list);
  document.body.classList.add('no-3d');
  const show = (id: string) => { nodes.get(id)?.scrollIntoView({ block: 'center' }); nodes.get(id)?.focus?.(); };
  return { update: () => {}, react: () => {}, goTo: show, goToProblem: () => {}, button: (id) => nodes.get(id) ?? view, look: (s) => show(`site-${s}`), overview: () => {}, zoom: () => {} };
}

let world: World;
try {
  world = renderWorld(view, events);
} catch (error) {
  console.error(error);
  world = plainCity();
}

function commit(next: Progress) {
  progress = next;
  save(store, progress);
  refresh();
}

function refresh() {
  world.update(progress);
  $('count').textContent = `${progress.found.length} of ${Object.keys(ELEMENTS).length}`;
  sound.day = PROBLEMS.filter((p) => progress.fixes[p.id]).length / PROBLEMS.length;
  $('done').textContent = `${Object.keys(progress.fixes).length} of ${PROBLEMS.length}`;
  showPlace();
}

function showPlace() {
  for (const b of places.children as HTMLCollectionOf<HTMLElement>) {
    const id = b.dataset.site, jobs = PROBLEMS.filter((p) => p.site === id), left = jobs.filter((p) => !progress.fixes[p.id]).length;
    if ((id ?? null) === place.site) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    if (!id) continue;
    b.dataset.left = left ? String(left) : '';
    b.setAttribute('aria-label', `${SITES.find((s) => s.id === id)!.name}. ${left ? `${left} still failing` : 'Everything is running'}`);
  }
  const here = places.querySelector<HTMLElement>('[aria-current]');
  if (here && places.scrollWidth > places.clientWidth) places.scrollLeft = here.offsetLeft - (places.clientWidth - here.offsetWidth) / 2;
  level.hidden = !place.site;
  level.textContent = place.underground ? 'Back to the street' : 'Look underground';
}

function show(content: HTMLElement[], focus = true) {
  $('where').textContent = current?.kind === 'problem' ? `${SITES.find((s) => s.id === (current as { p: Problem }).p.site)!.name}: ${current.p.place.toLowerCase()}` : current?.kind === 'jobs' ? 'To do' : 'Element';
  body.replaceChildren(...content);
  document.body.classList.add('open');
  panel.hidden = false;
  $('open-jobs').setAttribute('aria-expanded', String(current?.kind === 'jobs'));
  if (focus) {
    body.scrollTop = 0;
    body.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
  }
}

function openProblem(p: Problem) {
  sound.play('tap');
  opener = world.button(p.id);
  current = { kind: 'problem', p };
  latest = null;
  if (table.open) table.close();
  show(problemPanel(p, progress, tried.get(p.id)!, null, actions));
  requestAnimationFrame(() => world.goToProblem(p.id));
}

function openElement(sym: Sym, arrived: { spot: Spot; isNew: boolean } | null = null, from: HTMLElement | null = null) {
  if (from) opener = from;
  else if (panel.hidden) opener = $('open-table');
  current = { kind: 'element', sym };
  if (table.open) table.close();
  const wasClosed = panel.hidden;
  show(elementPanel(sym, progress, arrived, actions));
  // The panel covers part of the picture when it first opens, so bring the thing back into view.
  if (arrived && (wasClosed || sheet.matches)) requestAnimationFrame(() => world.goTo(arrived.spot.id));
}

function openJobs() {
  sound.play('tap');
  opener = $('open-jobs');
  current = { kind: 'jobs' };
  show(jobsPanel(progress, actions));
}

function openTable(job: Problem | null) {
  sound.play('tap');
  $('table-body').replaceChildren(...tableView(progress, actions, job && { p: job, tried: tried.get(job.id)! }));
  if (!table.open) table.showModal();
  table.scrollTop = 0;
}

function closePanel() {
  sound.play('close');
  panel.hidden = true;
  document.body.classList.remove('open');
  $('open-jobs').setAttribute('aria-expanded', 'false');
  current = null;
  (opener?.isConnected ? opener : view).focus({ preventScroll: true });
  opener = null;
}

const actions: Actions = {
  tryIt(p, sym) {
    if (table.open) table.close();
    const outcome: Outcome = tryElement(p, sym);
    tried.get(p.id)!.set(sym, outcome.grade);
    latest = { sym, outcome };
    let next = record(progress, p.id, sym, outcome.grade);
    const allBest = (q: Progress) => PROBLEMS.every((r) => q.fixes[r.id]?.grade === 'best');
    sound.play(outcome.grade === 'best' && allBest(next) && !allBest(progress) ? 'finished' : outcome.grade);
    if (p.id === 'beam' && outcome.grade === 'best') next = find(next, 'Og');
    commit(next);
    world.react(p.id, outcome.grade);
    show(problemPanel(p, progress, tried.get(p.id)!, latest, actions), false);
    body.querySelector<HTMLElement>(`[data-sym="${sym}"]`)?.focus({ preventScroll: true });
    const top = body.querySelector<HTMLElement>('.result');
    if (top) body.scrollTop = Math.max(0, top.offsetTop - 12);
  },
  clue(p) {
    sound.play('clue');
    commit(openClue(progress, p.id));
    const top = body.scrollTop;
    show(problemPanel(p, progress, tried.get(p.id)!, latest, actions), false);
    body.scrollTop = top;
    const next = body.querySelector<HTMLElement>('[data-clue]') ?? body.querySelector<HTMLElement>('h2');
    next?.focus({ preventScroll: true });
    body.querySelector('.clues li:last-child')?.scrollIntoView({ block: 'nearest' });
  },
  pick: (p) => openTable(p),
  openElement(sym) { sound.play('known', ELEMENTS[sym].z); openElement(sym); },
  openProblem,
  showSpot(id) {
    if (sheet.matches) closePanel();
    requestAnimationFrame(() => world.goTo(id));
  },
  reset() {
    try { store.removeItem('element-city'); } catch { /* nothing was stored */ }
    for (const m of tried.values()) m.clear();
    commit(newProgress());
    table.close();
    if (current) closePanel();
    world.look('street');
  },
};

for (const s of [null, ...SITES]) {
  places.append(el('button', { on: () => { sound.play('move'); if (s) world.look(s.id); else world.overview(); }, attrs: s ? { 'data-site': s.id } : {} }, s ? s.short : 'City'));
}
$('close').addEventListener('click', closePanel);
level.addEventListener('click', () => { sound.play('move'); world.look(place.site ?? 'street', !place.underground); });
$('nearer').addEventListener('click', () => world.zoom(0.72));
$('further').addEventListener('click', () => world.zoom(1.38));
$('open-jobs').addEventListener('click', () => (current?.kind === 'jobs' ? closePanel() : openJobs()));
$('open-table').addEventListener('click', () => openTable(null));
$('close-table').addEventListener('click', () => { sound.play('close'); table.close(); });
const speaker = $('sound');
const showSound = () => { speaker.setAttribute('aria-pressed', String(sound.on)); speaker.title = sound.on ? 'Turn sound off' : 'Turn sound on'; };
speaker.hidden = !sound.available;
speaker.addEventListener('click', () => { sound.toggle(); showSound(); });
showSound();
if (import.meta.env.DEV) Object.assign(window, { __sound: sound });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !panel.hidden && !table.open) closePanel();
});

refresh();
world.look('street', false, true);
document.body.classList.add('ready');
