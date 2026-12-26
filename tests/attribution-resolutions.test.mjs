import test from 'node:test';
import assert from 'node:assert/strict';
import { applyAttributionResolutions } from '../scripts/apply-attribution-resolutions.mjs';

const reviewedAt = '2026-12-22T22:00:03Z';
const chain = {
  actor: 'Beispiel Person',
  role_at_event: 'AfD-Landesvorstand zum Ereigniszeitpunkt',
  action: 'Facebook-Beitrag',
  event_date: '2022-07-30',
  pinpoint: 'Teil A, Druckseite 135, PDF-Seite 44',
  all_verified: true,
};

function resolution(code, overrides = {}) {
  return {
    code,
    reason: code === 'unklar' ? 'Eigene Ereigniskette ist nicht vollstaendig belegt.' : 'Eigene Ereigniskette ist vollstaendig belegt.',
    evidence_paths: ['daten/attribution_review_2026-12-20/review-v2-2026-12-22/cases/FIND-OPEN-1.json'],
    evidence_quote: code === 'unklar' ? '' : 'Wörtlicher Beleg',
    missing_elements: code === 'unklar' ? ['role_at_event'] : [],
    review_method: 'Eigene Primärakte und Kette geprüft.',
    needs_procurement: code === 'unklar',
    procurement_target: code === 'unklar' ? 'Originale Rollenquelle beschaffen.' : '',
    chain: code === 'unklar' ? { ...chain, role_at_event: null, all_verified: false } : chain,
    ...overrides,
  };
}

function document(resolutions) {
  return { reviewed_at: reviewedAt, resolutions };
}

test('Reviewed-Migration erhält Originalwerte, Reihenfolge und unberührte Zeilen byte-identisch', () => {
  const untouched = { finding_id: 'FIND-UNCHANGED', source_id: 'SRC-X', afd_zurechnung: 'direkt' };
  const unresolved = {
    finding_id: 'FIND-OPEN-1', source_id: 'SRC-X', afd_zurechnung: null,
    afd_zurechnung_detail: { original: 'belegtes_akteurs_quellen_finding', source_field: 'afd_zurechnung', mapping_status: 'unresolved', reason: 'alt', added: false, derived_from: null },
  };
  const missingDetail = { finding_id: 'FIND-OPEN-2', source_id: 'SRC-X' };
  const input = `${JSON.stringify(untouched)}\n${JSON.stringify(unresolved)}\n${JSON.stringify(missingDetail)}\n`;
  const result = applyAttributionResolutions(input, document({
    'FIND-OPEN-1': resolution('unklar'),
    'FIND-OPEN-2': resolution('direkt'),
  }));
  const lines = result.text.trimEnd().split('\n');
  assert.equal(lines[0], JSON.stringify(untouched));
  assert.equal(result.changes.length, 2);
  assert.equal(result.report.remaining_afd_zurechnung_unresolved, 0);
  const first = JSON.parse(lines[1]);
  const second = JSON.parse(lines[2]);
  assert.equal(first.afd_zurechnung, 'unklar');
  assert.equal(first.afd_zurechnung_detail.original, 'belegtes_akteurs_quellen_finding');
  assert.equal(first.afd_zurechnung_detail.mapping_status, 'reviewed');
  assert.equal(second.afd_zurechnung, 'direkt');
  assert.equal(second.afd_zurechnung_detail.original, null);
  assert.equal(second.afd_zurechnung_detail.added, true);
  assert.equal(second.afd_zurechnung_detail.review.reviewed_at, reviewedAt);
  const repeated = applyAttributionResolutions(result.text, document({
    'FIND-OPEN-1': resolution('unklar'),
    'FIND-OPEN-2': resolution('direkt'),
  }));
  assert.equal(repeated.text, result.text);
  assert.equal(repeated.changes.length, 0);
});

test('Fehlende Resolution-Abdeckung und verletztes Positiv-Gate brechen ab', () => {
  const row = { finding_id: 'FIND-OPEN-1', source_id: 'SRC-X', afd_zurechnung: null };
  const input = `${JSON.stringify(row)}\n`;
  assert.throws(() => applyAttributionResolutions(input, document({})), /ohne Resolution/);
  assert.throws(() => applyAttributionResolutions(input, document({
    'FIND-OPEN-1': resolution('direkt', { chain: { ...chain, event_date: null, all_verified: false } }),
  })), /positives Gate/);
  assert.throws(() => applyAttributionResolutions(input, document({
    'FIND-OPEN-1': resolution('unklar', { missing_elements: [] }),
  })), /fallbezogene fehlende Elemente/);
});

