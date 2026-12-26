import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reviewDir = path.join(root, 'daten/attribution_review_2026-12-20');
const packageDir = path.join(reviewDir, 'review-v2-2026-12-22');
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

test('BfV-v2-Index ist an unabhaengig gelesenen Fußzeilen festgemacht', () => {
  const index = readJson(path.join(packageDir, 'bfv-page-index-v2.json'));
  const expected = {
    30: ['geheimgutachten/Geheimgutachten_Teil A_pages_1_to_100.pdf', 39],
    69: ['geheimgutachten/Geheimgutachten_Teil A_pages_1_to_100.pdf', 78],
    135: ['geheimgutachten/Geheimgutachten_Teil A_pages_101_to_200.pdf', 44],
    682: ['geheimgutachten/Geheimgutachten_Teil B_pages_101_to_200.pdf', 83],
    1108: ['geheimgutachten/Geheimgutachten_Teil B_pages_601_to_609.pdf', 9],
  };
  for (const [page, [pdf, pdfPage]] of Object.entries(expected)) {
    assert.equal(index[page].source_pdf, pdf, page);
    assert.equal(index[page].source_pdf_page, pdfPage, page);
  }
});

test('Alle 533 OCR-Arbeitstexte sind hash-verifiziert und ihren Original-PDFs zugeordnet', () => {
  const lines = ['bfv-ocr-manifest.jsonl', 'bfv-preceding-ocr-manifest.jsonl']
    .flatMap(name => fs.readFileSync(path.join(packageDir, name), 'utf8').trimEnd().split('\n'));
  assert.equal(lines.length, 533);
  const pages = new Set();
  for (const line of lines) {
    const row = JSON.parse(line);
    assert.ok(!pages.has(row.printed_page), `Doppelseite ${row.printed_page}`);
    pages.add(row.printed_page);
    const text = path.join(root, row.text_path);
    const pdf = path.join(root, row.source_pdf);
    assert.ok(fs.existsSync(text), row.text_path);
    assert.ok(fs.existsSync(pdf), row.source_pdf);
    assert.equal(sha256(text), row.text_sha256, row.text_path);
    assert.ok(row.source_pdf_page > 0);
    assert.ok(row.text_chars > 100);
  }
});

