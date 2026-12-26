#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reviewRelative = 'daten/attribution_review_2026-12-20';
const acquisitionRelative = process.env.AFD_PROCUREMENT_ACQUISITION || `${reviewRelative}/acquisition-2026-12-23`;
const oldRelative = `${reviewRelative}/attribution-resolutions-2026-12-22.json`;
const newRelative = process.env.AFD_PROCUREMENT_RESOLUTION || `${reviewRelative}/attribution-resolutions-2026-12-23.json`;
const partial = process.env.AFD_PROCUREMENT_PARTIAL === '1';
const allowUnadjudicated = process.env.AFD_PROCUREMENT_ALLOW_UNADJUDICATED === '1';
const expectedBatches = Number(process.env.AFD_PROCUREMENT_BATCHES || 82);
const positiveCodes = new Set(['direkt', 'indirekt', 'umfeld_vorfeld', 'allgemeiner_rechtsextremismusbezug']);
const chainFields = ['actor', 'role_at_event', 'action', 'event_date', 'pinpoint'];

function fail(message) {
  throw new Error(message);
}

function repoPath(relative) {
  if (typeof relative !== 'string' || !relative || path.isAbsolute(relative)) fail(`Ungueltiger repo-relativer Pfad: ${relative}`);
  const absolute = path.resolve(root, relative);
  if (!absolute.startsWith(`${root}${path.sep}`)) fail(`Pfad ausserhalb des Repos: ${relative}`);
  return absolute;
}

function repoBytes(relative) {
  const absolute = repoPath(relative);
  if (fs.existsSync(absolute)) return fs.readFileSync(absolute);
  return execFileSync('git', ['show', `HEAD:${relative}`], { cwd: root, maxBuffer: 256 * 1024 * 1024 });
}

function readJson(relative) {
  return JSON.parse(repoBytes(relative).toString('utf8'));
}

function readJsonl(relative) {
  const text = repoBytes(relative).toString('utf8');
  if (!text.trim()) fail(`Leere JSONL-Datei: ${relative}`);
  return text.trimEnd().split('\n').map((line, index) => {
    try {
      return JSON.parse(line);
    } catch (error) {
      fail(`${relative}:${index + 1}: ${error.message}`);
    }
  });
}

