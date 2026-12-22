# Review v2 – finaler Evidenz- und Resolutionstand 22.12.2026

## Ergebnis und Grenze

Dieses Paket dokumentiert die abschließende technische und fachliche Review der **2.728 zuvor offenen `afd_zurechnung`-Fälle**:

- **250 `direkt`**, jeder positive Fall unabhängig verifiziert;
- **2.478 `unklar`**, jeweils mit fallbezogenem Grund, fehlenden Kettenelementen und konkretem `procurement_target`;
- **0 technisch `unresolved`** nach der produktiven Migration.

`0 unresolved` ist **keine** Aussage, dass alle Fälle direkt zurechenbar oder gerichtsfest sind. Die 2.478 fachlich ungeklärten Fälle wurden nicht durch Raten, Kreuzfall-Evidenz oder pauschale Mandatsableitung hochgestuft. Die finale Resolution liegt eine Verzeichnisebene höher unter [`../attribution-resolutions-2026-12-22.json`](../attribution-resolutions-2026-12-22.json).

## Reviewumfang

- 2.728 Erstreviews in 110 Batches;
- 114 Vorseiten-Nachreviews in fünf Batches;
- 296 unabhängige Positivverifikationen: **250 accept / 46 reject**;
- 14 zusätzliche Positivkandidaten aus den Vorseiten-Reviews wurden in zwei eigenen Follow-up-Batches unabhängig geprüft und akzeptiert.

Die verbindlichen Regeln stehen in `REVIEW_V2_INSTRUCTIONS.md`, `REVIEW_PRECEDING_INSTRUCTIONS.md`, `VERIFY_POSITIVES_INSTRUCTIONS.md` und `VERIFY_POSITIVES_FOLLOWUP_INSTRUCTIONS.md`. Die dortigen `/tmp`-Pfade beschreiben den historischen Arbeitsablauf; die finalen Fallakten, Results und die Resolution benötigen keine `/tmp`-Dateien. Vereinzelte Rationales nennen solche Arbeitspfade noch als historische Provenienz; maßgeblich und technisch geprüft sind ausschließlich die repo-relativen `evidence_paths`.

## Evidenzbestand

- `cases/`: **2.728 sanitised Fallakten** auf Basis von `cases4`; Original-Finding-Zeilen, IDs und Beweismetadaten bleiben erhalten. Jeder Overlay-Eintrag enthält `prior_attribution_review_status`, den neuen Status `reviewed_<code>`, Review-Zeit und Resolution-Pfad.
- `bfv-ocr/`: **533 OCR-Arbeitstexte** mit SHA-256 und PDF-Zuordnung in `bfv-ocr-manifest.jsonl` und `bfv-preceding-ocr-manifest.jsonl`.
- Darin **179 Vorseiten-Evidenzen in 178 Fällen**; die Seitenbilder waren bei links beschnittenem OCR entscheidend und wurden von den Prüfenden hash-verifiziert gelesen.
- `gff-ocr/`: Druckseiten **2574/2575** (PDF 852/853) für `FIND-NIUS-AFD-0003`, mit Text-, Bild-Arbeits- und PDF-Hashes in `gff-ocr/manifest.jsonl`.
- Amtlicher VG-Köln-Volltext unter `sources/web/vg-koeln-13-k-326-21-20220308/`; HTML-SHA-256 `f24dac5e1d31c53d8847f553cb97e7ea92894e8ae90c6953ed58b3dcf5fa4f2a`.
- `bfv-page-index-v2.json`: Fußzeilen-basierte Zuordnung von Druckseite zu Original-PDF und PDF-Seite.

Die JPEG-Arbeitsbilder sind nicht committed. Sie sind aus `source_pdf` und `source_pdf_page` mit `pdftoppm` bei 250 dpi reproduzierbar; ihre SHA-256-Werte bleiben in den Manifesten und Fallakten erhalten. Maßgeblich sind die Original-PDFs beziehungsweise der amtliche HTML-Volltext, nicht die OCR-Arbeitsfassung.

## Finale Dateien

- `results-final-all.jsonl`: 2.728 normalisierte Ergebniszeilen in stabiler ID-Reihenfolge mit repo-relativen Evidenzpfaden.
- `results/`: 129 unveränderte RohErgebnisdateien mit separater Leseregel; `inputs/`: die 129 zugehörigen Input- und Batchdateien.
- `finalize-resolutions-report.json`: Coverage, accept/reject-Zählung, Codeverteilung, Procurement-Zahl und transparent ausgewiesene ausgeschlossene flüchtige Arbeitspfade.
- `validation-report.json`: formale Input-/Reihenfolgenprüfung sowie finale Migrations-, Roundtrip-, Schema- und Hash-Nachweise.
- `SHA256SUMS.txt`: SHA-256 für jede andere Datei in diesem Paket, Pfade relativ zu diesem Verzeichnis.

Flüchtige Quote-Match-Caches und ursprüngliche OCR-Manifeste werden nicht als dauerhafte Evidenz verlinkt. Tatsächlich gelesene Primärstellen, Original-PDFs, amtliche Volltexte und Fallakten bleiben stattdessen repo-relativ nachvollziehbar.

## Dokumentierte Datenqualitätsbefunde

Die Review hat Nichtübereinstimmungen nicht still korrigiert. Beispiele:

- `FIND-NIUS-AFD-0003` (Kofner): Der bisherige `proof_excerpt` beginnt mit fremden Druckseiten 1723/1724 und passt nicht zur Finding-Fundstelle 2574/2575. Die tatsächlichen GFF-Seiten sind jetzt gesichert; Fn. 6320 nennt dennoch nur „stv. Vorsitzender KV Miesbach“ ohne ausdrückliche Parteiangabe. Der Fall wird nicht aus Parallelstellen oder aktueller Berichterstattung hochgestuft.
- `FIND-ed1c9403cd` (Michael Adam): Das Dossier-Zitat weicht in drei Wörtern von der bildverifizierten Seite ab; die Abweichung steht in der Resolution. Originalwerte bleiben erhalten.
- `FIND-0c7e36308d` (Carolin/Caroline Bachmann): Die Namensvariante ist im selben Fußnoten-/Ereigniskontext dokumentiert; andere Akteurs- oder Datums-konflikte bleiben dagegen `unklar`.
- Zahlreiche Fälle scheitern weiterhin an `role_at_event`, `event_date`, Akteurszuordnung oder Fremdautorschaft. Die jeweiligen Gründe und Beschaffungsziele stehen fallbezogen in der Resolution, nicht in einem Sammelstatus.

## Migration und Verifikation

Von der Repo-Wurzel:

```bash
npm run attribution:resolve                 # Dry-run, schreibt nichts
npm run attribution:resolve -- --apply     # nur nach grünem Dry-run
npm run attribution:resolve                 # Idempotenz: 0 Änderungen
node scripts/review-attribution-roundtrip.mjs --apply
node scripts/validate-schemas.mjs --report
npm test
npm run theme:check
npm run theme:test:browser                  # benötigt Chromium + Python Playwright
```

Nachweis für diesen Stand: 2.728 migrierte Zeilen, 1.140 unberührte Zeilen byte-identisch, zweiter Lauf 0 Änderungen, **3.868/3.868 Roundtrip**, 3.868 Findings und 10.864 Inventareinträge mit jeweils 0 Schemafehlern. `source_master.jsonl` blieb byte-identisch mit SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c`.
