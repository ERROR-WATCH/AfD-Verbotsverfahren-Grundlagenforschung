import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import Ajv2020 from 'ajv/dist/2020.js';
import { migrateRow, migrateJsonl } from '../scripts/migrate-codebooks.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const json = relative => JSON.parse(read(relative));
const codebooks = json('methodik/codebooks.json');
const generated = json('schema/codebooks.generated.json');

function validator(schemaRelative) {
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  for (const name of ['codebooks.generated.json', 'findings_art21.schema.json', 'source_inventory.schema.json']) {
    ajv.addSchema(json(`schema/${name}`), new URL(`schema/${name}`, `file://${root}/`).href);
  }
  return ajv.getSchema(new URL(schemaRelative, `file://${root}/`).href);
}

const validateFinding = validator('schema/findings_art21.schema.json');
const validateSource = validator('schema/source_inventory.schema.json');
const baseFinding = { finding_id: 'FIND-TEST', source_id: 'SRC-TEST' };
const baseSource = { source_id: 'SRC-TEST', repo_path: null };

test('kanonische Codebooks haben eindeutige Codes und vollstaendige Erlaeuterungen', () => {
  assert.equal(codebooks.codebooks.length, 7);
  for (const book of codebooks.codebooks) {
    const codes = book.values.map(value => value.code);
    assert.equal(new Set(codes).size, codes.length, book.id);
    for (const value of book.values) {
      for (const field of ['definition', 'include', 'exclude', 'counterexample', 'example']) {
        assert.ok(value[field]?.length > 20, `${book.id}/${value.code}: ${field}`);
      }
      assert.match(value.example, /^Schematisch:/, `${book.id}/${value.code}`);
    }
    assert.deepEqual(generated.$defs[book.id].enum, codes);
  }
});

test('Codebook-Generator meldet keinen Drift', () => {
  const output = execFileSync(process.execPath, ['scripts/build-codebooks.mjs', '--check'], { cwd: root, encoding: 'utf8' });
  assert.match(output, /Driftcheck OK/);
});

test('Findings-Schema akzeptiert kanonische Werte und getrennte Beweisklasse', () => {
  const row = { ...baseFinding, afd_zurechnung: 'direkt', beweistufe: 'A', beweisklasse: 'E' };
  assert.equal(validateFinding(row), true, JSON.stringify(validateFinding.errors));
});

test('Findings-Schema lehnt unbekannte Enum-Werte ab', () => {
  for (const row of [
    { ...baseFinding, afd_zurechnung: 'belegtes_akteurs_quellen_finding' },
    { ...baseFinding, beweistufe: 'A/B' },
    { ...baseFinding, beweisklasse: 'F' },
  ]) {
    assert.equal(validateFinding(row), false);
  }
});

test('Null ist nur mit unresolved-Detail zulaessig', () => {
  assert.equal(validateFinding({ ...baseFinding, afd_zurechnung: null }), false);
  assert.equal(validateFinding({
    ...baseFinding,
    afd_zurechnung: null,
    afd_zurechnung_detail: { original: 'alt', source_field: 'afd_zurechnung', mapping_status: 'reviewed_alias', reason: 'falsch' },
  }), false);
  assert.equal(validateFinding({
    ...baseFinding,
    afd_zurechnung: null,
    afd_zurechnung_detail: { original: 'alt', source_field: 'afd_zurechnung', mapping_status: 'unresolved', reason: 'manuelle Pruefung' },
  }), true, JSON.stringify(validateFinding.errors));
});

test('Reviewed-Abschluss ist vom technischen unresolved-Status getrennt', () => {
  const detail = { original: 'alt', source_field: 'afd_zurechnung', mapping_status: 'reviewed', reason: 'Fallbezogen geprueft' };
  assert.equal(validateFinding({ ...baseFinding, afd_zurechnung: 'unklar', afd_zurechnung_detail: detail }), true, JSON.stringify(validateFinding.errors));
  assert.equal(validateFinding({ ...baseFinding, afd_zurechnung: null, afd_zurechnung_detail: detail }), false);
});

test('Quelleninventar trennt A–F-Quellenstaerke und A–E-Beweisklasse', () => {
  assert.equal(validateSource({ ...baseSource, beweisstärke: 'F', beweisklasse: 'A' }), true);
  assert.equal(validateSource({ ...baseSource, beweisstärke: 'A/B' }), false);
  assert.equal(validateSource({ ...baseSource, beweisklasse: 'F' }), false);
});

test('Exakte Werte bleiben ohne kuenstliche Detailobjekte unveraendert', () => {
  const input = { ...baseFinding, afd_zurechnung: 'direkt', beweistufe: 'A' };
  const result = migrateRow(input);
  assert.deepEqual(result.row, input);
  assert.equal(result.changes.length, 0);
});