function sha256(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function coverage(input, rows, label) {
  const expected = input.map(row => row.finding_id);
  const actual = rows.map(row => row.finding_id);
  if (!isDeepStrictEqual(actual, expected)) fail(`${label}: IDs/Reihenfolge abweichend`);
}

function validateRow(row, resultRelative) {
  const fid = row.finding_id;
  if (!fid || typeof row.rationale !== 'string' || !row.rationale || row.rationale.length > 500) fail(`${fid}: rationale fehlt/zu lang`);
  if (typeof row.review_method !== 'string' || !row.review_method || row.review_method.length > 500) fail(`${fid}: review_method fehlt/zu lang`);
  if (typeof row.evidence_quote !== 'string' || row.evidence_quote.length > 300) fail(`${fid}: evidence_quote fehlt/zu lang`);
  if (!Array.isArray(row.evidence) || !Array.isArray(row.search_log)) fail(`${fid}: evidence/search_log fehlt`);
  if (!Number.isFinite(Date.parse(row.retrieved_at))) fail(`${fid}: retrieved_at ungueltig`);
  if (!row.missing_elements || !Array.isArray(row.missing_elements)) fail(`${fid}: missing_elements fehlt`);
  const chain = row.chain;
  if (!chain || typeof chain.all_verified !== 'boolean') fail(`${fid}: chain fehlt`);
  const verdict = row.verification_verdict;
  if (row.status === 'candidate') {
    if (verdict !== 'accept' || row.research_status !== 'candidate' || !positiveCodes.has(row.code)) fail(`${fid}: Candidate ohne accept/positiven Code`);
    if (!allowUnadjudicated && (row.adjudicated !== true || row.verification_stage !== 'adjudicated')) fail(`${fid}: Candidate ohne strenge Adjudikation`);
    if (!chain.all_verified || chainFields.some(field => typeof chain[field] !== 'string' || !chain[field])) fail(`${fid}: Positivkette unvollstaendig`);
    if (row.missing_elements.length || row.needs_procurement !== false || row.procurement_target !== '') fail(`${fid}: Candidate-Metadaten widerspruechlich`);
    if (!row.search_log.length) fail(`${fid}: Candidate ohne Suchprotokoll`);
    const markers = ['kein_primaer', 'dossier', 'handakte', 'snippet', 'arbeitsauszug', 'ocr_arbeits'];
    if (!row.evidence.some(item => !markers.some(marker => (item.source_type || '').toLowerCase().includes(marker)))) {
      fail(`${fid}: keine eigenstaendige Primaerquellen-Evidenz`);
    }
  } else {
    if (!['still_unclear', 'not_procurable'].includes(row.status)) fail(`${fid}: unzulaessiger Status ${row.status}`);
    if (row.code !== 'unklar' || chain.all_verified !== false) fail(`${fid}: Negativfall mit positivem Code/Chain`);
    if (!row.missing_elements.length || row.needs_procurement !== true || !row.procurement_target) fail(`${fid}: Negativfall ohne offene Belege`);
    if (verdict === 'reject' && (row.research_status !== 'candidate' || row.status !== 'still_unclear')) fail(`${fid}: reject-Mapping widerspruechlich`);
    if (!allowUnadjudicated && row.research_status === 'candidate' && (row.adjudicated !== true || row.verification_stage !== 'adjudicated')) fail(`${fid}: Candidate-Reject ohne strenge Adjudikation`);
    if (verdict === 'not_candidate' && (row.research_status === 'candidate' || row.status !== row.research_status)) fail(`${fid}: not_candidate-Mapping widerspruechlich`);
    if (verdict === 'not_required_no_candidate' && (row.research_status === 'candidate' || row.status !== row.research_status)) fail(`${fid}: Negative-Verifikation-Mapping widerspruechlich`);
    if (row.status === 'not_procurable' && !row.search_log.length) fail(`${fid}: not_procurable ohne Suchprotokoll`);
  }
  for (const item of row.evidence) {
    if (!item || typeof item.path !== 'string' || typeof item.sha256 !== 'string') fail(`${fid}: unvollstaendige Evidenz in ${resultRelative}`);
    const actual = sha256(repoBytes(item.path));
    if (actual !== item.sha256) fail(`${fid}: Evidence-Hash abweichend: ${item.path}`);
  }
}

function expectedResolution(row, resultRelative) {
  return {
    code: row.code,
    reason: row.rationale,
    evidence_paths: [...new Set([resultRelative, ...row.evidence.map(item => item.path)])],
    evidence_quote: row.evidence_quote,
    missing_elements: row.missing_elements,
    review_method: row.review_method,
    needs_procurement: row.needs_procurement,
    procurement_target: row.procurement_target,
    chain: row.chain,
  };
}

const oldDocument = readJson(oldRelative);
const newDocument = readJson(newRelative);
const summary = readJson(`${acquisitionRelative}/summary.json`);
const manifest = readJsonl(`${acquisitionRelative}/manifest.jsonl`);
const targetIds = Object.entries(oldDocument.resolutions).filter(([, row]) => row.code === 'unklar').map(([fid]) => fid);
if (targetIds.length !== 2478) fail(`Altfallzahl ${targetIds.length} statt 2478`);
if (newDocument.supersedes !== oldRelative) fail('supersedes verweist nicht auf die Resolution 2026-12-22');
if (!Number.isFinite(Date.parse(newDocument.reviewed_at))) fail('reviewed_at der neuen Resolution ungueltig');

const allRows = new Map();
const batchSummaries = [];
const resultHashes = [];
const referencedEvidence = new Set();
const inputFiles = fs.readdirSync(repoPath(`${acquisitionRelative}/inputs`)).filter(name => /^batch-\d{3}\.json$/.test(name)).sort();
if (inputFiles.length !== expectedBatches) fail(`Batchdateien ${inputFiles.length} statt ${expectedBatches}`);
if (!partial) {
  const expectedFiles = Array.from({ length: 82 }, (_, index) => `batch-${String(index + 1).padStart(3, '0')}.json`);
  if (!isDeepStrictEqual(inputFiles, expectedFiles)) fail('Batchdateien 001–082 fehlen oder sind zusätzlich vorhanden');
}
for (const inputName of inputFiles) {
  const batch = path.basename(inputName, '.json');
  const inputRelative = `${acquisitionRelative}/inputs/${inputName}`;
  const resultRelative = `${acquisitionRelative}/results/${batch}.jsonl`;
  const input = readJson(inputRelative);
  const rows = readJsonl(resultRelative);
  coverage(input, rows, batch);
  const counts = {};
  let verified = false;
  for (const row of rows) {
    if (allRows.has(row.finding_id)) fail(`Doppelte Finding-ID ueber Batches: ${row.finding_id}`);
    validateRow(row, resultRelative);
    allRows.set(row.finding_id, { row, resultRelative, batch });
    counts[row.status] = (counts[row.status] || 0) + 1;
    const verdictKey = `verdict_${row.verification_verdict}`;
    counts[verdictKey] = (counts[verdictKey] || 0) + 1;
    if (row.verification_verdict !== 'not_required_no_candidate') verified = true;
    for (const item of row.evidence) {
      if (item.path.startsWith(`${acquisitionRelative}/evidence/`)) referencedEvidence.add(item.path);
    }
  }
  resultHashes.push(sha256(repoBytes(resultRelative)));
  batchSummaries.push({ batch, records: rows.length, result_path: resultRelative, verified, counts });
}

const actualIds = [...allRows.keys()];
if (actualIds.some(fid => !targetIds.includes(fid))) fail('ProcurementScope enthaelt IDs ausserhalb der Altfaelle');
const expectedIds = targetIds.filter(fid => allRows.has(fid));
if (!partial && (allRows.size !== 2478 || expectedIds.length !== 2478)) fail(`Gesamtzahl ${allRows.size} statt 2478`);
if (Object.keys(newDocument.resolutions).length !== expectedIds.length) fail('Neue Resolution enthaelt eine abweichende Fallzahl');
if (!isDeepStrictEqual(Object.keys(newDocument.resolutions), expectedIds)) fail('ResolutionReihenfolge/Scope weicht von der AltResolution ab');
for (const fid of expectedIds) {
  const { row, resultRelative } = allRows.get(fid);
  const expected = expectedResolution(row, resultRelative);
  if (!isDeepStrictEqual(newDocument.resolutions[fid], expected)) fail(`${fid}: Resolution entspricht nicht dem konsolidierten Resultat`);
}

const expectedIndexVersion = `procurement-results-sha256:${sha256(Buffer.from(resultHashes.join(''), 'ascii'))}`;
if (newDocument.evidence_index_version !== expectedIndexVersion) fail('evidence_index_version abweichend');
if (!isDeepStrictEqual(newDocument.scope, {
  source_resolution: oldRelative,
  finding_ids: expectedIds.length,
  batches: inputFiles.length,
  positive_rule: 'Nur streng adjudiciertes verdict=accept ohne Dossier-Datums-, Akteurs- oder inhaltliche Zitatkonflikte; reject und nicht beschaffbare Fälle bleiben unklar.',
})) fail('ResolutionScope-Metadaten abweichend');

const manifestPaths = new Set();
let evidenceBytes = 0;
const evidenceHashes = [];
for (const item of manifest) {
  if (manifestPaths.has(item.path)) fail(`Doppelter Manifestpfad: ${item.path}`);
  manifestPaths.add(item.path);
  if (!item.path.startsWith(`${acquisitionRelative}/evidence/`) || path.basename(item.path) !== item.sha256) fail(`Manifestpfad nicht inhaltsadressiert: ${item.path}`);
  const data = repoBytes(item.path);
  if (data.length !== item.bytes || sha256(data) !== item.sha256) fail(`Manifest-Hash/Bytes abweichend: ${item.path}`);
  if (!referencedEvidence.has(item.path)) fail(`Manifest-Evidenz ohne Resultatreferenz: ${item.path}`);
  evidenceBytes += item.bytes;
  evidenceHashes.push(Buffer.from(item.sha256, 'hex'));
  for (const reference of item.references || []) {
    const found = allRows.get(reference.finding_id);
    if (!found || found.batch !== reference.batch) fail(`Manifestreferenz ohne Fall: ${item.path} ${reference.finding_id}`);
    const matching = found.row.evidence.filter(evidence => evidence.path === item.path && evidence.sha256 === item.sha256
      && (evidence.url ?? null) === (reference.url ?? null) && evidence.source_type === reference.source_type);
    if (!matching.length) fail(`Manifestreferenz nicht im Resultat: ${item.path} ${reference.finding_id}`);
  }
}
for (const relative of referencedEvidence) {
  if (!manifestPaths.has(relative)) fail(`Evidenz fehlt im Manifest: ${relative}`);
}

const checksumRelative = `${acquisitionRelative}/SHA256SUMS.txt`;
const checksumText = repoBytes(checksumRelative).toString('utf8');
const checksumEntries = new Map();
for (const line of checksumText.trimEnd().split('\n')) {
  const match = line.match(/^([0-9a-f]{64})  (.+)$/);
  if (!match) fail(`Ungueltige SHA256SUMS-Zeile: ${line}`);
  checksumEntries.set(match[2], match[1]);
}
const acquisitionAbsolute = repoPath(acquisitionRelative);
const actualChecksumFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.isFile() && entry.name !== 'SHA256SUMS.txt') actualChecksumFiles.push(path.relative(root, absolute).split(path.sep).join('/'));
  }
}
walk(acquisitionAbsolute);
for (const relative of actualChecksumFiles) {
  if (!checksumEntries.has(relative)) fail(`Datei fehlt in SHA256SUMS: ${relative}`);
  if (sha256(repoBytes(relative)) !== checksumEntries.get(relative)) fail(`SHA256SUMS-Hash abweichend: ${relative}`);
}
for (const relative of checksumEntries.keys()) {
  if (!actualChecksumFiles.includes(relative)) fail(`SHA256SUMS enthaelt nicht vorhandene/zusätzliche Datei: ${relative}`);
}

