# Unabhängige Verifikation von Beschaffungs-Kandidaten

Du pruefst genau einen zugewiesenen Batch aus `/tmp/afd-procurement-results/results-batch-NNN.jsonl` und die zugehoerigen Dateien unter `/tmp/afd-procurement-downloads/batch-NNN/`. Arbeite read-only im Repo und in fremden Ergebnisdateien. Schreibe nur nach `/tmp/afd-procurement-verified/results-batch-NNN.jsonl` sowie gegebenenfalls in dein eigenes temporäres Prüfverzeichnis unter `/tmp/afd-procurement-verification-work/batch-NNN/`.

## Auftrag

- Prüfe formelle coverage für **alle** Fälle: IDs und Reihenfolge müssen exakt dem Input unter `/tmp/afd-procurement-batches/batch-NNN.json` entsprechen.
- `still_unclear` und `not_procurable` werden nicht positiv verifiziert. Übernimm sie als `verdict="not_candidate"`, code `unklar`, und prüfe nur, ob Begründung und procurement_target fallbezogen sind.
- Jeden `candidate` unabhängig gegen die tatsächlich heruntergeladene Primärquelle prüfen. Kandidatencode und bisherige rationale nicht übernehmen, nur weil sie vorhanden sind.
- Alle neuen Evidenzdateien erneut lesen und SHA-256 neu berechnen. Hash-Abweichung, fehlende Datei, reine Suchsnippets, Handakte/Dossier oder nicht lesbare Quelle führen zu `reject`.

## Positiv-Gate

`accept` nur bei vollständiger Kette aus eigener Primärquelle desselben Findings: Akteur/Urheberschaft, AfD-/JA-/Flügel-/Gliederungsrolle zum selben Ereignis, konkrete Handlung/Zitatzuordnung, Datum/Zeitraum und Pinpoint. Mandat allein, aktuelle Profilrolle, Dossier-Subjekt, Namensgleichheit und Kreuzfall-Evidenz reichen nicht. Gleiche Quelle für mehrere Fälle ist nur bei tatsächlich je eigens belegter Kette zulässig. Gegenkontext, Retweets/Fremdautorschaft sowie Datums-, Aktenzeichen- und Akteurs-konflikte prüfen. OCR-Lücken nicht ergänzen; entscheidende Stellen am Original/Bild lesen.

## Ausgabe

Eine JSON-Zeile pro Input in exakter Reihenfolge mit:

- `finding_id`
- `verdict`: `accept`, `reject` oder `not_candidate`
- `code`: bei accept positiver Codebook-Wert, sonst `unklar`
- `evidence`: tatsächlich geprüfte Pfade/URLs/Hashes wie im Kandidatenresultat, korrigiert falls nötig
- `evidence_quote`: max. 300 Zeichen
- `missing_elements`: bei accept leer, sonst kanonische fehlende Elemente
- `rationale`: max. 500 Zeichen mit unabhängigem Prüfgrund
- `review_method`: max. 500 Zeichen
- `needs_procurement`: bei accept false, sonst true
- `procurement_target`: bei accept leer, sonst konkret
- `chain`: `{actor, role_at_event, action, event_date, pinpoint, all_verified}`; accept nur mit allen Feldern und true
- `search_log`: aus Kandidatenresultat übernommene oder ergänzte Prüfnachweise
- `retrieved_at`: ISO-Prüfzeit

Validiere vor Abschluss IDs, Reihenfolge, JSON, Längen, Hashes, Pfade und Gate-Konsistenz. Meld Batch sowie accept/reject/not_candidate-Zählung und besondere Konflikte. Ändere keine produktiven Daten.
