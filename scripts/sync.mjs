import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const workspace = resolve(root, '..');
const requested = process.argv.slice(2);
const apps = requested.length ? requested : [
  'convert-to-image',
  'mdviewer',
  'pdfeditor',
  'removebg',
  'video-to-gif',
  'yt-grabber',
];

for (const app of apps) {
  const destination = resolve(workspace, app, 'vendor/blackrabbit-ui');
  await mkdir(destination, { recursive: true });
  await copyFile(resolve(root, 'dist/blackrabbit-ui.css'), resolve(destination, 'blackrabbit-ui.css'));
  await copyFile(resolve(root, 'dist/blackrabbit-ui.js'), resolve(destination, 'blackrabbit-ui.js'));
  console.log(`Synced ${app}/vendor/blackrabbit-ui`);
}