const codes = {};
const statuses = {};
const verdicts = {};
for (const { row } of allRows.values()) {
  codes[row.code] = (codes[row.code] || 0) + 1;
  statuses[row.status] = (statuses[row.status] || 0) + 1;
  verdicts[row.verification_verdict] = (verdicts[row.verification_verdict] || 0) + 1;
}
const sortObject = object => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
const expectedSummary = {
  generated_at: newDocument.reviewed_at,
  batches: inputFiles.length,
  findings: allRows.size,
  target_findings: targetIds.length,
  missing_target_findings: targetIds.length - allRows.size,
  codes: sortObject(codes),
  statuses: sortObject(statuses),
  verdicts: sortObject(verdicts),
  evidence_files: manifest.length,
  evidence_bytes: evidenceBytes,
  evidence_sha256: sha256(Buffer.concat(evidenceHashes)),
  resolution_path: newRelative,
  resolution_sha256: sha256(repoBytes(newRelative)),
  batch_summaries: batchSummaries,
};
if (!isDeepStrictEqual(summary, expectedSummary)) fail('summary.json entspricht nicht den neu berechneten Werten');

const report = {
  status: 'ok',
  batches: inputFiles.length,
  findings: allRows.size,
  codes: sortObject(codes),
  statuses: sortObject(statuses),
  verdicts: sortObject(verdicts),
  evidence_files: manifest.length,
  evidence_bytes: evidenceBytes,
  resolution_path: newRelative,
  resolution_sha256: expectedSummary.resolution_sha256,
  evidence_index_version: expectedIndexVersion,
  note: 'Nur streng adjudicierte Positivfälle ohne Dossier-Datums-, Akteurs- oder inhaltliche Zitatkonflikte wurden hochgestuft. Verbleibende unklar/not_procurable-Fälle sind begründet offen, nicht als fehlerfrei oder gerichtsfest dargestellt.',
};
console.log(JSON.stringify(report, null, 2));
if (process.argv.includes('--apply')) {
  const reportRelative = `${reviewRelative}/procurement-validation-2026-12-23.json`;
  fs.writeFileSync(repoPath(reportRelative), `${JSON.stringify(report, null, 2)}\n`);
}
