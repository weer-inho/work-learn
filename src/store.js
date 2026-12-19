const KEY = 'wl.v1';
const DAY = 86400000;
const BOX_DAYS = [0, 1, 3, 7, 14, 30];

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* пусто */ }
  return null;
}

const empty = () => ({
  version: 1,
  pinHash: null,
  tasks: {},
  sessions: {},
  pc: [],
  settings: { font: 1, php: '8.4' },
  stats: { minutes: 0, days: {} },
  hero: null,
  updatedAt: Date.now(),
});

export const state = Object.assign(empty(), load() || {});
state.settings = Object.assign(empty().settings, state.settings || {});

export function save() {
  state.updatedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* переполнение */ }
}

export function task(id) {
  return state.tasks[id] || null;
}

export function record(id, correct, conf) {
  const t = state.tasks[id] || { box: 0, n: 0, ok: 0 };
  t.n += 1;
  t.last = Date.now();
  if (conf === 'g' || (conf === undefined && correct)) {
    t.box = Math.min(t.box + 1, BOX_DAYS.length - 1);
  } else if (conf === 'y') {
    t.box = Math.max(t.box, 1);
  } else {
    t.box = 0;
  }
  if (correct) t.ok += 1;
  t.conf = conf || (correct ? 'g' : 'r');
  t.due = Date.now() + (t.box === 0 ? 10 * 60000 : BOX_DAYS[t.box] * DAY);
  state.tasks[id] = t;
  save();
  return t;
}

export function isDone(id) {
  const t = state.tasks[id];
  return !!t && t.n > 0;
}

export function dueIds(allIds) {
  const now = Date.now();
  return allIds
    .filter((id) => state.tasks[id] && state.tasks[id].due <= now)
    .sort((a, b) => state.tasks[a].due - state.tasks[b].due);
}

export function togglePc(id) {
  const i = state.pc.indexOf(id);
  if (i >= 0) state.pc.splice(i, 1); else state.pc.push(id);
  save();
  return i < 0;
}

export function addMinutes(m) {
  const d = new Date().toISOString().slice(0, 10);
  state.stats.minutes += m;
  state.stats.days[d] = (state.stats.days[d] || 0) + m;
  save();
}

export async function hashPin(pin) {
  const data = new TextEncoder().encode('work-learn:' + pin);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function exportJson() {
  return JSON.stringify(state, null, 2);
}

export function importJson(text) {
  const data = JSON.parse(text);
  if (!data || data.version !== 1 || typeof data.tasks !== 'object') throw new Error('Это не файл прогресса');
  const pin = state.pinHash;
  Object.keys(state).forEach((k) => delete state[k]);
  Object.assign(state, empty(), data, { pinHash: pin });
  save();
}

export function resetAll() {
  const pin = state.pinHash;
  Object.keys(state).forEach((k) => delete state[k]);
  Object.assign(state, empty(), { pinHash: pin });
  save();
}
