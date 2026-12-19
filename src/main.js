import './style.css';
import { worlds } from './content/index.js';
import { state, save, isDone, dueIds, hashPin, exportJson, importJson, resetAll, addMinutes } from './store.js';
import { renderMap } from './map.js';
import { renderTask } from './player.js';
import { esc, md, download, toast } from './util.js';
import { runPhp } from './php.js';
import { codeEditor, bindEditor } from './editor.js';

const app = document.getElementById('app');
const levels = worlds.flatMap((w) => w.levels.map((l) => Object.assign(l, { world: w })));
const allTasks = levels.flatMap((l) => l.tasks.map((t) => Object.assign(t, { level: l })));
const taskById = Object.fromEntries(allTasks.map((t) => [t.id, t]));
let unlocked = false;
let ticker = null;

applySettings();

function applySettings() {
  document.documentElement.style.setProperty('--fs', String([0.9, 1, 1.12, 1.25][state.settings.font] || 1));
}

function levelStatus(l) {
  const total = l.tasks.length;
  const doneCount = l.tasks.filter((t) => isDone(t.id)).length;
  return { total, doneCount, done: doneCount === total, started: doneCount > 0 || state.sessions[l.id] !== undefined };
}

function nextLevel() {
  const inProgress = levels.find((l) => { const s = levelStatus(l); return s.started && !s.done; });
  return inProgress || levels.find((l) => !levelStatus(l).done) || levels[levels.length - 1];
}

// ---------- роутер ----------
window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) state.hiddenAt = Date.now();
  else if (state.hiddenAt && Date.now() - state.hiddenAt > 15 * 60000) { unlocked = false; route(); }
});

function route() {
  clearInterval(ticker);
  if (!state.pinHash) return setPin();
  if (!unlocked) return lock();
  const [name, a, b] = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  switch (name) {
    case 'level': return levelScreen(a);
    case 'play': return play(a, b !== undefined ? +b : undefined);
    case 'review': return review();
    case 'sandbox': return sandbox();
    case 'pc': return pcScreen();
    case 'settings': return settings();
    default: return home();
  }
}

function nav(active) {
  const items = [
    ['', '🗺', 'Карта'],
    ['review', '🔁', 'Повтор'],
    ['sandbox', '▶', 'PHP'],
    ['pc', '🖥', 'На ПК'],
    ['settings', '⚙', 'Ещё'],
  ];
  return `<nav class="nav">${items.map(([h, i, t]) => `<a href="#/${h}" class="${active === h ? 'on' : ''}"><span class="ni">${i}</span><span>${t}</span>${h === 'review' && dueIds(allTasks.map((x) => x.id)).length ? `<span class="badge">${dueIds(allTasks.map((x) => x.id)).length}</span>` : ''}${h === 'pc' && state.pc.length ? `<span class="badge">${state.pc.length}</span>` : ''}</a>`).join('')}</nav>`;
}

// ---------- PIN ----------
function pinPad(title, sub, onFull) {
  let pin = '';
  app.innerHTML = `<div class="pin">
    <div class="pin-hero"><svg viewBox="0 0 40 56" width="60" shape-rendering="crispEdges" id="pin-hero"></svg></div>
    <h1>${esc(title)}</h1><p class="muted">${esc(sub)}</p>
    <div class="dots">${'<i></i>'.repeat(4)}</div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((k) => `<button ${k === '' ? 'disabled class="empty"' : ''} data-k="${k}">${k}</button>`).join('')}</div>
  </div>`;
  import('./map.js').then((m) => { document.getElementById('pin-hero').innerHTML = m.heroSvg(4); });
  const dots = [...app.querySelectorAll('.dots i')];
  const draw = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
  app.querySelectorAll('.pad button').forEach((b) => b.onclick = async () => {
    const k = b.dataset.k;
    if (k === '⌫') pin = pin.slice(0, -1);
    else if (pin.length < 4) pin += k;
    draw();
    if (pin.length === 4) {
      const p = pin;
      pin = '';
      setTimeout(draw, 150);
      await onFull(p, () => { app.querySelector('.dots').classList.add('shake'); setTimeout(() => app.querySelector('.dots')?.classList.remove('shake'), 400); });
    }
  });
}

