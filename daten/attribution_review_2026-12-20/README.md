# Attribution Review 20./23.12.2026 – Rekonstruktion, Review v2, Procurement und historische Prüfliste

## Zweck und Grenze

Dieses Verzeichnis dokumentiert die Aufarbeitung der zuvor als `belegtes_akteurs_quellen_finding` und weiterer offener Tokens geführten Findings. Es ist ein **Review-Overlay**, keine Behauptung, dass alle Zurechnungen geklärt sind.

Wichtig: `In der Sache gegen …` nennt das Dossier-Subjekt und beweist nicht automatisch, wer ein Zitat verfasst oder eine Handlung begangen hat. Portalprofile, Namensübereinstimmungen, Quote-Duplikate und Gerichtsregister mit gleichem Namen reichen für eine automatische Zurechnung nicht aus. Rolle, Handlung, Ereignisdatum, Organisationskante und Pinpoint müssen zusammenpassen.

## Aktueller Procurement- und Adjudikationsstand – 23.12.2026

Die **2.478 fachlich `unklar`** Fälle des Vorgängerstands wurden in **82 Batches** recherchiert, unabhängig verifiziert und für jeden ursprünglichen Kandidaten streng adjudiciert. Das bedeutet vollständig bearbeitete Prüffälle, **nicht** vollständig geklärte Zurechnungen:

- **337 Accepts** mit positiver Zurechnung nach voller Primärquellenkette und ohne Dossier-Datums-, Akteurs- oder inhaltliche Zitatkonflikte.
- **445 Candidate-Rejects**; außerdem 1.449 unabhängig bestätigte Negative und 247 Negative-only-Recherchefälle.
- **2.141 Fälle bleiben fachlich `unklar`**, davon **498 `not_procurable`**, jeweils mit fallbezogenem Grund, fehlenden Kettenelementen und konkretem `procurement_target`.
- Gesamtbestand der 3.868 Findings jetzt: **1.618 `direkt`, 25 `indirekt`, 2.225 `unklar`**; **0 technisch `unresolved`**.
- Evidence-Paket: **2.350 SHA-256-deduplizierte Dateien / 1.676.434.516 Bytes** mit Inputs, Results, Suchprotokollen, Manifest und den drei verbindlichen Prüfanweisungen.
- Migration: **2.478 historisierte Nachreviews**, **1.390 unberührte Zeilen byte-identisch**, Zweitlauf 0 Änderungen; jede vorherige v2-Bewertung bleibt in `review_history` erhalten.
- Validierung: 82 Batches / 2.478 Fälle mit übereinstimmenden IDs, Hashes, Gates, Manifest und Resolution; **0 Schemafehler** bei 3.868 Findings und 10.864 Inventareinträgen; **3.868/3.868** Ausgangszeilen roundtrip-restaurierbar einschließlich Historien-Negativtest.
- Resolution-SHA-256: `a200ef6b6e7d68f40c53c320cf9feaa29a4848fa586567a33314f1b6b1db0d55`. `source_master.jsonl` blieb unverändert.

Maschinenlesbar: [Neue Resolution](attribution-resolutions-2026-12-23.json), [Evidence-Paket](acquisition-2026-12-23/README.md), [Procurement-Validierung](procurement-validation-2026-12-23.json), [Migration](procurement-migration-2026-12-23.json), [Idempotenz](procurement-migration-idempotency-2026-12-23.json) und [Roundtrip](roundtrip-report.json). Die strengere Regel verwirft auch zuvor vergebene Accepts bei Datums-, Akteurs- oder Wortlautkonflikten. Das ist keine Fehlerfreiheits- oder Gerichtsfestigkeitsgarantie.

## Vorgängerabschluss der Review v2 – 22.12.2026

Die **2.728 zuvor technisch offenen Fälle** sind jetzt vollständig fallbezogen reviewt und produktiv migriert:

