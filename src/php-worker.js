import { PHP } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

const instances = {};
async function getPhp(version) {
  if (!instances[version]) {
    instances[version] = loadWebRuntime(version).then((rt) => new PHP(rt));
  }
  return instances[version];
}

self.onmessage = async (e) => {
  const { id, code, version } = e.data;
  try {
    const php = await getPhp(version);
    const res = await php.run({ code });
    self.postMessage({ id, ok: true, text: res.text, errors: res.errors, exitCode: res.exitCode });
  } catch (err) {
    self.postMessage({ id, ok: false, text: '', errors: String(err && err.message ? err.message : err) });
  }
};
