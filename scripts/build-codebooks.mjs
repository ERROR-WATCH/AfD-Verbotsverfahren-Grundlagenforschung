#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'methodik', 'codebooks.json');
const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
const check = process.argv.includes('--check');
const outputs = new Map();

function escapeMarkdown(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function renderMarkdown(book) {
  const lines = [
    `# CODEBOOK ${book.title}`,
    '',
    `Codebook-Version: ${source.version}. Kanonische Quelle: \`methodik/codebooks.json\`; erzeugt mit \`node scripts/build-codebooks.mjs\`.`,
    '',
    book.definition,
    '',
    '**Leseregel:** Die Beispiele sind schematische Erlaeuterungen und keine neuen Fallbelege. Quellenstaerke, Beweisklasse, Zurechnung und Rechtsstatus sind getrennte Dimensionen.',
    '',
  ];
  for (const value of book.values) {
    lines.push(
      `## \`${value.code}\` – ${value.label}`,
      '',
      `**Definition:** ${value.definition}`,
      '',
      `**Einschluss:** ${value.include}`,
      '',
      `**Abgrenzung:** ${value.exclude}`,
      '',
      `**Gegenbeispiel:** ${value.counterexample}`,
      '',
      `**Beispiel:** ${value.example}`,
      '',
    );
    if (value.article21_fields) {
      lines.push(`**Art.-21-Felder:** ${value.article21_fields.map(field => `\`${field}\``).join(', ')}`, '');
    }
    if (value.repo_status) {
      lines.push(`**Repo-Status:** \`${value.repo_status}\` (kein Verfahrensstatus)`, '');
    }
  }
  return `${lines.join('\n').trimEnd()}\n`;
}

const definitions = {};
for (const book of source.codebooks) {
  const codes = book.values.map(value => value.code);
  if (new Set(codes).size !== codes.length) throw new Error(`Doppelte Codes in ${book.id}`);
  definitions[book.id] = {
    description: book.definition,
    enum: codes,
  };
  definitions[`${book.id}_label`] = {
    description: `Anzeige-Label fuer ${book.title}; nicht mit dem maschinenlesbaren Code verwechseln.`,
    enum: book.values.map(value => value.label),
  };
  const markdownPath = path.join(root, 'methodik', book.output);
  outputs.set(markdownPath, renderMarkdown(book));
}

const generated = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://error-watch.github.io/AfD-Verbotsverfahren-Grundlagenforschung/schema/codebooks.generated.json',
  title: 'Generierte kanonische Codebook-Definitionen',
  description: `Erzeugt aus methodik/codebooks.json Version ${source.version}; nicht manuell bearbeiten.`,
  type: 'object',
  $defs: definitions,
};
outputs.set(path.join(root, 'schema', 'codebooks.generated.json'), `${JSON.stringify(generated, null, 2)}\n`);

const failures = [];
for (const [file, content] of outputs) {
  if (check) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) {
      failures.push(path.relative(root, file));
    }
  } else {
    fs.writeFileSync(file, content);
  }
}

if (failures.length) {
  console.error(`Codebook-Drift in ${failures.length} Dateien: ${failures.join(', ')}`);
  console.error('Nach einer beabsichtigten Aenderung: node scripts/build-codebooks.mjs');
  process.exit(1);
}
console.log(check
  ? `Codebook-Driftcheck OK: ${outputs.size} generierte Dateien aktuell.`
  : `Codebooks generiert: ${outputs.size} Dateien aus ${source.codebooks.length} Codebooks.`);
