import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageDir = path.join(root, 'releases/source-master-2026.12.20');
const receipt = JSON.parse(fs.readFileSync(path.join(root, 'daten/release_publication_2026_12_22.json'), 'utf8'));
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

test('Publikationsnachweis und lokale Release-Assets sind hash-identisch', () => {
  assert.equal(receipt.tag, 'source-master-2026.12.20');
  assert.equal(receipt.release_id, 493737950);
  assert.equal(receipt.draft, false);
  assert.equal(receipt.prerelease, false);
  assert.equal(receipt.assets.length, 5);
  assert.deepEqual(receipt.assets.map(asset => asset.name).sort(), ['CITATION.cff', 'SHA256SUMS.txt', 'release_manifest.json', 'schema-validation.json', 'source_master.jsonl']);
  for (const asset of receipt.assets) {
    const file = path.join(packageDir, asset.name);
    assert.equal(fs.statSync(file).size, asset.bytes, asset.name);
    assert.equal(sha256(file), asset.sha256, asset.name);
    assert.equal(asset.download_byte_identical, true, asset.name);
    assert.ok(asset.browser_download_url.endsWith(`/${asset.name}`), asset.name);
  }
  assert.equal(receipt.source_master_sha256, 'd89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c');
  assert.equal(sha256(path.join(root, 'daten/source_master.jsonl')), receipt.source_master_sha256);
  assert.ok(fs.readFileSync(path.join(root, 'daten/source_master.jsonl')).equals(fs.readFileSync(path.join(packageDir, 'source_master.jsonl'))));
  assert.ok(fs.readFileSync(path.join(root, 'daten/release_manifest.json')).equals(fs.readFileSync(path.join(packageDir, 'release_manifest.json'))));
});

test('Lokale Release-SHA256SUMS bleiben vollständig und unverändert gültig', () => {
  const lines = fs.readFileSync(path.join(packageDir, 'SHA256SUMS.txt'), 'utf8').trimEnd().split('\n');
  assert.equal(lines.length, 4);
  const listed = new Set();
  for (const line of lines) {
    const match = /^([0-9a-f]{64})  (.+)$/.exec(line);
    assert.ok(match, line);
    assert.equal(sha256(path.join(packageDir, match[2])), match[1], match[2]);
    listed.add(match[2]);
  }
  assert.deepEqual([...listed].sort(), ['CITATION.cff', 'release_manifest.json', 'schema-validation.json', 'source_master.jsonl']);
});
