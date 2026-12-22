#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const TOKEN = 'belegtes_akteurs_quellen_finding';
const DEFAULT_TARGET = 'daten/attribution_review_2026-12-20/acquisition-2026-12-22';

function args(argv) {
  const result = { apply: false, json: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--apply') result.apply = true;
    else if (arg === '--json') result.json = true;
    else if (arg === '--source') result.source = argv[++i];
    else if (arg === '--baseline') result.baseline = argv[++i];
    else if (arg === '--repo') result.repo = argv[++i];
    else if (arg === '--target') result.target = argv[++i];
    else throw new Error(`Unbekannte Option: ${arg}`);
  }
  return result;
}

function readJsonl(file) {
  return fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

function sha256(data) {
  return createHash('sha256').update(data).digest('hex');
}

function titleOf(data) {
  const match = data.toString('utf8').match(/<title>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : '';
}

function isTarget(row) {
  return row.afd_zurechnung === TOKEN || row.afd_zurechnung_detail?.original === TOKEN;
}

function candidatePaths(source, id) {
  return [
    path.join(source, 'sequential', 'numeric', `${id}.html`),
    path.join(source, 'proofs', 'numeric', `${id}.html`),
    path.join(source, 'samples', `proof-${id}.html`),
    path.join(source, 'samples', `${id}.html`),
    path.join(source, 'samples', `${id}-current.html`),
  ].filter((file) => fs.existsSync(file));
}

function plan(options) {
  const source = path.resolve(options.source);
  const baseline = path.resolve(options.baseline);
  const repo = path.resolve(options.repo || process.cwd());
  const target = path.resolve(options.target || path.join(repo, DEFAULT_TARGET));
  const baselineRows = readJsonl(baseline);
  const required = [...new Set(baselineRows.filter(isTarget)
    .map((row) => row.handakte)
    .filter((id) => id !== undefined && id !== null && String(id).length > 0)
    .map((id) => String(id)))]
    .sort((a, b) => Number(a) - Number(b));
  const manifestPath = path.join(source, 'sequential', 'manifest.jsonl');
  const manifestRows = readJsonl(manifestPath).filter((row) => row.kind === 'numeric_proof');
  const byId = new Map();
  for (const row of manifestRows) {
    const id = String(row.handakte ?? row.key?.split(':').at(-1));
    if (!byId.has(id)) byId.set(id, []);
    byId.get(id).push(row);
  }
  const rows = [];
  const missing = [];
  for (const id of required) {
    const candidates = candidatePaths(source, id);
    const manifest = byId.get(id) || [];
    let selected = null;
    for (const file of candidates) {
      const data = fs.readFileSync(file);
      const hash = sha256(data);
      const manifestRow = manifest.find((row) => row.sha256 === hash);
      if (manifestRow) {
        selected = { file, data, hash, manifestRow };
        break;
      }
    }
    if (!selected) {
      missing.push(id);
      continue;
    }
    const title = titleOf(selected.data);
    const titleId = title.match(/Beweis #(\d+)/i)?.[1];
    const valid = titleId === id;
    rows.push({
      handakte: id,
      url: selected.manifestRow.url || `https://afd-verbot.de/beweise/${id}`,
      status: selected.manifestRow.status,
      bytes: selected.data.length,
      sha256: selected.hash,
      title,
      proof_title_valid: valid,
      review_status: valid ? 'downloaded_not_attribution_reviewed' : 'http_404_documented',
      source_cache: path.relative(source, selected.file).split(path.sep).join('/'),
      retrieved_at: selected.manifestRow.retrieved_at || null,
      manifest_key: selected.manifestRow.key || `numeric:${id}`,
    });
  }
  const keys = manifestRows.map((row) => row.key);
  const duplicateKeys = [...new Set(keys.filter((key, index) => keys.indexOf(key) !== index))];
  const summary = {
    required_unique: required.length,
    covered_required: rows.length,
    remaining_required: missing.length,
    missing_ids: missing,
    valid_proof_titles: rows.filter((row) => row.proof_title_valid).length,
    http_404: rows.filter((row) => row.status === 404).length,
    http_404_ids: rows.filter((row) => row.status === 404).map((row) => row.handakte),
    sample_only: rows.filter((row) => row.source_cache.startsWith('samples/')).length,
    manifest_rows: manifestRows.length,
    duplicate_manifest_keys: duplicateKeys,
    bytes: rows.reduce((total, row) => total + row.bytes, 0),
    target,
  };
  return { source, baseline, repo, target, rows, summary, manifestPath };
}

function writeIfChanged(file, content) {
  if (fs.existsSync(file) && fs.readFileSync(file).equals(content)) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function filesBelow(directory) {
  const result = [];
  function walk(current, relative = '') {
    if (!fs.existsSync(current)) return;
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const absolute = path.join(current, entry.name);
      const rel = path.join(relative, entry.name);
      if (entry.isDirectory()) walk(absolute, rel);
      else result.push({ absolute, relative: rel.split(path.sep).join('/') });
    }
  }
  walk(directory);
  return result.sort((a, b) => a.relative.localeCompare(b.relative));
}

function applyPlan(result) {
  if (result.summary.remaining_required > 0) {
    throw new Error(`Unvollständige Pflichtabdeckung; fehlende IDs: ${result.summary.missing_ids.join(', ')}`);
  }
  const destinations = result.rows.map((row) => ({
    row,
    file: path.join(result.target, 'numeric', `${row.handakte}.html`),
  }));
  for (const { row, file } of destinations) {
    if (fs.existsSync(file) && sha256(fs.readFileSync(file)) !== row.sha256) {
      throw new Error(`Bestandsdatei weicht ab und wird nicht überschrieben: ${file}`);
    }
  }
  for (const { row, file } of destinations) {
    if (!fs.existsSync(file)) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const sourceFile = path.join(result.source, row.source_cache);
      fs.copyFileSync(sourceFile, file);
    }
  }
  const manifest = `${result.rows.map((row) => JSON.stringify(row)).join('\n')}\n`;
  writeIfChanged(path.join(result.target, 'manifest.jsonl'), Buffer.from(manifest));

  const retrySource = path.join(result.source, 'retry-2026-12-22');
  const retryManifestPath = path.join(retrySource, 'manifest.jsonl');
  const retryRows = fs.existsSync(retryManifestPath) ? readJsonl(retryManifestPath) : [];
  for (const row of retryRows) {
    if (!row.handakte) continue;
    const sourceFile = path.join(retrySource, `${row.handakte}.html`);
    if (!fs.existsSync(sourceFile)) throw new Error(`Retry-Datei fehlt: ${sourceFile}`);
    const destination = path.join(result.target, 'retries', '2026-12-22', `${row.handakte}.html`);
    const data = fs.readFileSync(sourceFile);
    if (fs.existsSync(destination) && !fs.readFileSync(destination).equals(data)) {
      throw new Error(`Retry-Bestandsdatei weicht ab und wird nicht überschrieben: ${destination}`);
    }
    if (!fs.existsSync(destination)) {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(sourceFile, destination);
    }
  }
  if (retryRows.length) {
    writeIfChanged(
      path.join(result.target, 'retry-2026-12-22.jsonl'),
      Buffer.from(`${retryRows.map((row) => JSON.stringify(row)).join('\n')}\n`),
    );
  }
  const metadata = {
    script: 'scripts/consolidate-acquisition.mjs',
    scope: 'numeric_handakten_required_by_baseline',
    baseline_sha256: sha256(fs.readFileSync(result.baseline)),
    source_manifest_sha256: sha256(fs.readFileSync(result.manifestPath)),
    required_unique: result.summary.required_unique,
    covered_required: result.summary.covered_required,
    remaining_required: result.summary.remaining_required,
    valid_proof_titles: result.summary.valid_proof_titles,
    http_404_ids: result.summary.http_404_ids,
    sample_only: result.summary.sample_only,
    retry_count: retryRows.length,
    note: 'Downloadabdeckung ist keine fachliche Attribution-Prüfung; HTTP-404-Antworten bleiben dokumentierte Lücken.',
  };
  writeIfChanged(
    path.join(result.target, 'consolidation-metadata.json'),
    Buffer.from(`${JSON.stringify(metadata, null, 2)}\n`),
  );
  const sums = filesBelow(result.target)
    .filter((entry) => entry.relative !== 'SHA256SUMS.txt')
    .map((entry) => `${sha256(fs.readFileSync(entry.absolute))}  ${entry.relative}`)
    .join('\n');
  writeIfChanged(path.join(result.target, 'SHA256SUMS.txt'), Buffer.from(`${sums}\n`));
}

function main() {
  const options = args(process.argv.slice(2));
  if (!options.source || !options.baseline) throw new Error('--source und --baseline sind erforderlich');
  const result = plan(options);
  if (options.apply) applyPlan(result);
  process.stdout.write(`${JSON.stringify(result.summary, null, 2)}\n`);
}

try {
  main();
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
}
