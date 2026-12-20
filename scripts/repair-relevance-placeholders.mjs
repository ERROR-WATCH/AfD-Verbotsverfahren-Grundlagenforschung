#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogDir = process.env.ATTRIBUTION_CATALOG_DIR || path.join(root, 'daten/attribution_review_2026-12-20/catalog-2026-12-20');
const apply = process.argv.includes('--apply');
const placeholder = 'Aus dem Quote-Korpus extrahierter Einzelfund.';
const findingsPath = path.join(root, 'daten/findings_art21.jsonl');
const reviewDir = path.join(root, 'daten/attribution_review_2026-12-20');

function decodeHtml(value) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#039': "'" };
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const hex = entity[1].toLowerCase() === 'x';
      return String.fromCodePoint(Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10));
    }
    return entities[entity.toLowerCase()] ?? match;
  });
}

function fold(value) {
  return decodeHtml(value || '')
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function categoryTokens(value) {
  return new Set(fold(value).split(' ').filter(token => token && !['und', 'oder'].includes(token)));
}

function sameTokens(left, right) {
  const a = categoryTokens(left);
  const b = categoryTokens(right);
  return a.size === b.size && [...a].every(token => b.has(token));
}

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

const catalog = new Map();
for (const name of fs.readdirSync(catalogDir).filter(name => /^(?:page-)?\d+\.html$/.test(name)).sort()) {
  const page = Number.parseInt(name.match(/\d+/)[0], 10);
  const source = fs.readFileSync(path.join(catalogDir, name), 'utf8');
  for (const match of source.matchAll(/<tr\b[\s\S]*?<\/tr>/g)) {
    const block = match[0];
    const ids = [...block.matchAll(/https:\/\/afd-verbot\.de\/beweise\/(\d+)/g)].map(item => item[1]);
    const titles = [...block.matchAll(/\btitle="([^"]*)"/g)].map(item => decodeHtml(item[1]));
    if (new Set(ids).size !== 1 || titles.length < 3) continue;
    const handakte = ids[0];
    const record = {
      handakte,
      actor: titles[0],
      categories: titles[1],
      quote: titles[2],
      catalogPage: page,
      catalogUrl: `https://afd-verbot.de/api/accusations?page=${page}`,
      proofUrl: `https://afd-verbot.de/beweise/${handakte}`,
      rowSha256: sha256(block),
    };
    const existing = catalog.get(handakte) || [];
    existing.push(record);
    catalog.set(handakte, existing);
  }
}

const input = fs.readFileSync(findingsPath, 'utf8');
const lines = input.split('\n');
const trailingNewline = lines.at(-1) === '';
const contentLines = trailingNewline ? lines.slice(0, -1) : lines;
const output = [];
const changes = [];
const skipped = [];
let remainingPlaceholders = 0;

contentLines.forEach((line, index) => {
  const row = JSON.parse(line);
  if (row.relevanzbegruendung !== placeholder) {
    output.push(line);
    return;
  }
  remainingPlaceholders += 1;
  const occurrences = catalog.get(String(row.handakte)) || [];
  const localPath = path.join(root, row.source_path);
  if (occurrences.length !== 1 || !fs.existsSync(localPath)) {
    skipped.push({ finding_id: row.finding_id, reason: 'no_unambiguous_catalog_row_or_local_proof', catalog_occurrences: occurrences.length });
    output.push(line);
    return;
  }
  const online = occurrences[0];
  const local = fs.readFileSync(localPath, 'utf8');
  const preamble = local.match(/nachgegangen\s+zu sein:\s*([\s\S]*?)\.\s*(?:\n\s*\n|\n\s*Beweisstück)/);
  const proof = local.match(/Beweisstück\s*([\s\S]*?)\s*Quelle:/);
  if (!preamble || !proof) {
    skipped.push({ finding_id: row.finding_id, reason: 'local_preamble_or_proof_not_parseable' });
    output.push(line);
    return;
  }
  const localCategories = preamble[1].replace(/\s+/g, ' ').trim();
  if (!sameTokens(localCategories, online.categories) || fold(proof[1]) !== fold(online.quote)) {
    skipped.push({ finding_id: row.finding_id, reason: 'category_or_proof_text_conflict' });
    output.push(line);
    return;
  }

  const before = JSON.parse(JSON.stringify(row));
  row.relevanzbegruendung = online.categories;
  row.relevanzbegruendung_review = {
    status: 'repaired_from_matching_local_proof_and_catalog',
    original: placeholder,
    local_source_path: row.source_path,
    local_preamble_categories: localCategories,
    local_proof_sha256: sha256(fold(proof[1])),
    catalog_url: online.catalogUrl,
    catalog_page: online.catalogPage,
    catalog_row_sha256: online.rowSha256,
    catalog_quote_sha256: sha256(fold(online.quote)),
    proof_url: online.proofUrl,
    proof_text_match: true,
    category_match: true,
    scope: 'Nur Kategorienfeld; keine Aussage zu Urheber, Rolle, Zurechnung, Datum oder Rechtsstatus.',
  };
  output.push(JSON.stringify(row));
  changes.push({ line: index + 1, finding_id: row.finding_id, before, after: row });
});

const result = `${output.join('\n')}${trailingNewline ? '\n' : ''}`;
const report = {
  apply,
  catalog_dir: catalogDir,
  changed_rows: changes.length,
  remaining_placeholders_before: remainingPlaceholders,
  remaining_placeholders_after: remainingPlaceholders - changes.length,
  skipped,
  finding_ids: changes.map(change => change.finding_id),
  before_sha256: sha256(input),
  after_sha256: sha256(result),
  scope: 'Ausschliesslich relevanzbegruendung und deren Review-Nachweis; keine Aenderung von Zurechnung, Akteur, Datum oder Beweisstufe.',
};
console.log(JSON.stringify({ ...report, finding_ids: `${changes.length} IDs` }, null, 2));

if (apply) {
  const reportPath = path.join(reviewDir, 'relevance-placeholder-repair.json');
  const hasOpenItems = report.remaining_placeholders_after > 0 || skipped.length > 0;
  if (hasOpenItems) {
    // Current unresolved run gets its own report; the historical proof remains
    // untouched. Automation must not treat open placeholders as success.
    fs.mkdirSync(reviewDir, { recursive: true });
    const stamp = report.after_sha256.slice(0, 12);
    const openReportPath = path.join(reviewDir, `relevance-placeholder-open-${stamp}.json`);
    fs.writeFileSync(openReportPath, `${JSON.stringify({ summary: report, changes, skipped }, null, 2)}\n`);
    console.error(`Offene Platzhalter/Übersprungen: ${report.remaining_placeholders_after}/${skipped.length}. Laufbericht: ${openReportPath}`);
    process.exitCode = 2;
  }
  if (changes.length) {
    if (!hasOpenItems) fs.writeFileSync(findingsPath, result);
    fs.mkdirSync(reviewDir, { recursive: true });
    let previous = null;
    if (fs.existsSync(reportPath)) previous = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const previousCount = previous?.summary?.changed_rows || 0;
    const sameBaseline = previous?.summary?.before_sha256 === report.before_sha256;
    if (previousCount && !sameBaseline && !hasOpenItems) {
      // A later, different repair run is a new evidence generation. Never
      // replace the earlier proof report or mix its before/after rows.
      const stamp = report.after_sha256.slice(0, 12);
      const versionedPath = path.join(reviewDir, `relevance-placeholder-repair-${stamp}.json`);
      fs.writeFileSync(versionedPath, `${JSON.stringify({ summary: report, changes }, null, 2)}\n`);
      console.log(`Neuer Reparaturlauf versioniert: ${versionedPath}; vorheriger Nachweis mit ${previousCount} Fällen bleibt unverändert.`);
    } else {
      fs.writeFileSync(reportPath, `${JSON.stringify({ summary: report, changes }, null, 2)}\n`);
    }
  } else {
    let preserved = false;
    if (fs.existsSync(reportPath)) {
      const previous = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      preserved = previous.summary?.changed_rows > 0 && previous.changes?.length === previous.summary.changed_rows;
    }
    if (!preserved) throw new Error('No-op wuerde einen vorhandenen Reparatur-Nachweis verlieren oder es existiert keiner; Bericht nicht überschrieben.');
    console.log(`No-op: ${reportPath} mit ${JSON.parse(fs.readFileSync(reportPath, 'utf8')).summary.changed_rows} dokumentierten Reparaturen unveraendert belassen.`);
  }
} else {
  console.log('Dry-run: keine Dateien geschrieben. Mit --apply reparieren.');
}
