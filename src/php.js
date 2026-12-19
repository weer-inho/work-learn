let worker = null;
let seq = 0;
const pending = new Map();

function spawn() {
  worker = new Worker(new URL('./php-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => {
    const p = pending.get(e.data.id);
    if (p) { pending.delete(e.data.id); clearTimeout(p.timer); p.resolve(e.data); }
  };
}

export function runPhp(code, version = '8.4', timeoutMs = 60000) {
  if (!worker) spawn();
  const id = ++seq;
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      worker.terminate();
      worker = null;
      resolve({ ok: false, text: '', errors: 'Время вышло: похоже на бесконечный цикл. PHP перезапущен.' });
    }, timeoutMs);
    pending.set(id, { resolve, timer });
    worker.postMessage({ id, code, version });
  });
}
