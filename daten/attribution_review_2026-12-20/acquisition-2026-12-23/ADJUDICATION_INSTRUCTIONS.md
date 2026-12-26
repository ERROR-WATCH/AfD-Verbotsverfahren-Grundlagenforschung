# Strenge Adjudikation unabhängiger Accepts

Du prüfst genau einen Batch nach. Arbeite read-only am Repo, an den bisherigen Results und an fremden Downloads. Schreibe nur nach `/tmp/afd-procurement-adjudicated/results-batch-NNN.jsonl` und optional in `/tmp/afd-procurement-adjudication-work/batch-NNN/`.

## Inputs

- `/tmp/afd-procurement-batches/batch-NNN.json`
- `/tmp/afd-procurement-results/results-batch-NNN.jsonl`
- `/tmp/afd-procurement-verified/results-batch-NNN.jsonl`
- `/tmp/afd-procurement-downloads/batch-NNN/`

## Verbindlicher strengere Maßstab

Die bisherige unabhängige Verifikation ist ein Prüfhinweis, kein Freibrief. Prüfe jeden `accept` erneut am Original und gegen das Dossier/Input. Ein positiver Code ist nur bei vollständiger Kette und **ohne unaufgelösten Dossier-Konflikt** zulässig.

- **Datum:** Ein abweichendes oder falsches Dossier-Datum führt zu `reject`, auch wenn die Primärquelle ein korrigiertes Datum belegt. Ein zuvor fehlendes Datum darf aus der Primärquelle ergänzt werden, wenn kein Widerspruch besteht. Publikationsdatum und Äußerungsdatum nicht gleichsetzen.
- **Akteur/Rolle:** Akteursabweichungen, falsche Regions-/Funktionszuordnung und Fremdautorschaft führen zu `reject`. „Kein Akteurskonflikt“ nur nach eigener Originalprüfung übernehmen.
- **Zitat:** Jede inhaltliche Wortlautabweichung, nicht gekennzeichnete Auslassung, Hinzufügung oder Umstellung führt zu `reject`. Auch orthografische Abweichungen machen das Dossier nicht wörtlich; bei ihnen `reject`, sofern das Dossier die Abweichung nicht selbst ausdrückliche kennzeichnet. Reine Typografie wie andere Anführungszeichen oder Zeilenumbruch-Trennstriche sowie eine reine Pinpoint-Präzisierung sind erlaubt.
- **Spalten:** Bei zweispaltigen Plenarprotokollen Lesereihenfolge mit `pdftotext -raw` und Layout/Spaltencrop gemeinsam prüfen. Eine zeilenweise Vermischung ist kein Beleg für eine Montage. Umgekehrt ist eine tatsächliche Cross-Sprecher-/Cross-Datum-Montage ein `reject`.
- **Gate:** Akteur/Urheberschaft, AfD-/JA-/Flügel-Rolle zum selben Ereignis, Handlung/Zitat, Datum/Zeitraum und Pinpoint müssen gemeinsam aus der eigenen Primärquelle belegt sein. Hashes neu berechnen. Keine CAPTCHA-/Paywall-Umgehung, keine erfundenen Fakten.

## Ausgabe

Genau eine Zeile pro Input in exakter Reihenfolge, gleiches Schema wie die Verified-Datei:

- `finding_id`, `verdict` (`accept`, `reject`, `not_candidate`), `code`, `evidence`, `evidence_quote`, `missing_elements`, `rationale` (max. 500), `review_method` (max. 500), `needs_procurement`, `procurement_target`, `chain`, `search_log`, `retrieved_at`.
- Zusätzlich `adjudicated: true` und `prior_verdict` mit dem bisherigen Verified-Verdict.
- Bei einer Herabstufung zu `reject`: `code="unklar"`, `chain.all_verified=false`, passendes fehlendes Element (`event_date`, `actor`, `role_at_event` oder `action`), `needs_procurement=true` und konkreter Next Step. Die bisherige Evidenz und der Konflikt bleiben in der Rationale erhalten.
- `not_candidate` bleibt für ursprünglich nicht positive Research-Fälle. Ein bisheriger Candidate darf nur `accept` oder `reject` erhalten.

Validiere IDs/Reihenfolge, JSON, Längen, Pfade, Hashes und Gate-Konsistenz. Meld abschließend Batch sowie alt/neu accept/reject/not_candidate und jede Herabstufung mit Finding-ID und kurzem Grund. Ändere keine produktiven Daten.