- **250 `direkt`** nach unabhängiger Positivverifikation; **2.478 `unklar`** mit fallbezogenem Grund, fehlenden Kettenelementen und konkretem `procurement_target`.
- **0 technisch `unresolved`**. Das bedeutet nicht, dass alle Fälle direkt zurechenbar sind: Die 2.478 fachlich ungeklärten Fälle wurden nicht geraten oder zur Statistik schöngefärbt.
- Gesamtbestand der 3.868 Findings jetzt: **1.281 `direkt`, 25 `indirekt`, 2.562 `unklar`**.
- Reviewumfang: 2.728 Erstreviews, 114 Vorseiten-Nachreviews und 296 unabhängige Positivverifikationen mit **250 accept / 46 reject**.
- Evidenzpaket: 533 hash-verifizierte BfV-OCR-Seiten, davon 179 Vorseiten-Evidenzen in 178 Fällen, zwei GFF-Seiten für Kofner sowie der amtliche VG-Köln-Volltext. Alle 2.728 Fallakten verwenden repo-relative Pfade.
- Migration: 2.728 Zeilen geändert, **1.140 unberührte Zeilen byte-identisch**; zweiter Lauf 0 Änderungen. **3.868/3.868 Zeilen** gegen Baseline `546f7ca3c220101d9a0934fe115a1262e1b10386` roundtrip-restaurierbar.
- Schema-Validierung: 3.868 Findings und 10.864 Inventareinträge, jeweils 0 Fehler und 0 technisches `unresolved`. `source_master.jsonl` blieb mit SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c` unverändert.

Maschinenlesbare Ergebnisse: [Finale Resolution](attribution-resolutions-2026-12-22.json), [Review-Paket und Evidenz](review-v2-2026-12-22/README.md), [Finalreport](review-v2-2026-12-22/finalize-resolutions-report.json), [Schema-Report](../../reports/schema-validation.json) und [Roundtrip-Report](roundtrip-report.json). Das Haupt-Overlay enthält jetzt 2.736 Einträge; bei allen v2-Fällen bleiben `prior_attribution_review_status` und der neue Review-Status nachvollziehbar. Die älteren Zahlen unten sind als **historischer Stand vor Review v2** zu lesen. Auch der Abschluss ist keine Fehlerfreiheits- oder Gerichtsfestigkeitsgarantie.

## Historischer Rekonstruktionsbestand

- **2.692 Quote-Fälle** mit rekonstruierbarem Dossier-Akteurslabel; ein weiterer Medienkantfall wird gesondert geprüft.
- **135 zuvor leere Akteursfelder** vollständig rekonstruiert: 31 Nordrhein-Westfalen Landesvorstand, 29 Sachsen-Anhalt Landesvorstand, 25 Baden-Württemberg Landesvorstand, 20 Schleswig-Holstein Landesvorstand, 17 Niedersachsen Landesvorstand, 10 Rheinland-Pfalz Landesvorstand, 3 Mecklenburg-Vorpommern Landesvorstand.
- **2.212 Rohdaten** aus den Proof-Präambeln. Formate wie `22./23.04.2017`, `Sommer/Herbst2022`, `Feb.-24` oder `Zugriff am 11.12.2023` bleiben als Rohtext mit Review-Status erhalten und werden nicht erraten normalisiert.
- **481 Fälle ohne Datumsangabe** in der Präambel; `raw_event_date` bleibt `null`.
- **2.544 wörtliche Quote-Hashes** und **2.669 Proof-Block-Hashes**. Berichtstext ohne schließende Anführungszeichen erhält nur einen Block-Hash, keinen vorgetäuschten Zitat-Hash.

## Beschaffungsstand 22.12.2026

Der sequenzielle Abruf der für die Baseline erforderlichen numerischen Handakten ist jetzt **technisch abgeschlossen und versioniert**: `acquisition-2026-12-22/` enthält **2.692/2.692 eindeutige Pflicht-IDs**, 2.689 Antworten mit passendem `Beweis #…`-Titel und 14 aus dem Sample-Bestand übernommene Dateien. Die unabhängige Prüfung fand 0 fehlende IDs und 0 Hash-Abweichungen; ein zweiter Apply-Lauf war idempotent.

Drei IDs bleiben als **dokumentierte HTTP-404-Lücken** bestehen: `25162`, `81044` und `93593`. Auch die sequenziellen Retry-Abrufe am 22.12.2026 lieferten jeweils `Not Found` mit identischem SHA-256; die Antworten und das Retry-Manifest sind im Paket erhalten. Das ist keine erfundene Volltextbeschaffung.