function setPin() {
  let first = null;
  pinPad('Придумай PIN', '4 цифры. Он защищает прогресс на этом устройстве.', async (p, fail) => {
    if (!first) { first = p; app.querySelector('p').textContent = 'Повтори PIN'; return; }
    if (p !== first) { first = null; fail(); app.querySelector('p').textContent = 'Не совпало. Придумай PIN заново'; return; }
    state.pinHash = await hashPin(p);
    save();
    unlocked = true;
    route();
  });
}

function lock() {
  pinPad('Учёба', 'Введи PIN', async (p, fail) => {
    if ((await hashPin(p)) === state.pinHash) { unlocked = true; route(); warmPhp(); }
    else fail();
  });
}

function warmPhp() {
  if (localStorage.getItem('wl.php84') || !navigator.onLine) return;
  setTimeout(() => runPhp('<?php echo 1;', '8.4').then((r) => { if (r.ok) localStorage.setItem('wl.php84', '1'); }), 1500);
}

// ---------- главная с картой ----------
function home() {
  const nl = nextLevel();
  const s = levelStatus(nl);
  const due = dueIds(allTasks.map((t) => t.id)).length;
  const { svg } = renderMap(worlds, levelStatus, nl.id);
  app.innerHTML = `<div class="screen home">
    <header class="top">
      <div class="next" data-go="#/level/${esc(nl.id)}">
        <div class="next-l">${s.started ? 'Продолжить' : 'Следующий уровень'} · ${esc(nl.world.title)}</div>
        <div class="next-t">${esc(nl.title)}</div>
        <div class="bar"><i style="width:${Math.round((s.doneCount / s.total) * 100)}%"></i></div>
      </div>
      <div class="quick">
        <a class="qbtn" href="#/review">🔁 Повтор${due ? ` · ${due}` : ''}</a>
        <a class="qbtn" href="#/play/${esc(nl.id)}">▶ Играть уровень</a>
      </div>
    </header>
    <div class="map-wrap">${svg}</div>
  </div>${nav('')}`;
  app.querySelector('.next').onclick = () => { location.hash = `#/level/${nl.id}`; };
  app.querySelectorAll('.m-node').forEach((n) => n.onclick = () => { location.hash = `#/level/${n.dataset.level}`; });
  const hero = document.getElementById('hero');
  if (hero) {
    const prev = state.hero;
    const tgt = hero.style.transform;
    if (prev && prev !== tgt) {
      hero.style.transition = 'none';
      hero.style.transform = prev;
      requestAnimationFrame(() => requestAnimationFrame(() => { hero.style.transition = ''; hero.style.transform = tgt; }));
    }
    state.hero = tgt;
    save();
    setTimeout(() => { const r = hero.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - window.innerHeight / 2.5, behavior: prev && prev !== tgt ? 'smooth' : 'auto' }); }, 60);
  }
}

// ---------- экран уровня ----------
function levelScreen(id) {
  const l = levels.find((x) => x.id === id);
  if (!l) return home();
  const s = levelStatus(l);
  const sess = state.sessions[l.id];
  app.innerHTML = `<div class="screen level">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">${esc(l.world.title)}</div></header>
    <h1>${esc(l.title)}</h1>
    <div class="muted">${s.doneCount} из ${s.total} заданий · ~${Math.max(5, Math.round(l.tasks.length * 1.3))} мин</div>
    <div class="actions">
      ${sess !== undefined && sess > 0 && sess < l.tasks.length ? `<a class="btn primary" href="#/play/${esc(l.id)}/${sess}">Продолжить с задания ${sess + 1}</a><a class="btn ghost" href="#/play/${esc(l.id)}/0">Сначала</a>` : `<a class="btn primary" href="#/play/${esc(l.id)}/0">${s.done ? 'Пройти ещё раз' : 'Начать'}</a>`}
    </div>
    ${l.intro ? `<section class="intro">${md(l.intro)}</section>` : ''}
    ${l.links ? `<div class="links">${l.links.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)} ↗</a>`).join('')}</div>` : ''}
    <h3>Задания</h3>
    <ol class="tlist">${l.tasks.map((t, i) => { const r = state.tasks[t.id]; return `<li><a href="#/play/${esc(l.id)}/${i}"><span class="dot ${r ? r.conf : ''}"></span>${esc(stripMd(t.q || t.title || t.task || 'Задание'))}</a></li>`; }).join('')}</ol>
  </div>${nav('')}`;
}

function stripMd(s) {
  return String(s).replace(/```[\s\S]*?```/g, '').replace(/[`*]/g, '').split('\n')[0].slice(0, 90);
}