test('Frueher reviewte Altzeilen ohne neue Resolution bleiben byte-identisch', () => {
  const legacy = {
    finding_id: 'FIND-LEGACY-REVIEWED', source_id: 'SRC-X', afd_zurechnung: 'unklar',
    afd_zurechnung_detail: { original: 'direkt', mapping_status: 'reviewed', reason: 'frueheres manuelles Review' },
  };
  const open = { finding_id: 'FIND-OPEN-1', source_id: 'SRC-X', afd_zurechnung: null };
  const input = `${JSON.stringify(legacy)}\n${JSON.stringify(open)}\n`;
  const result = applyAttributionResolutions(input, document({ 'FIND-OPEN-1': resolution('unklar') }));
  assert.equal(result.text.split('\n')[0], JSON.stringify(legacy));
  assert.equal(result.changes.length, 1);
  assert.equal(result.report.previously_open, 1);
});

test('Resolution fuer einen nicht offenen oder unbekannten Fall wird abgelehnt', () => {
  const row = { finding_id: 'FIND-CLOSED', source_id: 'SRC-X', afd_zurechnung: 'direkt' };
  const input = `${JSON.stringify(row)}\n`;
  assert.throws(() => applyAttributionResolutions(input, document({ 'FIND-CLOSED': resolution('unklar') })), /nicht offenen Fall/);
  assert.throws(() => applyAttributionResolutions(input, document({ 'FIND-UNKNOWN': resolution('unklar') })), /ohne passende Finding-Zeile/);
});

test('Historisierte Nachreview aktualisiert nur belegte Vorgaenger und erhaelt Original sowie Historie', () => {
  const original = {
    finding_id: 'FIND-OPEN-1', source_id: 'SRC-X', afd_zurechnung: 'belegtes_akteurs_quellen_finding',
    afd_zurechnung_detail: { original: 'belegtes_akteurs_quellen_finding', source_field: 'afd_zurechnung', mapping_status: 'unresolved', reason: 'alt', added: false, derived_from: null },
  };
  const untouched = { finding_id: 'FIND-UNCHANGED', source_id: 'SRC-Y', afd_zurechnung: 'direkt' };
  const input = `${JSON.stringify(original)}\n${JSON.stringify(untouched)}\n`;
  const oldDocument = document({ 'FIND-OPEN-1': resolution('unklar') });
  const oldResult = applyAttributionResolutions(input, oldDocument);
  const newReviewedAt = '2026-12-23T12:00:00Z';
  const newDocument = {
    reviewed_at: newReviewedAt,
    supersedes: 'daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-22.json',
    resolutions: { 'FIND-OPEN-1': resolution('direkt', { reason: 'Neue Primaerquelle belegt die vollstaendige Kette.' }) },
  };
  const updated = applyAttributionResolutions(oldResult.text, newDocument, { previousDocument: oldDocument });
  const lines = updated.text.trimEnd().split('\n');
  const row = JSON.parse(lines[0]);
  assert.equal(lines[1], JSON.stringify(untouched));
  assert.equal(row.afd_zurechnung, 'direkt');
  assert.equal(row.afd_zurechnung_detail.original, 'belegtes_akteurs_quellen_finding');
  assert.equal(row.afd_zurechnung_detail.review.reviewed_at, newReviewedAt);
  assert.equal(row.afd_zurechnung_detail.review_history.length, 1);
  assert.equal(row.afd_zurechnung_detail.review_history[0].code, 'unklar');
  assert.equal(row.afd_zurechnung_detail.review_history[0].review.reviewed_at, reviewedAt);
  assert.equal(row.afd_zurechnung_detail.review_history[0].superseded_at, newReviewedAt);
  assert.equal(updated.report.updated_previously_reviewed_rows, 1);

  const repeated = applyAttributionResolutions(updated.text, newDocument, { previousDocument: oldDocument });
  assert.equal(repeated.text, updated.text);
  assert.equal(repeated.changes.length, 0);
  assert.throws(() => applyAttributionResolutions(oldResult.text, newDocument), /Vorgaenger-Resolution|weicht von der Resolution ab/);

  const tampered = JSON.parse(oldResult.text.trimEnd().split('\n')[0]);
  tampered.afd_zurechnung_detail.reason = 'Manipuliert';
  const tamperedInput = `${JSON.stringify(tampered)}\n${JSON.stringify(untouched)}\n`;
  assert.throws(() => applyAttributionResolutions(tamperedInput, newDocument, { previousDocument: oldDocument }), /Vorgaenger-Resolution/);
});
