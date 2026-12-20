# Lokaler Webanker: Verfassungsschutzbericht Saarland 2024 – vollständige PDF-Fassung und OCR-Arbeitstext

**Quelle:** Ministerium für Inneres, Bauen und Sport des Saarlandes / Verfassungsschutzbehörde des Saarlandes, *Lagebild Verfassungsschutz 2024*.
**Abrufdatum:** 20.12.2026.
**Landingpage:** `https://verfassungsschutzberichte.de/saarland/2024`
**PDF-URL:** `https://verfassungsschutzberichte.de/pdfs/vsbericht-sl-2024.pdf`
**Publisher-API:** `https://verfassungsschutzberichte.de/api/saarland/2024`

## Status und Einordnung

Amtlicher Lagebericht des Landes Saarland für das Berichtsjahr 2024. Die Ablage ist eine Quellen- und Provenienzsicherung, **kein neuer Gerichtsfall** und keine eigene rechtliche Bewertung durch dieses Repository. Aussagen über die AfD sind dem Bericht zuzuschreiben und mit Berichtsjahr, Seite und sonstigem Verfahrensstatus zu lesen.

## Beschaffter Bestand

| Datei | Inhalt | Umfang | SHA-256 |
|---|---|---:|---|
| `vsbericht-sl-2024-ocr.pdf` | Vollständiges PDF mit 147 Seiten in der am 20.12.2026 abrufbaren OCR-Fassung | 24.252.563 Bytes | `d50e85590ac92f2b63ae8b7e886ef934fb87d5f1d6a4e0dfdb16900c516fce0e` |
| `landing.html` | Publikations-Landingpage mit Links auf PDF, Text und API | 62.032 Bytes | `b46a96ae04e54c44a1c467d66fb7c8cef51cc06839f75409951e9752df92fb02` |
| `publisher-api.json` | API-Antwort mit Metadaten und seitenweisem Text | 244.707 Bytes | `ffe02cca00d1c54ffd088b876b8804d0c41a702743ed10276c88ea3221ad3bfa` |
| `working-text-pages.json` | 147 Seiteneinträge; Quelle je Seite als `publisher_api` oder `local_ocr_tesseract_deu_200dpi` markiert | 261.188 Bytes | `d99afaa2debe61547755f711c31842d619eadd7eba9747c5df17360cf111a920` |
| `working-text.txt` | Seitenweise kombinierte Arbeitsfassung mit Seitenmarken und Quellenangabe | 254.828 Bytes | `f552ff51ead730ab35ea5de91d665ab566f08c3d29affa9522271a97c28d39aa` |

## Versions- und Provenienzgrenze

Die zuvor im Repo dokumentierte PDF-Version hatte **246.944.096 Bytes**, SHA-256 `50bc19bbc48aef0c518047dcc5885bd55533266a4fcab9056421aeeee9a5cd1b` und war wegen ihrer Größe nicht im Git-Archiv enthalten. Die jetzt abgerufene Datei ist **nicht byte-identisch** mit dieser historischen Version: Sie ist kleiner, trägt andere Metadaten (OCRmyPDF 17.8.1, pikepdf 10.7.2; ModDate 19.07.2026) und besitzt den oben eigenen Hash. Sie wird daher als **aktuelle, kleinere OCR-Fassung** geführt. Es wird nicht behauptet, dass beide Dateien technisch identisch sind.

Die Publisher-API meldet `num_pages: 147`, liefert aber nur für 121 Seiten Text. Für die 26 übrigen Seiten wurde lokal Tesseract OCR (Deutsch, 200 dpi) ausgeführt. Seiten **17 und 56** sind Grafikseiten ohne verwertbaren OCR-Text; die angrenzenden Seiten zeigen eine Organisationsgrafik beziehungsweise den Kapitelübergang zum Linksextremismus. Sie bleiben im PDF vollständig enthalten und sind in der Arbeitsfassung als bild-/grafikbasiert ohne OCR-Text kenntlich zu behandeln.

## Leseregel

- Für Zitate ist das PDF mit konkreter PDF-Seite maßgeblich.
- `working-text.txt` und `working-text-pages.json` sind **abgeleitete OCR-/API-Arbeitsfassungen**, keine eigenständigen amtlichen Publikationen. OCR-Fehler sind möglich; Zitate müssen gegen die PDF-Bildseite gegengelesen werden.
- Die kurze ältere Datei `LfV_Saarland_Verfassungsschutzbericht_2024.txt` ist nur ein Platzhalter mit Landingpage-Hinweis und nicht mit diesem vollständigen Bericht gleichzusetzen.
- Die ältere TXT-Extraktion bleibt eine separate Quelle mit eigenem Hash; sie wird nicht durch Umbenennen als PDF ausgegeben.

## Integrität

`SHA256SUMS.txt` enthält die Hashes aller fünf Dateien. Der Read-back erfolgt mit `sha256sum -c SHA256SUMS.txt`.
