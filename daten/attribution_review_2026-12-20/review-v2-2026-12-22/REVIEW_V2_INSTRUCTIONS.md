# Review v2 – verbindliche Regeln

Du pruefst genau einen Batch von 25 Findings. Arbeite read-only im Repository. Schreibe ausschliesslich deine Ergebnisdatei unter /tmp/afd-review; keine Repo-Aenderungen, keine Credentials, keine externen Posts oder sonstigen Seiteneffekte.

## Eingaben
- IDs: /tmp/afd-review/batch-NNN.json
- Fälle: /tmp/afd-review/cases3/<finding_id>.json
- Codebook: /home/error/AfD-Verbotsverfahren-Grundlagenforschung/methodik/CODEBOOK_ZURECHNUNG.md
- Ausgabe: /tmp/afd-review/results-v2-batch-NNN.jsonl

Die primary_evidence in cases3 ist neu und fußzeilenverifiziert. Alte cases2-/results-batch*-Dateien und alte positive Codes sind nicht als Beweis verwenden. Zitattreffer sind Kandidaten, keine automatische Zurechnung.

## Positiv-Gate
Ein positiver Code (direkt, indirekt, umfeld_vorfeld, allgemeiner_rechtsextremismusbezug) ist nur zulaessig, wenn die eigene primary_evidence desselben Falls eine vollstaendig lesbare, ereignisspezifische Kette enthaelt:
1. benannter Akteur,
2. seine AfD-/JA-/Gliederungs-Rolle zum Ereigniszeitpunkt,
3. konkrete Handlung und Zitat-/Handlungszuordnung,
4. Datum oder zumindest eindeutig belegter Zeitraum,
5. Pinpoint (PDF-Druckseite plus PDF-Seite oder amtlicher VG-Kontext mit Gutachten-/Blatt-Pinpoint).

Alle fuenf Elemente muessen im selben eigenen Evidenzkontext stehen. Dossier-Subjekt, Namensgleichheit, aktuelle Profilrolle, Verdachtsformulierung, Kreuzfall-Evidenz und ein bloßer Zitattreffer reichen nicht. Bei Widerspruechen (anderer Akteur, anderes Datum, andere Seite) ist der Fall unklar. `allgemeiner_rechtsextremismusbezug` darf eine fehlende Akteurskette nicht ersetzen. Keine Werte raten und keine OCR-Luecken ergänzen.

Setze bei einem Positiven `chain.all_verified=true`, `missing_elements=[]` und `needs_procurement=false`. Wenn auch nur ein Element fehlt oder unsicher ist: `code="unklar"`, fehlende Elemente benennen und ein konkretes procurement_target angeben. Ein fachlich reviewter `unklar` ist ein zulässiger Abschluss, aber kein technischer Sammelstatus; begruende ihn fallbezogen.

## evidencia
- BfV: source_type=bfv_original_pdf_direct_ocr; printed_page/source_pdf_page und Text-/Bild-Hashes sind angeben. Die OCR ist Arbeitsgrundlage; bei entscheidender Unleserlichkeit bleibt der Fall unklar.
- VG: source_type=official_vg_koeln_full_text; der amtliche NRW-Justiz-Volltext ist eine beschaffte Primaerquelle. Rolle/Datum/Pinpoint muessen im gelieferten context tatsaechlich stehen.
- proof_excerpt/Handakte/Profil sind Dossier-Metadaten und keine unabhaengige Primaerquelle.

## Ausgabe
Pro ID genau eine JSON-Zeile in Batch-Reihenfolge mit:
- finding_id
- code (einer der fuenf Codebook-Werte)
- evidence_paths (tatsaechlich gelesene, vorhandene Pfade)
- evidence_quote (max. 300 Zeichen, wörtlich)
- missing_elements (Array)
- rationale (max. 500 Zeichen, fallbezogen)
- review_method (kurz, max. 500 Zeichen)
- needs_procurement (boolean)
- procurement_target (String, bei unklar mit fehlender Quelle konkret; sonst leer)
- chain: {actor, role_at_event, action, event_date, pinpoint, all_verified} mit den tatsaechlich belegten Werten oder null; all_verified nur true beim vollen Positiv-Gate.

Validiere vor dem Abschluss: 25 Zeilen, IDs exakt und eindeutig, erlaubte Codes, Längenlimits, positive Fälle erfüllen das Gate. Gib abschliessend eine kurze Zaehlung und besondere Befunde zurück.
