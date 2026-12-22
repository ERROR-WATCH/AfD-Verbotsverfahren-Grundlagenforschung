import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const script = path.join(root, 'scripts', 'consolidate-acquisition.mjs');

function writeJsonl(file, rows) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join('\n') + '\n');
}

function fixture() {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'acquisition-consolidation-'));
  const source = path.join(temporary, 'source');
  const repo = path.join(temporary, 'repo');
  const baseline = path.join(temporary, 'baseline.jsonl');
  fs.mkdirSync(path.join(source, 'sequential', 'numeric'), { recursive: true });
  fs.mkdirSync(path.join(source, 'samples'), { recursive: true });
  fs.mkdirSync(repo, { recursive: true });
  const direct = Buffer.from('<title>AfD-Akten: Beweis #100 | Direkt</title>\n');
  const sample = Buffer.from('<title>AfD-Akten: Beweis #200 | Sample</title>\n');
  const missing = Buffer.from('<title>Not Found</title>\n');
  fs.writeFileSync(path.join(source, 'sequential', 'numeric', '100.html'), direct);
  fs.writeFileSync(path.join(source, 'samples', 'proof-200.html'), sample);
  fs.writeFileSync(path.join(source, 'sequential', 'numeric', '300.html'), missing);
  const row = (id, data, status = 200, extra = {}) => ({
    key: `numeric:${id}`, kind: 'numeric_proof', url: `https://afd-verbot.de/beweise/${id}`,
    status, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex'), retrieved_at: '2026-12-20T00:00:00Z',
    handakte: String(id), ...extra,
  });
  writeJsonl(path.join(source, 'sequential', 'manifest.jsonl'), [
    row(100, direct),
    row(200, sample, 200, { recorded_from_existing_file: true, local_path: '/cache/proof-200.html' }),
    row(300, missing, 404),
  ]);
  writeJsonl(baseline, [
    ...[100, 200, 300].map((id) => ({
      finding_id: `FIND-${id}`, handakte: String(id), afd_zurechnung: 'belegtes_akteurs_quellen_finding',
    })),
    { finding_id: 'FIND-without-handakte', afd_zurechnung: 'belegtes_akteurs_quellen_finding' },
  ]);
  return { temporary, source, repo, baseline, direct, sample, missing };
}

function runCli(args) {
  return spawnSync(process.execPath, [script, ...args, '--json'], { encoding: 'utf8' });
}

function treeState(directory) {
  const result = {};
  function walk(current, relative = '') {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      const rel = path.join(relative, entry.name);
      if (entry.isDirectory()) walk(absolute, rel);
      else result[rel] = createHash('sha256').update(fs.readFileSync(absolute)).digest('hex');
    }
  }
  walk(directory);
  return result;
}

test('dry-run plans every required handakte without creating the target', () => {
  const f = fixture();
  try {
    const result = runCli(['--source', f.source, '--baseline', f.baseline, '--repo', f.repo]);
    assert.equal(result.status, 0, result.stderr);
    const summary = JSON.parse(result.stdout);
    assert.equal(summary.required_unique, 3);
    assert.equal(summary.covered_required, 3);
    assert.equal(summary.remaining_required, 0);
    assert.equal(summary.valid_proof_titles, 2);
    assert.equal(summary.http_404, 1);
    assert.equal(summary.sample_only, 1);
    assert.equal(fs.existsSync(path.join(f.repo, 'daten')), false);
  } finally {
    fs.rmSync(f.temporary, { recursive: true, force: true });
  }
});

