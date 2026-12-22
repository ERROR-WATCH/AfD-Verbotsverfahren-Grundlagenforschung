#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const allowlist = JSON.parse(fs.readFileSync(path.join(root, 'scripts/secret-scan-allowlist.json'), 'utf8'));
const patterns = [
  ['Google API Key', /AIza[0-9A-Za-z_-]{30,}/g],
  ['GitHub token', /github_pat_[0-9A-Za-z_]{40,}|gh[pousr]_[0-9A-Za-z]{30,}/g],
  ['AWS access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g],
  ['Slack token', /xox[baprs]-[0-9A-Za-z-]{20,}/g],
  ['Private key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/g],
];
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .split('\0')
  .filter(Boolean);
const findings = [];
const reviewed = [];

for (const file of files) {
  let stat;
  try {
    stat = fs.statSync(path.join(root, file));
  } catch {
    continue;
  }
  if (!stat.isFile()) continue;
  const content = fs.readFileSync(path.join(root, file));
  if (content.includes(0)) continue;
  const text = content.toString('utf8');
  for (const [type, pattern] of patterns) {
    for (const match of text.matchAll(pattern)) {
      const value = match[0];
      const valueHash = sha256(value);
      const candidates = allowlist.entries.filter(entry =>
        entry.type === type && entry.file === file && entry.value_sha256 === valueHash
      );
      const entry = candidates.find(candidate => {
        const occurrences = text.split(value).length - 1;
        return sha256(content) === candidate.file_sha256
          && occurrences === candidate.occurrences
          && (type !== 'Google API Key'
            || ((text.match(/GOOGLE_MAPS_API_KEY/g) || []).length === candidate.configuration_occurrences
              && (text.match(/maps\/api\/staticmap\?key=/g) || []).length === candidate.static_map_url_occurrences));
      });
      if (entry) {
        const key = `${entry.id}:${valueHash}`;
        if (!reviewed.some(item => item.key === key)) reviewed.push({ key, id: entry.id, file, type, value_sha256: valueHash });
      } else {
        findings.push({ file, type, value_sha256: valueHash });
      }
    }
  }
}

if (findings.length) {
  console.error('Secret scan failed. Betroffene Dateien (Werte werden nicht ausgegeben):');
  for (const finding of findings) console.error(`- ${finding.file}: ${finding.type} (SHA-256 ${finding.value_sha256})`);
  process.exit(1);
}
console.log(`Secret scan OK: ${files.length} versionierte Pfade, 0 nicht freigegebene Treffer.`);
for (const item of reviewed) {
  console.log(`Reviewte Archiv-Ausnahme: ${item.id} in ${item.file} (Wert-Hash ${item.value_sha256}); Gültigkeit/Beschränkungen offline nicht geprüft.`);
}
