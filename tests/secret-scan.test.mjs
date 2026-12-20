import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scanner = path.join(root, 'scripts/scan-secrets.mjs');
const archiveRelative = 'sources/web/afd-leak-imgart-verfassungsrichter-20261105/br24-imgart-verfassungsrichter-afd-leak.html';
const archive = fs.readFileSync(path.join(root, archiveRelative));
const allowedValue = archive.toString('utf8').match(/AIza[0-9A-Za-z_-]{30,}/)[0];

function runScan(files) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'secret-scan-test-'));
  try {
    execFileSync('git', ['init', '-q'], { cwd: directory });
    fs.mkdirSync(path.join(directory, 'scripts'), { recursive: true });
    fs.copyFileSync(scanner, path.join(directory, 'scripts/scan-secrets.mjs'));
    fs.copyFileSync(path.join(root, 'scripts/secret-scan-allowlist.json'), path.join(directory, 'scripts/secret-scan-allowlist.json'));
    for (const [relative, content] of Object.entries(files)) {
      const target = path.join(directory, relative);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content);
    }
    execFileSync('git', ['add', '.'], { cwd: directory });
    return execFileSync(process.execPath, [path.join(directory, 'scripts/scan-secrets.mjs')], { cwd: directory, encoding: 'utf8', stdio: 'pipe' });
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

test('unveraendertes BR-Archiv wird nur als dokumentierte Ausnahme akzeptiert', () => {
  const output = runScan({ [archiveRelative]: archive });
  assert.match(output, /0 nicht freigegebene Treffer/);
  assert.match(output, /Reviewte Archiv-Ausnahme/);
});

test('anderer Google-Schlüssel in derselben Archivdatei schlaegt fehl', () => {
  const different = 'AIza' + 'X'.repeat(35);
  assert.notEqual(different, allowedValue);
  const changed = Buffer.concat([archive, Buffer.from(`\n${different}\n`)]);
  assert.throws(() => runScan({ [archiveRelative]: changed }), /Secret scan failed/);
});

test('freigegebener Wert in einer anderen Datei schlaegt fehl', () => {
  assert.throws(() => runScan({ 'sources/web/anderes-archiv.html': allowedValue }), /Secret scan failed/);
});

test('veraenderte Kontextzahl desselben Werts schlaegt fehl', () => {
  const changed = Buffer.concat([archive, Buffer.from(`\n${allowedValue}\n`)]);
  assert.throws(() => runScan({ [archiveRelative]: changed }), /Secret scan failed/);
});

test('andere Secret-Klasse wird nicht durch die Maps-Ausnahme abgedeckt', () => {
  const fakeGithub = 'ghp_' + 'A'.repeat(36);
  assert.throws(() => runScan({ 'scripts/beispiel.js': fakeGithub }), /Secret scan failed/);
});
