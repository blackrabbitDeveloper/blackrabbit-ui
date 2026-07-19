import { cp, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const args = process.argv.slice(2);
const destinationArg = args.find((arg) => !arg.startsWith('--'));

if (!destinationArg || args.includes('--help')) {
  console.log('Usage: npm run create -- <folder> [--name="My Utility"] [--command="file.process"] [--description="..."] [--accept="image/*"]');
  process.exit(destinationArg ? 0 : 1);
}

function option(name, fallback) {
  const prefix = `--${name}=`;
  const match = args.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : fallback;
}

const destination = resolve(process.cwd(), destinationArg);
const folderName = basename(destination).toLowerCase();
const values = {
  '{{APP_NAME}}': option('name', folderName.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')),
  '{{APP_COMMAND}}': option('command', folderName.replaceAll('-', '.')),
  '{{APP_DESCRIPTION}}': option('description', '한 가지 파일 작업을 빠르고 안전하게 처리합니다.'),
  '{{ACCEPT}}': option('accept', '*/*'),
  '{{ACCEPT_LABEL}}': option('accept-label', '파일'),
  '{{PACKAGE_NAME}}': folderName,
  '{{APP_URL}}': `https://blackrabbitdeveloper.github.io/${folderName}/`,
};

try {
  await stat(destination);
  throw new Error(`Destination already exists: ${destination}`);
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

await cp(resolve(root, 'templates/app-shell'), destination, { recursive: true });
const vendor = resolve(destination, 'vendor/blackrabbit-ui');
await mkdir(vendor, { recursive: true });
await cp(resolve(root, 'dist/blackrabbit-ui.css'), resolve(vendor, 'blackrabbit-ui.css'));
await cp(resolve(root, 'dist/blackrabbit-ui.js'), resolve(vendor, 'blackrabbit-ui.js'));

async function replaceTemplates(directory) {
  for (const entry of await readdir(directory)) {
    const path = resolve(directory, entry);
    if ((await stat(path)).isDirectory()) await replaceTemplates(path);
    else if (/\.(html|css|js|json|md|mjs)$/.test(entry)) {
      let content = await readFile(path, 'utf8');
      for (const [token, value] of Object.entries(values)) content = content.replaceAll(token, value);
      await writeFile(path, content, 'utf8');
    }
  }
}

await replaceTemplates(destination);
console.log(`Created ${values['{{APP_NAME}}']} at ${destination}`);
console.log('Next: cd into the app, run npm test, then npm run dev');
