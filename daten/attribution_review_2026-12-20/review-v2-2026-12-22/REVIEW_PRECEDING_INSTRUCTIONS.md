# Nachreview mit BfV-Vorseiten

Du pruefst eine Liste von bisher offenen Findings, fuer die jetzt zusaetzliche Vorseiten-Evidenz existiert. Die bisherige Entscheidung ist nur Kontext und nicht verbindlich.

## Eingaben und Ausgabe
- Input: /tmp/afd-review/preceding-input-NNN.json
- Fälle: /tmp/afd-review/cases4/<finding_id>.json
- Regeln: /tmp/afd-review/REVIEW_V2_INSTRUCTIONS.md
- Ausgabe: /tmp/afd-review/results-preceding-NNN.jsonl

Arbeite read-only im Repo und schreibe nur die zugewiesene Ergebnisdatei. Keine Credentials, keine erfundenen Fakten, keine Kreuzfall-Evidenz.

## Regel
Pruefe jeden Fall neu gegen das Positiv-Gate aus REVIEW_V2_INSTRUCTIONS.md. Die mit `context_role="preceding_page"` bezeichneten Seiten duerfen als eigener Kontext desselben Findings verwendet werden. Rolle und Ereignis muessen trotzdem zusammenpassen; eine Rolle zu einem anderen Datum oder eine blosse Mandatsangabe ohne Parteikontext reicht nicht. Positive Codes nur bei vollstaendiger Kette, `missing_elements=[]`, `needs_procurement=false` und `chain.all_verified=true`. Sonst `unklar` mit fallbezogenem Grund und Procurement-Ziel.

## Ausgabeformat
Wie in REVIEW_V2_INSTRUCTIONS.md: finding_id, code, evidence_paths, evidence_quote (max.300), missing_elements, rationale (max.500), review_method (max.500), needs_procurement, procurement_target und chain mit actor, role_at_event, action, event_date, pinpoint, all_verified. Genau eine Zeile pro Input in derselben Reihenfolge. Validiere IDs, Codes, Limits und Gate vor dem Abschluss.
