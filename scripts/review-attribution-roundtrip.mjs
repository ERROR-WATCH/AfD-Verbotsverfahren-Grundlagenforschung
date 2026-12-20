#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import {
  ATTRIBUTION_BASELINE_COMMIT,
  ATTRIBUTION_BASELINE_SHA256,
  restoreAttributionRows,
} from './attribution-roundtrip-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reviewDir = path.join(root, 'daten', 'attribution_review_2026-12-20');
const apply = process.argv.includes('--apply');
const baselinePath = process.env.ATTRIBUTION_BASELINE;

function parseJsonl(text) {
  return text.split('\n').filter(Boolean).map(line => JSON.parse(line));
}

let baselineText;
let baselineLabel;
if (baselinePath) {
  baselineText = fs.readFileSync(path.resolve(baselinePath), 'utf8');
  baselineLabel = path.resolve(baselinePath);
} else {
  baselineText = execFileSync('git', ['show', `${ATTRIBUTION_BASELINE_COMMIT}:daten/findings_art21.jsonl`], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
  baselineLabel = `${ATTRIBUTION_BASELINE_COMMIT}:daten/findings_art21.jsonl`;
}
const baselineHash = crypto.createHash('sha256').update(baselineText).digest('hex');
if (baselineHash !== ATTRIBUTION_BASELINE_SHA256) {
  throw new Error(`Baseline-Hash abweichend: ${baselineHash} statt ${ATTRIBUTION_BASELINE_SHA256}. Runde Trip mit unveraendertem Ausgangsstand 546f7ca abgebrochen.`);
}

const currentText = fs.readFileSync(path.join(root, 'daten/findings_art21.jsonl'), 'utf8');
const report = {
  baseline: baselineLabel,
  baseline_commit: ATTRIBUTION_BASELINE_COMMIT,
  baseline_sha256: baselineHash,
  ...restoreAttributionRows({
    baseline: parseJsonl(baselineText),
    current: parseJsonl(currentText),
    reviewDir,
  }),
  note: 'Feste Baseline 546f7ca mit SHA-256-Prüfung. Dokumentierte Migrations-/Review-Felder werden nur nach Abgleich mit ihren Originalnachweisen zurückgesetzt; Manipulations-Negativtests stehen in tests/attribution-review.test.mjs.',
};
console.log(JSON.stringify(report, null, 2));
if (apply) fs.writeFileSync(path.join(reviewDir, 'roundtrip-report.json'), `${JSON.stringify(report, null, 2)}\n`);
if (report.mismatched_rows) process.exit(1);
