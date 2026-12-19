import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const stub = fileURLToPath(new URL('./src/stub-version.js', import.meta.url));
const unused = ['5-2', '7-4', '8-0', '8-1', '8-2', '8-3'];

function binaryAsUrl() {
  return {
    name: 'binary-as-url',
    enforce: 'pre',
    load(id) {
      const clean = id.split('?')[0];
      if (/\.(wasm|so|dat)$/.test(clean)) {
        const ref = this.emitFile({ type: 'asset', name: basename(clean), source: readFileSync(clean) });
        return `export default import.meta.ROLLUP_FILE_URL_${ref};`;
      }
    },
  };
}

export default defineConfig({
  base: './',
  resolve: { alias: Object.fromEntries(unused.map((v) => [`@php-wasm/web-${v}`, stub])) },
  plugins: [
    binaryAsUrl(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'Учёба: PHP и Laravel',
        short_name: 'Учёба',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f6f5f1',
        theme_color: '#1d9e75',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('.wasm'),
            handler: 'CacheFirst',
            options: { cacheName: 'php-wasm', expiration: { maxEntries: 6 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
    }),
  ],
  build: { target: 'es2022', assetsInlineLimit: 0 },
  worker: { format: 'es', plugins: () => [binaryAsUrl()] },
});
