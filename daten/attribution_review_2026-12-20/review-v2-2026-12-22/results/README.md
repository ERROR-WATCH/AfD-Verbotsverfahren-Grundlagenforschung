# RohErgebnisse der Review v2

Dieses Verzeichnis enthält **129 unveränderte Ergebnisdateien** aus dem Review-Arbeitsablauf:

- 110 Dateien `results-v2-batch-*.jsonl` mit zusammen 2.728 Erstreviews;
- 5 Dateien `results-preceding-*.jsonl` mit zusammen 114 Vorseiten-Nachreviews;
- 12 Dateien `results-verify-positive-[001–012].jsonl` mit zusammen 282 unabhängigen Positivverifikationen;
- 2 Dateien `results-verify-positive-followup-*.jsonl` mit zusammen 14 weiteren unabhängigen Positivverifikationen.

Die zugehörigen 129 Input-Dateien liegen unter `../inputs/`. IDs und Reihenfolgen wurden vor der Finalisierung maschinell gegen diese Inputs geprüft; das Formal-Gate meldete 0 Fehler.

**Leseregel:** Die Rohdateien bewahren die historischen Arbeitsnachweise einschließlich gelegentlicher `/tmp`-Pfade und Kandidatenbegründungen. Sie sind nicht die produktive Migration. Maßgeblich sind `../results-final-all.jsonl` mit normalisierten repo-relativen `evidence_paths` und `../../attribution-resolutions-2026-12-22.json`. Ein Kandidatencode in einer Rohdatei ist keine eigenständige Direktzusage; erst das finale accept/reject-Gate und die finale Resolution sind verbindlich.
