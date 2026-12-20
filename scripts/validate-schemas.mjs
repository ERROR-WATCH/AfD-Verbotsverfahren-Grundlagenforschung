#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ajv = new Ajv2020({ allErrors: true, strict: true });
for (const name of ['codebooks.generated.json', 'findings_art21.schema.json', 'source_inventory.schema.json']) {
  const schema = JSON.parse(fs.readFileSync(path.join(root, 'schema', name), 'utf8'));
  ajv.addSchema(schema, new URL(`schema/${name}`, `file://${root}/`).href);
}
const targets = [
  ['schema/findings_art21.schema.json', 'daten/findings_art21.jsonl'],
  ['schema/source_inventory.schema.json', 'daten/source_inventory.jsonl'],
];
const writeReport = process.argv.includes('--report');
const files = process.argv.slice(2).filter(arg => !arg.startsWith('--'));
const selected = files.length ? files : targets.map(([, data]) => data);
const schemaByData = new Map(targets.map(([schema, data]) => [data, schema]));
const report = { schema_dialect: 'https://json-schema.org/draft/2020-12/schema', files: [] };
let failed = false;

for (const relative of selected) {
  const schemaRelative = schemaByData.get(relative);
  if (!schemaRelative) throw new Error(`Kein Schema fuer ${relative} registriert`);
  const dataPath = path.resolve(root, relative);
  if (!dataPath.startsWith(`${root}${path.sep}`)) throw new Error(`Pfad ausserhalb des Repos: ${relative}`);
  const validate = ajv.getSchema(new URL(schemaRelative, `file://${root}/`).href)
    || ajv.getSchema(new URL(schemaRelative, `https://error-watch.github.io/AfD-Verbotsverfahren-Grundlagenforschung/`).href);
  const lines = fs.readFileSync(dataPath, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const errors = [];
  const unresolved = {};
  lines.forEach((line, index) => {
    let row;
    try {
      row = JSON.parse(line);
    } catch (error) {
      errors.push({ line: index + 1, message: `JSONL parse error: ${error.message}` });
      return;
    }
    if (!validate(row)) {
      for (const error of validate.errors || []) {
        errors.push({ line: index + 1, path: error.instancePath, message: error.message });
      }
    }
    for (const [key, value] of Object.entries(row)) {
      if (key.endsWith('_detail') && value?.mapping_status === 'unresolved') {
        unresolved[key] = (unresolved[key] || 0) + 1;
      }
    }
  });
  const result = { path: relative, schema: schemaRelative, lines: lines.length, errors: errors.length, unresolved, error_details: errors.slice(0, 100) };
  report.files.push(result);
  if (errors.length) failed = true;
  console.log(`${relative}: ${lines.length} Zeilen, ${errors.length} Schemafehler, unresolved=${JSON.stringify(unresolved)}`);
  for (const error of errors.slice(0, 10)) console.error(`  Zeile ${error.line} ${error.path || ''}: ${error.message}`);
}

if (writeReport) {
  const reportPath = path.join(root, 'reports', 'schema-validation.json');
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`Report: ${path.relative(root, reportPath)}`);
}
if (failed) process.exit(1);
