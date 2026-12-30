# Changelog

## 30.12.2026 – ARTE-Dokumentation „Unterschätzt – Die rechte Terrorgefahr“

- Beide Teile in der README verlinkt und auf der Projektseite mit ARTE-Player und Direktlink ergänzt.

## 30.12.2026 – Zwei MONITOR-Videos mit Michel Friedman und Eva Umlauf

- Beide Beiträge in der README und auf der Projektseite verlinkt.

## 23.12.2026 – Procurement, strenge Adjudikation und historisierte Migration

- Alle 2.478 fachlich unklaren Fälle des Vorgängerstands in 82 Batches bearbeitet: **337 streng adjudicierte Accepts**, **445 Candidate-Rejects**, 1.449 unabhängig bestätigte Negative und 247 Negative-only-Recherchefälle. **2.141 bleiben fachlich `unklar`**, davon 498 `not_procurable`; keine Datums-, Akteurs- oder inhaltlichen Zitatkonflikte wurden hochgestuft.
- Gesamtbestand: **1.618 `direkt`, 25 `indirekt`, 2.225 `unklar`**, 0 technisch `unresolved`. Die neue Resolution `attribution-resolutions-2026-12-23.json` verweist per `supersedes` auf die unveränderte v2-Resolution; Originalwerte und vorherige Bewertungen bleiben in `review_history` erhalten.
- Versioniertes Evidence-Paket `acquisition-2026-12-23/` mit 2.350 SHA-256-deduplizierten Dateien / 1.676.434.516 Bytes, Inputs, Results, Suchprotokollen, Manifest und den Recherche-/Verifikations-/Adjudikationsregeln.
- Verlustfreiheit und Qualität: 2.478 historisierte Zeilen, 1.390 unberührte Zeilen byte-identisch, Zweitlauf 0 Änderungen, 3.868/3.868 Roundtrip-Zeilen einschließlich Historien-Negativtest; 0 Schemafehler bei 3.868 Findings und 10.864 Inventareinträgen. `source_master.jsonl` blieb unverändert. Keine Fehlerfreiheits- oder Gerichtsfestigkeitsgarantie.

## 22.12.2026 – Review v2 technisch abgeschlossen und öffentliche Pages mit Hell/Dunkel-Theme

