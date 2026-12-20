#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'daten/release_manifest.json'), 'utf8'));
const release = manifest.release;
const dataset = manifest.dataset;
const out = path.join(root, 'releases', release.id);
const source = path.join(root, dataset.path);
const data = fs.readFileSync(source);
const lines = data.toString('utf8').split('\n');
if (lines.at(-1) === '') lines.pop();
const sha256 = crypto.createHash('sha256').update(data).digest('hex');

if (lines.length !== dataset.records || data.length !== dataset.bytes || sha256 !== dataset.sha256) {
  throw new Error('source_master weicht vom Release-Manifest ab; Release gestoppt');
}
for (const line of lines) JSON.parse(line);
fs.mkdirSync(out, { recursive: true });
const datasetOut = path.join(out, 'source_master.jsonl');
fs.writeFileSync(datasetOut, data);
for (const relative of ['daten/release_manifest.json', 'CITATION.cff', 'reports/schema-validation.json']) {
  fs.copyFileSync(path.join(root, relative), path.join(out, path.basename(relative)));
}
const files = ['source_master.jsonl', 'release_manifest.json', 'CITATION.cff', 'schema-validation.json'];
const sums = files.map(name => {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(out, name))).digest('hex');
  return `${hash}  ${name}`;
});
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), `${sums.join('\n')}\n`);
console.log(`${release.id}: ${lines.length} Datensaetze, ${data.length} Bytes, SHA-256 ${sha256}`);
console.log(`Paket: ${path.relative(root, out)}`);