test('Eindeutiger Alias bleibt mit Original und Status erhalten', () => {
  const result = migrateRow({ ...baseFinding, afd_zurechnung: 'direkt_personenbezug' });
  assert.equal(result.row.afd_zurechnung, 'direkt');
  assert.equal(result.row.afd_zurechnung_detail.original, 'direkt_personenbezug');
  assert.equal(result.row.afd_zurechnung_detail.mapping_status, 'reviewed_alias');
});

test('Unbestimmter Akteurs-Token wird nicht als direkt geraten', () => {
  const result = migrateRow({ ...baseFinding, afd_zurechnung: 'belegtes_akteurs_quellen_finding' });
  assert.equal(result.row.afd_zurechnung, null);
  assert.equal(result.row.afd_zurechnung_detail.mapping_status, 'unresolved');
  assert.equal(result.row.afd_zurechnung_detail.original, 'belegtes_akteurs_quellen_finding');
});

test('Fehlende Beweisstufe nutzt vorhandenen evidence_grade eindeutig', () => {
  const result = migrateRow({ ...baseFinding, evidence_grade: 'B' });
  assert.equal(result.row.beweistufe, 'B');
  assert.equal(result.row.beweistufe_detail.source_field, 'evidence_grade');
  assert.equal(result.row.beweistufe_detail.original, null);
  assert.equal(result.row.beweistufe_detail.added, true);
  assert.equal(result.row.beweistufe_detail.derived_from, 'B');
  assert.equal(result.row.evidence_grade, 'B');
});

test('Konflikt zwischen beweistufe und evidence_grade wird nicht still ueberschrieben', () => {
  const result = migrateRow({ ...baseFinding, beweistufe: 'A', evidence_grade: 'B' });
  assert.equal(result.row.beweistufe, 'A');
  assert.equal(result.row.evidence_grade, 'B');
});

test('Kontextzahl behält ihre maschinenlesbare Zurechnungsgrenze ohne geratenen Fachcode', () => {
  const result = migrateRow({
    ...baseFinding,
    afd_zurechnung: 'kontextzahl_keine_afd_tat',
    finding_level: 'aggregate',
  });
  assert.equal(result.row.afd_zurechnung, null);
  assert.equal(result.row.afd_zurechnung_grenze, 'keine_automatische_afd_tatzurechnung');
  assert.equal(result.row.afd_zurechnung_detail.original, 'kontextzahl_keine_afd_tat');
  assert.equal(validateFinding(result.row), true, JSON.stringify(validateFinding.errors));
});

test('Unbekannte Werte und ungueltige Beweisklassen stoppen die Migration', () => {
  assert.throws(() => migrateRow({ ...baseFinding, afd_zurechnung: 'neu_ohne_review' }), /Keine Migration/);
  assert.throws(() => migrateRow({ ...baseFinding, beweisklasse: 'F' }), /Unbekannte Beweisklasse/);
});

test('JSONL-Migration ist idempotent und laesst unberuehrte Zeilen byte-identisch', () => {
  const exact = `${JSON.stringify({ ...baseFinding, afd_zurechnung: 'direkt', beweistufe: 'A' })}\n`;
  const alias = `${JSON.stringify({ ...baseFinding, finding_id: 'FIND-TEST-2', afd_zurechnung: 'direkt_personell', beweistufe: 'E' })}\n`;
  const first = migrateJsonl(exact + alias);
  assert.ok(first.text.startsWith(exact));
  assert.equal(first.changes.length, 1);
  const second = migrateJsonl(first.text);
  assert.equal(second.text, first.text);
  assert.equal(second.changes.length, 0);
});

test('Alle realen Findings und Inventare bestehen die Schema-Validierung', () => {
  for (const [file, validate] of [
    ['daten/findings_art21.jsonl', validateFinding],
    ['daten/source_inventory.jsonl', validateSource],
  ]) {
    const lines = read(file).trimEnd().split('\n');
    lines.forEach((line, index) => {
      const row = JSON.parse(line);
      assert.equal(validate(row), true, `${file}:${index + 1}: ${JSON.stringify(validate.errors)}`);
    });
  }
});

test('Produktive Migration ist idempotent und source_master bleibt unveraendert', () => {
  const findings = read('daten/findings_art21.jsonl');
  const inventory = read('daten/source_inventory.jsonl');
  assert.equal(migrateJsonl(findings).changes.length, 0);
  assert.equal(migrateJsonl(inventory).text, inventory);
  const headMaster = execFileSync('git', ['show', 'HEAD:daten/source_master.jsonl'], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  assert.equal(read('daten/source_master.jsonl'), headMaster);
});