- Das bislang fehlende GitHub-Release `source-master-2026.12.20` wurde mit den unveränderten fünf Assets erstellt. Öffentliche Downloads von `source_master.jsonl`, Release-Manifest, SHA256SUMS, CITATION.cff und Schema-Report sind jeweils byte- und SHA-256-identisch; Beleg unter `daten/release_publication_2026_12_22.json`. Tag und Release-Paket blieben unverändert.
- Alle 2.728 zuvor technisch offenen `afd_zurechnung`-Fälle fallbezogen reviewt und migriert: 250 `direkt` nach unabhängiger Positivverifikation, 2.478 `unklar` mit Grund und konkretem Procurement-Ziel; 0 technisch `unresolved`. Gesamtbestand: 1.281 `direkt`, 25 `indirekt`, 2.562 `unklar`. Keine fehlenden Ketten wurden geraten.
- Reviewumfang: 2.728 Erstreviews, 114 Vorseiten-Nachreviews und 296 unabhängige Positivverifikationen (250 accept / 46 reject). Versioniertes Paket `daten/attribution_review_2026-12-20/review-v2-2026-12-22/` mit 2.728 repo-relativen Fallakten, 533 BfV-OCR-Seiten inklusive 179 Vorseiten-Evidenzen in 178 Fällen, zwei GFF-Seiten, amtlichem VG-Köln-Volltext, finaler Resolution, Results und SHA256SUMS.
- Verlustfreiheit nachgewiesen: 1.140 unberührte Findings-Zeilen byte-identisch, zweiter Migrationslauf 0 Änderungen, 3.868/3.868 Zeilen gegen Baseline `546f7ca3c220101d9a0934fe115a1262e1b10386` roundtrip-restaurierbar. Schema-Report: 3.868 Findings und 10.864 Inventareinträge mit jeweils 0 Fehlern. `source_master.jsonl` blieb unverändert (SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c`).
- Haupt-Overlay auf 2.736 Einträge synchronisiert; 41 bisher fehlende VG-/CG-/Gerichts-/sonstige Findings ergänzt. `prior_attribution_review_status` bleibt erhalten. README, Summary, Acquisition-Status, Pages und Changelog unterscheiden ausdrücklich zwischen technisch reviewt, fachlich `unklar` und `direkt`; historische 2.709er-Zahlen sind als Baseline gekennzeichnet.
- Öffentliche Einstiege `index.html`, `dashboard/statistik.html` und `dokumente/index.html` mit gemeinsamem Hell/Dunkel-Theme und barrierearmem Toggle ausgestattet. Auswahl lokal unter `afd-portal-theme`, sonst System-Default; dynamische Karten werden mit umgeschaltet. Chromium-Test für Klick, berechnete Styles, Reload, Systemwechsel, Redirect und 375px-Mobile; statische Drift-Tests und Browser-Test unter `npm run theme:check` beziehungsweise `npm run theme:test:browser`.

## 20.12.2026 – Codebook-gekoppelte Schemas und zitierbares source_master-Release 2026.12.20

- Kanonische Codebook-Quelle `methodik/codebooks.json` sowie Generator `scripts/build-codebooks.mjs` mit Drift-Check ergänzt. Sieben Codebooks enthalten Definitionen, Einschluss/Abgrenzung, Gegenbeispiele und ausdrücklich schematische Beispiele. A–F-Quellenstärke und A–E-Beweisklassen werden als getrennte Dimensionen geführt.
- `afd_zurechnung` und A–F-`beweistufe`/`evidence_grade`/`beweisstärke` sind über generierte `$defs` technisch an Enums gekoppelt. `null` erfordert ein `unresolved`-Detail. `beweisklasse` ist ein separates optionales A–E-Feld; keine automatische Umrechnung.
- Reviewbare, idempotente Migration mit Dry-run als Standard: zunächst 2.749 Findings-Zeilen geändert, 1.119 byte-identisch; alle Änderungen sind per Originalwert-Roundtrip restaurierbar. 32 fehlende Beweisstufen wurden eindeutig aus vorhandenem `evidence_grade` abgeleitet und als `added` markiert. `source_master.jsonl` bleibt byte-identisch; `source_inventory.jsonl` wurde in der Saarland-Quellenzeile korrigiert und später um fünf neue, hash-verifizierte Webquellen ergänzt.
- **Historischer Stand nach manueller Originalprüfung, vor Review v2:** Sechs Findings sind mit Ereignisdatum/Rolle und Gegenkontext als `direkt` verifiziert: FIND-4105a92e37 (AfD-Landtagsfraktion Baden-Württemberg, 15.10.2023), FIND-8d7fb3b52e (AfD-Landesverband Schleswig-Holstein, Januar 2025), FIND-70b5a187e2 (Melvin Schwede, AfD-Mitglied zum Tatzeitpunkt 17.10.2020), FIND-7f6f21fa06 (Siegbert Droese, Foto/Versand 2018 als MdB und Pressesprecher des AfD-Kreisverbands Leipzig) sowie FIND-040d6fc32b und FIND-d80b336a64 (derselbe Facebook-Eintrag von Christina Baum vom 03.02.2021 als Bundestagsabgeordnete). Damals verblieben **2.709 technisch `unresolved`-Fälle**; der aktuelle Abschluss steht im Eintrag vom 22.12.2026. Keine Verallgemeinerung auf andere Organisationslabels.
- **Vier zuvor fehlende Handakten nachrecherchiert:** 31669 (Daniel Halemba), 18426 (Melvin Schwede), 84665 (Siegbert Droese) und 77837 (Holger Arppe) wurden direkt gefunden; Text und Kategorien stimmen mit den lokalen Proofs überein. Fünf neue HTML-Quellen und fünf Inventareinträge wurden hash-verifiziert ergänzt; dazu gehören zwei queer.de-Berichte zu Arppe und Handakte 86632 zu Christina Baum.
- **Christina-Baum-Dublette und 404 aufgeklärt:** Handakte 25162 ist aktuell HTTP 404 und lokal gekürzt. Handakte 86632 sowie BfV S. 114–115 bestätigen die vollständige Zitatfassung, den 03.02.2021 und die damalige Bundestagsrolle. Beide Findings sind miteinander verknüpft und werden nicht als zwei unabhängige Ereignisse gezählt.
- **403 Kategorieplatzhalter repariert:** 399 durch reproduzierbaren Katalog-/Zitatabgleich und vier durch direkte Handakten-Nachrecherche. Es verbleiben 0 Platzhalter; Zurechnung, Akteur, Datum und Beweisstufe wurden dabei nicht verändert. Der vollständige Katalog-Snapshot (563 Seiten, 5.629 Zeilen, 5.624 eindeutige IDs, fünf Doppelzeilen) ist unter `daten/attribution_review_2026-12-20/catalog-2026-12-20/` versioniert; das Reparatur-Skript ist ohne `/tmp`-Abhängigkeit reproduzierbar und überschreibt Nachweise bei No-op nicht.
- **Zwei Quellenkonflikte statt pauschaler Direktcodierung:** FIND-c78e26daeb (Halemba) und FIND-227755f27f (Arppe) wurden wegen konkret widersprechender Quellen von `direkt` auf `unklar` zurückgestuft. Bei Halemba wird der Kennzeichen-Vorwurf laut BR nicht verhandelt; bei Arppe ist die Chat-Urheberschaft bestritten und Datum/Rolle nicht ereignisscharf belegt. Originalwerte und Gegenkontext bleiben erhalten.
- **Rekonstruktions-Overlay:** `daten/attribution_review_2026-12-20/` enthält 135 zuvor leere Akteurslabels, 2.212 unnormalisierte Rohdaten, 2.544 Quote-Hashes und 2.669 Proof-Block-Hashes sowie Belegseiten. Dossier-Label und tatsächlicher Zitatursprung werden getrennt geführt; Namens-, Gerichts- und Quote-Joins allein lösen keine Zurechnung aus.
- Ajv-Draft-2020-12-Validator und Regressionstests ergänzt. Ergebnis der Schema-Prüfung: 3.868 Findings und 10.863 Inventareinträge mit jeweils 0 Schemafehlern; zuletzt 35/35 Tests bestanden. Der Roundtrip restauriert alle 3.868 Ausgangszeilen gegen die feste, hash-geprüfte Baseline 546f7ca ohne Abweichung; sieben Manipulations-Negativfälle und ein falscher Baseline-Hash werden ebenfalls erkannt. Das bezieht sich nicht auf das gesamte Repo und hebt offene Review-Fälle nicht auf.
- Release `source-master-2026.12.20`: unveränderte `daten/source_master.jsonl`, 11.188 Zeilen, 6.721.100 Bytes, SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c`, Git-Blob `71d623e1688d48a28dc42b8881dcdd8f163c9e7f`. Manifest, `CITATION.cff`, lokales Paket und SHA256SUMS mit Read-back erstellt.
- README und Pages um Release-, Methodik- und Validierungshinweis ergänzt. Der neue Pages-Abschnitt folgt nach dem BfV-Hinweis; Autoren-Kommentar und BfV-PDF bleiben Platz 1 und 2.
- **Baseline-Probleme behoben:** Der missverständliche UI-Begriff „unbelegt“ wurde durch eine quellengekennzeichnete Angabe mit fehlender unabhängiger Verifizierung ersetzt. Das Saarland-PDF wurde vollständig beschafft (147 Seiten, aktuelle OCR-Fassung, 24.252.563 Bytes, SHA-256 `d50e85590ac92f2b63ae8b7e886ef934fb87d5f1d6a4e0dfdb16900c516fce0e`) und mit API-, OCR-Arbeitstext und Versionsgrenze unter `sources/web/saarland-verfassungsschutzbericht-2024-20261220/` gesichert. Die veraltete PDF-Referenz in Inventarzeile 10.049 und im Pages-Index wurde korrigiert; alle anderen Inventarzeilen bleiben byte-identisch.
- **Secret-Scan gelöst ohne Archivänderung:** Der browserverseitig von BR24 ausgelieferte Google-Maps-Wert bleibt im byte-identischen Archiv. Eine eng begrenzte Ausnahme prüft Datei-Hash, Wert-Hash und exakte Kontextzahl (1 Konfiguration + 16 Static-Maps-URLs). Andere Werte, Dateien, Kontextzahlen und Secret-Klassen schlagen weiterhin fehl; fünf negative Tests bestanden. Gültigkeit und Referrer-/API-Beschränkungen wurden offline nicht geprüft.
- **Vollständige Validierung im Nicht-Sparse-Worktree:** Pages-Linkcheck 0 fehlende Links; Statistikvalidator 0 Fatal und 0 Warnungen; Secret-Scan 0 nicht freigegebene Treffer. Die früher durch einen Sparse-Lauf erzeugten 1.453 Scheinwarnungen wurden nicht als Datenbefund übernommen und die alten Reports aus HEAD wiederhergestellt.


## 20.12.2026 – Original-PDF der BfV-Klageerwiderung (682 Seiten) gesichert und auf Pages an zweiter Stelle oben vermerkt

- Aus dem genannten WELT-Direktlink `https://www.welt.de/ig/54b47e69-6143-4c29-9ed5-32a4cf5be6e6/desktop/desktop` das Original-PDF der ergänzenden Klageerwiderung vom 04.12.2026 abgerufen: HTTP 200, `application/pdf`, 682 Seiten, 7.658.342 Bytes, SHA-256 `ee643ca1e3710bbcb090e050e1b36fd7cdca1a3ae507dd24db8104c9f8360b7a`.
- Lokal abgelegt als `dokumente/hauptquellen/BfV_Ergaenzende_Klageerwiderung_2026_12_04_AfD_682_Seiten.pdf`; Download- und Lokalhash stimmen überein. Deckblatt und Textlayer bestätigen Redeker Sellner Dahs, Bonn, 04.12.2026, VG Köln, 13 K 3895/25.
- Pages (`index.html`): neuer Hinweis `#bfv-klageerwiderung-original` als zweiter Bereich im Hauptinhalt, direkt unter dem bestehenden Autoren-Kommentar und vor dem E-Mail-Leak; verlinkt auf lokales PDF, WELT-Original und Dokumentation.
- Bestehende Vermerke aktualisiert: `BfV_Ergaenzende_Klageerwiderung_2026_12_04_AfD_682_Seiten.md`, `VERGLEICH_GUTACHTEN_2021_VS_2026.md`, `daten/source_master.jsonl` (+1 PDF-Zeile; Gesamtstand 11.188) und `daten/gutachten_provenienz_register_2026.jsonl` (GUT-PROV-012). Der frühere Suchbefund vom 17.12.2026 bleibt als historischer Stand dokumentiert; der WELT-Direktlink ist der Nachtrag vom 20.12.2026.
- Einordnung: Original-Schriftsatz im laufenden Hauptsacheverfahren, keine amtliche Veröffentlichung durch Gericht/BfV und keine gerichtliche Feststellung oder Rechtskraft. Die im PDF vertretene BfV-Position wird nicht als Gerichtsergebnis ausgegeben; AfD-Stellungnahme/Gegenrede ist nicht Bestandteil des PDFs. Gerichtsfallzahlen unverändert.
- Bewusst nicht ergänzt: die im Verfahren weiteren genannten Materialsammlungen, Videos und sonstigen Belegkonvolute; gesichert wurde ausschließlich das verlinkte 682-seitige PDF.

## 05.11.2026 – AfD-Leak: Fall Rüdiger Imgart (gescheiterter Parteiausschluss 2016 → Verfassungsrichter; BR24/BR Recherche, 02.11.2026)

- Neue lokale Quelle in `sources/web/afd-leak-imgart-verfassungsrichter-20261105/`: Vollseiten-Snapshot des BR24-Artikels „AfD-Leaks: Vom Problemfall zum Verfassungsrichter“ (Sammy Khamis/Josef Streule, 02.11.2026, datePublished 06:18 UTC), Ordner-README (Provenienz, Echtheitsstatus, Leseregel) und SHA256SUMS mit Read-back.
- Kernbefund des Artikels: Januar 2016 beantragte der Kreisverband Oberbayern-Südwest beim Landesschiedsgericht Bayern den „Parteiausschluss des Mitglieds Rüdiger Imgart“ („rassistische Äußerungen“, N-Wort auf Facebook, Verächtlichmachung, „Parallelstrukturen“/„Kameradschaftsabende“, „Zusammenarbeit mit der NPD in Betracht gezogen“); der Landesvorstand (Bystron/Ebner-Steiner) verhängte stattdessen nur den Entzug der Mitgliedsrechte für 1,5 Jahre (LSG bestätigt, April 2016); das Bundesschiedsgericht hob 2017 die Sanktionen vollumfänglich auf – schon aus formalen Gründen (fehlende zweite Unterschrift auf dem Antrag) und in der Sache („konkrete Vorwürfe“ rechtfertigten sie nicht), die Partei übernahm die Anwaltskosten. 2018 wurde Imgart auf Vorschlag der AfD-Landtagsfraktion nichtberufsrichterliches Mitglied des Bayerischen Verfassungsgerichtshofs; August 2020 Foto auf Kundgebung vor dem Reichstagsgebäude im Gespräch mit Vertretern der Münchner „Pegida“ während des Sturmversuchs; Anfang 2024 Wiederwahl über die gemeinsame Vorschlagsliste aller Fraktionen (Stimmen auch von CSU/FW; Wahlmodus wurde Sommer 2024 auf getrennte Listen umgestellt). Amt bis heute inne.
- Echtheitsstatus: BR prüfte die Mails/Dokumente des Falls und bezeichnet sie als authentisch; die AfD bestätigt den Angriff, kommentiert das Leak nach Artikelangaben nicht; Imgart weist die Vorwürfe im Detail zurück (im Artikel zitiert). Status: Rechercheanker aus dem Leak, **kein Gerichtsfall**, keine staatliche Feststellung; die Bewertungen von Kathrin Groh („Skandal“, „Lippenbekenntnis“) und Michael Koß („paradigmatisch“, „durchgängige Radikalisierung“) sind als Fach- bzw. Redaktionseinordnungen gekennzeichnet; Bystrons Rechtfertigung und Ebner-Steiners Nichtäußerung werden dokumentiert.
- Register: `daten/web_source_inventory_2026.jsonl` (+3 Zeilen Ordnerbestand, skriptgleiches Format) und `sources/WEB_SOURCE_INDEX_2026.md` (Tabellenzeile; Kopfzahlen 40 Ordner/488 Dateien/122.378.386 Bytes) — **inkl. Register-Reparatur**: Junk-Zeile `…/SHA256SUMS.txt/SHA256SUMS.txt` entfernt, korrekte volksverpetzer-`SHA256SUMS.txt`-Zeile sowie die seit 20.08.2026 getrackte, aber unregistrierte Zeile `cdu-brandmauer-…/welt-dpa-cdu-prange-afd-spende-20260820.md` nachgetragen (Manifest-Abdeckung `false` — offene Restinkonsistenz des cdu-Ordnermanifests, transparent im Index-Nachtrag 05.11.2026 ausgewiesen). Ursache der Fehlstellen dokumentiert: Sparse-Checkout mit 42 SKIP_WORKTREE-Dateien; ein Testlauf von `build-web-source-index.mjs` am 05.11.2026 regenerierte den Index fehlerhaft mit 38 Ordnern/446 Dateien, wurde verworfen und nicht committet.
- README: BR-Artikel in die Quellenliste des Leak-Abschnitts sowie als eigener Abschnitt „Fall Imgart“ aufgenommen.
- Pages (index.html): **Autoren-Kommentar oben** als eigener Akzent-Block (`#autorenkommentar-imgart`, amber-Callout vor dem Leak-Schaukkasten) eingefügt — wörtliches Zitat des Projektautors (05.11.2026) zur BR-Recherche, gekennzeichnet als persönliche Einschätzung/Meinung, nicht als Beleg; verlinkt auf den BR-Artikel, den Leak-Abschnitt (`#email-leak`) und die lokale Sicherung. Link-Validierung (`scripts/validate-pages-links.mjs`): die beiden neuen Links erzeugen keine fehlenden Einträge; der Bestand von 1.988 fehlenden Links ist vorbestehend (Baseline HEAD: 1.989) und ein Sparse-Checkout-Artefakt — der Validator prüft Dateiexistenz auf der Disk, SKIP_WORKTREE-Dateien sind dort nicht materialisiert; die Report-Datei wurde bewusst nicht neu committet.
- **Schwärzung Fall „Berliner Aufruf" (Campact/WeAct):** Auf ausdrücklichen Wunsch des Betroffenen wurde dessen Name in der archivierten Petitions-Seite geschwärzt: `dokumente/ki_markdown/…/Berliner_Aufruf__…_WeAct.md` (2 Vorkommen → `████████`, Transparenz-Kopfnotiz ergänzt) und die PDF-Quelle `dokumente/hauptquellen/Berliner_Aufruf__…_WeAct.pdf` (SKIP_WORKTREE; aus Git extrahiert, Seite 4 per PyMuPDF-Redaction bearbeitet — Textlayer-Entfernung, nicht nur Überdeckung; Verifikation: `pdftotext` 0 Treffer, Render-Check schwarze Balken 84 % Pixelabdeckung). **Resthinweis:** Die ungeschwärzten Vorversionen verbleiben in der Git-Historie und im bereits veröffentlichten (archivierten) GitHub-Stand; vollständige Entfernung erforderte Historie-Rewrite + Unarchive + Force-Push und wurde nicht ohne separaten Auftrag durchgeführt. Der Original-Abrufstand bleibt auf Campact/WeAct öffentlich abrufbar.
- Bewusst nicht lokal gesichert: Folgebericht „Fall Imgart im AfD-Leak: Die Reaktionen aus der Politik“ (URL-Referenz im Ordner-README).

## 29.10.2026 – Geleaktes AfD-Strategiepapier (von Storch, Juli 2025) + Volksverpetzer-Analyse „Union setzt um“

- Anlass: Analyse „Der Geheimplan der AfD wurde geleakt. Warum setzt die Union ihn um?“ (Volksverpetzer, 29.10.2026) und die darin ausgewertete Primärquelle: die 55-seitige Strategiepräsentation der AfD-Bundestagsfraktionsklausur („Einleitung des Strategieprozesses“, via Politico, Juli 2025; Verfasserin laut ZEIT/Politico: Beatrix von Storch).
- Neue lokale Quellen in `sources/web/volksverpetzer-strategiepapier-union-20261029/`: Vollseiten-Snapshot des Volksverpetzer-Artikels, Strategiepapier-PDF (Bildfassung, 46,7 MB) mit maschinenlesbarem OCR-Volltext (Tesseract deu, 150 dpi), Ordner-README (Provenienz, Echtheitsstatus, Leseregel) und SHA256SUMS.
- Neues Dossier in `dokumente/hauptquellen/`: `AfD_Strategiepapier_vonStorch_Union_Setzt_Um_Analyse_2026-10-29.md` (+ PDF, 7 Seiten) mit Drei-Schritte-Zerlegung des Papiers, allen Artikel-Beleglinks, Repo-Einordnung (KULTUR-001/FIND-CG-000023, CDU-Brandmauer-Achse, E-Mail-Leak-Dossier) und Verwertbarkeitsgrenzen.
- Pages (index.html): Neuer Abschnitt „Geleaktes AfD-Strategiepapier … – und die Union setzt es um“ direkt nach dem E-Mail-Leak-Dossier; 6 neue Einträge im Dokumentenregister (Dossier MD/PDF, Primär-PDF, OCR, Ordner-README, Artikel-Snapshot; Tab „Quellen“).
- Register: `daten/web_source_inventory_2026.jsonl` (+5 Zeilen, skriptgleiches Format, SHA-256 lokal berechnet), `sources/WEB_SOURCE_INDEX_2026.md` (Tabellenzeile + Kopfzahlen + transparenter Nachtragshinweis), `daten/strategiepapier_union_umsetzung_2026_10_29.jsonl` (Dossier-Register mit OCR-Pinpoints SEITE 3/4/10/18/20/51/52).
- Kernerkenntnis der OCR: „Brandmauer stürzen“ ist als eigenes strategisches Ziel der Fraktionsklausur verzeichnet (SEITE 3/4/10/20); SEITE 52 benennt Arbeitsgruppen („Taskforce Südwest / Brandmauer umwerfen“) mit dem Auftrag, „Themen und Forderungen [zu] identifizieren, die die Union mittragen kann, die SPD nicht“.
- Status/Trennschärfe: Recherchebeleg mit parteieigener Primärquelle; Echtheit nicht amtlich verifiziert (förmliche Bestreitung nicht bekannt); die „Union setzt um“-These bleibt redaktionelle Einordnung des Artikels = Potentialitäts-/Normalisierungskontext, kein AfD-Beweis, keine Parteizurechnung zwischen verschiedenen Parteien.
- Befund nebenbei: Der Web-Quellenindex war vor diesem Nachtrag intern inkonsistent (Kopfzeile 30.07.2026: 479 Dateien/75.233.353 Bytes; JSONL-Bestand: 479 Zeilen/122.171.665 Bytes; Tabelle führt zudem zwei leere Reserveordner, die nicht im JSONL stehen). Im Index-Header transparent ausgewiesen; Neuvermessung erfordert einen Voll-Checkout.

## 26.10.2026 – AfD-E-Mail-Leak („goebbelmail“) als Schaukasten und README-Abschnitt

- Pages: Neuer Abschnitt „AfD-E-Mail-Leak („goebbelmail") – Oktober 2026" am Seitenanfang mit Chronologie, Täterschaft (Gruppe „Hexane"; einer der beiden Hacker meldet sich als „Ver" im Zeit-Interview – nach Eigenaussage in der Ukraine geboren/aufgewachsen, heute in den USA lebend), Echtheitslage (AfD-Bestätigung, journalistische Gegenprüfung), belegten Funden (Parteispenden-Widerspruch nach tagesschau/NDR/WDR; rechtes Gedankengut/Duldungsmuster nach taz), Verwertbarkeitsdebatte (LTO: Möllers/Jahn/Dietrich; Steuer-CD-Argumentation) und Juns Gamechanger-Einschätzung inkl. Video-Einbettung.
- README: Abschnitt „AfD-E-Mail-Leak („goebbelmail") – Oktober 2026: Quellenlage und rechtliche Einordnung" mit Quellenliste ergänzt.
- Datumsstand des Abschnitts: 26.10.2026; alle Aussagen mit Quellenlinks belegt. Die Dokumentation wird aus journalistischen Gründen festgehalten (transparente Quellen-Dokumentation eines Vorgangs von erheblicher öffentlicher Relevanz); nach Einschätzung des Projekts ist die übrige Beleglage des Repositories für ein Verbotsverfahren bereits für sich genommen ausreichend, der Leak-Abschnitt ergänzt diese nur der Vollständigkeit halber.

## 30.07.2026 – Quellen-, Chronologie- und Pages-Härtung

- Bothe-Chronologie um Gesetzgebung, Prüfverfahren, ministerielle Stellungnahme und zusätzliche Pressepinpoints ergänzt.
- Kommunale Nichtzulassungen von sachfremden Listen- und Strafrechtsausschlüssen abgegrenzt.
- FragDenStaat-Routen, Pankow-Nebenbeleg und vollständiger Asset-Katalog in Pages ergänzt.
- Gerichtsregister auf 317 Fälle erweitert; neue amtliche BVerwG-/BVerfG-Anker lokal archiviert.
- Chronologie-Audit und sichtbare Metadaten-KPIs für Entscheidungsdatum, Jahresangabe und Aktenzeichen ergänzt.
- Statusverteilung im Statistik-Tab auf volle Inhaltsbreite gestellt.
- taz-Nachtrag zum laufenden Frankfurter Reichsbürger-Verfahren mit amtlichem OLG-Anker, Aktenzeichen 8 St 2/23 und enger Zurechnungsgrenze ergänzt.

## 29.07.2026

- Kommunale Nichtzulassungen wegen Zweifeln an der Verfassungstreue für Bothe, Moriße, Sichert, Vogel, Paul und Detert als eigenes Pinpoint-Dossier und JSONL-Strukturdatensatz ergänzt.
- NDR-, VerfGH-Rheinland-Pfalz-, WDR- und StadtRadio-Quellen lokal archiviert und mit SHA-256-Integritätsliste versehen.
- Goes-Zwischenstand korrigiert: nach kommunalaufsichtlicher Prüfung am 29.07.2026 einstimmig zugelassen; Maxhuni und weitere Zulassungen als Gegenbelege verdrahtet.
- README und Pages-Dokumentenindex um das neue Kommunalwahl-/Verfassungstreuedossier ergänzt.

## 2026-07-23T02:52:34+02:00

- Nachtrag Fall 314 ergänzt: BVerfG 2 BvE 1/22 zu AfD-Bundestagsfraktion/AfD-Abgeordneten und Corona-Zugangsregeln im Bundestag; als verfassungsgerichtlicher Organstreit gezählt, kein Strafurteil und keine eigene Feststellung verfassungswidriger Ziele.
- FAU Stuttgart als rechter-Gewalt-Nebenbeleg lokal gesichert; ausdrücklich nicht als AfD-Gerichtsfall gezählt und ohne automatische AfD-Zurechnung.
- Gerichtsfälle-Hauptzahl von 313 auf 314 angehoben; Belegzitate bleiben 3.722, Verbotsgründe 18.

## 2026-07-23T02:05:51+02:00

- 20 Deepresearch-Module und ein Demokratie-Gefährdungsdossier zu CDU/CSU, Brandmauer, Kretschmer, Dobrindt, WerteUnion/Maaßen, CDU-/JU-Krefeld, Migration, AfD-Verbotsverfahren, taz-/Die-Linke-Gegenlese und Zentrum/BVP-1933-Strukturvergleich ergänzt.
- 50 CDU-Webanker mit SHA256-Prüfsummen unter `sources/web/cdu-brandmauer-potentialitaet-20260723/` und 16 Demokratie-Risikoanker unter `sources/web/demokratie-gefaehrdung-20260723/` gesichert.
- Demokratie-Gefährdungsdossier als separates Risiko-/Potentialitätsdokument ergänzt; nicht als AfD-Gerichtsfall gezählt und nicht als Gleichsetzung von CDU/CSU mit AfD oder NSDAP geführt.
- Separates Zentrum/BVP-1933-Parallelen-Dossier ergänzt; ausdrücklich als Strukturwarnung ohne Gleichsetzung geführt.
- Wahlrecht-/Kippszenario zu Bundesumfragen, Sachsen-Anhalt 2026, Ministerpräsidentenwahlverfahren, indirekter Steigbügelhalter-Mechanik und Bundestagsabstimmung 940 ergänzt; als volatile Mehrheitsarithmetik, Ratschenmechanismus und politische Risikotypologie markiert, nicht als Koalitionsbehauptung.
- Statistik-/Potentialitätskarte im Portal ergänzt; Gerichtsfälle stehen nach Nachtrag bei 314, Belegzitate bleiben 3.722.

## 2026-07-23 00:32 +02:00

- VBRG/taz Jahresbilanz rechte Gewalt 2025 als nicht gezähltes Lagebild im Gewalt-/Terror-/Staatsgefährdungsblock ergänzt.
- SPIEGEL/Sichert, tagesschau/Brandmauer und BR24/Chrupalla als Quellenanker für Verfassungstreue und Potentialität lokal gesichert und verdrahtet.
- Release-Zeitstempel auf 2026-07-23T00:32:31+02:00 aktualisiert.


## 2026-07-21 22:13 +02:00

- README-Schlussbereich auf Verweise zu Index-, Audit- und Todo-Dateien reduziert; Detailbefunde stehen jetzt außerhalb der Haupt-README.
- Antragsreife-Todo als eigene Arbeitsdatei ergänzt.
- Portal-Reiter und Statistikfilter geprüft; Urteilsart-Filter repariert und sichtbar mit Umlauten normalisiert.
- Statistik-Layout gegen überlaufende Legenden geprüft; Browser-Audit bestätigt keine Karten- oder Statistik-Overflows.
- Quote-Deep-Dive-Generator idempotent gemacht, damit `statsQuoteDeepTargets` nicht mehrfach gerendert wird.
- Release-Zeitstempel und Release-Marker auf `20260721-221342` aktualisiert.
- Validierungen ausgeführt: Build, Statistikvalidierung, Pages-Linkcheck, statischer Audit und Browser-Audit.
## 2026-07-30

- taz-Fall zum berichteten Angriff bei einem AfD-Gegenprotest in Berlin-Pankow als nicht gezählten Nebenbeleg mit Pinpoints, JSONL und lokalem Quellenanker ergänzt.
- Verletzungsfoto als zurückhaltenden Asset-Nebenbeleg gesichert; keine isolierte Aussage zu Ursache, Täter oder Parteizurechnung.
- Statusregel ergänzt: Neubewertung erst bei späterer gerichtlicher Entscheidung anhand Aktenzeichen, Instanz, Rechtskraft und ausdrücklichen Feststellungen.
- Bislang im Pages-Katalog `Sonstiges` fehlende Bild-Assets nachgetragen.

## 17.12.2026 – Rockermilieu/Hells-Angels-Kontakte zur AfD: Neues Dossier mit drei dokumentierten Fällen

- **Anlass:** Auftragsvorgabe 17.12.2026 („Berichte über Hells Angels und Rocker-Nähe zu AfD einpflegen"). **NIUS wurde gemäß Vorgabe als Quelle ausdrücklich nicht verwendet.**
- **Neues Dossier:** `dokumente/hauptquellen/ROCKER_MILIEU_AFD_KONTAKTE_DOKUMENTATION_2026-12-17.md` mit strikter Trennschärfe (Kontakt ≠ Veranstaltung ≠ Mitgliedschaft ≠ Unterstützung ≠ Straftat; Kontaktschuld wird nicht konstruiert; Gegenpositionen/Dementis wörtlich; Fairness-Note zum pro-Höns-Urteil des VG Bremen).
- **Fall A (Sachsen-Anhalt, 2026):** ARD „Monitor"/dpa (17.12.2026, Tagesspiegel): Videoaufnahmen von der Wahlparty des AfD-Landtagsabgeordneten **Sebastian Koch** (Gardelegen) zur Landtagswahl Sept. 2026 mit dem **Präsidenten des Hells-Angels-Chapters Altmark**; gemeinsame Fotos 2021; Karnevalsfotos mit **Thomas Korell** (AfD-MdB); historische Bilder 2007/2008 (rechtsextreme Aufmärsche, vor Kochs AfD-Zeit). Dementis Koch/Korell wörtlich dokumentiert. Zuordnung des laut Volksstimme/LG-Stendal-2022-Berichten genannten Chapter-Präsidenten Kay Schweigel zur Party-Person: **nicht belegt**, ausdrücklich nicht behauptet. Einstufung: Potentialitäts-/Milieu-Nähe einzelner Akteure, keine organisatorische Zurechnung. Querverweis auf die separate E-Akte Koch (proof-00102, Verdacht Holocaust-Verharmlosung 17.12.2023).
- **Fall B (Bremen, 2016–2018):** taz 24.05.2018: AfD-Beiratsmitglied **Gerald Höns** (Beirat Walle) habe „selbst Verbindungen zu den Hells Angels" (taz-Angabe); VG Bremen gab Höns **recht** (Verfahrensrecht: nichtöffentliche Sondersitzung Okt. 2016 unzulässig); Fairness-Note mitdokumentiert. Weser-Kurier-Meldung referenziert, nicht lokal gesichert.
- **Fall C (Bremen-Blumenthal, 2016):** Endstation Rechts 26.07.2016 zu **Fritjof Balz** („Bürger in Wut", „81"-Shirts, Clubhausbau Walle): **KEIN AfD-Fall** — die AfD lehnte sein Beitrittsgesuch ab; nur Milieu-/Kontextdokumentation mit räumlicher Überschneidung zum Parzellengebiet aus Fall B.
- **Lokale Quellen-Sicherung:** `sources/web/rocker-afd-kontakte-20261217/` — 3 Vollseiten-Snapshots (Tagesspiegel/dpa 17.12.2026, taz 24.05.2018, Endstation Rechts 26.07.2016) mit Ordner-README (Provenienz, Abrufmethode, Leseregel) und SHA256SUMS je Ordner.
- **Register:** `daten/source_master.jsonl` +3 Zeilen (skriptgleiches Format, SHA-256 lokal berechnet, JSONL-Read-back validiert; Gesamtstand 11.187 Zeilen).
- **Offene Punkte (transparent):** Parlamentarische Anfragen einholen; Identität des Party-Gasts klären; Monitor-Mediathek-Fassung archivieren; Rechtskraft VG Bremen klären; Netzwerkgraph-Integration erst nach Klärung der Kantentyp-Semantik (damit die Trennschärfe erhalten bleibt).