// ---------- плеер ----------
function play(levelId, idx) {
  const l = levels.find((x) => x.id === levelId);
  if (!l) return home();
  if (idx === undefined) idx = state.sessions[l.id] && state.sessions[l.id] < l.tasks.length ? state.sessions[l.id] : 0;
  runQueue(l.tasks, idx, {
    title: l.title,
    onIndex: (i) => { state.sessions[l.id] = i; save(); },
    onEnd: () => { delete state.sessions[l.id]; save(); levelEnd(l); },
    exit: `#/level/${l.id}`,
  });
}

function review() {
  const ids = dueIds(allTasks.map((t) => t.id)).filter((id) => taskById[id] && taskById[id].type !== 'read').slice(0, 10);
  if (!ids.length) {
    app.innerHTML = `<div class="screen"><header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">Повтор</div></header>
      <div class="empty-state"><div class="big">🔁</div><p>Сейчас нечего повторять. Задания возвращаются сюда сами: ошибки через 10 минут, остальное через 1, 3, 7, 14 и 30 дней.</p><a class="btn primary" href="#/play/${esc(nextLevel().id)}">Учить новое</a></div></div>${nav('review')}`;
    return;
  }
  runQueue(ids.map((id) => taskById[id]), 0, { title: 'Повтор', onIndex() {}, onEnd: () => { toast('Повтор окончен'); location.hash = '#/'; }, exit: '#/', showLevel: true });
}

function runQueue(tasks, idx, opt) {
  app.innerHTML = `<div class="screen player">
    <header class="ptop"><a href="${opt.exit}" class="back" aria-label="Выйти">✕</a><div class="pbar"><i></i></div><span class="pnum"></span></header>
    <div class="slot-task"></div>
    <div class="pnext hidden"><button class="btn primary next-btn">Дальше</button></div>
  </div>`;
  const slot = app.querySelector('.slot-task');
  const nextWrap = app.querySelector('.pnext');
  ticker = setInterval(() => { if (!document.hidden) addMinutes(1); }, 60000);
  const show = (i) => {
    if (i >= tasks.length) return opt.onEnd();
    opt.onIndex(i);
    app.querySelector('.pbar i').style.width = `${Math.round((i / tasks.length) * 100)}%`;
    app.querySelector('.pnum').textContent = `${i + 1}/${tasks.length}`;
    nextWrap.classList.add('hidden');
    const t = tasks[i];
    slot.innerHTML = '';
    renderTask(slot, t, {
      onAnswered() {
        nextWrap.classList.remove('hidden');
        app.querySelector('.next-btn').onclick = () => { window.scrollTo(0, 0); show(i + 1); };
      },
    });
    if (opt.showLevel) slot.querySelector('.task-head').insertAdjacentHTML('beforeend', `<span class="from">${esc(t.level.short || t.level.title)}</span>`);
  };
  show(idx);
}

function levelEnd(l) {
  const s = levelStatus(l);
  const bad = l.tasks.filter((t) => state.tasks[t.id] && state.tasks[t.id].conf === 'r').length;
  const i = levels.indexOf(l);
  const nx = levels[i + 1];
  app.innerHTML = `<div class="screen end">
    <div class="end-flag"><svg viewBox="0 0 40 56" width="72" shape-rendering="crispEdges" id="end-hero"></svg></div>
    <h1>Уровень пройден</h1>
    <p>${esc(l.title)}: ${s.doneCount} из ${s.total}. ${bad ? `Ошибок и «не знал»: ${bad}, они придут в повтор.` : 'Без ошибок.'}</p>
    <div class="actions">
      ${nx ? `<a class="btn primary" href="#/level/${esc(nx.id)}">Дальше: ${esc(nx.title)}</a>` : ''}
      <a class="btn ghost" href="#/">На карту</a>
    </div>
  </div>`;
  import('./map.js').then((m) => { document.getElementById('end-hero').innerHTML = m.heroSvg(4); });
}