Die Downloadabdeckung allein ändert **keine** fachliche Zurechnung. Die anschließende ereignisspezifische Prüfung ist im oben ausgewiesenen Review-v2-Abschluss dokumentiert; die früher offenen `unresolved`-Fälle sind jetzt technisch abgeschlossen, bleiben aber soweit zutreffend fachlich `unklar`. Das Paket dupliziert nicht die großen Rohcache-Klassen `grid`, `profile` und `search`; der Katalog bleibt separat unter `catalog-2026-12-20/` versioniert.

## Sechs manuell verifizierte Direktzuordnungen

### FIND-4105a92e37

- Bisheriges Dossier-Label: `Baden-Württemberg Landesvorstand`.
- Verifizierter Urheber laut BfV-Text: **AfD-Landtagsfraktion Baden-Württemberg**.
- Datum: **15.10.2023**, Tag aus Fußnote und Fließtext bestätigt.
- Zurechnung: `direkt`, Akteursebene `fraktion`.
- Beleg: `geheimgutachten/Geheimgutachten_Teil A_pages_201_to_300.pdf`, PDF-Seite 23, gedruckte Seite 214; lokale OCR-Kopie `evidence-bfv-page-214.png`.

### FIND-8d7fb3b52e

- Bisheriges Dossier-Label: `Schleswig-Holstein Landesvorstand`.
- Verifizierter Urheber laut BfV-Text: **AfD-Landesverband Schleswig-Holstein**.
- Datum: **Januar 2025** als Monat bestätigt. Der Proof-Eintrag `1/14/25` wird nicht ohne weitere Quelle als bestätigter 14. Januar übernommen.
- Zurechnung: `direkt`, Akteursebene `landesverband`.
- Beleg: `geheimgutachten/Geheimgutachten_Teil B_pages_401_to_500.pdf`, PDF-Seite 22, gedruckte Seite 921; lokale OCR-Kopie `evidence-bfv-page-921.png`.

### FIND-70b5a187e2 – Melvin Schwede

- Handakte **18426** direkt abgerufen und unter `sources/web/afd-verbot/afd_verbot_beweis_18426_melvin_schwede_20261220.html` hash-verifiziert archiviert; SHA-256 `a5f341b17c9d07917b7160366399d08d903b4d39f67f70dc5aaae597512aedb5`.
- ZEBRA bestätigt übereinstimmend mit der Handakte die Pick-up-Fahrt am **17.10.2020** und bezeichnet Melvin S. als damals 19-Jährigen und **zu diesem Zeitpunkt AfD-Mitglied**.
- Produktiv: `direkt`, Akteursebene `mitglied`, Zeitraum `2020-10-17`. Das betrifft nur die dokumentierte Einzeltat, nicht eine Parteitat oder einen Parteibeschluss.
- **Gegenkontext:** Verurteilung am 21.12.2023 wegen gefährlicher Körperverletzung in vier Fällen in Tateinheit mit gefährlichem Eingriff in den Straßenverkehr zu drei Jahren Jugendhaft, nicht wegen versuchten Totschlags. Das Gericht sah keinen rechten Angriff aus Hass auf den politischen Gegner und kein rechtes Tatmotiv als vollends bewiesen; ZEBRA und Nebenklage kritisieren diese Bewertung. Eine spätere BGH-Rechtskraft ist aus dieser Quelle nicht amtlich belegt.
- Quelle: `sources/web/forgotten-afd-judgments-20260721-extended/299_zebra_melvin_schwede.html`, SHA-256 `6e337eed4aa2d06d882411581da20aeee9af2b518bb85e05aa2fa28be899d807`.

### FIND-7f6f21fa06 – Siegbert Droese

