#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const defaultResolutions = 'daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-22.json';
const allowedCodes = new Set(['direkt', 'indirekt', 'umfeld_vorfeld', 'allgemeiner_rechtsextremismusbezug', 'unklar']);
const positiveCodes = new Set([...allowedCodes].filter(code => code !== 'unklar'));

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  }
  return value;
}

function validateResolution(findingId, resolution) {
  if (!resolution || typeof resolution !== 'object') throw new Error(`${findingId}: Resolution fehlt`);
  if (!allowedCodes.has(resolution.code)) throw new Error(`${findingId}: unzulaessiger Code ${resolution.code}`);
  for (const field of ['reason', 'review_method', 'evidence_quote']) {
    if (typeof resolution[field] !== 'string' || !resolution[field].trim()) {
      if (field === 'evidence_quote' && resolution.code === 'unklar') continue;
      throw new Error(`${findingId}: ${field} fehlt`);
    }
  }
  if (!Array.isArray(resolution.evidence_paths) || !resolution.evidence_paths.length || resolution.evidence_paths.some(item => typeof item !== 'string' || !item)) {
    throw new Error(`${findingId}: evidence_paths fehlt`);
  }
  if (!Array.isArray(resolution.missing_elements)) throw new Error(`${findingId}: missing_elements muss ein Array sein`);
  if (typeof resolution.needs_procurement !== 'boolean') throw new Error(`${findingId}: needs_procurement fehlt`);
  if (typeof resolution.procurement_target !== 'string') throw new Error(`${findingId}: procurement_target fehlt`);
  const chain = resolution.chain;
  if (!chain || typeof chain !== 'object' || typeof chain.all_verified !== 'boolean') throw new Error(`${findingId}: chain/all_verified fehlt`);
  if (positiveCodes.has(resolution.code)) {
    const fields = ['actor', 'role_at_event', 'action', 'event_date', 'pinpoint'];
    if (!chain.all_verified || fields.some(field => typeof chain[field] !== 'string' || !chain[field].trim()) || resolution.missing_elements.length || resolution.needs_procurement) {
      throw new Error(`${findingId}: positives Gate nicht erfuellt`);
    }
  } else {
    if (chain.all_verified) throw new Error(`${findingId}: unklar darf nicht all_verified sein`);
    if (!resolution.missing_elements.length) throw new Error(`${findingId}: unklar braucht fallbezogene fehlende Elemente`);
  }
}

export function reviewPayload(resolution, reviewedAt) {
  return {
    reviewed_at: reviewedAt,
    evidence_paths: resolution.evidence_paths,
    evidence_quote: resolution.evidence_quote,
    missing_elements: resolution.missing_elements,
    review_method: resolution.review_method,
    needs_procurement: resolution.needs_procurement,
    procurement_target: resolution.procurement_target,
    chain: resolution.chain,
  };
}