// ---------- песочница ----------
const SNIPPETS = {
  'Пусто': '<?php\n\n',
  'enum + match': "<?php\nenum Status: string {\n    case New = 'new';\n    case Sent = 'sent';\n\n    public function label(): string {\n        return match ($this) {\n            self::New => 'Новая',\n            self::Sent => 'Отправлена',\n        };\n    }\n}\n\necho Status::from('sent')->label();\n",
  'readonly + clone with (8.5)': "<?php\nfinal readonly class Money {\n    public function __construct(\n        public int $amount,\n        public string $currency,\n    ) {}\n\n    public function withAmount(int $amount): static {\n        return clone($this, ['amount' => $amount]);\n    }\n}\n\n$a = new Money(100, 'RUB');\n$b = $a->withAmount(250);\necho $b->amount, ' ', $b->currency;\n",
  'pipe |> (8.5)': "<?php\n$result = '  Hello World  '\n    |> trim(...)\n    |> strtolower(...)\n    |> (fn($s) => str_replace(' ', '-', $s));\n\necho $result;\n",
  'property hooks (8.4)': "<?php\nclass User {\n    public string $email {\n        set(string $value) {\n            $this->email = strtolower(trim($value));\n        }\n    }\n}\n\n$u = new User();\n$u->email = '  ME@Mail.RU ';\necho $u->email;\n",
};

function sandbox() {
  const code = localStorage.getItem('wl.sandbox') || SNIPPETS['enum + match'];
  app.innerHTML = `<div class="screen sandbox">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">PHP-песочница</div>
      <select class="ver"><option ${state.settings.php === '8.4' ? 'selected' : ''}>8.4</option><option ${state.settings.php === '8.5' ? 'selected' : ''}>8.5</option></select></header>
    <select class="snip"><option value="">Примеры…</option>${Object.keys(SNIPPETS).map((k) => `<option>${esc(k)}</option>`).join('')}</select>
    ${codeEditor(code)}
    <button class="btn primary run">▶ Запустить</button>
    <pre class="out">Здесь будет вывод. PHP работает прямо в телефоне, без интернета (после первой загрузки).</pre>
  </div>${nav('sandbox')}`;
  const ta = bindEditor(app, (v) => localStorage.setItem('wl.sandbox', v));
  const ver = app.querySelector('.ver');
  ver.onchange = () => { state.settings.php = ver.value; save(); };
  app.querySelector('.snip').onchange = (e) => { if (e.target.value) { ta.value = SNIPPETS[e.target.value]; localStorage.setItem('wl.sandbox', ta.value); e.target.value = ''; } };
  app.querySelector('.run').onclick = async () => {
    const out = app.querySelector('.out');
    out.textContent = `Запускаю PHP ${ver.value}… (первый раз грузится ~20 МБ)`;
    const t0 = performance.now();
    const r = await runPhp(ta.value, ver.value);
    out.textContent = ((r.text || '') + (r.errors ? '\n' + r.errors : '')).trim() || '(пустой вывод)';
    out.dataset.ms = `${Math.round(performance.now() - t0)} мс`;
  };
}

// ---------- на ПК ----------
function pcScreen() {
  const items = state.pc.map((id) => taskById[id]).filter(Boolean);
  app.innerHTML = `<div class="screen">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">Отложено на ПК</div></header>
    <p class="muted">Задания, которые удобнее сделать за компьютером. Чтобы этот список был на ПК, перенеси прогресс файлом: Ещё → Экспорт, на ПК → Импорт.</p>
    ${items.length ? `<ol class="tlist">${items.map((t) => `<li><a href="#/play/${esc(t.level.id)}/${t.level.tasks.indexOf(t)}">${esc(stripMd(t.q || t.task || 'Задание'))}<small>${esc(t.level.title)}</small></a><button class="icon-btn rm" data-id="${esc(t.id)}" aria-label="Убрать">✕</button></li>`).join('')}</ol>` : '<div class="empty-state"><div class="big">🖥</div><p>Пусто. В любом задании нажми 🖥, и оно появится здесь.</p></div>'}
  </div>${nav('pc')}`;
  app.querySelectorAll('.rm').forEach((b) => b.onclick = () => { state.pc = state.pc.filter((x) => x !== b.dataset.id); save(); pcScreen(); });
}