test('Fallakten sind vollstaendig, repo-relativ und ohne /tmp-Abhaengigkeit', () => {
  const files = fs.readdirSync(path.join(packageDir, 'cases')).filter(name => name.endsWith('.json'));
  assert.equal(files.length, 2728);
  const resolutionPath = path.join(reviewDir, 'attribution-resolutions-2026-12-22.json');
  let expectedIds;
  if (fs.existsSync(resolutionPath)) {
    expectedIds = new Set(Object.keys(readJson(resolutionPath).resolutions));
  } else {
    const findings = fs.readFileSync(path.join(root, 'daten/findings_art21.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
    expectedIds = new Set(findings.filter(row => row.afd_zurechnung === null || row.afd_zurechnung === undefined || row.afd_zurechnung_detail?.mapping_status === 'unresolved').map(row => row.finding_id));
  }
  assert.deepEqual(new Set(files.map(name => name.slice(0, -5))), expectedIds);
  for (const name of files) {
    const file = path.join(packageDir, 'cases', name);
    const raw = fs.readFileSync(file, 'utf8');
    assert.ok(!raw.includes('/tmp/'), `${name}: absoluter /tmp-Pfad`);
    const item = JSON.parse(raw);
    assert.equal(item.finding_id, name.slice(0, -5));
    assert.equal(item.evidence_index_version, 'v2-footer-verified-2026-12-22');
    for (const evidence of item.primary_evidence || []) {
      for (const field of ['text_path', 'html_path', 'source_pdf']) {
        if (evidence[field]) assert.ok(fs.existsSync(path.join(root, evidence[field])), `${name}: ${evidence[field]}`);
      }
      if (evidence.text_path) assert.equal(sha256(path.join(root, evidence.text_path)), evidence.text_sha256, `${name}: Text-Hash`);
      if (evidence.html_path) assert.equal(sha256(path.join(root, evidence.html_path)), evidence.html_sha256, `${name}: HTML-Hash`);
    }
  }
});

test('Amtlicher VG-Volltext und Inventareintrag sind hash-identisch', () => {
  const relative = 'sources/web/vg-koeln-13-k-326-21-20220308/vg-koeln-13-k-326-21-20220308.html';
  const expected = 'f24dac5e1d31c53d8847f553cb97e7ea92894e8ae90c6953ed58b3dcf5fa4f2a';
  assert.equal(sha256(path.join(root, relative)), expected);
  const inventory = fs.readFileSync(path.join(root, 'daten/source_inventory.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
  const rows = inventory.filter(row => row.source_id === 'SRC-VG-KOELN-13-K-326-21-20220308-20261222');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].repo_path, relative);
  assert.equal(rows[0].sha256, expected);
  assert.equal(rows[0].original_url, 'https://nrwe.justiz.nrw.de/ovgs/vg_koeln/j2022/13_K_326_21_Urteil_20220308.html');
});

test('cases4 enthaelt 179 Vorseiten-Evidenzen und zwei hash-verifizierte GFF-Seiten', () => {
  const files = fs.readdirSync(path.join(packageDir, 'cases')).filter(name => name.endsWith('.json'));
  let precedingCases = 0;
  let precedingDeclared = 0;
  let precedingContexts = 0;
  const gff = [];
  for (const name of files) {
    const item = readJson(path.join(packageDir, 'cases', name));
    if (item.preceding_pages_added > 0) precedingCases += 1;
    precedingDeclared += item.preceding_pages_added || 0;
    for (const evidence of item.primary_evidence || []) {
      if (evidence.context_role === 'preceding_page') precedingContexts += 1;
      if (evidence.source_type === 'gff_original_pdf_direct_ocr') gff.push(evidence);
    }
  }
  assert.equal(precedingCases, 178);
  assert.equal(precedingDeclared, 179);
  assert.equal(precedingContexts, 179);
  assert.equal(gff.length, 2);
  const manifest = fs.readFileSync(path.join(packageDir, 'gff-ocr/manifest.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
  assert.equal(manifest.length, 2);
  for (const row of manifest) {
    assert.equal(sha256(path.join(root, row.text_path)), row.text_sha256);
    assert.equal(sha256(path.join(root, row.source_pdf)), row.source_pdf_sha256);
    assert.ok(gff.some(evidence => evidence.printed_page === row.printed_page && evidence.text_path === row.text_path));
  }
});

test('Finale Resolution, Fallakten, Haupt-Overlay und produktive Findings sind synchron', () => {
  const resolutionRelative = 'daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-22.json';
  const document = readJson(path.join(root, resolutionRelative));
  const resolutions = document.resolutions;
  assert.equal(Object.keys(resolutions).length, 2728);
  const overlay = readJson(path.join(reviewDir, 'findings-overlay.json'));
  assert.equal(Object.keys(overlay).length, 2736);
  const findings = fs.readFileSync(path.join(root, 'daten/findings_art21.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
  const productive = new Map(findings.map(row => [row.finding_id, row]));
  const procurementRelative = 'daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-23.json';
  const procurementDoc = readJson(path.join(root, procurementRelative));
  assert.equal(procurementDoc.supersedes, resolutionRelative);
  const superseded = procurementDoc.resolutions;
  const codes = { direkt: 0, unklar: 0 };
  for (const [findingId, resolution] of Object.entries(resolutions)) {
    for (const evidencePath of resolution.evidence_paths) {
      assert.ok(!path.isAbsolute(evidencePath), `${findingId}: absoluter Evidenzpfad`);
      assert.ok(!evidencePath.includes('/tmp/'), `${findingId}: temporärer Evidenzpfad`);
      assert.ok(fs.existsSync(path.join(root, evidencePath)), `${findingId}: ${evidencePath}`);
    }
    const caseFile = path.join(packageDir, 'cases', `${findingId}.json`);
    const item = readJson(caseFile);
    assert.equal(item.overlay.attribution_review_status, `reviewed_${resolution.code}`, findingId);
    assert.equal(item.overlay.attribution_resolution_path, resolutionRelative, findingId);
    assert.equal(typeof item.overlay.prior_attribution_review_status, 'string', findingId);
    const activeResolution = superseded[findingId] || resolution;
    assert.equal(overlay[findingId].attribution_review_status, `reviewed_${activeResolution.code}`, findingId);
    assert.equal(typeof overlay[findingId].prior_attribution_review_status, 'string', findingId);
    const row = productive.get(findingId);
    assert.equal(row.afd_zurechnung, activeResolution.code, findingId);
    assert.equal(row.afd_zurechnung_detail.mapping_status, 'reviewed', findingId);
    assert.equal(row.afd_zurechnung_detail.reason, activeResolution.reason, findingId);
    assert.equal(row.afd_zurechnung_detail.review.needs_procurement, activeResolution.needs_procurement, findingId);
    if (superseded[findingId]) {
      assert.ok(Array.isArray(row.afd_zurechnung_detail.review_history) && row.afd_zurechnung_detail.review_history.length >= 1, findingId);
      const prev = row.afd_zurechnung_detail.review_history.at(-1);
      assert.equal(prev.code, resolution.code, findingId);
      assert.equal(prev.reason, resolution.reason, findingId);
      assert.equal(prev.review.needs_procurement, resolution.needs_procurement, findingId);
    }
    codes[resolution.code] += 1;
  }
  assert.deepEqual(codes, { direkt: 250, unklar: 2478 });
  const remaining = findings.filter(row => row.afd_zurechnung === null || row.afd_zurechnung === undefined || row.afd_zurechnung_detail?.mapping_status === 'unresolved');
  assert.equal(remaining.length, 0);
  const results = fs.readFileSync(path.join(packageDir, 'results-final-all.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
  assert.equal(results.length, 2728);
  assert.deepEqual(results.map(row => row.finding_id), Object.keys(resolutions));
});

test('source_master bleibt auf dem zitierbaren Release-Hash unveraendert', () => {
  assert.equal(sha256(path.join(root, 'daten/source_master.jsonl')), 'd89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c');
});

test('RohErgebnisse und Inputs sind vollstaendig und der Validation-Report ist gruen', () => {
  const resultFiles = fs.readdirSync(path.join(packageDir, 'results')).filter(name => name.endsWith('.jsonl'));
  const inputFiles = fs.readdirSync(path.join(packageDir, 'inputs')).filter(name => name.endsWith('.json'));
  assert.equal(resultFiles.length, 129);
  assert.equal(inputFiles.length, 129);
  const report = readJson(path.join(packageDir, 'validation-report.json'));
  assert.equal(report.raw_input_validation.status, 'pass');
  assert.deepEqual(report.raw_input_validation.counts, { first: 2728, preceding: 114, verification: 296 });
  assert.deepEqual(report.raw_input_validation.order_errors, []);
  assert.deepEqual(report.raw_input_validation.formal_gate_errors, []);
  assert.equal(report.migration.remaining_afd_zurechnung_unresolved, 0);
  assert.equal(report.roundtrip.exact_restored_rows, 3868);
});

test('SHA256SUMS deckt das komplette Review-Paket ab und lesen sich hash-gleich', () => {
  const checksumPath = path.join(packageDir, 'SHA256SUMS.txt');
  const lines = fs.readFileSync(checksumPath, 'utf8').trimEnd().split('\n');
  const listed = new Set();
  for (const line of lines) {
    const match = /^([0-9a-f]{64})  (.+)$/.exec(line);
    assert.ok(match, line);
    const [, expected, relative] = match;
    assert.ok(!path.isAbsolute(relative) && !relative.includes('..'), relative);
    const file = path.join(packageDir, relative);
    assert.ok(fs.existsSync(file), relative);
    assert.equal(sha256(file), expected, relative);
    listed.add(relative);
  }
  const actual = [];
  const walk = directory => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (file !== checksumPath) actual.push(path.relative(packageDir, file).split(path.sep).join('/'));
    }
  };
  walk(packageDir);
  assert.deepEqual([...listed].sort(), actual.sort());
});
