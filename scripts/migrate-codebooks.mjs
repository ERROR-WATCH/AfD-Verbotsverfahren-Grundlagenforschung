#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mapping = JSON.parse(fs.readFileSync(path.join(root, 'methodik', 'codebook_migrations.json'), 'utf8'));
const codebooks = JSON.parse(fs.readFileSync(path.join(root, 'methodik', 'codebooks.json'), 'utf8'));
const apply = process.argv.includes('--apply');
const files = process.argv.slice(2).filter(arg => !arg.startsWith('--'));
const targets = files.length ? files : ['daten/findings_art21.jsonl', 'daten/source_inventory.jsonl'];
const allowedCodes = Object.fromEntries(codebooks.codebooks.map(book => [book.id, new Set(book.values.map(value => value.code))]));

export function migrateRow(input) {
  const row = JSON.parse(JSON.stringify(input));
  const changes = [];
  const reviews = [];

  for (const [field, config] of Object.entries(mapping.fields)) {
    if (Object.hasOwn(row, config.detail_field)) continue;
    const rules = new Map(config.rules.map(rule => [rule.original, rule]));
    const fieldWasPresent = Object.hasOwn(row, field);
    let present = fieldWasPresent;
    let original = row[field];
    let sourceField = field;

    if ((!present || original === null || original === '') && config.fallback_field && row[config.fallback_field] !== undefined && row[config.fallback_field] !== null) {
      original = row[config.fallback_field];
      sourceField = config.fallback_field;
      present = true;
    }
    if (!present) continue;

    const rule = rules.get(original);
    if (!rule) {
      throw new Error(`Keine Migration fuer ${field}=${JSON.stringify(original)}`);
    }
    if (rule.code !== null && !allowedCodes[config.dimension].has(rule.code)) {
      throw new Error(`Unbekannter Zielcode ${rule.code} fuer ${config.dimension}`);
    }

    const unchanged = sourceField === field && original === rule.code;
    if (unchanged) continue;

    row[field] = rule.code;
    const detail = {
      original: fieldWasPresent ? original : null,
      source_field: sourceField,
      mapping_status: rule.status,
      reason: rule.reason,
      added: !fieldWasPresent,
      derived_from: fieldWasPresent ? null : original,
    };
    row[config.detail_field] = { ...detail, ...(row[config.detail_field] || {}) };
    if (rule.preserve_flag) row.afd_zurechnung_grenze = rule.preserve_flag;
    changes.push({ field, from: original, to: rule.code, status: rule.status });
    if (rule.status === 'unresolved') reviews.push({ field, original, reason: rule.reason });
  }

  if (Object.hasOwn(row, 'beweisklasse') && !allowedCodes.beweisklasse.has(row.beweisklasse)) {
    throw new Error(`Unbekannte Beweisklasse: ${row.beweisklasse}`);
  }
  return { row, changes, reviews };
}

export function migrateJsonl(text) {
  const output = [];
  const changes = [];
  const reviews = [];
  const lines = text.split('\n');
  const trailingNewline = lines.at(-1) === '';
  const contentLines = trailingNewline ? lines.slice(0, -1) : lines;
  contentLines.forEach((line, index) => {
    if (!line) throw new Error(`Leere JSONL-Zeile ${index + 1}`);
    const input = JSON.parse(line);
    const result = migrateRow(input);
    output.push(result.changes.length ? JSON.stringify(result.row) : line);
    for (const change of result.changes) changes.push({ line: index + 1, ...change });
    for (const review of result.reviews) reviews.push({ line: index + 1, ...review });
  });
  return {
    text: output.join('\n') + (trailingNewline ? '\n' : ''),
    changes,
    reviews,
    lines: contentLines.length,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = { apply, files: [] };
  for (const relative of targets) {
    const file = path.resolve(root, relative);
    if (!file.startsWith(`${root}${path.sep}`)) throw new Error(`Pfad ausserhalb des Repos: ${relative}`);
    const before = fs.readFileSync(file, 'utf8');
    const result = migrateJsonl(before);
    const second = migrateJsonl(result.text);
    if (second.changes.length) throw new Error(`Migration nicht idempotent: ${relative}`);
    report.files.push({
      path: relative,
      lines: result.lines,
      changed_rows: new Set(result.changes.map(change => change.line)).size,
      changes: result.changes.length,
      unresolved: result.reviews.length,
      byte_identical: before === result.text,
    });
    if (apply && before !== result.text) fs.writeFileSync(file, result.text);
  }
  console.log(JSON.stringify(report, null, 2));
  if (!apply) console.log('Dry-run: keine Dateien geschrieben. Mit --apply [dateien...] migrieren.');
}