export function applyAttributionResolutions(text, document, { previousDocument = null } = {}) {
  const resolutions = document.resolutions;
  if (!resolutions || typeof resolutions !== 'object' || Array.isArray(resolutions)) throw new Error('resolutions-Objekt fehlt');
  const reviewedAt = document.reviewed_at;
  if (typeof reviewedAt !== 'string' || !reviewedAt) throw new Error('reviewed_at fehlt');
  if (previousDocument) {
    if (!previousDocument.resolutions || typeof previousDocument.resolutions !== 'object' || Array.isArray(previousDocument.resolutions)) {
      throw new Error('previousDocument.resolutions fehlt');
    }
    if (typeof previousDocument.reviewed_at !== 'string' || !previousDocument.reviewed_at) throw new Error('previousDocument.reviewed_at fehlt');
    for (const [findingId, resolution] of Object.entries(previousDocument.resolutions)) validateResolution(findingId, resolution);
  }
  for (const [findingId, resolution] of Object.entries(resolutions)) validateResolution(findingId, resolution);

  const lines = text.split('\n');
  const trailingNewline = lines.at(-1) === '';
  const contentLines = trailingNewline ? lines.slice(0, -1) : lines;
  const rows = contentLines.map((line, index) => {
    if (!line) throw new Error(`Leere JSONL-Zeile ${index + 1}`);
    return JSON.parse(line);
  });
  const rowIds = new Set(rows.map(row => row.finding_id));
  if (rowIds.size !== rows.length) throw new Error('finding_id nicht eindeutig');
  for (const findingId of Object.keys(resolutions)) {
    if (!rowIds.has(findingId)) throw new Error(`${findingId}: Resolution ohne passende Finding-Zeile`);
  }

  const targets = new Set(rows.filter(row => row.afd_zurechnung === null || row.afd_zurechnung === undefined || row.afd_zurechnung_detail?.mapping_status === 'unresolved').map(row => row.finding_id));
  const missing = [...targets].filter(findingId => !resolutions[findingId]);
  if (missing.length) throw new Error(`${missing.length} offene Fälle ohne Resolution, z.B. ${missing.slice(0, 5).join(', ')}`);

  const output = [];
  const changes = [];
  rows.forEach((row, index) => {
    const findingId = row.finding_id;
    const resolution = resolutions[findingId];
    const detail = row.afd_zurechnung_detail;
    if (!resolution) {
      // Auch bereits frueher manuell reviewte Altzeilen bleiben unangetastet.
      output.push(contentLines[index]);
      return;
    }
    const expectedReview = reviewPayload(resolution, reviewedAt);
    if (detail?.mapping_status === 'reviewed') {
      const currentMatches = row.afd_zurechnung === resolution.code
        && detail.reason === resolution.reason
        && JSON.stringify(canonical(detail.review)) === JSON.stringify(canonical(expectedReview));
      if (currentMatches) {
        output.push(contentLines[index]);
        return;
      }
      const previous = previousDocument?.resolutions?.[findingId];
      if (!previous) throw new Error(`${findingId}: vorhandene reviewed-Migration weicht von der Resolution ab`);
      const expectedPrevious = reviewPayload(previous, previousDocument.reviewed_at);
      const previousMatches = row.afd_zurechnung === previous.code
        && detail.reason === previous.reason
        && JSON.stringify(canonical(detail.review)) === JSON.stringify(canonical(expectedPrevious));
      if (!previousMatches) throw new Error(`${findingId}: vorhandene reviewed-Migration entspricht nicht der Vorgaenger-Resolution`);

      const next = JSON.parse(JSON.stringify(row));
      const history = Array.isArray(detail.review_history) ? detail.review_history : [];
      next.afd_zurechnung = resolution.code;
      next.afd_zurechnung_detail = {
        ...detail,
        mapping_status: 'reviewed',
        reason: resolution.reason,
        review: expectedReview,
        review_history: [
          ...history,
          {
            code: row.afd_zurechnung,
            reason: detail.reason,
            review: detail.review,
            superseded_at: reviewedAt,
          },
        ],
      };
      output.push(JSON.stringify(next));
      changes.push({ line: index + 1, finding_id: findingId, from: row.afd_zurechnung, to: resolution.code, review_update: true });
      return;
    }
    if (!targets.has(findingId)) throw new Error(`${findingId}: Resolution fuer nicht offenen Fall`);

    const next = JSON.parse(JSON.stringify(row));
    const hadField = Object.hasOwn(row, 'afd_zurechnung');
    next.afd_zurechnung = resolution.code;
    next.afd_zurechnung_detail = {
      ...(detail || {}),
      original: detail ? detail.original : (hadField ? row.afd_zurechnung : null),
      source_field: detail?.source_field || 'afd_zurechnung',
      mapping_status: 'reviewed',
      reason: resolution.reason,
      added: detail?.added ?? !hadField,
      derived_from: detail?.derived_from ?? null,
      review: expectedReview,
    };
    output.push(JSON.stringify(next));
    changes.push({ line: index + 1, finding_id: findingId, from: row.afd_zurechnung, to: resolution.code });
  });

  const resultText = output.join('\n') + (trailingNewline ? '\n' : '');
  const remaining = rows.filter((row, index) => {
    const next = JSON.parse(output[index]);
    return next.afd_zurechnung === null || next.afd_zurechnung === undefined || next.afd_zurechnung_detail?.mapping_status === 'unresolved';
  }).length;
  return {
    text: resultText,
    changes,
    report: {
      rows: rows.length,
      resolutions: Object.keys(resolutions).length,
      previously_open: targets.size,
      changed_rows: changes.length,
      updated_previously_reviewed_rows: changes.filter(change => change.review_update).length,
      remaining_afd_zurechnung_unresolved: remaining,
      reviewed_at: reviewedAt,
    },
  };
}

function readRepoText(relative, absolute) {
  if (fs.existsSync(absolute)) return fs.readFileSync(absolute, 'utf8');
  return execFileSync('git', ['show', `HEAD:${relative}`], { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
}

function repoEvidenceExists(relative, absolute) {
  if (fs.existsSync(absolute)) return true;
  try {
    execFileSync('git', ['cat-file', '-e', `HEAD:${relative}`], { cwd: root, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const apply = process.argv.includes('--apply');
  const resolutionArg = process.argv.indexOf('--resolutions');
  const resolutionRelative = resolutionArg >= 0 ? process.argv[resolutionArg + 1] : defaultResolutions;
  if (!resolutionRelative) throw new Error('--resolutions braucht einen Pfad');
  const resolutionPath = path.resolve(root, resolutionRelative);
  if (!resolutionPath.startsWith(`${root}${path.sep}`)) throw new Error('Resolution-Pfad ausserhalb des Repos');
  const document = JSON.parse(readRepoText(resolutionRelative, resolutionPath));
  let previousDocument = null;
  if (document.supersedes !== undefined) {
    if (typeof document.supersedes !== 'string' || !document.supersedes) throw new Error('supersedes braucht einen repo-relativen Pfad');
    const previousPath = path.resolve(root, document.supersedes);
    if (path.isAbsolute(document.supersedes) || !previousPath.startsWith(`${root}${path.sep}`) || previousPath === resolutionPath) {
      throw new Error('supersedes-Pfad ist ungueltig');
    }
    previousDocument = JSON.parse(readRepoText(document.supersedes, previousPath));
  }
  for (const [findingId, resolution] of Object.entries(document.resolutions || {})) {
    for (const evidencePath of resolution.evidence_paths || []) {
      const absolute = path.resolve(root, evidencePath);
      if (path.isAbsolute(evidencePath) || !absolute.startsWith(`${root}${path.sep}`) || !repoEvidenceExists(evidencePath, absolute)) {
        throw new Error(`${findingId}: Evidenzpfad fehlt oder ist nicht repo-relativ: ${evidencePath}`);
      }
    }
  }
  const findingsPath = path.join(root, 'daten/findings_art21.jsonl');
  const before = readRepoText('daten/findings_art21.jsonl', findingsPath);
  const result = applyAttributionResolutions(before, document, { previousDocument });
  const second = applyAttributionResolutions(result.text, document, { previousDocument });
  if (second.changes.length) throw new Error('Migration nicht idempotent');
  const report = { apply, ...result.report, byte_identical: before === result.text };
  console.log(JSON.stringify(report, null, 2));
  if (apply && before !== result.text) fs.writeFileSync(findingsPath, result.text);
  if (!apply) console.log('Dry-run: keine Datei geschrieben. Mit --apply anwenden.');
}
