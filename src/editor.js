import { esc } from './util.js';

const KEYS = ['$', '->', '=>', ';', '(', ')', '{', '}', '[', ']', "'", '"', '=', '<', '>', '!', '?', ':', '|', '&', '.', ',', '\\', '#[', 'fn', 'echo ', 'Tab', '↵'];

export function codeEditor(value) {
  return `<div class="editor">
    <textarea class="ed" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" wrap="off">${esc(value)}</textarea>
    <div class="keys">${KEYS.map((k) => `<button type="button" class="key" data-k="${esc(k)}">${esc(k === 'Tab' ? '⇥' : k)}</button>`).join('')}</div>
  </div>`;
}

export function bindEditor(root, onChange) {
  const ta = root.querySelector('.ed');
  const ins = (text) => {
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    ta.value = ta.value.slice(0, s) + text + ta.value.slice(e);
    ta.selectionStart = ta.selectionEnd = s + text.length;
    ta.focus();
    onChange && onChange(ta.value);
  };
  root.querySelectorAll('.key').forEach((b) => {
    b.addEventListener('pointerdown', (e) => e.preventDefault());
    b.onclick = () => {
      const k = b.dataset.k;
      if (k === 'Tab') return ins('    ');
      if (k === '↵') {
        const before = ta.value.slice(0, ta.selectionStart);
        const indent = (before.split('\n').pop().match(/^\s*/) || [''])[0];
        return ins('\n' + indent);
      }
      ins(k);
    };
  });
  ta.addEventListener('input', () => onChange && onChange(ta.value));
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { e.preventDefault(); ins('    '); }
  });
  return ta;
}
