// The offline viewer and the Pages entry point must be identical.
import { copyFileSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const local = name => fileURLToPath(new URL('../' + name, import.meta.url));
mkdirSync(local('docs/'), { recursive: true });
copyFileSync(local('outputs/打开校园漫游.html'), local('docs/index.html'));
writeFileSync(local('docs/.nojekyll'), '');
console.log('GitHub Pages: docs/index.html');
// Keep the local filenames in the deliverable. Resolve the equivalent
// relative destinations in the static site without changing the viewer.
for(const [source,output] of [['实拍对照.html','compare.html'],['校园图册.html','catalog.html'],['图书馆导览.html','library.html']]){
 const file=local('outputs/'+source);
 if(!existsSync(file))continue;
 const html=readFileSync(file,'utf8').replaceAll('打开校园漫游.html','index.html').replaceAll('实拍对照.html','compare.html')
   .replaceAll('校园图册.html','catalog.html').replaceAll('图书馆导览.html','library.html');
 writeFileSync(local('docs/'+output),html);
 console.log('GitHub Pages: docs/'+output)
}
