import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('tokens define both light and dark themes', async () => {
  const css = await readFile(new URL('../src/tokens.css', import.meta.url), 'utf8');
  assert.match(css, /--br-accent:/);
  assert.match(css, /\[data-theme="dark"\]/);
});

test('runtime exposes theme and navigation hooks', async () => {
  const js = await readFile(new URL('../src/blackrabbit-ui.js', import.meta.url), 'utf8');
  assert.match(js, /utils-theme/);
  assert.match(js, /br-global-nav/);
  assert.match(js, /window\.BlackRabbitUI/);
});

test('starter template consumes versioned dist assets', async () => {
  const html = await readFile(new URL('../templates/app-shell/index.html', import.meta.url), 'utf8');
  assert.match(html, /blackrabbit-ui\.css/);
  assert.match(html, /blackrabbit-ui\.js/);
  assert.match(html, /data-br-home/);
  assert.match(html, /progress-panel/);
  assert.match(html, /error-panel/);
});

test('starter includes pure core logic and runnable project metadata', async () => {
  const core = await readFile(new URL('../templates/app-shell/js/core.js', import.meta.url), 'utf8');
  const packageJson = JSON.parse(await readFile(new URL('../templates/app-shell/package.json', import.meta.url), 'utf8'));
  assert.match(core, /validateFile/);
  assert.equal(packageJson.scripts.test, 'node --test');
  assert.equal(packageJson.scripts.dev, 'node serve.mjs');
});

test('board template separates storage and query contracts', async () => {
  const store = await readFile(new URL('../templates/board-shell/js/store.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../templates/board-shell/index.html', import.meta.url), 'utf8');
  assert.match(store, /createStore/);
  assert.match(store, /queryPosts/);
  assert.match(html, /editor-dialog/);
  assert.match(html, /delete-dialog/);
});

test('dashboard template exposes data aggregation contracts', async () => {
  const data = await readFile(new URL('../templates/dashboard-shell/js/data.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../templates/dashboard-shell/index.html', import.meta.url), 'utf8');
  assert.match(data, /summarize/);
  assert.match(data, /filterEvents/);
  assert.match(html, /metrics/);
  assert.match(html, /event-rows/);
});

test('showcase links every runnable template demo', async () => {
  const html = await readFile(new URL('../showcase/index.html', import.meta.url), 'utf8');
  assert.match(html, /templates\/utility\//);
  assert.match(html, /templates\/board\//);
  assert.match(html, /templates\/dashboard\//);
});
