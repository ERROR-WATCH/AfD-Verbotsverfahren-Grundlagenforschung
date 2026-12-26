import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function repoBytes(relative) {
  const absolute = path.join(root, relative);
  if (fs.existsSync(absolute)) return fs.readFileSync(absolute);
  return execFileSync('git', ['show', `HEAD:${relative}`], { cwd: root, maxBuffer: 32 * 1024 * 1024 });
}

test('Procurement-Konsolidierung 2026-12-23 validiert vollstaendig und nur mit unabhaengigen Accepts', () => {
  const output = execFileSync(process.execPath, ['scripts/validate-procurement-2026-12-23.mjs'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
  const report = JSON.parse(output);
  assert.equal(report.status, 'ok');
  assert.equal(report.batches, 82);
  assert.equal(report.findings, 2478);
  const positive = Object.entries(report.codes).filter(([code]) => code !== 'unklar').reduce((sum, [, count]) => sum + count, 0);
  assert.equal(positive, report.verdicts.accept);
  assert.equal(report.codes.unklar, 2478 - report.verdicts.accept);
  assert.equal(report.verdicts.accept + report.verdicts.reject + report.verdicts.not_candidate + report.verdicts.not_required_no_candidate, 2478);
  assert.ok(report.evidence_files > 0);
  assert.match(report.resolution_sha256, /^[0-9a-f]{64}$/);
});

test('source_master.jsonl und die vorherige Resolution bleiben unveraendert', () => {
  const masterRelative = 'daten/source_master.jsonl';
  const master = repoBytes(masterRelative);
  assert.equal(master.length, 6721100);
  assert.equal(master.toString('utf8').trimEnd().split('\n').length, 11188);
  assert.equal(crypto.createHash('sha256').update(master).digest('hex'), 'd89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c');
  const oldRelative = 'daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-22.json';
  const head = execFileSync('git', ['show', `HEAD:${oldRelative}`], { cwd: root, maxBuffer: 16 * 1024 * 1024 });
  assert.ok(repoBytes(oldRelative).equals(head));
});
