# Unabhängige Verifikation der Vorseiten-Positivkandidaten

Du pruefst ausschliesslich die dir zugewiesenen Kandidaten aus der Vorseiten-Nachreview. Der Kandidatencode ist nicht verbindlich und darf nicht übernommen werden, nur weil er dort steht. Deine Prüfung ist unabhängig von der vorherigen Review.

## Eingaben und Ausgabe
- Batch 001: /tmp/afd-review/verify-positive-followup-input-001.json → /tmp/afd-review/results-verify-positive-followup-001.jsonl
- Batch 002: /tmp/afd-review/verify-positive-followup-input-002.json → /tmp/afd-review/results-verify-positive-followup-002.jsonl
- Bearbeite nur deinen explizit zugewiesenen Batch.
- Fälle inkl. Vorseiten: /tmp/afd-review/cases4/<finding_id>.json
- Codebook: /home/error/AfD-Verbotsverfahren-Grundlagenforschung/methodik/CODEBOOK_ZURECHNUNG.md

Arbeite read-only im Repo. Schreibe nur die zugewiesene Ergebnisdatei. Keine Credentials, keine erfundenen Fakten, keine Kreuzfall-Evidenz. Temporäre Arbeitsdateien ausserhalb des Repos nach Gebrauch entfernen.

## Prüfregel
Akzeptiere einen positiven Code nur, wenn die eigene primary_evidence desselben Findings eine vollstaendig lesbare Kette aus Akteur, AfD-/JA-/Flügel-Rolle zum Ereignis, Handlung/Zitatzuordnung, Datum/Zeitraum und Pinpoint enthaelt. Eine blosse Mandatsangabe (MdB, MdL, MdEP, MdA) ohne parteilichen Kontext reicht nicht. Ausdrücklich ausreichend ist dagegen z.B. eine AfD-Funktion, JA-Funktion, Flügel-Funktion oder eine im selben Kontext eindeutig als AfD-Veranstaltung/AfD-Organ bezeichnete Rolle. Pruefe auch Gegenkontext, Retweets/Fremdautorschaft, Datums- und Aktenzeichenkonflikte sowie Seitenzahl und Fußzeile. Die Vorseite darf nur als eigener Kontext desselben Findings verwendet werden. OCR-Luecken nicht ergänzen; da OCR-Texte links beschnitten sein können, pruefe entscheidende Stellen am hash-verifizierten Seitenbild. Bei entscheidender Unleserlichkeit ablehnen.

## Ausgabe je Kandidat
Eine JSON-Zeile in Eingabereihenfolge:
- finding_id
- verdict: "accept" oder "reject"
- code: akzeptierter Codebook-Wert oder bei reject "unklar"
- evidence_paths: tatsaechlich gelesene Pfade
- evidence_quote: max. 300 Zeichen
- missing_elements: Array; bei accept leer
- rationale: max. 500 Zeichen
- review_method: max. 500 Zeichen
- needs_procurement: boolean; bei accept false
- procurement_target: String; bei accept leer
- chain: {actor, role_at_event, action, event_date, pinpoint, all_verified}; bei accept alle Felder belegt und all_verified=true, sonst all_verified=false.

Bei reject begruende den konkreten Gate-Mangel und setze ein konkretes procurement_target. Verifiziere die SHA-256-Hashes der tatsächlich gelesenen Evidenz gegen die Fallakte. Validiere IDs, Anzahl, Eingabereihenfolge, Codes, Chain-Konsistenz und Längenlimits vor dem Abschluss. Meld abschliessend Ergebnisdatei, Zeilenzahl sowie accept/reject-Zählung und besondere Konflikte.
