import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const showcaseRoot = resolve(root, 'showcase/templates');
const demos = [
  { type: 'utility', source: 'app-shell', name: 'File Utility', command: 'file.process', description: '파일 입력부터 처리 결과까지 전체 상태 흐름을 확인합니다.', accept: 'image/*', acceptLabel: 'PNG · JPEG · WebP' },
  { type: 'board', source: 'board-shell', name: 'Community Board', command: 'posts.list', description: '검색과 작성·수정·삭제가 포함된 게시판 흐름을 확인합니다.', accept: '*/*', acceptLabel: '파일' },
  { type: 'dashboard', source: 'dashboard-shell', name: 'Operations Dashboard', command: 'metrics.view', description: '지표, 차트, 분포와 데이터 테이블을 확인합니다.', accept: '*/*', acceptLabel: '파일' },
];

await rm(showcaseRoot, { recursive: true, force: true });
await mkdir(showcaseRoot, { recursive: true });

for (const demo of demos) {
  const destination = resolve(showcaseRoot, demo.type);
  await cp(resolve(root, `templates/${demo.source}`), destination, { recursive: true });
  const vendor = resolve(destination, 'vendor/blackrabbit-ui');
  await mkdir(vendor, { recursive: true });
  await cp(resolve(root, 'dist/blackrabbit-ui.css'), resolve(vendor, 'blackrabbit-ui.css'));
  await cp(resolve(root, 'dist/blackrabbit-ui.js'), resolve(vendor, 'blackrabbit-ui.js'));

  const values = {
    '{{APP_NAME}}': demo.name,
    '{{APP_COMMAND}}': demo.command,
    '{{APP_DESCRIPTION}}': demo.description,
    '{{ACCEPT}}': demo.accept,
    '{{ACCEPT_LABEL}}': demo.acceptLabel,
    '{{PACKAGE_NAME}}': `blackrabbit-showcase-${demo.type}`,
    '{{APP_URL}}': `https://blackrabbitdeveloper.github.io/blackrabbit-ui/showcase/templates/${demo.type}/`,
  };

  await replaceTemplates(destination, values);
  const indexPath = resolve(destination, 'index.html');
  const index = await readFile(indexPath, 'utf8');
  await writeFile(indexPath, index.replaceAll('https://blackrabbitdeveloper.github.io/', '../../'), 'utf8');
}

console.log('Built Utility, Board, and Dashboard showcase demos');

async function replaceTemplates(directory, values) {
  for (const entry of await readdir(directory)) {
    const path = resolve(directory, entry);
    if ((await stat(path)).isDirectory()) await replaceTemplates(path, values);
    else if (/\.(html|css|js|json|md|mjs)$/.test(entry)) {
      let content = await readFile(path, 'utf8');
      for (const [token, value] of Object.entries(values)) content = content.replaceAll(token, value);
      await writeFile(path, content, 'utf8');
    }
  }
}
