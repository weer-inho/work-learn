import { readdirSync, unlinkSync } from 'node:fs';
for (const f of readdirSync('dist/assets')) if (/^(intl-.*\.so|icu-.*\.dat)$/.test(f)) unlinkSync('dist/assets/' + f);