- Handakte **84665** direkt abgerufen und unter `sources/web/afd-verbot/afd_verbot_beweis_84665_siegbert_droese_20261220.html` hash-verifiziert archiviert; SHA-256 `b78b0a8c7116ca0732cac5572d2f74de2bdee2d5dfedcf1507d6bbffa1b3aafd`.
- Das GFF-Gutachten datiert das Wolfsschanze-Foto auf **2018**, nennt Droese damals Bundestagsabgeordneter und belegt den Versand als **Pressesprecher des AfD-Kreisverbands Leipzig** an Parteifreunde.
- Produktiv: `direkt`, Akteursebene `mandat_und_party_funktion`, Zeitraum `2018`. Belegt sind Foto, Versand und Rollen, nicht automatisch eine eindeutige NS-Gesinnung.
- **Gegenkontext:** Das Gutachten nennt den Begleittext mehrdeutig und lehnt eine sichere Ableitung einer Verbundenheit mit NS-Zielen ab. Der alte Tagesschau-Link und sein lokales PDF enthalten nur eine 404-Seite. Das alte Register „Fall 57“ vermischt Droese mit Michael Musto/Wahlfälschung/Backnang; dieser fremde Sachverhalt wird nicht übernommen.
- Beleg: `dokumente/splits/GFF_AfD-Gutachten_Teil_06_Teil_3_B_G_Demokratie_Rechtsstaat_Ergebnis.pdf`, PDF-Seiten 186–187, gedruckte Seiten 1502–1503; SHA-256 `b78d85c003dd2b40f291477112e3d95ee46e2fc61490d4950b1923b0dba8e36a`. Bildkopien unter `evidence/gff-droese-186.png` und `evidence/gff-droese-187.png`.

### FIND-040d6fc32b und FIND-d80b336a64 – Christina Baum, derselbe Facebook-Eintrag

- Die BfV-Seiten **114–115** (PDF-Seiten 23–24 in `Geheimgutachten_Teil A_pages_101_to_200.pdf`) bestätigen den Wortlaut: „Die Bundestagsabgeordnete Christina Baum (BW/ST) kommentierte am 3. Februar 2021 …“. Fußnote: Facebook-Eintrag vom **03.02.2021**, abgerufen am 15.07.2021.
- Handakte **86632** ist online abrufbar, im Katalog auf Seite 84 enthalten und unter `sources/web/afd-verbot/afd_verbot_beweis_86632_christina_baum_20261220.html` archiviert; SHA-256 `50c1db26c1c0946cbf072a0618c7156c9b5044d28510881e18b987d9996b9770`.
- Beide Findings sind produktiv `direkt`, Akteursebene `bundestagsabgeordnete`, Zeitraum `2021-02-03`. Sie werden als **derselbe Facebook-Eintrag** verknüpft und nicht als zwei unabhängige Ereignisse gezählt.
- Handakte **25162** liefert aktuell **HTTP 404**. Die Antwort ist unter `evidence/afd-verbot-25162-http-404-20261220.html` hash-verifiziert dokumentiert; SHA-256 `8cbc10ee9755ef972000f666711a5c4d0e025d3cedf53079ba3bfd8f2b19a968`.
- Die lokale Fassung 25162 kürzt den Anfang „Deutschland bleibt deutsch! Basta!“ weg. Die produktive Zitatfassung wurde anhand von 86632 und BfV S. 114–115 vervollständigt; die Kürzung ist in `attribution_review.quoted_text_correction` dokumentiert.
- Bildnachweise: `evidence/bfv-christina-baum-p114.png` und `evidence/bfv-christina-baum-p115.png`. Detailabgleich: `christina-baum-duplicate-review-2026-12-20.json`.

Diese sechs Fälle werden **nicht** auf andere Personen-, Organ- oder Landesvorstands-Labels verallgemeinert.

## Vier zuvor fehlende Handakten gefunden – zwei weitere Fälle mit Quellenkonflikt

Die gezielte Nachprüfung hat alle vier zuvor im 563-Seiten-Katalog nicht gefundenen Handakten direkt gefunden. Akteur, Beweistext und Kategorien stimmen jeweils mit dem lokalen Proof überein. Die vier Platzhalter in `relevanzbegruendung` wurden durch die belegten Kategorien ersetzt; Originalwert, Handaktenpfad und Hash stehen in `relevanzbegruendung_review`.

### FIND-c78e26daeb – Daniel Halemba

