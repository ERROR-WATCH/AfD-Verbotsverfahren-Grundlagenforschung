import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const pages = ['index.html', 'dashboard/statistik.html', 'dokumente/index.html'];

test('Theme-Generator meldet keinen Drift', () => {
  const output = execFileSync(process.execPath, ['scripts/build-theme-css.mjs', '--check'], { cwd: root, encoding: 'utf8' });
  assert.match(output, /Theme-CSS aktuell/);
});

test('Alle öffentlichen Einstiege laden das gemeinsame Theme-Paket und einen Toggle', () => {
  for (const page of pages) {
    const html = read(page);
    const prefix = page === 'index.html' ? './' : '../';
    assert.ok(html.includes(`<script src="${prefix}assets/js/theme.js"></script>`), page);
    assert.ok(html.includes(`href="${prefix}assets/css/theme.css"`), page);
    assert.ok(html.includes('data-theme-toggle'), page);
    assert.ok(html.includes('aria-pressed="false"'), page);
  }
  assert.match(read('index.html'), /darkMode:\s*'class'/);
  assert.match(read('dashboard/statistik.html'), /<a href="\.\.\/index\.html#tab-statistik">/);
});

test('Controller persistiert explizit, respektiert den Systemstandard und aktualisiert ARIA', () => {
  const js = read('assets/js/theme.js');
  assert.ok(js.includes("const storageKey = 'afd-portal-theme'"));
  assert.ok(js.includes("window.matchMedia('(prefers-color-scheme: dark)')"));
  assert.ok(js.includes('window.localStorage.setItem(storageKey, normalized)'));
  assert.ok(js.includes("root.classList.toggle('dark', normalized === 'dark')"));
  assert.ok(js.includes("button.setAttribute('aria-pressed', String(dark))"));
  assert.ok(js.includes("system.addEventListener('change'"));
  assert.ok(js.includes('window.ThemeController'));
});

test('Dark-Regeln decken statische und dynamisch erzeugte Karten ab', () => {
  const css = read('assets/css/theme.css');
  for (const token of ['bg-white', 'bg-slate-50', 'bg-blue-50/50', 'text-brand-dark', 'text-slate-600', 'border-slate-100']) {
    assert.ok(css.includes(`html.dark [class~="${token}"]`), token);
  }
  assert.ok(css.includes('html.dark .theme-document-body'));
  assert.ok(css.includes('html.dark input'));
  assert.ok(css.includes('.theme-toggle:focus-visible'));
  assert.ok(!css.includes('!important'));
});