test('apply copies bytes and is idempotent on a second run', () => {
  const f = fixture();
  try {
    const args = ['--source', f.source, '--baseline', f.baseline, '--repo', f.repo, '--apply'];
    const first = runCli(args);
    assert.equal(first.status, 0, first.stderr);
    const target = path.join(f.repo, 'daten', 'attribution_review_2026-12-20', 'acquisition-2026-12-22');
    assert.deepEqual(fs.readFileSync(path.join(target, 'numeric', '100.html')), f.direct);
    assert.deepEqual(fs.readFileSync(path.join(target, 'numeric', '200.html')), f.sample);
    assert.deepEqual(fs.readFileSync(path.join(target, 'numeric', '300.html')), f.missing);
    const manifest = fs.readFileSync(path.join(target, 'manifest.jsonl'), 'utf8').trim().split('\n').map(JSON.parse);
    assert.equal(manifest.length, 3);
    assert.equal(manifest.find((row) => row.handakte === '200').source_cache, 'samples/proof-200.html');
    assert.equal(manifest.find((row) => row.handakte === '300').review_status, 'http_404_documented');
    assert.match(fs.readFileSync(path.join(target, 'SHA256SUMS.txt'), 'utf8'), /numeric\/100\.html/);
    const before = treeState(target);
    const second = runCli(args);
    assert.equal(second.status, 0, second.stderr);
    assert.deepEqual(treeState(target), before);
  } finally {
    fs.rmSync(f.temporary, { recursive: true, force: true });
  }
});

test('apply refuses incomplete required coverage', () => {
  const f = fixture();
  try {
    fs.rmSync(path.join(f.source, 'samples', 'proof-200.html'));
    const result = runCli(['--source', f.source, '--baseline', f.baseline, '--repo', f.repo, '--apply']);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /fehl|unvollständig|remaining/i);
    assert.equal(fs.existsSync(path.join(f.repo, 'daten')), false);
  } finally {
    fs.rmSync(f.temporary, { recursive: true, force: true });
  }
});

test('apply never overwrites a conflicting existing file', () => {
  const f = fixture();
  try {
    const args = ['--source', f.source, '--baseline', f.baseline, '--repo', f.repo, '--apply'];
    assert.equal(runCli(args).status, 0);
    const target = path.join(f.repo, 'daten', 'attribution_review_2026-12-20', 'acquisition-2026-12-22');
    const existing = path.join(target, 'numeric', '100.html');
    fs.writeFileSync(existing, 'lokale Aenderung');
    const result = runCli(args);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /nicht überschrieben/i);
    assert.equal(fs.readFileSync(existing, 'utf8'), 'lokale Aenderung');
  } finally {
    fs.rmSync(f.temporary, { recursive: true, force: true });
  }
});

test('apply preserves retry evidence and deterministic provenance metadata', () => {
  const f = fixture();
  try {
    const retry = path.join(f.source, 'retry-2026-12-22');
    fs.mkdirSync(retry, { recursive: true });
    fs.writeFileSync(path.join(retry, '300.html'), f.missing);
    writeJsonl(path.join(retry, 'manifest.jsonl'), [{
      handakte: '300', url: 'https://afd-verbot.de/beweise/300', status: 404,
      bytes: f.missing.length, sha256: createHash('sha256').update(f.missing).digest('hex'),
      title: 'Not Found', retrieved_at: '2026-12-22T00:00:00Z',
    }]);
    const args = ['--source', f.source, '--baseline', f.baseline, '--repo', f.repo, '--apply'];
    const result = runCli(args);
    assert.equal(result.status, 0, result.stderr);
    const target = path.join(f.repo, 'daten', 'attribution_review_2026-12-20', 'acquisition-2026-12-22');
    assert.deepEqual(fs.readFileSync(path.join(target, 'retries', '2026-12-22', '300.html')), f.missing);
    assert.equal(fs.readFileSync(path.join(target, 'retry-2026-12-22.jsonl'), 'utf8').trim().split('\n').length, 1);
    const metadata = JSON.parse(fs.readFileSync(path.join(target, 'consolidation-metadata.json'), 'utf8'));
    assert.equal(metadata.baseline_sha256, createHash('sha256').update(fs.readFileSync(f.baseline)).digest('hex'));
    assert.equal(metadata.source_manifest_sha256, createHash('sha256').update(fs.readFileSync(path.join(f.source, 'sequential', 'manifest.jsonl'))).digest('hex'));
    assert.equal(metadata.required_unique, 3);
    assert.deepEqual(metadata.http_404_ids, ['300']);
    const before = treeState(target);
    assert.equal(runCli(args).status, 0);
    assert.deepEqual(treeState(target), before);
  } finally {
    fs.rmSync(f.temporary, { recursive: true, force: true });
  }
});