- Handakte **31669** ist vorhanden und inhaltlich eindeutig Daniel Halemba zugeordnet. Der historische Dateiname `afd_verbot_beweis_31669_mirko_welsch.html` ist irreführend; Datei und SHA-256 `628d23c8d9a410be52e079a5c06abc5b426997ab85fda0811fbade93216e033b` blieben unverändert.
- Der BR-Bericht vom 07.01.2026 nennt Halemba zwar AfD-Landtagsabgeordneten, datiert die Feier nur auf 2022 und sagt auf PDF-Seite 3 ausdrücklich: Der Vorwurf des Verwendens verfassungswidriger Kennzeichen war nach Auffassung des Amtsgerichts nicht gegeben und wird nicht verhandelt.
- Produktiv wurde die bisherige pauschale Codierung `direkt` auf **`unklar`** zurückgestuft; Review-Status `unresolved_source_conflict`. Urheber, genaues Datum und ereignisbezogene Rolle sind nicht ausreichend belegt. Unschuldsvermutung, bestrittene Vorwürfe und die Berichtsschilderung „Sieg-Heil-Rufe von Nachbarn“ bleiben als Gegenkontext erhalten.
- Beleg: `dokumente/hauptquellen/br.de_nachrichten_bayern_strafprozess-gegen-afd-politiker-daniel-halemba-darum-geht-es_V79L11U.pdf#pdf-page=3`, SHA-256 `b95dd80d92d84fab1f90f48f7a6a1922f0151e1d78698cb000691ff090145709`.

### FIND-227755f27f – Holger Arppe

- Handakte **77837** ist unter `sources/web/afd-verbot/afd_verbot_beweis_77837_holger_arppe.html` vorhanden; SHA-256 `dd1b0b1be610eb45b5dd0326711bda0317146a9d8e2d31f46d07affac508011a`.
- Die Chatpassage ist übereinstimmend wiedergegeben, aber Arppe **dementierte die zugeschriebenen Äußerungen ausdrücklich**. Der Austrittsbericht vom 31.08.2017 datiert die Chats nur relativ („vor zwei Jahren“) und berichtet den angekündigten Austritt aus Fraktion und Partei.
- Produktiv wurde `direkt` auf **`unklar`** zurückgestuft; Review-Status `unresolved_source_conflict`. Der WELT-Bericht vom 14.05.2018 betrifft einen anderen Forumseintrag aus 2010 und darf nicht mit der Chatpassage vermischt werden.
- Beleg: `sources/web/afd-verbot/queer-de-arppe-verlaesst-afd-20170831-20261220.html`, SHA-256 `db62a2b26ce718e3508334693292a42c0eefa0fd8b655a269d7246480c86b922`; Online-Quelle `https://www.queer.de/detail.php?article_id=29584`, abgerufen am 20.12.2026. Der genaue Mitgliedschaftsverlauf bleibt gesondert zu prüfen.

## Historischer Prüfstand vor Review v2

**Die folgenden Zahlen sind die Baseline vor der finalen Migration und nicht der aktuelle Stand.** Der aktuelle Stand steht oben im Abschnitt „Aktueller Abschluss der Review v2“.

`findings-overlay.json` enthielt vor der Finalisierung für jeden Fall `attribution_review_status`. Historischer Overlay-Stand: **6 `verified_direct`**, **2 `unresolved_source_conflict`**, **2 `unresolved_identity_conflict`** und **2.685 `unresolved_pending_event_specific_chain`**. In den produktiven Findings verbleiben **2.709 technisch `unresolved`-Fälle** aus der größeren Ausgangsmenge einschließlich Kontext- und Mehrfachzuordnungen; zusätzlich sind 84 Fälle fachlich `unklar`, darunter die zwei neuen Quellenkonflikte. Das bedeutet nicht, dass keine Belege existieren, sondern dass die erforderliche ereignisspezifische Kette aus Urheber, Rolle zum Ereigniszeitpunkt, Handlung, Datum und Pinpoint noch nicht zuverlässig codiert ist.

Besonders zu prüfende Konfliktklassen:

