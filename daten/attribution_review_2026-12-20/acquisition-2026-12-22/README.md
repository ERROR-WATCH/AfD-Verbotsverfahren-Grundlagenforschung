# Sequenzielle Handakten-Beschaffung – Konsolidierung 22.12.2026

## Scope und Quelle

Dieses Paket konsolidiert die **2.692 eindeutigen numerischen Handakten-IDs**, die in der festen Baseline `546f7ca3c220101d9a0934fe115a1262e1b10386:daten/findings_art21.jsonl` mit dem Ausgangs-Token `belegtes_akteurs_quellen_finding` referenziert werden. Baseline-SHA-256: `ac92c3666a94e83d29dac558ddd4fb7c7a43b1c1d819eed7f62363bb59307b51`.

Die Antworten stammen aus dem sequenziellen Abruf von `https://afd-verbot.de/beweise/<id>` vom 20.12.2026; 14 benötigte Dateien wurden aus dem früheren Sample-Bestand übernommen. Die drei HTTP-404-Antworten wurden am 22.12.2026 sequenziell erneut abgerufen und unter `retries/2026-12-22/` sowie in `retry-2026-12-22.jsonl` getrennt nachgewiesen.

## Gemessener Bestand

- **2.692/2.692** Pflicht-IDs vorhanden; **0 fehlende IDs**.
- **2.689** Antworten mit passendem Titel `AfD-Akten: Beweis #<id> | …`.
- **3 dokumentierte HTTP-404-Lücken:** `25162`, `81044`, `93593`; alle drei Retry-Antworten haben SHA-256 `8cbc10ee9755ef972000f666711a5c4d0e025d3cedf53079ba3bfd8f2b19a968` und Titel `Not Found`.
- **314.170.748 Bytes** in den 2.692 konsolidierten numerischen HTML-Antworten.
- Das sequenzielle Ausgangsmanifest hat 2.693 numeric-Zeilen, weil `numeric:86632` zweimal mit identischem SHA-256 vorkommt; das konsolidierte Manifest enthält genau eine Zeile je ID.
- `consolidation-metadata.json` enthält Baseline- und Ausgangsmanifest-Hash sowie die Zählwerte. `SHA256SUMS.txt` deckt alle Paketdateien außer sich selbst ab.

## Dateien

- `numeric/<id>.html`: byte-identische konsolidierte Antwort je Pflicht-ID.
- `manifest.jsonl`: eine normalisierte Zeile je Pflicht-ID mit URL, Status, Bytes, SHA-256, Titel, Cache-Herkunft und Review-Grenze.
- `retries/2026-12-22/` und `retry-2026-12-22.jsonl`: wiederholte 404-Nachweise.
- `consolidation-metadata.json`: reproduzierbare Provenienz und Scope.
- `SHA256SUMS.txt`: Hash-Verzeichnis des Pakets.

Die bereits separat versionierten 563 Katalogseiten bleiben unter `../catalog-2026-12-20/` unverändert. Dieses Paket dupliziert nicht die großen Rohcache-Klassen `grid`, `profile` und `search`; deren Zählstand wird in `../acquisition-status.json` gesondert ausgewiesen.

## Reproduktion und Grenze

Vom Repository-Root:

```sh
node scripts/consolidate-acquisition.mjs \
  --source /tmp/afd-source-acquisition \
  --baseline /tmp/afd-full-baseline/daten/findings_art21.jsonl \
  --repo "$PWD" --json
```

Der Standard ist ein schreibfreier Dry-run. `--apply` kopiert nur in das neue Paket, bricht bei fehlender Pflichtabdeckung ab und überschreibt keine abweichende Bestandsdatei. Ein zweiter Apply-Lauf ist byte-identisch/idempotent.

**Wichtig:** Downloadabdeckung und gültige HTML-Titel sind keine fachliche Zurechnung und keine gerichtliche Bewertung. Die offene ereignisspezifische Prüfung der Findings bleibt davon unberührt; insbesondere bleiben die in `../README.md` und `../summary.json` ausgewiesenen `unresolved`-Fälle offen. HTTP 404 wird nicht durch einen erfundenen Volltext ersetzt.
