import fs from 'node:fs';
import path from 'node:path';
import { reviewPayload } from './apply-attribution-resolutions.mjs';

export const ATTRIBUTION_BASELINE_COMMIT = '546f7ca3c220101d9a0934fe115a1262e1b10386';
export const ATTRIBUTION_BASELINE_SHA256 = 'ac92c3666a94e83d29dac558ddd4fb7c7a43b1c1d819eed7f62363bb59307b51';
export const MANUAL_REVIEW_IDS = [
  'FIND-4105a92e37',
  'FIND-8d7fb3b52e',
  'FIND-c78e26daeb',
  'FIND-70b5a187e2',
  'FIND-7f6f21fa06',
  'FIND-227755f27f',
  'FIND-040d6fc32b',
  'FIND-d80b336a64',
];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  }
  return value;
}

export function restoreAttributionRows({ baseline, current, reviewDir, debug = false }) {
  const overlay = readJson(path.join(reviewDir, 'findings-overlay.json'));
  const outcomes = readJson(path.join(reviewDir, 'four-attribution-outcomes-2026-12-20.json'));
  const outcomeChanges = new Map(outcomes.changes.map(change => [change.finding_id, change]));
  const recovered = readJson(path.join(reviewDir, 'four-recovered-handakten-2026-12-20.json'));
  const recoveredChanges = new Map(recovered.changes.map(change => [change.finding_id, change]));
  const recoveredCaseChanges = new Map(Object.entries(recovered.cases).map(([findingId, item]) => [findingId, item]));
  const relevanceRepair = readJson(path.join(reviewDir, 'relevance-placeholder-repair.json'));
  const relevanceChanges = new Map(relevanceRepair.changes.map(change => [change.finding_id, change]));
  const migrationRules = readJson(path.join(reviewDir, '..', '..', 'methodik', 'codebook_migrations.json'));
  const christinaReview = readJson(path.join(reviewDir, 'christina-baum-duplicate-review-2026-12-20.json'));
  const christinaChanges = new Map(christinaReview.changes.map(change => [change.finding_id, change]));
  const manualIds = new Set(MANUAL_REVIEW_IDS);
  const expectedManualRows = new Map(MANUAL_REVIEW_IDS.map(findingId => [findingId, readJson(path.join(reviewDir, 'manual-review-expected', `${findingId}.json`))]));
  const migrationByField = Object.fromEntries(Object.entries(migrationRules.fields).map(([field, config]) => [
    field,
    { config, rules: new Map(config.rules.map(rule => [rule.original, rule])) },
  ]));
  const resolutionDocuments = [
    'attribution-resolutions-2026-12-22.json',
    'attribution-resolutions-2026-12-23.json',
  ]
    .map(name => path.join(reviewDir, name))
    .filter(file => fs.existsSync(file))
    .map(file => ({ path: file, document: readJson(file) }));

  if (baseline.length !== current.length) throw new Error(`Zeilenzahl abweichend: ${baseline.length} != ${current.length}`);
  const changedIds = [];
  const markChanged = (findingId, reason) => {
    if (!changedIds.includes(findingId)) changedIds.push(findingId);
    if (debug) console.error('ROUNDTRIP_MARK', findingId, reason);
  };
  const restored = [];
  for (let index = 0; index < current.length; index += 1) {
    const before = baseline[index];
    const row = current[index];
    if (before.finding_id !== row.finding_id) throw new Error(`ID/Reihenfolge abweichend in Zeile ${index + 1}`);
    const copy = JSON.parse(JSON.stringify(row));

    const detail = copy.afd_zurechnung_detail;
    if (manualIds.has(copy.finding_id)) {
      const expected = expectedManualRows.get(copy.finding_id);
      if (copy.afd_zurechnung !== expected.afd_zurechnung || JSON.stringify(canonical(detail)) !== JSON.stringify(canonical(expected.afd_zurechnung_detail))) {
        markChanged(copy.finding_id, `manual-mapping ${JSON.stringify({ actualCode: copy.afd_zurechnung, expectedCode: expected.afd_zurechnung, actualDetail: detail, expectedDetail: expected.afd_zurechnung_detail })}`);
      }
    }
    if (detail?.mapping_status === 'reviewed') {
      const chain = resolutionDocuments.filter(({ document }) => document.resolutions?.[copy.finding_id]);
      const latest = chain.at(-1);
      const resolution = latest?.document.resolutions[copy.finding_id];
      const expectedReview = resolution && latest ? reviewPayload(resolution, latest.document.reviewed_at) : null;
      if (!resolution || copy.afd_zurechnung !== resolution.code || detail.reason !== resolution.reason || JSON.stringify(canonical(detail.review)) !== JSON.stringify(canonical(expectedReview))) {
        markChanged(copy.finding_id, 'reviewed-resolution-check');
      }
      const history = Array.isArray(detail.review_history) ? detail.review_history : [];
      if (history.length !== Math.max(0, chain.length - 1)) {
        markChanged(copy.finding_id, 'reviewed-history-length');
      }
      for (let chainIndex = 0; chainIndex < chain.length - 1; chainIndex += 1) {
        const previous = chain[chainIndex].document;
        const next = chain[chainIndex + 1].document;
        const previousResolution = previous.resolutions[copy.finding_id];
        const expectedHistory = {
          code: previousResolution.code,
          reason: previousResolution.reason,
          review: reviewPayload(previousResolution, previous.reviewed_at),
          superseded_at: next.reviewed_at,
        };
        if (JSON.stringify(canonical(history[chainIndex])) !== JSON.stringify(canonical(expectedHistory))) {
          markChanged(copy.finding_id, `reviewed-history-${chainIndex}`);
        }
      }
      if (Object.hasOwn(detail, 'original')) {
        if (detail.added) delete copy.afd_zurechnung;
        else copy.afd_zurechnung = detail.original;
        delete copy.afd_zurechnung_detail;
      }
    } else if (detail && Object.hasOwn(detail, 'original')) {
      const migration = migrationByField.afd_zurechnung;
      const rule = migration.rules.get(detail.original);
      const expectedCode = rule?.code ?? null;
      const expectedStatus = rule?.status;
      if (!manualIds.has(copy.finding_id) && (copy.afd_zurechnung !== expectedCode || detail.mapping_status !== expectedStatus)) {
        if (!changedIds.includes(copy.finding_id)) markChanged(copy.finding_id, 'field-check');
      }
      copy.afd_zurechnung = detail.original;
      delete copy.afd_zurechnung_detail;
    }

    for (const field of ['beweistufe_detail', 'evidence_grade_detail', 'beweisstaerke_detail']) {
      const value = copy[field];
      if (!value || value.mapping_status === 'unresolved') continue;
      const target = field === 'beweistufe_detail' ? 'beweistufe' : field === 'evidence_grade_detail' ? 'evidence_grade' : 'beweisstärke';
      if (value.added) delete copy[target];
      else copy[target] = value.original;
      delete copy[field];
    }
    const originalForLimit = detail?.original ?? before.afd_zurechnung;
    const limitRule = migrationByField.afd_zurechnung.rules.get(originalForLimit);
    const expectedLimit = limitRule?.preserve_flag;
    if (expectedLimit) {
      if (copy.afd_zurechnung_grenze !== expectedLimit) {
        if (!changedIds.includes(copy.finding_id)) markChanged(copy.finding_id, 'field-check');
      }
      delete copy.afd_zurechnung_grenze;
    } else if (Object.hasOwn(copy, 'afd_zurechnung_grenze')) {
      if (!changedIds.includes(copy.finding_id)) markChanged(copy.finding_id, 'field-check');
      delete copy.afd_zurechnung_grenze;
    }

    if (copy.relevanzbegruendung_review && !manualIds.has(copy.finding_id)) {
      const repair = relevanceChanges.get(copy.finding_id);
      if (!repair) throw new Error(`Kategorie-Reparatur-Original fehlt: ${copy.finding_id}`);
      // Restore only the documented original. Any other manipulation of the
      // repaired value or its review metadata remains visible in the comparison.
      if (copy.relevanzbegruendung !== repair.after.relevanzbegruendung) {
        markChanged(copy.finding_id, 'field-check');
      }
      if (JSON.stringify(canonical(copy.relevanzbegruendung_review)) !== JSON.stringify(canonical(repair.after.relevanzbegruendung_review))) {
        if (!changedIds.includes(copy.finding_id)) markChanged(copy.finding_id, 'field-check');
      }
      copy.relevanzbegruendung = repair.before.relevanzbegruendung;
      delete copy.relevanzbegruendung_review;
    }

    if (manualIds.has(copy.finding_id)) {
      const item = overlay[copy.finding_id];
      if (!item) throw new Error(`Overlay fehlt: ${copy.finding_id}`);
      const expected = expectedManualRows.get(copy.finding_id);
      // Manual attribution fields must match an independent expected record,
      // never the potentially manipulated current row itself.
      const fieldsToVerify = ['akteur', 'akteursebene', 'zeitraum', 'attribution_review'];
      if (copy.finding_id === 'FIND-040d6fc32b' || copy.finding_id === 'FIND-d80b336a64') {
        fieldsToVerify.push('originaltext', 'originaltext_auszug', 'exact_fundstelle');
      }
      for (const field of fieldsToVerify) {
        if (JSON.stringify(canonical(copy[field])) !== JSON.stringify(canonical(expected[field]))) {
          if (!changedIds.includes(copy.finding_id)) markChanged(copy.finding_id, `manual-field ${field}`);
        }
      }
      if (copy.finding_id === 'FIND-4105a92e37' || copy.finding_id === 'FIND-8d7fb3b52e') {
        copy.akteur = before.akteur;
        copy.akteursebene = before.akteursebene;
        copy.zeitraum = before.zeitraum;
      } else if (copy.finding_id === 'FIND-040d6fc32b' || copy.finding_id === 'FIND-d80b336a64') {
        const original = christinaChanges.get(copy.finding_id).before;
        for (const field of ['akteur', 'akteursebene', 'zeitraum', 'originaltext', 'originaltext_auszug', 'exact_fundstelle']) {
          if (Object.hasOwn(original, field)) copy[field] = original[field];
          else delete copy[field];
        }
      } else {
        const original = outcomeChanges.get(copy.finding_id).before;
        const categoryChange = recoveredChanges.get(copy.finding_id);
        const categoryOriginal = categoryChange?.before;
        const categoryReviewed = copy.relevanzbegruendung_review || categoryChange?.after?.relevanzbegruendung_review || recoveredCaseChanges.get(copy.finding_id);
        if (!categoryOriginal || !categoryReviewed) throw new Error(`Handakten-Original fehlt: ${copy.finding_id}`);
        for (const field of ['akteur', 'akteursebene', 'zeitraum']) copy[field] = original[field];
        if (copy.relevanzbegruendung_review) {
          if (copy.relevanzbegruendung !== categoryChange.after.relevanzbegruendung) {
            if (!changedIds.includes(copy.finding_id)) markChanged(copy.finding_id, 'field-check');
          }
          copy.relevanzbegruendung = copy.relevanzbegruendung_review.original;
          delete copy.relevanzbegruendung_review;
        } else {
          copy.relevanzbegruendung = categoryOriginal.relevanzbegruendung;
        }
      }
      delete copy.attribution_review;
    }

    if (JSON.stringify(canonical(copy)) !== JSON.stringify(canonical(before)) && !changedIds.includes(copy.finding_id)) {
      markChanged(copy.finding_id, 'field-check');
    }
    restored.push(copy);
    if (debug && changedIds.includes(copy.finding_id)) {
      console.error('ROUNDTRIP_DEBUG', copy.finding_id, JSON.stringify({ before, restored: copy }, null, 2));
    }
  }
  return {
    rows: current.length,
    exact_restored_rows: current.length - changedIds.length,
    mismatched_rows: changedIds.length,
    mismatched_ids: changedIds,
    manual_review_ids: MANUAL_REVIEW_IDS,
  };
}