- historische Ämter (`Ehemals …`) gegenüber aktuellen Mandaten;
- Freispruch, laufendes Verfahren, Ehemaligenstatus und Tatzeitraum;
- gleiche Namen in unterschiedlichen Gerichtsverfahren;
- identische Zitate mit unterschiedlichen Akteursnamen;
- Webanker-Dateinamen oder Register-`actor`, die vom HTML-Titel abweichen;
- Organisationslabels wie `Landesvorstand`, wenn der Originaltext stattdessen eine Landtagsfraktion oder einen anderen Urheber nennt.
- **Identitätskonflikt Andreas Keith:** FIND-2a884c6040 und FIND-4791ae9aff nennen lokal `Andreas Keith`; die aktuellen Handakten 37506/61743 und das Profil `https://afd-verbot.de/personen/andreas-keith` nennen `Andreas Keith-Volkmer` mit Landtagsangabe. Ohne belegte Namensäquivalenz bleiben beide Fälle `unresolved_identity_conflict`.
- **Katalogabgleich und Kategoriefelder:** Bei 2.684 offenen Zitatfällen stimmen die Kategorien aus lokaler Präambel und Online-Katalog überein. Insgesamt **403 Platzhalter** in `relevanzbegruendung` wurden repariert: 399 durch `scripts/repair-relevance-placeholders.mjs` mit lokalem Präambel-, Zitattext- und Katalogabgleich sowie vier durch die direkte Handakten-Nachrecherche. Es verbleiben **0 Platzhalter**. Diese Reparatur ändert ausdrücklich **nicht** Zurechnung, Akteur, Datum oder Beweisstufe. Namensabweichungen und fehlende Rollen-/Datumsnachweise bleiben offen.

## Dateien

- `attribution-resolutions-2026-12-23.json`: historisierte Resolution aller 2.478 Procurement-Fälle; Vorgängerin bleibt `attribution-resolutions-2026-12-22.json`.
- `acquisition-2026-12-23/`: 82 Input-/Result-Batches, 2.350 deduplizierte Evidence-Dateien, Manifest, Summary, Prüfanweisungen und SHA256SUMS.
- `procurement-validation-2026-12-23.json`, `procurement-migration-2026-12-23.json`, `procurement-migration-idempotency-2026-12-23.json`: unabhängige Konsolidierungs-, Migrations- und Zweitlaufnachweise.
- `attribution-resolutions-2026-12-22.json`: finale, repo-relative Resolution aller 2.728 v2-Fälle mit Code, Begründung, Evidenzpfaden, Kette und Procurement-Ziel.
- `review-v2-2026-12-22/`: versionierte Fallakten, 533 BfV-OCR-Texte, zwei GFF-OCR-Texte, Indizes, Review-Anweisungen, finale Ergebniszeilen, Finalreport, README und SHA256SUMS.
- `acquisition-status.json`: maschinenlesbarer Stand des öffentlichen Abrufs und der abgeschlossenen Review v2. Katalog/Profile/Suchen sind vollständig erfasst; der numerische Pflicht-Handaktenabruf ist mit 2.692/2.692 IDs abgeschlossen, drei HTTP-404-Lücken sind ausgewiesen. Das ist weiterhin **keine** automatische oder abgeschlossene fachliche Zurechnung.
- `acquisition-2026-12-22/`: versioniertes, hash-verifiziertes Paket der 2.692 erforderlichen numerischen Handakten-Antworten einschließlich Manifest, Metadaten, SHA256SUMS und der drei Retry-Nachweise vom 22.12.2026.
- `findings-overlay.json`: Review-Overlay je Finding mit Rohdaten, Hash-Art, Prüfstatus und den verifizierten Korrekturen.
- `recovered-actors.json`: rekonstruierte Dossier-Akteurslabels.
- `recovered-raw-dates.json`: unnormalisierte Rohdaten aus den Proof-Präambeln.
- `summary.json`: aktuelle Zählwerte und Verteilungen.
- `conflict-report.json`: **historischer** maschinenlesbarer Konfliktbericht vor Review v2 mit Status, Dossier-Akteur, Rohdatum und Review-Grund; für den aktuellen Stand sind Resolution und Finalreport maßgebend.
- `four-recovered-handakten-2026-12-20.json`: Hash-, Text- und Kategorieabgleich der vier direkt gefundenen Handakten sowie Originalzeilen der Kategorie reparatur.
- `four-attribution-outcomes-2026-12-20.json`: Vorher/nachher-Nachweis der vier produktiven Review-Entscheidungen.
- `roundtrip-report.json`: **3.868/3.868 Zeilen** gegen die feste Baseline `546f7ca3c220101d9a0934fe115a1262e1b10386` mit SHA-256 `ac92c3666a94e83d29dac558ddd4fb7c7a43b1c1d819eed7f62363bb59307b51` restauriert, 0 Abweichungen; 2.728 v2-Resolutionen, acht ältere manuell geprüfte Fälle und alle 403 Kategoriefeld-Reparaturen eingeschlossen. Zusätzlich nachgewiesen: 1.140 unberührte Zeilen byte-identisch und zweiter Migrationslauf mit 0 Änderungen. Negative Tests manipulieren Kategorientexte, Review-Metadaten, Zurechnung, Akteur, Datum, Status und Zitat und müssen erkannt werden; eine falsche Baseline bricht mit Hash-Fehler ab.
- `relevance-placeholder-repair.json`: 399 katalogbasierte Kategoriefeld-Reparaturen mit Vorher/nachher-Zeilen, Zitat-Hashes und Katalog-Pinpoints.
- `catalog-2026-12-20/`: vollständiger versionierter Katalog-Snapshot mit 563 HTML-Seiten, `manifest.json` und `SHA256SUMS.txt`; unabhängig nachgezählt 5.629 Tabellenzeilen, 5.624 eindeutige Handakten-IDs und fünf identische Doppelzeilen. Das Reparatur-Skript verwendet standardmäßig diesen Repo-Pfad und benötigt keine `/tmp`-Dateien. Ein No-op überschreibt den Reparatur-Nachweis nicht; ein späterer Lauf mit abweichendem Ausgangsstand wird versionsgetrennt gespeichert.
- `christina-baum-duplicate-review-2026-12-20.json`: Dublettenabgleich, vollständige Zitatfassung, 404-Nachweis und Vorher/nachher-Zeilen.
- `evidence-bfv-page-214.png`, `evidence-bfv-page-921.png`: OCR-Arbeitskopien der zwei BfV-Seiten; maßgeblich bleibt das Original-PDF.
- `evidence/`: Bildkopien der GFF-Droese-Seiten, der BR-Halemba-Stelle, des WELT-Arppe-Berichts, der Tagesschau-404-Seite, der BfV-Seiten 114–115 zu Christina Baum sowie der HTTP-404-Antwort zu Handakte 25162.

