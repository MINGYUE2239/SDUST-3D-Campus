// The offline viewer and the Pages entry point must be identical.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const local = name => fileURLToPath(new URL('../' + name, import.meta.url));
mkdirSync(local('docs/'), { recursive: true });
copyFileSync(local('outputs/打开校园漫游.html'), local('docs/index.html'));
writeFileSync(local('docs/.nojekyll'), '');
console.log('GitHub Pages: docs/index.html');
