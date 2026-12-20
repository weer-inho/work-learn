export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

export function md(text) {
  if (!text) return '';
  const lines = String(text).replace(/^\n+|\s+$/g, '').split('\n');
  let out = '';
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('```')) {
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++;
      out += `<pre class="code">${highlight(buf.join('\n'))}</pre>`;
      continue;
    }
    if (/^\s*[-•] /.test(line)) {
      out += '<ul>';
      while (i < lines.length && /^\s*[-•] /.test(lines[i])) {
        out += `<li>${inline(lines[i].replace(/^\s*[-•] /, ''))}</li>`;
        i++;
      }
      out += '</ul>';
      continue;
    }
    if (/^#{1,3} /.test(line)) {
      out += `<h3>${inline(line.replace(/^#+ /, ''))}</h3>`;
      i++;
      continue;
    }
    if (line.trim() === '') { i++; continue; }
    const buf = [line];
    i++;
    while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('```') && !/^\s*[-•] /.test(lines[i]) && !/^#{1,3} /.test(lines[i])) buf.push(lines[i++]);
    out += `<p>${inline(buf.join(' '))}</p>`;
  }
  return out;
}

const KW = /\b(abstract|and|array|as|break|case|catch|class|clone|const|continue|declare|default|do|echo|else|elseif|enum|extends|final|finally|fn|for|foreach|function|global|if|implements|instanceof|interface|match|namespace|new|null|or|private|protected|public|readonly|return|static|switch|throw|trait|try|use|var|while|yield|true|false|self|parent|int|string|float|bool|void|never|mixed|iterable|object|callable)\b/g;

export function highlight(code) {
  const parts = [];
  const re = /(\/\/[^\n]*|#(?!\[)[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\$[a-zA-Z_]\w*)|(#\[)/g;
  let last = 0;
  let m;
  while ((m = re.exec(code))) {
    parts.push(kw(esc(code.slice(last, m.index))));
    if (m[1]) parts.push(`<span class="hl-c">${esc(m[1])}</span>`);
    else if (m[2]) parts.push(`<span class="hl-s">${esc(m[2])}</span>`);
    else if (m[3]) parts.push(`<span class="hl-v">${esc(m[3])}</span>`);
    else if (m[4]) parts.push(`<span class="hl-k">#[</span>`);
    last = re.lastIndex;
  }
  parts.push(kw(esc(code.slice(last))));
  return parts.join('');
}

function kw(s) {
  return s.replace(KW, '<span class="hl-k">$1</span>');
}

export function shuffle(arr, seed) {
  const a = arr.slice();
  let x = seed || Math.floor(Math.random() * 1e9);
  for (let i = a.length - 1; i > 0; i--) {
    x = (x * 1103515245 + 12345) % 2147483648;
    const j = x % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function norm(s) {
  return String(s ?? '').trim().replace(/\s+/g, ' ').replace(/\s*([;,(){}\[\]=>\-]+)\s*/g, '$1').toLowerCase();
}

export function download(name, text, type = 'text/plain') {
  const blob = new Blob([text], { type: type + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

export function toast(text) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}
