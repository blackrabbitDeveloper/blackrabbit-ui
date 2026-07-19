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
});
