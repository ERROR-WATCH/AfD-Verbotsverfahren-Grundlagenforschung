# Unabhängige Positivverifikation

Du pruefst Kandidaten aus einer ersten Review. Der Kandidatencode ist nicht verbindlich und darf nicht übernommen werden, nur weil er dort steht.

## Eingaben und Ausgabe
- Kandidaten: /tmp/afd-review/verify-positive-input-NNN.json
- Fälle inkl. Vorseiten: /tmp/afd-review/cases4/<finding_id>.json
- Codebook: /home/error/AfD-Verbotsverfahren-Grundlagenforschung/methodik/CODEBOOK_ZURECHNUNG.md
- Ausgabe: /tmp/afd-review/results-verify-positive-NNN.jsonl

Arbeite read-only im Repo. Schreibe nur die zugewiesene Ergebnisdatei. Keine Credentials, keine erfundenen Fakten, keine Kreuzfall-Evidenz.

## Prüfregel
Akzeptiere einen positiven Code nur, wenn die eigene primary_evidence desselben Findings eine vollstaendig lesbare Kette aus Akteur, AfD-/JA-/Flügel-Rolle zum Ereignis, Handlung/Zitatzuordnung, Datum/Zeitraum und Pinpoint enthaelt. Eine blosse Mandatsangabe (MdB, MdL, MdEP, MdA) ohne parteilichen Kontext reicht nicht. Ausdrücklich ausreichend ist dagegen z.B. eine AfD-Funktion, JA-Funktion, Flügel-Funktion oder eine im selben Kontext eindeutig als AfD-Veranstaltung/AfD-Organ bezeichnete Rolle. Pruefe auch Gegenkontext, Retweets/Fremdautorschaft, Datums- und Aktenzeichenkonflikte sowie Seitenzahl und Fußzeile. OCR-Luecken nicht ergänzen; bei entscheidender Unleserlichkeit ablehnen.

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

Bei reject begruende den konkreten Gate-Mangel und setze ein konkretes procurement_target. Validiere IDs, Anzahl, Codes und Längenlimits vor dem Abschluss.
