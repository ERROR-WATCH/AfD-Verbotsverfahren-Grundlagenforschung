import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { ATTRIBUTION_BASELINE_COMMIT, ATTRIBUTION_BASELINE_SHA256, restoreAttributionRows } from '../scripts/attribution-roundtrip-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reviewDir = path.join(root, 'daten', 'attribution_review_2026-12-20');
const readJson = relative => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const findings = fs.readFileSync(path.join(root, 'daten/findings_art21.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
const byId = new Map(findings.map(row => [row.finding_id, row]));
const overlay = readJson('daten/attribution_review_2026-12-20/findings-overlay.json');
const outcomes = readJson('daten/attribution_review_2026-12-20/four-attribution-outcomes-2026-12-20.json');

const expected = {
  'FIND-4105a92e37': ['direkt', 'verified_direct', '2023-10-15'],
  'FIND-8d7fb3b52e': ['direkt', 'verified_direct', '2025-01'],
  'FIND-70b5a187e2': ['direkt', 'verified_direct', '2020-10-17'],
  'FIND-7f6f21fa06': ['direkt', 'verified_direct', '2018'],
  'FIND-c78e26daeb': ['unklar', 'unresolved_source_conflict', null],
  'FIND-227755f27f': ['unklar', 'unresolved_source_conflict', null],
  'FIND-040d6fc32b': ['direkt', 'verified_direct', '2021-02-03'],
  'FIND-d80b336a64': ['direkt', 'verified_direct', '2021-02-03'],
};

test('acht manuell gepruefte Faelle haben produktive und Overlay-status synchron', () => {
  for (const [findingId, [code, status, date]] of Object.entries(expected)) {
    const row = byId.get(findingId);
    assert.ok(row, findingId);
    assert.equal(row.afd_zurechnung, code, findingId);
    assert.equal(row.attribution_review?.status, status, findingId);
    assert.equal(row.zeitraum, date, findingId);
    assert.equal(overlay[findingId]?.attribution_review_status, status, findingId);
    assert.ok(row.attribution_review.counter_context || row.attribution_review.correction, `${findingId}: Gegenkontext/Korrektur fehlt`);
    assert.equal(row.afd_zurechnung_detail.mapping_status, 'reviewed_alias', findingId);
    assert.equal(typeof row.afd_zurechnung_detail.original, 'string', `${findingId}: Originalwert fehlt`);
  }
});

test('vier nachrecherchierte Handakten sind hash-verifiziert und Kategorieplatzhalter beseitigt', () => {
  const recovered = readJson('daten/attribution_review_2026-12-20/four-recovered-handakten-2026-12-20.json');
  assert.equal(Object.keys(recovered.cases).length, 4);
  for (const [findingId, item] of Object.entries(recovered.cases)) {
    const file = path.join(root, item.handakte_path);
    assert.ok(fs.existsSync(file), item.handakte_path);
    const hash = execFileSync('sha256sum', [file], { encoding: 'utf8' }).split(' ')[0];
    assert.equal(hash, item.handakte_sha256, findingId);
    assert.equal(item.proof_text_match, true, findingId);
    assert.equal(item.category_match, true, findingId);
    assert.equal(item.catalog_listing_status, 'not_found_in_563_page_catalog_snapshot_2026-12-20');
    assert.notEqual(byId.get(findingId).relevanzbegruendung, 'Aus dem Quote-Korpus extrahierter Einzelfund.');
    assert.equal(byId.get(findingId).relevanzbegruendung_review.original, 'Aus dem Quote-Korpus extrahierter Einzelfund.');
  }
});

test('fuenf neue Webquellen sind im Inventar eindeutig registriert', () => {
  const inventory = fs.readFileSync(path.join(root, 'daten/source_inventory.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
  const sourceIds = [
    'SRC-AFD-VERBOT-WEB-HANDAKTE-18426-20261220',
    'SRC-AFD-VERBOT-WEB-HANDAKTE-84665-20261220',
    'SRC-AFD-VERBOT-WEB-HANDAKTE-86632-20261220',
    'SRC-QUEER_DE_ARPPE_VERLAESST_AFD_20170831_20261220',
    'SRC-QUEER_DE_ARPPE_VERURTEILUNG_20180515_20261220',
  ];
  for (const sourceId of sourceIds) {
    const matches = inventory.filter(row => row.source_id === sourceId);
    assert.equal(matches.length, 1, sourceId);
    assert.equal(matches[0].source_exists, true);
    assert.ok(fs.existsSync(path.join(root, matches[0].repo_path)));
  }
});

test('Handakten-Ordner: alle 203 Hash-Eintraege stimmen und Altbestand bleibt unveraendert', () => {
  const directory = path.join(root, 'sources/web/afd-verbot');
  const lines = fs.readFileSync(path.join(directory, 'SHA256SUMS.txt'), 'utf8').trimEnd().split('\n');
  assert.equal(lines.length, 203);
  const head = execFileSync('git', ['show', `${ATTRIBUTION_BASELINE_COMMIT}:sources/web/afd-verbot/SHA256SUMS.txt`], { cwd: root, encoding: 'utf8' }).trimEnd().split('\n');
  assert.deepEqual(lines.slice(0, head.length), head);
  for (const line of lines) {
    const [expected, name] = line.split(/\s+(.+)/);
    const file = path.join(directory, name);
    assert.ok(fs.existsSync(file), name);
    const actual = execFileSync('sha256sum', [file], { encoding: 'utf8' }).split(' ')[0];
    assert.equal(actual, expected, name);
  }
});

test('Roundtrip restauriert alle 3868 Ausgangszeilen gegen feste Baseline 546f7ca', () => {
  const output = execFileSync(process.execPath, ['scripts/review-attribution-roundtrip.mjs'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
  const report = JSON.parse(output);
  assert.equal(report.baseline_commit, ATTRIBUTION_BASELINE_COMMIT);
  assert.equal(report.baseline_sha256, ATTRIBUTION_BASELINE_SHA256);
  assert.equal(report.rows, findings.length);
  assert.equal(report.exact_restored_rows, findings.length);
  assert.equal(report.mismatched_rows, 0);
  assert.deepEqual(report.mismatched_ids, []);
  assert.equal(report.manual_review_ids.length, 8);
});

test('Roundtrip-Negativfaelle erkennen manipulierte Werte und Review-Metadaten', () => {
  const baseline = execFileSync('git', ['show', `${ATTRIBUTION_BASELINE_COMMIT}:daten/findings_art21.jsonl`], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  }).trimEnd().split('\n').map(line => JSON.parse(line));
  const mutations = [
    ['FIND-701c9f0eb7', row => { row.relevanzbegruendung = 'manipuliert'; }],
    ['FIND-701c9f0eb7', row => { row.relevanzbegruendung_review.proof_text_match = false; }],
    ['FIND-f6d7729d20', row => { row.afd_zurechnung = row.afd_zurechnung === 'direkt' ? 'indirekt' : 'direkt'; }],
    ['FIND-70b5a187e2', row => { row.akteur = 'Manipulierte Person'; }],
    ['FIND-70b5a187e2', row => { row.zeitraum = '1999-01-01'; }],
    ['FIND-70b5a187e2', row => { row.attribution_review.status = 'unresolved_source_conflict'; }],
    ['FIND-040d6fc32b', row => { row.originaltext = 'manipuliertes Zitat'; }],
  ];
  for (const [findingId, mutate] of mutations) {
    const current = findings.map(row => JSON.parse(JSON.stringify(row)));
    mutate(current.find(row => row.finding_id === findingId));
    const report = restoreAttributionRows({ baseline, current, reviewDir });
    assert.ok(report.mismatched_ids.includes(findingId), `${findingId}: Mutation wurde nicht erkannt`);
  }
});

test('Roundtrip-Negativfall erkennt manipulierte Review-Historie', () => {
  const target = findings.find(row => row.afd_zurechnung_detail?.review_history?.length);
  assert.ok(target, 'Mindestens ein historisierter Review-Fall wird erwartet');
  const baseline = execFileSync('git', ['show', `${ATTRIBUTION_BASELINE_COMMIT}:daten/findings_art21.jsonl`], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  }).trimEnd().split('\n').map(line => JSON.parse(line));
  const current = findings.map(row => JSON.parse(JSON.stringify(row)));
  const row = current.find(item => item.finding_id === target.finding_id);
  row.afd_zurechnung_detail.review_history[0].reason = 'Manipulierte Historie';
  const report = restoreAttributionRows({ baseline, current, reviewDir });
  assert.ok(report.mismatched_ids.includes(target.finding_id));
});

test('Roundtrip bricht bei falscher Baseline mit Hash-Fehler ab', () => {
  const temporary = fs.mkdtempSync(path.join(root, '.git', 'wrong-baseline-'));
  const file = path.join(temporary, 'findings.jsonl');
  fs.writeFileSync(file, `${JSON.stringify({ finding_id: 'FIND-WRONG' })}\n`);
  try {
    const result = spawnSync(process.execPath, ['scripts/review-attribution-roundtrip.mjs'], {
      cwd: root,
      env: { ...process.env, ATTRIBUTION_BASELINE: file },
      encoding: 'utf8',
    });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Baseline-Hash abweichend/);
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});

test('Versionierter Katalog: 563 Seiten, 5629 Zeilen, 5624 IDs und fuenf Doppelzeilen', () => {
  const directory = path.join(root, 'daten/attribution_review_2026-12-20/catalog-2026-12-20');
  const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
  assert.equal(manifest.pages, 563);
  assert.equal(manifest.records.length, 563);
  const ids = [];
  let rows = 0;
  for (const record of manifest.records) {
    const file = path.join(root, record.path);
    const data = fs.readFileSync(file);
    assert.equal(data.length, record.bytes, record.path);
    assert.equal(execFileSync('sha256sum', [file], { encoding: 'utf8' }).split(' ')[0], record.sha256, record.path);
    const source = data.toString('utf8');
    for (const match of source.matchAll(/<tr\b[\s\S]*?<\/tr>/g)) {
      const found = [...match[0].matchAll(/https:\/\/afd-verbot\.de\/beweise\/(\d+)/g)].map(item => item[1]);
      if (!found.length) continue;
      rows += 1;
      ids.push(...found);
    }
  }
  const counts = new Map();
  for (const id of ids) counts.set(id, (counts.get(id) || 0) + 1);
  assert.equal(rows, 5629);
  assert.equal(counts.size, 5624);
  assert.equal([...counts.values()].filter(count => count > 1).reduce((sum, count) => sum + count - 1, 0), 5);
});

test('Christina-Baum-Verweis nutzt den Hash des tatsächlich zitierten BfV-PDFs', () => {
  const expected = '236f3763b703f2e3f789f7ec3acb625d0b7b6bc08fd42ba15c3d4215357c27d6';
  for (const findingId of ['FIND-040d6fc32b', 'FIND-d80b336a64']) {
    const row = byId.get(findingId);
    assert.equal(row.attribution_review.source_sha256, expected, findingId);
    assert.match(row.attribution_review.evidence_path, /Geheimgutachten_Teil A_pages_101_to_200\.pdf/);
  }
  const pdf = path.join(root, 'geheimgutachten/Geheimgutachten_Teil A_pages_101_to_200.pdf');
  if (fs.existsSync(pdf)) {
    assert.equal(execFileSync('sha256sum', [pdf], { encoding: 'utf8' }).split(' ')[0], expected);
  } else {
    const blob = execFileSync('git', ['show', `${ATTRIBUTION_BASELINE_COMMIT}:geheimgutachten/Geheimgutachten_Teil A_pages_101_to_200.pdf`], {
      cwd: root,
      maxBuffer: 32 * 1024 * 1024,
    });
    assert.equal(execFileSync('sha256sum', [], { input: blob, encoding: 'utf8' }).split(' ')[0], expected);
  }
});

test('queer.de-Archive tragen die tatsaechlichen Publikationsdaten und Pfade', () => {
  const inventory = fs.readFileSync(path.join(root, 'daten/source_inventory.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
  const exitReport = inventory.find(row => row.source_id === 'SRC-QUEER_DE_ARPPE_VERLAESST_AFD_20170831_20261220');
  const judgment = inventory.find(row => row.source_id === 'SRC-QUEER_DE_ARPPE_VERURTEILUNG_20180515_20261220');
  assert.equal(exitReport.datum, '2017-08-31');
  assert.equal(judgment.datum, '2018-05-15');
  for (const [row, visibleDate] of [[exitReport, '31. August 2017'], [judgment, '15. Mai 2018']]) {
    const file = path.join(root, row.repo_path);
    assert.ok(fs.existsSync(file), row.repo_path);
    const text = fs.readFileSync(file, 'latin1');
    assert.ok(text.includes(visibleDate), `${row.source_id}: ${visibleDate} fehlt`);
    assert.equal(execFileSync('sha256sum', [file], { encoding: 'utf8' }).split(' ')[0], row.sha256);
  }
});

test('Christina-Baum-Dublette ist verifiziert, verknuepft und 404-dokumentiert', () => {
  const first = byId.get('FIND-040d6fc32b');
  const second = byId.get('FIND-d80b336a64');
  const fullQuote = '„Deutschland bleibt deutsch! Basta! Solche Gäste lieben die Grünen besonders. Dieser junge Mann soll in Syrien seinen Beitrag für sein Volk leisten. Er wird dort dringend gebraucht.“';
  assert.equal(first.originaltext, fullQuote);
  assert.equal(second.originaltext, fullQuote);
  assert.equal(first.attribution_review.related_finding_id, second.finding_id);
  assert.equal(second.attribution_review.related_finding_id, first.finding_id);
  assert.equal(first.attribution_review.online_status_25162.http_status, 404);
  assert.equal(second.attribution_review.handakte_verification.catalog_page, 84);
  assert.equal(second.attribution_review.handakte_verification.proof_text_match, true);
  const evidence = path.join(root, first.attribution_review.online_status_25162.evidence_path);
  assert.ok(fs.existsSync(evidence));
  assert.match(fs.readFileSync(evidence, 'utf8'), /<title>Not Found<\/title>/);
});

test('403 Kategorieplatzhalter sind repariert, ohne Zurechnung oder Datum zu veraendern', () => {
  const repair = readJson('daten/attribution_review_2026-12-20/relevance-placeholder-repair.json');
  assert.equal(repair.summary.changed_rows, 399);
  assert.equal(repair.summary.remaining_placeholders_after, 0);
  assert.deepEqual(repair.summary.skipped, []);
  assert.equal(repair.changes.length, 399);
  for (const change of repair.changes) {
    for (const field of ['afd_zurechnung', 'afd_zurechnung_detail', 'akteur', 'akteursebene', 'zeitraum', 'beweistufe']) {
      assert.deepEqual(change.after[field], change.before[field], `${change.finding_id}/${field}`);
    }
    assert.equal(change.before.relevanzbegruendung, 'Aus dem Quote-Korpus extrahierter Einzelfund.');
    assert.equal(change.after.relevanzbegruendung_review.proof_text_match, true);
    assert.equal(change.after.relevanzbegruendung_review.category_match, true);
  }
  assert.equal(findings.filter(row => row.relevanzbegruendung === 'Aus dem Quote-Korpus extrahierter Einzelfund.').length, 0);
  assert.equal(findings.filter(row => row.relevanzbegruendung_review).length, 403);
});

test('Neue Reparaturlaeufe versionieren den Nachweis statt ihn zu überschreiben', () => {
  const temporary = fs.mkdtempSync(path.join(root, '.git', 'repair-versioning-'));
  const isolatedRoot = path.join(temporary, 'repo');
  const isolatedData = path.join(isolatedRoot, 'daten');
  const isolatedReview = path.join(isolatedData, 'attribution_review_2026-12-20');
  const isolatedScripts = path.join(isolatedRoot, 'scripts');
  fs.mkdirSync(isolatedReview, { recursive: true });
  fs.mkdirSync(isolatedScripts, { recursive: true });
  fs.cpSync(path.join(root, 'daten/findings_art21.jsonl'), path.join(isolatedData, 'findings_art21.jsonl'));
  for (const name of fs.readdirSync(reviewDir)) {
    const source = path.join(reviewDir, name);
    if (fs.statSync(source).isFile()) fs.copyFileSync(source, path.join(isolatedReview, name));
  }
  fs.copyFileSync(path.join(root, 'scripts/repair-relevance-placeholders.mjs'), path.join(isolatedScripts, 'repair-relevance-placeholders.mjs'));
  const findingsPath = path.join(isolatedData, 'findings_art21.jsonl');
  const lines = fs.readFileSync(findingsPath, 'utf8').trimEnd().split('\n');
  const changed = JSON.parse(lines[1]);
  changed.relevanzbegruendung = 'Aus dem Quote-Korpus extrahierter Einzelfund.';
  delete changed.relevanzbegruendung_review;
  lines[1] = JSON.stringify(changed);
  fs.writeFileSync(findingsPath, `${lines.join('\n')}\n`);
  // Only the reintroduced row needs its local proof for this isolated run.
  const source = path.join(root, changed.source_path);
  const target = path.join(isolatedRoot, changed.source_path);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  const originalReport = path.join(isolatedReview, 'relevance-placeholder-repair.json');
  const before = fs.readFileSync(originalReport);
  try {
    execFileSync(process.execPath, [path.join(isolatedScripts, 'repair-relevance-placeholders.mjs'), '--apply'], {
      cwd: isolatedRoot,
      env: { ...process.env, ATTRIBUTION_CATALOG_DIR: path.join(root, 'daten/attribution_review_2026-12-20/catalog-2026-12-20') },
      encoding: 'utf8',
    });
    assert.deepEqual(fs.readFileSync(originalReport), before);
    const versions = fs.readdirSync(isolatedReview).filter(name => /^relevance-placeholder-repair-[0-9a-f]{12}\.json$/.test(name));
    assert.equal(versions.length, 1);
    const report = JSON.parse(fs.readFileSync(path.join(isolatedReview, versions[0]), 'utf8'));
    assert.equal(report.summary.changed_rows, 1);
    assert.equal(report.changes.length, 1);
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});

test('Vier-Faelle-Audit enthaelt Originalzeilen fuer verlustfreien Roundtrip', () => {
  assert.equal(outcomes.changes.length, 4);
  for (const change of outcomes.changes) {
    assert.ok(expected[change.finding_id], change.finding_id);
    assert.equal(change.before.relevanzbegruendung, 'Aus dem Quote-Korpus extrahierter Einzelfund.');
    assert.equal(change.after.afd_zurechnung_detail.mapping_status, 'reviewed_alias');
    assert.equal(typeof change.after.afd_zurechnung_detail.original, 'string');
  }
});
