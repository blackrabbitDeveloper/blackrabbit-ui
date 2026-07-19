import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const banner = '/* BlackRabbit UI v0.3.0 | MIT */\n';
const cssSources = ['src/tokens.css', 'src/core.css', 'src/navigation.css'];

await mkdir(resolve(root, 'dist'), { recursive: true });
const css = await Promise.all(cssSources.map((file) => readFile(resolve(root, file), 'utf8')));
const js = await readFile(resolve(root, 'src/blackrabbit-ui.js'), 'utf8');

await writeFile(resolve(root, 'dist/blackrabbit-ui.css'), banner + css.join('\n'), 'utf8');
await writeFile(resolve(root, 'dist/blackrabbit-ui.js'), `/* BlackRabbit UI v0.3.0 | MIT */\n${js}`, 'utf8');

console.log('Built dist/blackrabbit-ui.css and dist/blackrabbit-ui.js');
