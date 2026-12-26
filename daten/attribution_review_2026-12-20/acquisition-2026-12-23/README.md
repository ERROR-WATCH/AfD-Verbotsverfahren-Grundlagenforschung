# Primärquellen-Beschaffung und strenge Adjudikation – 23.12.2026

## Scope und Vorgängerstand

Dieses Paket bearbeitet die **2.478 fachlich `unklar`** Fälle aus `../attribution-resolutions-2026-12-22.json` in **82 Batches**. Die bisherige Resolution bleibt unverändert; die neue Resolution `../attribution-resolutions-2026-12-23.json` verweist mit `supersedes` auf sie. Bei der Migration bleiben Originalwerte erhalten und die jeweils vorherige Bewertung wird in `review_history` versioniert.

## Gemessenes Ergebnis

- **337 streng adjudicierte Accepts** mit positiver Zurechnung; nur diese Fälle werden hochgestuft.
- **445 Candidate-Rejects** nach unabhängiger Verifikation oder strenger Adjudikation.
- **1.449 unabhängig bestätigte Negative** und **247 Negative-only-Recherchefälle** ohne positiven Kandidaten.
- Verbleibend fachlich `unklar`: **2.141**; davon Status `not_procurable`: **498**. Diese Fälle sind begründet offen, nicht geraten oder schöngefärbt.
- Codeverteilung im Bearbeitungs-Scope: `{"direkt": 337, "unklar": 2141}`.
- **2.350 deduplizierte Evidence-Dateien**, **1.676.434.516 Bytes**. Inhaltsgleicher Dateien werden über ihren SHA-256-Pfad nur einmal gespeichert; `manifest.jsonl` hält sämtliche Batch-/Finding-/Datei-/URL-Referenzen.
- Resolution-SHA-256: `a200ef6b6e7d68f40c53c320cf9feaa29a4848fa586567a33314f1b6b1db0d55`.

## Verbindliche Positivregel

Ein positiver Code erfordert eine eigene Primärquellenkette aus Akteur/Urheberschaft, AfD-/JA-/Flügel-Rolle zum selben Ereignis, Handlung/Zitat, Datum/Zeitraum und Pinpoint. Jeder ursprüngliche Candidate benötigt zusätzlich `adjudicated: true`. Dossier-Datums-, Akteurs- oder inhaltliche Zitatkonflikte führen zu `reject`; reine Typografie und Pinpoint-Präzisierungen sind erlaubt. `reject` und nicht beschaffbare Fälle bleiben `unklar`. Keine CAPTCHA-/Paywall-Umgehung, keine erfundenen Quellen oder Werte.

## Dateien und Reproduktion

- `inputs/batch-NNN.json`: unveränderte Rechercheingaben in ID-/Reihenfolge.
- `results/batch-NNN.jsonl`: konsolidierte Recherche-, Verifikations- und Adjudikationsergebnisse inklusive Suchprotokoll und repo-relativer Evidence-Hashes.
- `evidence/<hash-prefix>/<sha256>`: byte-identische, inhaltsadressierte Originaldateien und Arbeitsauszüge.
- `manifest.jsonl`, `summary.json`, `SHA256SUMS.txt`: Referenz-, Zähl- und Hashnachweise.
- `PROCUREMENT_INSTRUCTIONS.md`, `VERIFY_INSTRUCTIONS.md`, `ADJUDICATION_INSTRUCTIONS.md`: verbindliche Prüfregeln.

Vom Repository-Root:

```sh
npm run validate:procurement
npm run attribution:resolve -- --resolutions daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-23.json
node scripts/review-attribution-roundtrip.mjs
npm run validate:schemas
```

Der Migrationsbefehl ist standardmäßig ein Dry-run; `--apply` schreibt erst nach grünem Lauf. Der Roundtrip prüft alle 3.868 Zeilen gegen die feste Baseline `546f7ca3c220101d9a0934fe115a1262e1b10386` einschließlich Review-Historie und Manipulations-Negativtests. `source_master.jsonl` bleibt unverändert (SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c`).

**Grenze:** Beschaffung und technische Review sind nicht mit einer fachlichen Klärung jedes Falls gleichzusetzen. Verbleibende `unklar`-/`not_procurable`-Fälle haben einen fallbezogenen Grund und ein konkretes Procurement-Ziel. Das Paket ist keine Fehlerfreiheits- oder Gerichtsfestigkeitsgarantie.