## Reproduktion und Leseregel

Die Rekonstruktion erfolgt aus den lokalen Proof-Dateien mit whitespace-toleranter Präambelanalyse. OCR-Texte sind Arbeitsfassungen; Zitate sind gegen die PDF-Bildseite zu prüfen. Das Overlay verändert nicht die Beweiskraft einer Quelle und ist keine gerichtliche Feststellung. Eine Kategorie wird erst nach Prüfung der vollständigen Ereigniskette gesetzt. Ein technischer Migrationsstatus `unresolved` wird nicht mit der fachlichen Kategorie `unklar` gleichgesetzt; eine quellenbasierte Rückstufung auf `unklar` wird dagegen mit Originalwert, Grund und Gegenkontext dokumentiert.

Die v2-Migration wird mit `npm run attribution:resolve` zunächst als Dry-run geprüft und erst mit `npm run attribution:resolve -- --apply` geschrieben. `npm run validate:schemas` validiert anschließend lesend; `node scripts/validate-schemas.mjs --report` erstellt ausdrücklich den Report. Ein wiederholter Migrationslauf muss 0 Änderungen und Byte-Identität melden.

Der Roundtrip wird mit `node scripts/review-attribution-roundtrip.mjs --apply` wiederholt. Er liest standardmäßig die feste Baseline `546f7ca…` aus Git und prüft deren SHA-256; `ATTRIBUTION_BASELINE` ist nur für einen ausdrücklich angegebenen, hash-gleichen Ausgangsstand vorgesehen. Regressionstests einschließlich Manipulations-Negativfällen stehen in `tests/attribution-review.test.mjs`.
