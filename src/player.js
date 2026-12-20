import { esc, md, highlight, shuffle, norm, toast, inline } from './util.js';
import { state, record, togglePc } from './store.js';
import { runPhp } from './php.js';
import { codeEditor, bindEditor } from './editor.js';

const TYPE_LABEL = {
  choice: 'Вопрос',
  output: 'Что выведет код?',
  multi: 'Выбери все верные',
  blank: 'Заполни пропуски',
  order: 'Собери код по порядку',
  bug: 'Найди строку с ошибкой',
  text: 'Короткий ответ',
  card: 'Было → стало',
  code: 'Напиши код',
  walk: 'Читаем код',
  read: 'Конспект',
};

// Рисует одно задание в root. onDone(result) вызывается, когда можно идти дальше.
export function renderTask(root, t, ctx) {
  const st = { answered: false, correct: null, seed: hash(t.id) };
  const inPc = state.pc.includes(t.id);
  root.innerHTML = `
    <div class="task">
      <div class="task-head">
        <span class="chip">${esc(TYPE_LABEL[t.type] || 'Задание')}</span>
        ${t.php ? `<span class="chip ghost">PHP ${esc(t.php)}</span>` : ''}
        <button class="icon-btn pc-btn ${inPc ? 'on' : ''}" aria-label="Отложить на ПК" title="Отложить на ПК">🖥</button>
      </div>
      ${t.q ? `<div class="q">${md(t.q)}</div>` : ''}
      <div class="body"></div>
      <div class="feedback"></div>
    </div>`;
  const body = root.querySelector('.body');
  const fb = root.querySelector('.feedback');
  root.querySelector('.pc-btn').onclick = (e) => {
    const on = togglePc(t.id);
    e.currentTarget.classList.toggle('on', on);
    toast(on ? 'Отложено на ПК' : 'Убрано из списка На ПК');
  };

  const finish = (correct, extraHtml = '', conf) => {
    if (st.answered) return;
    st.answered = true;
    st.correct = correct;
    if (correct !== null) record(t.id, correct, conf);
    const verdict = correct === null ? '' : correct
      ? `<div class="verdict ok">Верно</div>`
      : `<div class="verdict bad">Не совсем</div>`;
    fb.innerHTML = `${verdict}${extraHtml}${t.explain ? `<div class="explain">${md(t.explain)}</div>` : ''}
      ${t.run ? `<button class="btn ghost run-real">▶ Запустить в PHP ${esc(t.php || state.settings.php)}</button><pre class="out hidden"></pre>` : ''}
      ${t.links ? `<div class="links">${t.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a>`).join('')}</div>` : ''}`;
    const runBtn = fb.querySelector('.run-real');
    if (runBtn) runBtn.onclick = () => runInto(t.run === true ? t.code : t.run, fb.querySelector('.out'), t.php);
    ctx.onAnswered(correct);
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const R = RENDERERS[t.type];
  if (!R) { body.innerHTML = '<p>Неизвестный тип задания</p>'; ctx.onAnswered(null); return; }
  R(body, t, st, finish, ctx);
}

async function runInto(code, out, ver) {
  out.classList.remove('hidden');
  out.textContent = 'Запускаю PHP…';
  const r = await runPhp(code, ver || state.settings.php);
  out.textContent = (r.text || '') + (r.errors ? '\n' + r.errors : '') || '(пустой вывод)';
}

function codeBlock(code) {
  return `<pre class="code">${highlight(code)}</pre>`;
}

function optionsUi(body, t, st, finish, multi = false) {
  const idx = t.options.map((_, i) => i);
  const tail = idx.filter((i) => t.options[i] === 'не знаю');
  const head = idx.filter((i) => t.options[i] !== 'не знаю');
  const order = (t.keepOrder ? head : shuffle(head, st.seed)).concat(tail);
  body.innerHTML = `${t.code ? codeBlock(t.code) : ''}
    <div class="opts">${order.map((i) => `<button class="opt" data-i="${i}">${t.mono ? `<code>${esc(t.options[i])}</code>` : inline(t.options[i])}</button>`).join('')}</div>
    ${multi ? '<button class="btn primary check">Проверить</button>' : ''}`;
  const btns = [...body.querySelectorAll('.opt')];
  if (!multi) {
    btns.forEach((b) => b.onclick = () => {
      if (st.answered) return;
      const i = +b.dataset.i;
      const ok = i === t.answer;
      b.classList.add(ok ? 'ok' : 'bad');
      btns.forEach((x) => { if (+x.dataset.i === t.answer) x.classList.add('ok'); x.disabled = true; });
      finish(ok);
    });
  } else {
    btns.forEach((b) => b.onclick = () => { if (!st.answered) b.classList.toggle('sel'); });
    body.querySelector('.check').onclick = (e) => {
      const sel = btns.filter((b) => b.classList.contains('sel')).map((b) => +b.dataset.i).sort();
      if (!sel.length) return toast('Выбери хотя бы один вариант');
      const right = [...t.answer].sort();
      const ok = sel.length === right.length && sel.every((v, k) => v === right[k]);
      btns.forEach((b) => { const i = +b.dataset.i; b.disabled = true; if (right.includes(i)) b.classList.add('ok'); else if (b.classList.contains('sel')) b.classList.add('bad'); });
      e.currentTarget.remove();
      finish(ok);
    };
  }
}

const RENDERERS = {
  choice: (b, t, st, f) => optionsUi(b, t, st, f),
  output: (b, t, st, f) => { t.mono = true; if (t.run === undefined) t.run = true; optionsUi(b, t, st, f); },
  multi: (b, t, st, f) => optionsUi(b, t, st, f, true),

  blank(body, t, st, finish) {
    const parts = t.code.split('___');
    const n = parts.length - 1;
    const filled = Array(n).fill(null);
    const pool = shuffle([...t.answer, ...(t.extra || [])].map((v, i) => ({ v, i })), st.seed);
    const draw = () => {
      let html = '';
      parts.forEach((p, i) => {
        html += highlight(p);
        if (i < n) html += `<button class="slot ${filled[i] ? 'full' : ''}" data-s="${i}">${filled[i] ? esc(filled[i].v) : '&nbsp;?&nbsp;'}</button>`;
      });
      const used = new Set(filled.filter(Boolean).map((x) => x.i));
      body.innerHTML = `<pre class="code">${html}</pre>
        <div class="tokens">${pool.map((x) => `<button class="tok" data-i="${x.i}" ${used.has(x.i) || st.answered ? 'disabled' : ''}>${esc(x.v)}</button>`).join('')}</div>
        ${st.answered ? '' : '<button class="btn primary check">Проверить</button>'}`;
      body.querySelectorAll('.slot').forEach((s) => s.onclick = () => { if (st.answered) return; filled[+s.dataset.s] = null; draw(); });
      body.querySelectorAll('.tok').forEach((b) => b.onclick = () => {
        const k = filled.indexOf(null);
        if (k < 0) return;
        filled[k] = pool.find((x) => x.i === +b.dataset.i);
        draw();
      });
      const c = body.querySelector('.check');
      if (c) c.onclick = () => {
        if (filled.includes(null)) return toast('Заполни все пропуски');
        const ok = filled.every((x, i) => norm(x.v) === norm(t.answer[i]));
        st.answeredSlots = true;
        finish(ok, ok ? '' : `<div class="explain"><b>Правильно:</b> ${t.answer.map((a) => `<code>${esc(a)}</code>`).join(' · ')}</div>`);
        draw();
      };
    };
    draw();
  },

  order(body, t, st, finish) {
    const items = [...t.lines, ...(t.extra || [])].map((v, i) => ({ v, i }));
    const pool = shuffle(items, st.seed);
    const chosen = [];
    const draw = () => {
      const used = new Set(chosen.map((x) => x.i));
      body.innerHTML = `
        <div class="order-answer">${chosen.length ? chosen.map((x, k) => `<button class="line chosen" data-k="${k}"><span class="ln-n">${k + 1}</span><code>${highlight(x.v)}</code></button>`).join('') : '<div class="hint">Нажимай строки снизу по порядку. Нажатие на строку здесь вернёт её обратно.</div>'}</div>
        <div class="order-pool">${pool.filter((x) => !used.has(x.i)).map((x) => `<button class="line" data-i="${x.i}"><code>${highlight(x.v)}</code></button>`).join('')}</div>
        ${st.answered ? '' : '<button class="btn primary check">Проверить</button>'}`;
      body.querySelectorAll('.order-pool .line').forEach((b) => b.onclick = () => { if (st.answered) return; chosen.push(items[+b.dataset.i]); draw(); });
      body.querySelectorAll('.order-answer .line').forEach((b) => b.onclick = () => { if (st.answered) return; chosen.splice(+b.dataset.k, 1); draw(); });
      const c = body.querySelector('.check');
      if (c) c.onclick = () => {
        if (chosen.length < t.lines.length) return toast(`Нужно ${t.lines.length} строк`);
        const ok = chosen.length === t.lines.length && chosen.every((x, k) => norm(x.v) === norm(t.lines[k]));
        finish(ok, ok ? '' : `<div class="explain"><b>Правильный порядок:</b></div>${codeBlock(t.lines.join('\n'))}`);
        draw();
      };
    };
    draw();
  },

  bug(body, t, st, finish) {
    const lines = t.code.split('\n');
    body.innerHTML = `<div class="code lines">${lines.map((l, i) => `<button class="cl" data-i="${i}"><span class="ln-n">${i + 1}</span><span>${highlight(l) || '&nbsp;'}</span></button>`).join('')}</div>`;
    const btns = [...body.querySelectorAll('.cl')];
    btns.forEach((b) => b.onclick = () => {
      if (st.answered) return;
      const i = +b.dataset.i;
      const right = Array.isArray(t.answer) ? t.answer : [t.answer];
      const ok = right.includes(i);
      b.classList.add(ok ? 'ok' : 'bad');
      right.forEach((r) => btns[r].classList.add('ok'));
      finish(ok);
    });
  },

  text(body, t, st, finish) {
    body.innerHTML = `${t.code ? codeBlock(t.code) : ''}
      <input class="inp" type="text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${esc(t.placeholder || 'Ответ')}">
      <button class="btn primary check">Проверить</button>`;
    const inp = body.querySelector('.inp');
    const go = () => {
      if (st.answered) return;
      const v = inp.value;
      if (!v.trim()) return toast('Введи ответ');
      const ok = t.accept.some((a) => norm(a) === norm(v));
      inp.disabled = true;
      body.querySelector('.check').remove();
      finish(ok, ok ? '' : `<div class="explain"><b>Ответ:</b> <code>${esc(t.accept[0])}</code></div>`);
    };
    body.querySelector('.check').onclick = go;
    inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
  },

  card(body, t, st, finish) {
    body.innerHTML = `${t.task ? `<div class="card-task">${md(t.task)}</div>` : ''}
      <div class="hint">Вспомни обе версии кода, потом открой карточку.</div>
      <button class="btn primary reveal">Показать</button>`;
    body.querySelector('.reveal').onclick = () => {
      body.innerHTML = `${t.task ? `<div class="card-task">${md(t.task)}</div>` : ''}
        <div class="ba"><div class="ba-l">Было${t.beforeVer ? ` (${esc(t.beforeVer)})` : ''}</div>${codeBlock(t.before)}</div>
        <div class="ba"><div class="ba-l">Стало${t.afterVer ? ` (${esc(t.afterVer)})` : ''}</div>${codeBlock(t.after)}</div>
        <div class="rate-q">Насколько уверенно вспомнил?</div>
        <div class="rate">
          <button class="btn rate-r" data-c="r">Не знал</button>
          <button class="btn rate-y" data-c="y">Примерно</button>
          <button class="btn rate-g" data-c="g">Уверенно</button>
        </div>`;
      body.querySelectorAll('.rate .btn').forEach((b) => b.onclick = () => {
        const c = b.dataset.c;
        body.querySelector('.rate').innerHTML = `<div class="hint">Отмечено: ${b.textContent}</div>`;
        body.querySelector('.rate-q').remove();
        finish(null, '', c);
        record(t.id, c !== 'r', c);
      });
    };
  },

  code(body, t, st, finish) {
    const saved = (state.drafts || {})[t.id];
    body.innerHTML = `${codeEditor(saved ?? t.starter ?? '<?php\n\n')}
      <div class="row">
        <button class="btn ghost run">▶ Запустить</button>
        <button class="btn primary check">Проверить</button>
      </div>
      <pre class="out hidden"></pre>
      <button class="btn ghost show-sol">Показать решение</button>`;
    const ta = bindEditor(body, (v) => { state.drafts = state.drafts || {}; state.drafts[t.id] = v; try { localStorage.setItem('wl.v1', JSON.stringify(state)); } catch (e) { /* */ } });
    const out = body.querySelector('.out');
    const exec = async () => {
      out.classList.remove('hidden');
      out.textContent = 'Запускаю PHP…';
      const r = await runPhp(ta.value, t.php || state.settings.php);
      out.textContent = (r.text || '') + (r.errors ? '\n' + r.errors : '');
      if (!out.textContent.trim()) out.textContent = '(пустой вывод)';
      return r;
    };
    body.querySelector('.run').onclick = exec;
    body.querySelector('.check').onclick = async () => {
      if (st.answered) return;
      const r = await exec();
      const ok = (r.text || '').trim() === String(t.expect).trim() && (!t.mustContain || t.mustContain.every((s) => ta.value.includes(s)));
      if (!ok) {
        toast((r.text || '').trim() === String(t.expect).trim() ? `Вывод верный, но нужно использовать: ${t.mustContain.join(', ')}` : 'Вывод не совпал, попробуй ещё');
        out.insertAdjacentHTML('afterend', `<div class="hint want">Ожидается вывод: <code>${esc(t.expect)}</code></div>`);
        return;
      }
      body.querySelector('.check').remove();
      finish(true);
    };
    body.querySelector('.show-sol').onclick = (e) => {
      e.currentTarget.insertAdjacentHTML('afterend', codeBlock(t.solution || ''));
      e.currentTarget.remove();
      if (!st.answered) finish(false);
    };
  },

  walk(body, t, st, finish) {
    const lines = t.code.split('\n');
    const notes = t.notes || {};
    body.innerHTML = `<div class="hint">Нажимай на строки с точкой, чтобы увидеть пояснение.</div>
      <div class="code lines">${lines.map((l, i) => `<button class="cl ${notes[i + 1] ? 'has-note' : ''}" data-i="${i}"><span class="ln-n">${notes[i + 1] ? '●' : i + 1}</span><span>${highlight(l) || '&nbsp;'}</span></button><div class="note hidden" data-n="${i}">${notes[i + 1] ? md(notes[i + 1]) : ''}</div>`).join('')}</div>
      <button class="btn primary got">Понятно</button>`;
    body.querySelectorAll('.cl.has-note').forEach((b) => b.onclick = () => {
      body.querySelector(`.note[data-n="${b.dataset.i}"]`).classList.toggle('hidden');
      b.classList.toggle('open');
    });
    body.querySelector('.got').onclick = (e) => { e.currentTarget.remove(); finish(null, '', 'g'); record(t.id, true, 'g'); };
  },

  read(body, t, st, finish) {
    body.innerHTML = `<div class="read">${md(t.body)}</div>`;
    record(t.id, true, 'g');
    finish(null);
  },
};

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h) % 2147483647 || 1;
}