// ---------- настройки ----------
function settings() {
  const days = Object.keys(state.stats.days).length;
  app.innerHTML = `<div class="screen settings">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">Ещё</div></header>
    <h3>Размер шрифта</h3>
    <div class="seg">${['S', 'M', 'L', 'XL'].map((x, i) => `<button class="${state.settings.font === i ? 'on' : ''}" data-f="${i}">${x}</button>`).join('')}</div>
    <h3>Офлайн</h3>
    <p class="muted">Задания работают без сети после первого открытия. PHP весит ~20 МБ на версию: загрузи по wi-fi, и он будет работать в метро.</p>
    <div class="row"><button class="btn ghost dl" data-v="8.4">Скачать PHP 8.4${localStorage.getItem('wl.php84') ? ' ✓' : ''}</button><button class="btn ghost dl" data-v="8.5">Скачать PHP 8.5${localStorage.getItem('wl.php85') ? ' ✓' : ''}</button></div>
    <h3>Перенос прогресса</h3>
    <p class="muted">Телефон ↔ ПК: экспорт на одном устройстве, импорт на другом. Markdown — для Obsidian.</p>
    <div class="col">
      <button class="btn ghost exp">Экспорт прогресса (.json)</button>
      <label class="btn ghost imp">Импорт прогресса (.json)<input type="file" accept=".json,application/json" hidden></label>
      <button class="btn ghost mdexp">Экспорт для Obsidian (.md)</button>
    </div>
    <h3>Статистика</h3>
    <p class="muted">Учёбы с этого устройства: ${Math.round(state.stats.minutes / 6) / 10} ч за ${days} дн. Заданий пройдено: ${Object.keys(state.tasks).length} из ${allTasks.length}.</p>
    <h3>Прочее</h3>
    <div class="col">
      <button class="btn ghost repin">Сменить PIN</button>
      <button class="btn ghost danger reset">Сбросить прогресс</button>
    </div>
    <p class="muted small">Версия 1 · задания по открытой документации PHP и Laravel, ссылки на источники внутри уровней.</p>
  </div>${nav('settings')}`;
  app.querySelectorAll('.seg button').forEach((b) => b.onclick = () => { state.settings.font = +b.dataset.f; save(); applySettings(); settings(); });
  app.querySelectorAll('.dl').forEach((b) => b.onclick = async () => {
    b.textContent = 'Загружаю…';
    const r = await runPhp('<?php echo PHP_VERSION;', b.dataset.v);
    if (r.ok) { localStorage.setItem('wl.php' + b.dataset.v.replace('.', ''), '1'); b.textContent = `PHP ${r.text} готов ✓`; }
    else b.textContent = 'Ошибка: ' + r.errors;
  });
  app.querySelector('.exp').onclick = () => download(`work-learn-progress-${new Date().toISOString().slice(0, 10)}.json`, exportJson(), 'application/json');
  app.querySelector('.imp input').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { importJson(await f.text()); toast('Прогресс загружен'); settings(); } catch (err) { toast('Ошибка: ' + err.message); }
  };
  app.querySelector('.mdexp').onclick = () => download(`learn-progress-${new Date().toISOString().slice(0, 10)}.md`, obsidianMd(), 'text/markdown');
  app.querySelector('.repin').onclick = () => { state.pinHash = null; save(); route(); };
  app.querySelector('.reset').onclick = () => { if (confirm('Удалить весь прогресс на этом устройстве? Отменить нельзя.')) { resetAll(); toast('Прогресс сброшен'); settings(); } };
}

function obsidianMd() {
  const icon = { g: '🟢', y: '🟡', r: '🔴' };
  let s = `---\nобновлено: ${new Date().toISOString().slice(0, 16).replace('T', ' ')}\n---\n# Прогресс учёбы с телефона\n\n`;
  worlds.forEach((w) => {
    s += `## ${w.title}\n\n`;
    w.levels.forEach((l) => {
      const st = levelStatus(l);
      s += `### ${l.title} (${st.doneCount}/${st.total})\n`;
      l.tasks.forEach((t) => {
        const r = state.tasks[t.id];
        if (t.type === 'read') return;
        s += `- ${r ? icon[r.conf] || '⚪' : '⚪'} ${stripMd(t.q || t.task || '')}${state.pc.includes(t.id) ? ' #на-пк' : ''}\n`;
      });
      s += '\n';
    });
  });
  const pc = state.pc.map((id) => taskById[id]).filter(Boolean);
  if (pc.length) s += `## На ПК\n\n${pc.map((t) => `- [ ] ${stripMd(t.q || t.task || '')} (${t.level.title})`).join('\n')}\n`;
  return s;
}

route();
