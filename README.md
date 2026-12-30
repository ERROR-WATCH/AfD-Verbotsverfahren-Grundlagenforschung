# AfD-Verbotsverfahren-Grundlagenforschung

<img alt="AfD Verbotsverfahren" src="https://github.com/ERROR-WATCH/AfD-Verbotsverfahren-Grundlagenforschung/raw/main/assets/images/afd-verbot.jpg" width="100%" style="max-width: 100%; height: auto;" />

> 🌐 **Interaktives Web-Portal (Forschungs-Dashboard) live online:**  
> Erkunde dieses gesamte Belegarchiv unzensiert, schnell und interaktiv direkt im Browser:  
> 👉 **[https://ERROR-WATCH.github.io/AfD-Verbotsverfahren-Grundlagenforschung/](https://ERROR-WATCH.github.io/AfD-Verbotsverfahren-Grundlagenforschung/)**  
> *Das Portal bietet eine hochintelligente, umlautsensitive Volltextsuche über alle 317 Gerichtsfälle, 18 Verbotsgründe, alle unzensierten Gutachten/PDF-Splits und alle 3.722 Belegzitate mit Live-Textvorschau!*
>
> Das Repository ist kein Ersatz für eine juristische Prüfung, sondern eine systematische Forschungs- und Dokumentationsgrundlage, die Recherche, Strukturierung und Belegführung erheblich erleichtern kann. Die maßgeblichen Beweise müssen für ein gerichtliches Verfahren weiterhin an den Originalquellen überprüft werden.

---

## Zitierbares Datenrelease und geprüfte Codebooks

**Release `source-master-2026.12.20` (20.12.2026):** [`daten/source_master.jsonl`](./daten/source_master.jsonl) mit **11.188 Einträgen**, 6.721.100 Bytes und SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c`.

- [Release-Manifest](./daten/release_manifest.json) · [Citation](./CITATION.cff) · [lokales Release-Paket](./releases/source-master-2026.12.20/SHA256SUMS.txt) · [GitHub-Release](https://github.com/ERROR-WATCH/AfD-Verbotsverfahren-Grundlagenforschung/releases/tag/source-master-2026.12.20) · [Publikationsnachweis](./daten/release_publication_2026_12_22.json)

Der Manifest-Text und das lokale Release-Paket bleiben unverändert; Publikationszeitpunkt und die byte-identisch verifizierten fünf Asset-Downloads sind separat im Publikationsnachweis dokumentiert.
- [Kanonische Codebooks](./methodik/codebooks.json) · [Zurechnung](./methodik/CODEBOOK_ZURECHNUNG.md) · [A–F-Quellenstärke](./methodik/CODEBOOK_BEWEISSTAERKE.md) · [separate A–E-Beweisklassen](./methodik/CODEBOOK_BEWEISKLASSEN.md)
- [Generierte Schema-Definitionen](./schema/codebooks.generated.json) · [Validierungsreport](./reports/schema-validation.json)

**Zitierbeispiel:** AfD-Watch: *AfD-Verbotsverfahren-Grundlagenforschung – source_master*, Version 2026.12.20, 20.12.2026, Tag `source-master-2026.12.20`, 11.188 Einträge, SHA-256 `d89df357b03c58099cae7c9da611b3d0afe57d876c9c7115849c17ad4e714c8c`.

Die Schemas koppeln `afd_zurechnung` und die A–F-`beweistufe` technisch an die kanonischen Codebooks. `beweisklasse` bildet separat die A–E-Klassen für die Anlagenprüfung ab; eine automatische Umrechnung findet nicht statt. Originalwerte und Mapping-Gründe bleiben in Detailobjekten erhalten. **Procurement und strenge Adjudikation 23.12.2026:** Alle 2.478 bisherigen Unklar-Fälle wurden in 82 Batches bearbeitet: 337 Accepts, 445 Candidate-Rejects; 2.141 bleiben fachlich `unklar`, davon 498 `not_procurable`. Gesamtbestand: 1.618 `direkt`, 25 `indirekt`, 2.225 `unklar`; **0 technisch `unresolved`**. Die Validierung umfasst 3.868 Findings und 10.864 Inventareinträge mit 0 Schemafehlern. Alle 3.868 Ausgangszeilen sind einschließlich Review-Historie roundtrip-restaurierbar; 1.390 unberührte Zeilen blieben byte-identisch, der zweite Migrationslauf änderte 0 Zeilen. Das ist keine Fehlerfreiheits- oder Gerichtsfestigkeitsgarantie für das gesamte Repo.

- [Attribution Review mit aktueller Resolution und historischem Prüfstand](./daten/attribution_review_2026-12-20/README.md) · [Procurement-Resolution 23.12](./daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-23.json) · [Evidence-Paket](./daten/attribution_review_2026-12-20/acquisition-2026-12-23/README.md) · [Procurement-Validierung](./daten/attribution_review_2026-12-20/procurement-validation-2026-12-23.json) · [Vorgänger-Resolution v2](./daten/attribution_review_2026-12-20/attribution-resolutions-2026-12-22.json)
- [Saarland 2024: vollständige 147-seitige OCR-PDF und Provenienz](./sources/web/saarland-verfassungsschutzbericht-2024-20261220/README.md)

Prüfkommandos: `npm test`, `npm run validate:procurement`, `npm run validate:schemas`, `npm run codebooks:check`, `npm run attribution:resolve` (Dry-run), `npm run theme:check` und `npm run theme:test:browser` (Chromium + Python Playwright). Das Release-Paket wird mit `npm run release:source-master` neu erzeugt und gegen das Manifest geprüft. Im vollständigen Worktree melden Pages-Linkcheck und Statistikvalidator derzeit **0 fehlende Links sowie 0 Fatal/Warnungen**; der Secret-Scan meldet 0 nicht freigegebene Treffer bei einer dokumentierten Archiv-Ausnahme.

## Neue maschinenlesbare Masterregister

- [`court_case_master.jsonl`](./daten/court_case_master.jsonl): 317 Registerfälle mit Datums-, Aktenzeichen-, Instanz-, Ausgangs- und Rechtskraftfeldern.
- [`status_timeline.jsonl`](./daten/status_timeline.jsonl): getrennte Statusachse für Bund, Länder, Jugend-/Nachfolgestrukturen und Vorfeld.
- [`organisation_power_timeseries.jsonl`](./daten/organisation_power_timeseries.jsonl): amtliche Wahl-, Mandats-, Mitglieder- und Finanzwerte mit Stichtag.
- [`source_master.jsonl`](./daten/source_master.jsonl): konsolidiertes Quellenregister mit lokalen Hashes und Validierungsstatus.
- [`parliament_sources_registry_2026.jsonl`](./daten/parliament_sources_registry_2026.jsonl): amtliche Rechercheportale von Bundestag und allen 16 Landtagen samt Abdeckungsstand.
- [`parlamentsaktivitaet_seed_2026.jsonl`](./daten/parlamentsaktivitaet_seed_2026.jsonl) und [Methodik](./daten/PARLAMENTSAKTIVITAET_METHODIK_2026.md): Ausgangsregister zu AfD-Anfragen, Anträgen und Abstimmungen einschließlich Bürgergeld, Behinderung, Militär und kritischer Infrastruktur.

Die Parlamentsauswertung behandelt Anfragen als reguläres Kontrollinstrument.
Anfragehäufigkeit oder ein sensibles Thema belegen für sich weder Missbrauch
noch Spionageabsicht. Kritik, Gegenposition, Originalfrage, Antwort,
Schutzbelang und Pinpoint werden deshalb getrennt geführt.

## Aktueller Originalbeleg: BfV-Klageerwiderung 2026

- 📑 **Ergänzende Klageerwiderung vom 04.12.2026, VG Köln 13 K 3895/25:** [Original-PDF, 682 Seiten](./dokumente/hauptquellen/BfV_Ergaenzende_Klageerwiderung_2026_12_04_AfD_682_Seiten.pdf) | [Dokumentation und Einordnung](./dokumente/hauptquellen/BfV_Ergaenzende_Klageerwiderung_2026_12_04_AfD_682_Seiten.md) | [WELT-Originalquelle](https://www.welt.de/ig/54b47e69-6143-4c29-9ed5-32a4cf5be6e6/desktop/desktop) – am 20.12.2026 lokal gesichert, SHA-256 `ee643ca1e3710bbcb090e050e1b36fd7cdca1a3ae507dd24db8104c9f8360b7a`. Schriftsatz im laufenden Verfahren, keine gerichtliche Feststellung oder Rechtskraft; die AfD-Stellungnahme/Gegenrede ist nicht Bestandteil des PDFs.

## Grundgesetz

- [Grundgesetz für die Bundesrepublik Deutschland – amtliches Original-PDF von BMJ/BfJ](./dokumente/verfassungsgrundlagen/Grundgesetz_aktuelle_Fassung_BMJ_BfJ.pdf)
- [Grundgesetz – Philip Simon, Transkript/Lesefassung](./dokumente/verfassungsgrundlagen/Grundgesetz_Philip_Simon_Transkript_Lesefassung.md)

Das PDF wurde unverändert von [Gesetze im Internet](https://www.gesetze-im-internet.de/gg/GG.pdf) übernommen. Die Philip-Simon-Datei ist eine getrennt gekennzeichnete Transkript-/Lesefassung und nicht der amtliche Gesetzestext.

## Aktueller Stand, Zählregeln und Erweiterungsreserve

Dieser Release-Stand führt **317 Gerichtsfälle**, **18 Verbotsgründe**, **3.722 Zitat- und Belegfunde** sowie Quellen zu **allen 16 Bundesländern**. Diese Zahlen sind als Navigations- und Forschungszahlen zu lesen: Sie zeigen, welche Belegblöcke im Repository strukturiert, durchsuchbar und mit lokalen oder externen Quellen verbunden sind. Sie ersetzen nicht die juristische Einzelfallwertung.

### Zählregeln für Gerichtsfälle

- **Direkte AfD-Fälle** zählen nur dann als direkte Registerkante, wenn Partei-, Mandats-, Mitarbeiter-, Kandidatur- oder Funktionärsbezug dokumentiert ist.
- **Indirekte Kontexturteile** wie der Neukölln-Komplex oder der Mord an Walter Lübcke werden nur mit strenger Zurechnungsgrenze geführt.
- **Nebenbelege rechter Gewalt** wie Knockout51 werden nicht als AfD-Gerichtsfall gezählt, sondern als Kontextmaterial zur rechten Gewalt- und Sicherheitslage.
- **Freispruch, Berufung, Revision, Ermittlungsverfahren, Eilrechtsschutz und rechtskräftige Entscheidung** bleiben getrennte Statusachsen.
- **PMK-/BfV-Lagebildzahlen** werden nicht als AfD-Taten gezählt, sondern nur als Potentialitäts-, Eskalations- und Sicherheitskontext, sofern eine konkrete Akteurs- oder Organisationskante gesondert belegt ist.

### Statistikachsen, die ohne Kürzung weiter ausgebaut werden können

- **Primärquellenquote:** Anteil amtlicher, gerichtlicher, parlamentarischer und parteieigener Originalanker gegenüber Presse-, Recherche- und Suchfallbacks.
- **Pinpoint-Reife:** Anteil der Belege mit Seite, Randnummer, Aktenzeichen, Absatz, Zeitmarke, Screenshot-Hash oder lokaler Zeilenfundstelle.
- **Statusnormalisierung:** maschinenlesbare Trennung von rechtskräftig, nicht rechtskräftig, laufend, Freispruch, Eilentscheidung, Hauptsache und Kontextstatus.
- **Akteursregister:** Person, Funktion, Zeitraum, Parteiebene, Organisation, Ereignis und Quelle je Beleg enger zusammenführen.
- **Vorfeldkanten:** JA/GD, Identitäre Bewegung, Ein Prozent, Compact, NIUS, Sicherheitskomplexe, Schul-/Kulturkampf und lokale Milieus weiter in Einzelkanten zerlegen.
- **Google-/Archiv-Fallbacks:** Suchfallbacks bleiben hilfreich für tote oder bot-blockierte Quellen, sollen aber langfristig durch stabile Primär-, Gerichts-, Archiv- oder Verlagspfade ersetzt werden.
- **Visualisierungen:** Zeitreihen, Donuts, Heatmaps, Sankeys und Netzwerke sollen weiterhin die Datenstruktur erklären, aber keine eigenen Tatsachenbehauptungen erzeugen.

### Arbeitsregel für weitere Optimierung

Der bestehende Stand soll **nicht gekürzt** werden. Weitere Arbeit soll additiv erfolgen: bessere Quellen, sauberere Pinpoints, zusätzliche Statusfelder, robustere Fallbacks, verständlichere Methodik und bessere Navigation. Bestehende gute Belegpfade bleiben erhalten, solange sie nicht durch eindeutig bessere Quellen ersetzt oder ergänzt werden.

> 📢 **Dank und Anerkennung:** Ein herzlicher Dank geht an **netzpolitik.org** für ihre großartige Arbeit bei der Erstveröffentlichung und Aufbereitung des 1.000-seitigen Verfassungsschutz-Folgegutachtens zur AfD (`2021-02-22_BfV_AfD_Folgegutachten`). Durch deren hochwertige Digitalisierung konnten wir die Transkriptionen in diesem Repository umfassend aktualisieren und auf ein fehlerfreies Niveau heben.

<img alt="afd verdachtsfall" src="assets/afd%20verdachtsfall.jpg" width="100%" style="max-width: 100%; height: auto;" />

### Lokale Videobelege

#### Christian Lüth

https://github.com/user-attachments/assets/cf80433f-6cc3-49c8-9a2d-9b8adff6c2e1

#### AfD Höcke – Parteien und Demokratie

https://github.com/user-attachments/assets/bcd9f636-3246-4d39-870b-f733dfe0945e

#### AfD Höcke – Deutschtum

https://github.com/user-attachments/assets/f8bce688-fd95-4e6a-80c6-190332181a97

### ARTE-Dokumentation

- [Unterschätzt – Die rechte Terrorgefahr (1/2)](https://www.arte.tv/de/videos/115485-000-A/unterschaetzt-die-rechte-terrorgefahr-1-2/)
- [Unterschätzt – Die rechte Terrorgefahr (2/2)](https://www.arte.tv/de/videos/126188-000-A/unterschaetzt-die-rechte-terrorgefahr-2-2/)

### YouTube-Videobelege

**Michel Friedman – „Ich brauche Sie!“** · MONITOR

<a href="https://www.youtube.com/watch?v=KnOThENB-MU" title="Auf YouTube ansehen"><img src="https://img.youtube.com/vi/KnOThENB-MU/maxresdefault.jpg" alt="Michel Friedman – „Ich brauche Sie!“" width="100%" style="max-width: 100%; height: auto;" /></a>

**Eva Umlauf – „Man muss handeln. Jetzt!“** · MONITOR

<a href="https://www.youtube.com/watch?v=A6_klhm9vvc" title="Auf YouTube ansehen"><img src="https://img.youtube.com/vi/A6_klhm9vvc/maxresdefault.jpg" alt="Eva Umlauf – „Man muss handeln. Jetzt!“" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.youtube.com/watch?v=l68KTPK-2Gs" title="Auf YouTube ansehen"><img src="https://img.youtube.com/vi/l68KTPK-2Gs/maxresdefault.jpg" alt="Ausschnitt schlimmste Zitate AfD" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.youtube.com/watch?v=eSgFEpI9ZDQ" title="Auf YouTube ansehen"><img src="https://img.youtube.com/vi/eSgFEpI9ZDQ/maxresdefault.jpg" alt="Prüf" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.youtube.com/watch?v=nguiGvWcovA&pp=ygUdZGllIGFuc3RhbHQgcmVjaHRzZXh0cmVtaXNtdXM%3D" title="Auf YouTube ansehen"><img src="https://img.youtube.com/vi/nguiGvWcovA/maxresdefault.jpg" alt="die Anstalt" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.zdf.de/play/shows/die-anstalt-104/die-anstalt-vom-21-juli-2026-100"><img src="https://www.zdf.de/assets/die-anstalt-folge-100-100~1920x1080?cb=1784542044224" alt="Die Anstalt Folge 100" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.youtube.com/watch?v=VPKaWjqpL10"><img src="https://img.youtube.com/vi/VPKaWjqpL10/maxresdefault.jpg" alt="Goldschatz" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.youtube.com/watch?v=bH8QCgEg680" title="Auf YouTube ansehen"><img src="https://img.youtube.com/vi/bH8QCgEg680/maxresdefault.jpg" alt="zu Statistiken" width="100%" style="max-width: 100%; height: auto;" /></a>

Dieses Repository sammelt die zentralen Dokumente, Textfragmente und Forschungsergebnisse zur Vorbereitung einer Klageschrift gegen die Partei „Alternative für Deutschland“ (AfD) beim Bundesverfassungsgericht.

## ⚠️ Wichtiger Hinweis zur Methodik, KI-Unterstützung und rechtlichen Einordnung

Dieses Repository stellt eine **solid fundierte Arbeitsbasis** dar, die nach bestem Wissen und Gewissen und mit erheblicher **KI-Unterstützung** erstellt und strukturiert wurde. Es ist jedoch von zentraler Bedeutung, die folgenden Aspekte für jede weitere wissenschaftliche, journalistische oder juristische Verwendung zu berücksichtigen:

1. **Kein Anspruch auf Vollständigkeit (Die Oberfläche des Komplexes):**  
   Trotz der sorgfältigen Aufbereitung von 314 Gerichtsfällen und über 1.400 Dokumenten legt diese Datenbank **bei weitem keinen Anspruch auf Vollständigkeit** nahe. In Anbetracht der enormen Tiefe und Verästelung der verfassungsfeindlichen Strukturen der Partei stellt dieses Archiv in unseren Augen lediglich die **Oberfläche des gesamten rechtlichen und tatsächlichen Komplexes** dar. Viele verdeckte Netzwerke, Finanzströme und behördliche Erkenntnisse liegen im Verborgenen oder unterliegen dem Geheimschutz.
   
2. **Notwendigkeit händischer und professioneller Auswertung:**  
   Die in diesem Repository bereitgestellten Daten und KI-generierten Strukturierungshilfen (z. B. RAG-Dumps und Zusammenfassungen) sind **Arbeitswerkzeuge, keine gerichtsfertigen Beweise**. Für ein tatsächliches gerichtliches Verbotsverfahren vor dem Bundesverfassungsgericht bedarf es zwingend einer **vollständig händischen Auswertung, detaillierten Verifizierung und juristisch präzisen Aufbereitung aller Belege durch geschultes Fachpersonal** (wie habilitierte Verfassungsrechtler, erfahrene Prozessbevollmächtigte und staatliche Gutachter).
   
3. **Ausschluss jeglicher Gewährleistung (Keine Rechts- oder Gerichtsformgarantie):**  
   Wir geben **keinerlei Gewähr** auf eine gerichtlich ausreichende Form, prozessuale Zulässigkeit oder die absolute juristische Fehlerfreiheit der Belegketten. Die prozessuale Taktik, die formale Kettensicherung (Chain of Custody) und die Einhaltung verfahrensrechtlicher Fristen und Standards obliegen einzig und allein den antragstellenden Verfassungsorganen.

4. **Unsere Motivation: Erleichterter Einstieg & Demokratischer Beitrag:**  
   Da die politische und verfassungsrechtliche Zeit drängt, wollten wir nicht tatenlos abwarten, sondern **wertvolle Vorarbeit leisten** und einen stark vereinfachten, strukturierten Zugang zu zentralen Primärdaten und Quellen schaffen. Dies verfolgt im Kern zwei Ziele:
   - **Bürgerinnen und Bürger:** Jede Person soll in die Lage versetzt werden, sich selbst ein umfassendes, faktenbasiertes und unzensiertes Bild von der realen Dichte rechtsextremer Bestrebungen und Verurteilungen zu machen.
   - **Anwälte, Gutachter und Richter:** Den prozessualen Akteuren, Gutachtern und juristischen Beraterstäben soll ein **erleichterter Einstieg** in das unübersichtliche Dickicht der Einzelverfahren, Aktenzeichen und behördlichen Berichte ermöglicht werden, um wertvolle Zeit bei der eigentlichen Schriftsatzvorbereitung zu sparen.

![Zeitdruck beim AfD-Verbotsverfahren: Demokratie verteidigen und jetzt handeln](https://raw.githubusercontent.com/ERROR-WATCH/AfD-Verbotsverfahren-Grundlagenforschung/main/images/verbotsverfahren-2029.png)

## Zweck & Scope (KI-Quellenbündel)

Dieses Repository ist **eine Bündelung öffentlich zugänglicher Quellen** als **Basiskorpus für KI-gestützte Analyse** (Suche, Retrieval, Clustering).  
Es ist **kein** fertiges Dossier und **ersetzt nicht** die professionelle Beweismittelaufbereitung für ein Gericht.

### Was dieses Repo ist
- **Quellenbasis**: Primärdokumente (Amt/Parlament/Partei) + Sekundärmaterial + Programmschriften.
- **KI-tauglich**: Strukturierte Ablage und Textfassungen zur maschinellen Auswertung.
- **Transparenz**: Soweit möglich mit **Original-URLs** und **Archiv-Links**; viele Quellen werden „möglichst vollständig“ bereitgestellt.

### Was es ausdrücklich nicht ist
- **Keine Rechtsberatung, keine Klageschrift** und **keine gerichtsfertige Beweisdatei**.
- **Keine Authentizitätsgarantie** im juristischen Sinn: Die **gerichtliche Übermittlung/Beweislogik** obliegt Fachjurist:innen.

### Hinweise für professionelle Teams
- **Gerichtsfeste Aufbereitung** (Chain of Custody, Pinpoint-Zitate, Zurechnung, Potentialität/Planmäßigkeit) wird **extern** erstellt.
- Wo verfügbar, sind **Original- und Archiv-Links** hinterlegt; **Hashes/Provenienz** können ergänzend erzeugt werden.
- **OCR-/Transkriptstellen** sind als solche zu behandeln; maßgeblich sind **Original-PDFs/-Scans**.

### Empfohlene Nutzung mit KI
- Retrieval über Dateinamen/Ordner + Volltext (z. B. Vektorindex).  
- Ergebnislisten **immer** mit Originalquelle gegenprüfen.  
- **Aus KI-Analysen folgen keine Beweiswerte** – sie sind nur Navigatoren zu den Quellen.

> Kurz: Das Repo liefert die **Quellen in Breite und Struktur**. Die **formale Übergabe an das Gericht** (Seiten-/Randnummern, Beweisführung, eidesstattliche Erklärungen etc.) obligt **den Profis**.

## Projektübersicht

- **Sachverhalt & Grundlagen:** Ausformulierte Entwürfe (PDFs) zum erweiterten Sachverhalt und den rechtlichen Grundlagen.
- **Geheimgutachten:** Vollständige Textfragmentsätze aus den Verfassungsschutz-Gutachten (Teil A & B) in .txt-Dateien.
- **18 Verbotsgründe:** Detaillierte Begründungen und Stichpunktlisten zu den 18 juristischen Verbotsargumenten.
- **Quellenverzeichnis:** Sammlung aller primären und sekundären Quellen (BKA-Berichte, parlamentarische Protokolle, Presseartikel).

## Repository-Struktur

```
├── PUBLIC_SOURCES.md
├── leicht zugängliche Quellen.txt
├── afd-verbot-deepresearch-ausgangspunkt.txt
├── quellen.pdf
├── README.md                              # Projektübersicht, Installations- und Nutzungshinweise
├── LICENSE.md                             # Lizenzen (Anti-Capitalist Software License 1.4 & Drittrechte)
├── PUBLIC_SOURCES.md                      # Sammlung aller öffentlich verfügbaren Quellen mit Download‑Links
├── PUBLIC_EXTENDED_SOURCES.md             # Erweiterte Quellenliste
├── Literaturverzeichnis.md                # Wissenschaftliches Literaturverzeichnis
├── dokumente/
│   ├── hauptquellen/                      # Ungeteilte Haupt‑Dokumente (Klageschriften, quellen.pdf, etc.)
│   └── splits/                            # PDF‑Splits (GFF‑Gutachten, Verfassungsschutzberichte)
├── geheimgutachten/                       # OCR‑Texte und Fragmente des BfV‑Geheimgutachten (Teil A & B)
├── dataset/                               # Maschinenlesbare JSONL‑Datensätze für RAG‑Pipelines (index.json, jsonl)
├── skripte/                               # Scraper, OCR‑Skripte und Linklisten
├── assets/                                # Bilder, Diagramme und Videos (Christian Lüth, Beweisfotos)
└── zitate/                                # Zitate‑Sammlung von afd‑verbot.de als Markdown‑Dateien (00001–03722)
```

## Verfassungsschutzberichte des Bundes & aller 16 Bundesländer (VfS) sowie BKA-Statistiken

> 🔍 **Amtliche Grundlagen zur Verfassungsfeindlichkeit:** Da die amtlichen Berichte des Verfassungsschutzes (BfV/LfV) und die Kriminalstatistiken des Bundeskriminalamts (BKA) das fundamentale Beweissicherungsregister für das Parteiverbotsverfahren bilden (Art. 21 GG), haben wir hier das vollständige Referenzregister des Bundes und aller 16 Bundesländer sowie des BKA direkt verlinkt.

### 1) Bundeskriminalamt (BKA) – Rechter Terror & Hasskriminalität
* 📊 **BKA Bundesweite Fallzahlen PMK 2025 (Juni 2026):** [Lokaler Beleg](./dokumente/hauptquellen/BKA_Fallzahlen_PMK_2025.txt) | [Online-Quelle](https://www.bka.de/DE/Presse/Pressemitteilungen/Presse2026/260622_PMK2025.html)
* 📊 **BKA Bundesweite Fallzahlen PMK 2024:** [Lokaler Beleg](./dokumente/hauptquellen/BKA_Fallzahlen_PMK_2024.txt) | [Online-Quelle](https://www.bka.de/DE/UnsereAufgaben/Deliktsbereiche/PMK/Fallzahlen/fallzahlen_node.html)
* 📊 **BKA Bundesweite Fallzahlen PMK 2023:** [PDF-Download (Volltext im Repository)](./dokumente/hauptquellen/2023PMKFallzahlen.pdf)
* 📊 **BKA Deliktsbereich PMK-rechts:** [Lokaler Beleg](./dokumente/hauptquellen/BKA_Deliktsbereich_PMK_rechts.txt) | [Online-Quelle](https://www.bka.de/DE/UnsereAufgaben/Deliktsbereiche/PMK/PMK-rechts/pmk-rechts_node.html)

### 2) Bundesamt für Verfassungsschutz (BfV) & Bundesministerium des Innern (BMI)
* 📑 **BfV-Verfassungsschutzbericht 2025 (Aktuellste Vollversion):** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/2026-06-30-verfassungsschutzbericht-2025.pdf) | [Kurzfassung](./dokumente/vfs_berichte_bundeslaender/2026-06-30-verfassungsschutzbericht-2025-kurz.pdf) | [Offizielle PDF-Primärquelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/verfassungsschutzberichte/2026-06-30-verfassungsschutzbericht-2025.pdf)
* 📑 **BfV-Verfassungsschutzbericht 2024 (Aktuellste Vollversion):** [PDF-Download (Volltext)](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/verfassungsschutzberichte/2025-06-10-verfassungsschutzbericht-2024.pdf?__blob=publicationFile&v=3) | [PDF-Splits 1-8 im Repository](./dokumente/splits/)
* 📑 **BfV-Verfassungsschutzbericht 2023:** [PDF-Download (Volltext)](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/verfassungsschutzberichte/2024-06-18-verfassungsschutzbericht-2023.pdf?__blob=publicationFile&v=3) | [PDF-Splits 1-8 im Repository](./dokumente/splits/)

### 3) Landesämter für Verfassungsschutz (LfV) – Alle 16 Bundesländer (Länderberichte)

#### 📊 Lokale Länderberichte (VfS) zur Offline‑Analyse (Direkt im Repository gesichert)
Für eine zügige, maschinelle Offline‑Analyse (z. B. via Grep oder RAG nach dem Klonen des Repositories) haben wir alle 16 deutschen Bundesländer lückenlos direkt auf der Festplatte hinterlegt:
* 📑 **Baden-Württemberg (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Baden_Wuerttemberg_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz-bw.de/) - *Ausführliche Kapitel zur Jungen Alternative (JA) und dem Landesverband Baden-Württemberg.*
* 📑 **Bayern (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Bayern_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.lfv.bayern.de/) - *Umfassender Bericht zur Einstufung und Beobachtung der bayerischen AfD.*
* 📑 **Berlin (LfV) 2023:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Berlin_Verfassungsschutzbericht_2023.pdf) | [Online-Quelle](https://www.berlin.de/sen/inneres/verfassungsschutz/) - *Sicherung des Berichts 2023 mit Detailanalysen zum Berliner AfD-Landesverband.*
* 📑 **Brandenburg (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Brandenburg_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://verfassungsschutz.brandenburg.de/) - *Landesverband als gesichert rechtsextremistische Bestrebung klassifiziert und beobachtet.*
* 📑 **Bremen (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Bremen_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.bremen.de/) - *Aktivitäten und Einstufungen der Bremer AfD und der Jungen Alternative.*
* 📑 **Hamburg (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Hamburg_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.hamburg.de/innenbehoerde/verfassungsschutz/) - *Kapitel zur Verfassungsfeindlichkeit der Hamburger AfD und deren Einstufung.*
* 📑 **Hessen (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Hessen_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://lfv.hessen.de/) - *Landesverband Hessen gerichtlich vollumfänglich als Verdachtsfall bestätigt (OVG Hessen).*
* 📑 **Mecklenburg-Vorpommern (LfV) 2024 (Referenz):** [Lokaler Beleg](./dokumente/vfs_berichte_bundeslaender/LfV_Mecklenburg_Vorpommern_Verfassungsschutzbericht_2024.txt) | [Online-Quelle](https://www.verfassungsschutz-mv.de/) - *Beobachtung und Einstufung des mecklenburg-vorpommerschen Landesverbands.*
* 📑 **Niedersachsen (LfV) 2023:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Niedersachsen_Verfassungsschutzbericht_2023.pdf) | [Online-Quelle](https://www.verfassungsschutz.niedersachsen.de/) - *Sicherung des Berichts 2023 zur verfassungsfeindlichen Agitation der niedersächsischen AfD.*
* 📑 **Nordrhein-Westfalen (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Nordrhein_Westfalen_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.im.nrw/themen/verfassungsschutz) - *Gerichtliches OVG-Münster-Verfahren zur Bundes-AfD und Landes-JA.*
* 📑 **Rheinland-Pfalz (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Rheinland_Pfalz_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://mdi.rlp.de/themen/verfassungsschutz) - *Einstufung und verfassungsfeindliche Bestrebungen der rheinland-pfälzischen AfD.*
* 📑 **Saarland (LfV) 2024 (Referenz):** [Lokaler Beleg](./dokumente/vfs_berichte_bundeslaender/LfV_Saarland_Verfassungsschutzbericht_2024.txt) | [Online-Quelle](https://www.saarland.de/mibs/DE/themen-aufgaben/aufgaben/verfassungsschutz/) - *Das offizielle 'Verfassungsschutz-Lagebild' des Saarlandes mit Analysen zur AfD.*
* 📑 **Sachsen (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Sachsen_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.sachsen.de/) - *Sächsischer Landesverband als gesichert rechtsextremistische Bestrebung eingestuft (Dez. 2023).*
* 📑 **Sachsen-Anhalt (LfV) 2024 (Referenz):** [Lokaler Beleg](./dokumente/vfs_berichte_bundeslaender/LfV_Sachsen_Anhalt_Verfassungsschutzbericht_2024.txt) | [Online-Quelle](https://mi.sachsen-anhalt.de/verfassungsschutz/) - *Landesverband Sachsen-Anhalt gerichtlich als gesichert rechtsextremistisch eingestuft.*
* 📑 **Schleswig-Holstein (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Schleswig_Holstein_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://www.schleswig-holstein.de/DE/landesregierung/themen/innere-sicherheit/verfassungsschutz/verfassungsschutz_node.html) - *Einstufungs- und Analyseberichte zur schleswig-holsteinischen AfD.*
* 📑 **Thüringen (LfV) 2024:** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/LfV_Thueringen_Verfassungsschutzbericht_2024.pdf) | [Online-Quelle](https://verfassungsschutz.thueringen.de/) - *Thüringer Landesverband (Björn Höcke) vollumfänglich gesichert rechtsextremistisch beobachtet.*
#### 🌐 Verzeichnisse und Portale aller 16 Bundesländer
Klicke direkt auf das jeweilige Bundesland, um zum offiziellen Publikationsportal des Landesamtes für Verfassungsschutz zu gelangen und die neuesten Berichte (inkl. der brandneuen Ausgaben für 2024/2025) herunterzuladen:

| Bundesland | Offizielles Verfassungsschutz‑Portal (Direkt-Link) |
| :--- | :--- |
| **Baden-Württemberg** | [LfV Baden-Württemberg Berichte](https://www.im.baden-wuerttemberg.de/de/sicherheit/verfassungsschutz/verfassungsschutzberichte/) |
| **Bayern** | [LfV Bayern Berichte](https://www.verfassungsschutz.bayern.de/service/downloads/verfassungsschutzberichte/) |
| **Berlin** | [LfV Berlin Berichte (Ausgabe 2025 erschienen am 02.06.2026)](https://www.berlin.de/sen/inneres/verfassungsschutz/publikationen/verfassungsschutzberichte/) |
| **Brandenburg** | [LfV Brandenburg Berichte (Ausgabe 2025 erschienen am 05.06.2026)](https://mik.brandenburg.de/mik/de/verfassungsschutz/publikationen/) |
| **Bremen** | [LfV Bremen Berichte](https://www.verfassungsschutz.bremen.de/publikationen/jahresberichte-11598) |
| **Hamburg** | [LfV Hamburg Berichte](https://www.hamburg.de/innenbehoerde/verfassungsschutzberichte/) |
| **Hessen** | [LfV Hessen Berichte](https://verfassungsschutz.hessen.de/publikationen/verfassungsschutzberichte) |
| **Mecklenburg-Vorpommern** | [LfV Mecklenburg-Vorpommern Berichte](https://www.verfassungsschutz-mv.de/) |
| **Niedersachsen** | [LfV Niedersachsen Berichte](https://www.verfassungsschutz.niedersachsen.de/publikationen/verfassungsschutzberichte/) |
| **Nordrhein-Westfalen** | [LfV Nordrhein-Westfalen Berichte](https://www.im.nrw/themen/verfassungsschutz/verfassungsschutzberichte) |
| **Rheinland-Pfalz** | [LfV Rheinland-Pfalz Berichte](https://mdi.rlp.de/themen/verfassungsschutz) |
| **Saarland** | [LfV Saarland Berichte](https://www.saarland.de/mibs/DE/themen-aufgaben/aufgaben/verfassungsschutz/) |
| **Sachsen** | [LfV Sachsen Berichte](https://www.verfassungsschutz.sachsen.de/publikationen-4143.html) |
| **Sachsen-Anhalt** | [LfV Sachsen-Anhalt Berichte](https://mi.sachsen-anhalt.de/verfassungsschutz/) |
| **Schleswig-Holstein** | [LfV Schleswig-Holstein Berichte](https://www.schleswig-holstein.de/DE/landesregierung/themen/innere-sicherheit/verfassungsschutz/verfassungsschutz_node.html) |
| **Thüringen** | [LfV Thüringen Berichte](https://verfassungsschutz.thueringen.de/publikationen/verfassungsschutzberichte) |


### 6) BfV-Sonderberichte zum Thema Rechtsextremismus (Offline-ready im Repository gesichert)
Für vertiefte Analysen der verfassungswidrigen Symbole, Chiffren und Rekrutierungsstrategien der rechtsextremen Szene haben wir die wichtigsten Phänomen-Sonderberichte direkt im Volltext gesichert:

* 📑 **BfV-Lagebericht Sicherheitsbehörden (2025):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Lagebericht_Rechtsextremisten_in_Sicherheitsbehoerden_2025.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2025-11-lagebericht-rechtsextremisten-in-sicherheitsbehoerden.pdf?__blob=publicationFile&v=6) - *Der brandneue Bericht zu Rechtsextremisten in Polizei, Justiz und Bundeswehr.*
* 📑 **BfV-Sonderbericht Rechtsextremistische Musik (2025):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Sonderbericht_Rechtsextremistische_Musik_2025.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2025-11-rechtsextremistische-musik.pdf?__blob=publicationFile&v=17) - *Analyse rechtsextremer Bands, Netzwerke und Konzerte.*
* 📑 **BfV-Lagebericht Sicherheitsbehörden (2024):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Lagebericht_Rechtsextremisten_in_Sicherheitsbehoerden_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2024-07-lagebericht-rechtsextremisten-in-sicherheitsbehoerden.pdf?__blob=publicationFile&v=12)
* 📑 **BfV-Sonderbericht Symbole und verbotene Organisationen:** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Sonderbericht_Symbole_Zeichen_und_verbotene_Organisationen_2022.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2022-02-rechtsextremismus-symbole-zeichen-organisationen.pdf?__blob=publicationFile&v=29) - *Katalog strafbarer Symbole und Codes.*
* 📑 **BfV-Sonderbericht Rechtsextremismus im Internet (2024):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Sonderbericht_Rechtsextremismus_im_Internet_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2024-09-rechtsextremismus-im-internet.pdf?__blob=publicationFile&v=2)
* 📑 **BfV-Lagebild Antisemitismus (2024):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Lagebild_Antisemitismus_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/allgemein/2024-05-lagebild-antisemitismus.pdf?__blob=publicationFile&v=8)

### 7) Themendossier: Neonazi-Kontinuitäten in AfD-Funktionärsrollen
* 📑 **AIB 150: Alte (Neonazi-) Bekannte als AfD-Funktionäre? (2026):** [Lokaler Beleg](./dokumente/hauptquellen/AIB150_Alte_Neonazi_Bekannte_AfD_Funktionaere_2026.md) | [Online-Quelle](https://antifainfoblatt.de/aib150/alte-neonazi-bekannte-als-afd-funktionaere) - *Recherchequelle zu früheren Neonazi-, Kameradschafts-, JN/NPD-, Verbotsorganisations- und völkischen Milieubezügen, die laut AIB in AfD-Kommunal- und Funktionärsrollen wieder auftauchen. Als Kontext- und Strukturbeleg geführt, nicht als neuer Gerichtsfall.*


### 8) Themendossiers: Brandmauer, Reichstagssturm und historische Steigbügelhalter-Mechanik
* 📑 **Endstation Rechts: Reichstagsstürmerin in Diensten der AfD (2026):** [Lokaler Beleg](./dokumente/hauptquellen/Endstation_Rechts_Reichstagsstuermerin_AfD_Brandenburg_2026.md) | [Online-Quelle](https://www.endstation-rechts.de/news/reichstagsstuermerin-diensten-der-afd) - *Recherche zu Femke Grops, AfD Brandenburg, Reichstagssturm 2020 und extrem rechten Protest-/Alternativmedienmilieus.*
* 📑 **Chrupalla/Phoenix-Screenshot: Parteienbeobachtung durch Verfassungsschutz:** [Prüfvermerk](./dokumente/hauptquellen/Chrupalla_Phoenix_Verfassungsschutz_Beobachtung_Screenshot_Pruefvermerk.md) | [Screenshot](./dokumente/hauptquellen/chrupalla_phoenix_verfassungsschutz_beobachtung_screenshot.jpeg) - *Screenshot archiviert; externe Primärquelle/Transkript noch offen, daher nicht als abschließend bestätigtes Direktzitat werten.*
* 📑 **Verfassungstreue und Potentialität 2026:** [Quellenanker](./dokumente/hauptquellen/Verfassungstreue_Potentialitaet_Quellenanker_2026_07_23.md) | [NDS/LSA JSONL](./daten/verfassungstreue_potentialitaet_niedersachsen_2026_07_24.jsonl) | [Lokale Webanker](./sources/web/verfassungstreue-potentialitaet-20260723/README.md) | [SPIEGEL/Sichert](https://www.spiegel.de/politik/deutschland/afd-martin-sichert-darf-nicht-als-landrat-kandidieren-a-c457d827-0cb0-4a42-81a1-3124b9fa8d27) | [tagesschau/NDR Sichert](https://www.tagesschau.de/inland/regional/niedersachsen/friesland-afd-politiker-sichert-nicht-fuer-landratswahl-zugelassen%2Csichert-100.html) | [NDR FAQ](https://www.ndr.de/nachrichten/niedersachsen/kommunalwahl-niedersachsen-wie-wird-die-verfassungstreue-der-kandidaten-ueberprueft%2Cfaq-140.html) | [KATAPULT Sachsen-Anhalt](https://www.katapult-magazin.de/de/artikel/der-verfassungsschutz-stuft-die-afd-in-sachsen-anhalt-als-gesichert-rechtsextrem-ein) | [tagesschau/Brandmauer](https://www.tagesschau.de/inland/kretschmer-brandmauer-100.html) | [BR24/Parteienbeobachtung](https://www.br.de/nachrichten/meldung/chrupalla-kuendigt-aenderungen-bei-parteienbeobachtung-an%2C3007e6cda) - *Sichert/Goes als Wahleignungs-/Verfassungstreuekontext; Sachsen-Anhalt-Status, Kretschmer/Brandmauer und Chrupalla/Parteienbeobachtung als Potentialitäts-/Machtfolgenkontext; Zulassungen in Niedersachsen zugleich als Gegenbelege, jeweils nicht als zusätzliche Gerichtsfälle gezählt.*
* 📑 **Kommunale Nichtzulassungen wegen Zweifeln an der Verfassungstreue (Stand 29.07.2026):** [Dossier mit Pinpoints und Verkettungen](./dokumente/hauptquellen/Kommunale_Nichtzulassungen_Verfassungstreue_2025_2026.md) | [Strukturdatensatz](./daten/kommunale_nichtzulassungen_verfassungstreue_2025_2026.jsonl) | [Lokale Webanker und Hashes](./sources/web/kommunale-nichtzulassungen-verfassungstreue-20260729/README.md) | [NDR-Sammelstand](https://www.ndr.de/nachrichten/niedersachsen/bothe-darf-nicht-zur-wahl-antreten-weitere-entscheidungen-stehen-an,kommunalwahlen-128.html) | [VerfGH Rheinland-Pfalz/Joachim Paul](https://verfgh.justiz.rlp.de/presse-aktuelles/pressemitteilungen/detail/verfassungsbeschwerde-von-joachim-paul-gegen-nichtzulassung-zur-oberbuergermeisterwahl-in-ludwigshafen-bleibt-ohne-erfolg) | [WDR/Uwe Detert](https://www1.wdr.de/nachrichten/wahlen/kommunalwahlen-2025/afd-buergermeisterkandidat-uwe-detert-darf-nicht-antreten-100.html) - *Erfasst Bothe, Moriße, Sichert, Vogel, Paul und Detert; führt Goes, Maxhuni und weitere Zulassungen nach Prüfung als Gegenbelege. Kommunalwahlrechtliche Einzelfälle, keine automatische Parteizurechnung und keine Erhöhung der Parteiverbotsfallzahl.*
* ⚖️ **Reichsbürger-Verfahren Frankfurt – Nachtrag 29.07.2026:** [Quellen-, Pinpoint- und Statusvermerk](./sources/web/reichsbuerger-frankfurt-taz-20260729/README.md) | [Fallakte Malsack-Winkemann](./dokumente/hauptquellen/urteilsbelege/36_Birgit_Malsack_Winkemann_Reichsbuerger_BGH.md) | [taz](https://taz.de/Reichsbuerger-Prozess-in-Frankfurt/!6200054/) | [OLG Frankfurt](https://ordentliche-gerichtsbarkeit.hessen.de/presse/informationen-zum-sog-reichsbuergerverfahren) – *Laufendes Verfahren 8 St 2/23; Einlassung eines Mitangeklagten, kein Urteil. Konkrete frühere AfD-Mandatskante, keine automatische Gesamtparteizurechnung.*
* 📑 **Sachsen-Anhalt 2026: Landtagswahl, Schule und Potentialität:** [Quellenanker](./dokumente/hauptquellen/Sachsen_Anhalt_Potentialitaet_Landtagswahl_Schule_2026_07_24.md) | [JSONL](./daten/sachsen_anhalt_potentialitaet_2026_07_24.jsonl) | [Wahlrecht-Umfrageanker](./sources/web/sachsen-anhalt-umfragen-20260724/README.md) | [ZDF Schule/Neutralität](./sources/web/sachsen-anhalt-schule-neutralitaet-20260724/README.md) | [Wahlrecht](https://wahlrecht.de/umfragen/landtage/sachsen-anhalt.htm) | [ZDFheute](https://www.zdfheute.de/politik/deutschland/schule-lehrer-neutralitaet-abmahnung-afd-siegmund-100.html) - *INSA/FOCUS-online 23.07.2026 als Umfrage-/Potentialitätsmaterial; ZDF/Frontal als Bildungs-, Neutralitäts- und Einschüchterungskontext, keine Gerichtsfälle.*
* 📑 **Rechtsstaat, Vorfeld, NSU und CSD-Kontexte 2026:** [Quellenanker](./dokumente/hauptquellen/Rechtsstaat_Vorfeld_NSU_Steimle_CSD_Quellenanker_2026_07_24.md) | [JSONL](./daten/rechtsstaat_vorfeld_nsu_steimle_csd_2026_07_24.jsonl) | [Steimle-Webanker](./sources/web/afd-veranstaltung-steimle-stauffenberg-20260716/README.md) | [JN/NSU-Webanker](./sources/web/rechte-jugend-nsu-steimle-20260724/README.md) | [CSD-Sonneberg-Webanker](./sources/web/csd-sonneberg-auflagen-20260717/README.md) | [tagesschau/Steimle](https://www.tagesschau.de/inland/afd-wahlkampfauftritt-100.html) | [Tagesspiegel/JN](https://www.tagesspiegel.de/politik/heimat-jugend-wird-immer-grosser-starker-mitgliederanstieg-bei-jungen-nationalisten-15864972.html) | [taz/Eminger](https://taz.de/Prozess-um-Susann-Eminger/!6195924/) | [MDR/CSD Sonneberg](https://www.mdr.de/nachrichten/thueringen/sued-thueringen/sonneberg/sesselmann-landratsamt-versammlung-verbot-%2Ccsd-landkreis-auflagen-verwaltungsgericht-100.html) - *Steimle als Ermittlungs-/Veranstaltungskontext, JN/GD als Vorfeldkante, Eminger als NSU-Kontext ohne AfD-Zurechnung, CSD Sonneberg als gerichtlicher Verwaltungsrechtsanker.*
* 📑 **CDU/CSU, Brandmauer, Potentialität und Steigbügelhalter-Risiko (20 Deepresearch-Module):** [Modulindex](./dokumente/hauptquellen/cdu_brandmauer_deepresearch_2026_07_23/README.md) | [Gesamtdossier](./dokumente/hauptquellen/CDU_AfD_Brandmauer_Rechtsverschiebung_Gesamtdossier_2026_07_23.md) | [Demokratie-Gefährdungsdossier](./dokumente/hauptquellen/DEMOKRATIE_GEFAEHRDUNG_DEUTSCHLAND_RISIKODOSSIER_2026_07_23.md) | [Zentrum/BVP-Parallelen-Dossier](./dokumente/hauptquellen/CDU_Zentrum_BVP_1933_Steigbuegelhalter_Parallelen_Dossier_2026_07_23.md) | [CDU-Webanker](./sources/web/cdu-brandmauer-potentialitaet-20260723/README.md) | [Demokratie-Risikoanker](./sources/web/demokratie-gefaehrdung-20260723/README.md) | [WDR/Krefeld](https://www1.wdr.de/politik/politik-in-nrw/cdu-krefeld-video-parteiausschluss-100.html) - *Kontextblock zu Brandmauer, Kretschmer, Bundestagsabstimmungen, Wahlrecht-/Sachsen-Anhalt-Kippszenario, indirekte Steigbügelhalter-Mechanik, WerteUnion/Maaßen, CDU-/JU-Krefeld, Migration, Die-Linke-/taz-Gegenlese und Zentrum/BVP 1933; nicht als AfD-Gerichtsfälle gezählt und nicht als Gleichsetzung von CDU/CSU mit AfD oder NSDAP zu lesen.*
* 📑 **CDU/MIT Brandenburg und Brandmauer-Debatte (2026):** [Lokaler Beleg](./dokumente/hauptquellen/FR_CDU_MIT_Brandenburg_Brandmauer_AfD_2026.md) | [FR-Nutzerquelle](https://www.fr.de/politik/afd-cdu-verband-in-brandenburg-fordert-offiziell-ende-der-brandmauer-zur-zr-94386400.html) | [dpa/WELT-Bestätigung](https://www.welt.de/article6a4ccbb60b26a0c278d40a61) - *Debatte über Aufhebung/Überarbeitung des CDU-Unvereinbarkeitsbeschlusses gegenüber der AfD; später entschärft.*
* 📑 **Zentrumspartei und Ermächtigungsgesetz 1933:** [Historischer Referenzbeleg](./dokumente/hauptquellen/Zentrumspartei_Ermaechtigungsgesetz_1933_Steigbuegelhalter_Analyse.md) - *Analyse der Zustimmung von Zentrum/BVP zum Ermächtigungsgesetz als historische Warnstruktur für Brandmauer- und Normalisierungsdebatten.*
* 📑 **Build-Audit Deepresearch 2026-07-08:** [Lokaler Beleg](./BUILD_AUDIT_DEEPRESEARCH_2026-07-08.md) - *Offene Restpunkte, übersprungene Punkte, Urteils- und Statistiklücken vor dem Pages-Build.*


### 9) Wikipedia-Abgleich: Rechtsextreme und neonazistische Vorfälle in der AfD
* 📑 **Wikipedia-Abgleich Rechtsextreme/Neonazistische AfD-Vorfälle:** [Lokaler Beleg](./dokumente/hauptquellen/Wikipedia_Abgleich_Rechtsextreme_Neonazistische_Vorfaelle_AfD.md) | [Online-Quelle](https://de.wikipedia.org/wiki/Liste_rechtsextremer_und_neonazistischer_Vorf%C3%A4lle_in_der_AfD) - *Sekundärchronik als Coverage- und Lückenabgleich: 49 geprüfte Personen-/Vorfallscluster, 21 stark vorhanden, 15 teilweise vorhanden, 13 noch als eigene Vorfallsdossiers offen.*


### 10) Deepresearch: BfV-Einstufung, Spiegel-Belege und Vorfalls-/Netzwerkquellen
* 📑 **BfV/Spiegel/Tagesschau/Panorama/Tagesspiegel/taz Deepresearch:** [Lokaler Beleg](./dokumente/hauptquellen/Deepresearch_BfV_AfD_Rechtsextremismus_Belege_2025_2026.md) | [SPIEGEL](https://www.spiegel.de/politik/deutschland/afd-ist-rechtsextrem-hier-sind-die-belege-des-verfassungsschutzes-a-b5fa40e4-a54e-410a-8cc7-ade35d09f77c) | [Tagesschau](https://www.tagesschau.de/inland/innenpolitik/afd-verfassungsschutz-rechtsextremismus-100.html) | [n-tv](https://www.n-tv.de/politik/Grosser-Teil-der-AfD-Mitglieder-soll-rechtsextrem-sein-id31030282.html) - *Bündelt BfV-Status, Stillhaltezusage/VG-Köln, 70.000/28.000-Mitgliederpotenzial, Spiegel-Gutachtenauswertung, Panorama/Wikipedia-Vorfallchroniken, Tagesspiegel/BR-Mitarbeiterrecherche und taz-Studienkontext.*


### 11) Statistik-Analyse: Verfassungsschutzbericht 2025 Vollbericht
* 📊 **Analyse Verfassungsschutzbericht 2025:** [Lokaler Beleg](./dokumente/hauptquellen/Analyse_Verfassungsschutzbericht_2025_Statistiken_AfD_Rechtsextremismus.md) | [Vollbericht PDF](./dokumente/vfs_berichte_bundeslaender/2026-06-30-verfassungsschutzbericht-2025.pdf) - *Zusätzliche Dashboard-Statistiken aus dem vollständigen 460-seitigen BfV-Bericht: AfD-Potenzialreihe 11.300/20.000/28.000, Rechtsextremismuspotenzial 58.700, Gewalt-/Straftatenwerte, Reichsbürger-/Selbstverwalter- und Linksextremismus-Kontext.*
* 📑 **n-tv/dpa/rts zu AfD-Mitgliederpotenzial:** [Lokaler Beleg](./dokumente/hauptquellen/ntv_BfV_AfD_Mitglieder_Rechtsextremismus_2026.md) | [Online-Quelle](https://www.n-tv.de/politik/Grosser-Teil-der-AfD-Mitglieder-soll-rechtsextrem-sein-id31030282.html) - *Bestätigt 70.000 AfD-Mitglieder, ca. 28.000 rechtsextremistisch laut Verfassungsschutz und damit ca. 40 Prozent.*

### 4) Offizielle Einstufungsentscheidungen & Gerichtsverfahren (BfV)
Da die detaillierten, mehrhundertseitigen BfV-Einstufungsgutachten als *„VS - Nur für den Dienstgebrauch“* eingestuft sind, dienen die offiziellen, gerichtlichen Verfahrensmeldungen des BfV auf seiner Primärquelle als fundamentale Belege für die Einstufungsketten:
* 📑 **BfV-Einstufungsentscheidung OVG NRW (13. Mai 2024):** OVG NRW bestätigt in gänzlicher Instanz die Einstufung der Bundes-AfD und der Jungen Alternative (JA) als rechtsextremistischer Verdachtsfall. [Lokales Belegdokument (Volltext im Repository)](./dokumente/hauptquellen/BfV_Pressemitteilung_Einstufungsentscheidung_2024_05_13.txt) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/pressemitteilungen/DE/2024/pressemitteilung-2024-05-13-afd.html)
* 📑 **BfV-Einstufungsentscheidung VG Köln (08. März 2022):** Verwaltungsgericht Köln bestätigt die Einstufung als Verdachtsobjekt auf Grundlage der BfV-Gutachten. [Lokales Belegdokument (Volltext im Repository)](./dokumente/hauptquellen/BfV_Pressemitteilung_Einstufungsentscheidung_2022_03_08.txt) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/pressemitteilungen/DE/2022/pressemitteilung-2022-03-08-afd.html)
* 📑 **BfV-Hochstufungsentscheidung „Der Flügel“ (12. März 2020):** Offizielle Einstufung des teilorganisierten völkischen „Flügels“ als erwiesen rechtsextremistische Bestrebung. [Lokales Belegdokument (Volltext im Repository)](./dokumente/hauptquellen/BfV_Pressemitteilung_Hochstufungsentscheidung_Fluegel_2020_03_12.txt) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/pressemitteilungen/DE/2020/pressemitteilung-2020-03-12-rechtsextremismus.html)

## 1) Bundesamt für Verfassungsschutz (BfV) & Bundesministerium des Innern (BMI)
* 📑 **BfV-Verfassungsschutzbericht 2025 (Aktuellste Vollversion):** [Lokales PDF-Dokument](./dokumente/vfs_berichte_bundeslaender/2026-06-30-verfassungsschutzbericht-2025.pdf) | [Kurzfassung](./dokumente/vfs_berichte_bundeslaender/2026-06-30-verfassungsschutzbericht-2025-kurz.pdf) | [Offizielle PDF-Primärquelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/verfassungsschutzberichte/2026-06-30-verfassungsschutzbericht-2025.pdf)
* 📑 **BfV-Verfassungsschutzbericht 2024 (Aktuellste Vollversion):** [PDF-Download (Volltext)](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/verfassungsschutzberichte/2025-06-10-verfassungsschutzbericht-2024.pdf?__blob=publicationFile&v=3) | [PDF-Splits 1-8 im Repository](./dokumente/splits/)
* 📑 **BfV-Verfassungsschutzbericht 2023:** [PDF-Download (Volltext)](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/verfassungsschutzberichte/2024-06-18-verfassungsschutzbericht-2023.pdf?__blob=publicationFile&v=3) | [PDF-Splits 1-8 im Repository](./dokumente/splits/)

### 2) Landesämter für Verfassungsschutz (LfV) – Alle 16 Bundesländer
Klicke direkt auf das jeweilige Bundesland, um zum offiziellen Publikationsportal des Landesamtes für Verfassungsschutz zu gelangen und die neuesten Berichte (inkl. der brandneuen Ausgaben für 2024/2025) herunterzuladen:

| Bundesland | Offizielles Verfassungsschutz‑Portal (Direkt-Link) |
| :--- | :--- |
| **Baden-Württemberg** | [LfV Baden-Württemberg Berichte](https://www.im.baden-wuerttemberg.de/de/sicherheit/verfassungsschutz/verfassungsschutzberichte/) |
| **Bayern** | [LfV Bayern Berichte](https://www.verfassungsschutz.bayern.de/service/downloads/verfassungsschutzberichte/) |
| **Berlin** | [LfV Berlin Berichte (Ausgabe 2025 erschienen am 02.06.2026)](https://www.berlin.de/sen/inneres/verfassungsschutz/publikationen/verfassungsschutzberichte/) |
| **Brandenburg** | [LfV Brandenburg Berichte (Ausgabe 2025 erschienen am 05.06.2026)](https://mik.brandenburg.de/mik/de/verfassungsschutz/publikationen/) |
| **Bremen** | [LfV Bremen Berichte](https://www.verfassungsschutz.bremen.de/publikationen/jahresberichte-11598) |
| **Hamburg** | [LfV Hamburg Berichte](https://www.hamburg.de/innenbehoerde/verfassungsschutzberichte/) |
| **Hessen** | [LfV Hessen Berichte](https://verfassungsschutz.hessen.de/publikationen/verfassungsschutzberichte) |
| **Mecklenburg-Vorpommern** | [LfV Mecklenburg-Vorpommern Berichte](https://www.verfassungsschutz-mv.de/) |
| **Niedersachsen** | [LfV Niedersachsen Berichte](https://www.verfassungsschutz.niedersachsen.de/publikationen/verfassungsschutzberichte/) |
| **Nordrhein-Westfalen** | [LfV Nordrhein-Westfalen Berichte](https://www.im.nrw/themen/verfassungsschutz/verfassungsschutzberichte) |
| **Rheinland-Pfalz** | [LfV Rheinland-Pfalz Berichte](https://mdi.rlp.de/themen/verfassungsschutz) |
| **Saarland** | [LfV Saarland Berichte](https://www.saarland.de/mibs/DE/themen-aufgaben/aufgaben/verfassungsschutz/) |
| **Sachsen** | [LfV Sachsen Berichte](https://www.verfassungsschutz.sachsen.de/publikationen-4143.html) |
| **Sachsen-Anhalt** | [LfV Sachsen-Anhalt Berichte](https://mi.sachsen-anhalt.de/verfassungsschutz/) |
| **Schleswig-Holstein** | [LfV Schleswig-Holstein Berichte](https://www.schleswig-holstein.de/DE/landesregierung/themen/innere-sicherheit/verfassungsschutz/verfassungsschutz_node.html) |
| **Thüringen** | [LfV Thüringen Berichte](https://verfassungsschutz.thueringen.de/publikationen/verfassungsschutzberichte) |


### 6) BfV-Sonderberichte zum Thema Rechtsextremismus (Offline-ready im Repository gesichert)
Für vertiefte Analysen der verfassungswidrigen Symbole, Chiffren und Rekrutierungsstrategien der rechtsextremen Szene haben wir die wichtigsten Phänomen-Sonderberichte direkt im Volltext gesichert:

* 📑 **BfV-Lagebericht Sicherheitsbehörden (2025):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Lagebericht_Rechtsextremisten_in_Sicherheitsbehoerden_2025.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2025-11-lagebericht-rechtsextremisten-in-sicherheitsbehoerden.pdf?__blob=publicationFile&v=6) - *Der brandneue Bericht zu Rechtsextremisten in Polizei, Justiz und Bundeswehr.*
* 📑 **BfV-Sonderbericht Rechtsextremistische Musik (2025):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Sonderbericht_Rechtsextremistische_Musik_2025.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2025-11-rechtsextremistische-musik.pdf?__blob=publicationFile&v=17) - *Analyse rechtsextremer Bands, Netzwerke und Konzerte.*
* 📑 **BfV-Lagebericht Sicherheitsbehörden (2024):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Lagebericht_Rechtsextremisten_in_Sicherheitsbehoerden_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2024-07-lagebericht-rechtsextremisten-in-sicherheitsbehoerden.pdf?__blob=publicationFile&v=12)
* 📑 **BfV-Sonderbericht Symbole und verbotene Organisationen:** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Sonderbericht_Symbole_Zeichen_und_verbotene_Organisationen_2022.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2022-02-rechtsextremismus-symbole-zeichen-organisationen.pdf?__blob=publicationFile&v=29) - *Katalog strafbarer Symbole und Codes.*
* 📑 **BfV-Sonderbericht Rechtsextremismus im Internet (2024):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Sonderbericht_Rechtsextremismus_im_Internet_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/rechtsextremismus/2024-09-rechtsextremismus-im-internet.pdf?__blob=publicationFile&v=2)
* 📑 **BfV-Lagebild Antisemitismus (2024):** [Lokales PDF-Dokument](./dokumente/vfs_rechtsextremismus/BfV_Lagebild_Antisemitismus_2024.pdf) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/publikationen/DE/allgemein/2024-05-lagebild-antisemitismus.pdf?__blob=publicationFile&v=8)

### 4) Offizielle Einstufungsentscheidungen & Gerichtsverfahren (BfV)
Da die detaillierten, mehrhundertseitigen BfV-Einstufungsgutachten als *„VS - Nur für den Dienstgebrauch“* eingestuft sind, dienen die offiziellen, gerichtlichen Verfahrensmeldungen des BfV auf seiner Primärquelle als fundamentale Belege für die Einstufungsketten:
* 📑 **BfV-Einstufungsentscheidung OVG NRW (13. Mai 2024):** OVG NRW bestätigt in gänzlicher Instanz die Einstufung der Bundes-AfD und der Jungen Alternative (JA) als rechtsextremistischer Verdachtsfall. [Lokales Belegdokument (Volltext im Repository)](./dokumente/hauptquellen/BfV_Pressemitteilung_Einstufungsentscheidung_2024_05_13.txt) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/pressemitteilungen/DE/2024/pressemitteilung-2024-05-13-afd.html)
* 📑 **BfV-Einstufungsentscheidung VG Köln (08. März 2022):** Verwaltungsgericht Köln bestätigt die Einstufung als Verdachtsobjekt auf Grundlage der BfV-Gutachten. [Lokales Belegdokument (Volltext im Repository)](./dokumente/hauptquellen/BfV_Pressemitteilung_Einstufungsentscheidung_2022_03_08.txt) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/pressemitteilungen/DE/2022/pressemitteilung-2022-03-08-afd.html)
* 📑 **BfV-Hochstufungsentscheidung „Der Flügel“ (12. März 2020):** Offizielle Einstufung des teilorganisierten völkischen „Flügels“ als erwiesen rechtsextremistische Bestrebung. [Lokales Belegdokument (Volltext im Repository)](./dokumente/hauptquellen/BfV_Pressemitteilung_Hochstufungsentscheidung_Fluegel_2020_03_12.txt) | [Online-Quelle](https://www.verfassungsschutz.de/SharedDocs/pressemitteilungen/DE/2020/pressemitteilung-2020-03-12-rechtsextremismus.html)

### 5) Gerichtsentscheidungen & Strafurteile (Offizielle Urteilsdatenbank)
Dieses Register ist eine umfassende, wissenschaftlich gepflegte Zusammenstellung aller strafrechtlichen Verurteilungen, Gerichtsentscheidungen und verfassungsrechtlichen Verfahren gegen AfD-Mitglieder, Mandatsträger sowie die Partei selbst. 

Sämtliche Belege liegen physisch im Repository vor und sind im vollumfänglichen Register [**`URTEILE_DEEPRESEARCH.md`**](./URTEILE_DEEPRESEARCH.md) systematisch verzeichnet.

> 📥 **Gesamtregister zum Download:** Der PDF-/TXT-Export ist ein historischer Offline-Export des Urteilsregisters; aktueller Portal-/Repo-Stand: mindestens 317 Fälle:
> * 📄 [**Gesamt-Urteilsregister als gesetztes PDF-Dossier**](./dokumente/hauptquellen/AfD_Gerichtsentscheidungen_Urteilsregister_Volltext.pdf) *(Perfekt formatiert für RAG und Druck)*
> * 📝 [**Gesamt-Urteilsregister als TXT-Dokument**](./dokumente/hauptquellen/AfD_Gerichtsentscheidungen_Urteilsregister_Volltext.md)

> 📚 **Verifiziertes Quellen- & Provenienzregister:** Wir haben eine dedizierte Quellenliste angelegt, die den historischen Kernbestand und die fortlaufenden Nachträge mit Gerichts-, Behörden- und Pressebelegen dokumentiert; aktueller Portal-/Repo-Stand: mindestens 317 Fälle:
> * 🔗 [**Offizielles Quellen- & Provenienzregister (QUELLEN_URTEILSDB.md)**](./dokumente/hauptquellen/urteilsbelege/QUELLEN_URTEILSDB.md)

#### 🏛️ Systematisches & fortlaufend erweitertes Strafrechts- und Gerichtsregister (mindestens 317 exemplarische Fälle direkt im Repository):

### Nachtrag 2026-07-21: Knockout51, Neukölln-Komplex und Lübcke-Mord

* 🧭 **Deepresearch Primärquellen rechte Gewalt / AfD-Bezug:** [Dossier](./dokumente/hauptquellen/Rechte_Gewalt_Primaerquellen_AfD_Bezug_Deepresearch_2026.md) – *ordnet Lübcke, Neukölln, Knockout51, Reuß/Malsack-Winkemann und Sächsische Separatisten nach Primärquellen, Urteil/Laufend-Status und Zurechnungsgrenzen.*

* ⚖️ **264. Neukölln-Komplex / Tilo P. / früherer AfD-Kreisvorstandsbezug:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/264_Neukoelln_Komplex_Tilo_P_AfD_Kreisvorstand_LG_Berlin_2024.md) | [amtliche Gerichts-PM](https://www.berlin.de/gerichte/presse/pressemitteilungen-der-ordentlichen-gerichtsbarkeit/2024/pressemitteilung.1513108.php) – *[INDIREKT AfD] LG Berlin I: Verurteilung wegen Brandstiftung/Sachbeschädigung; AfD-Bezug über taz-Recherche zum früheren bzw. damaligen AfD-Kreisvorstand, keine automatische Parteizurechnung.*
* ⚖️ **265. Mord an Walter Lübcke / Stephan Ernst / AfD-Spenden- und Unterstützerkontext:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/265_Luebcke_Mord_Stephan_Ernst_AfD_Spende_Kontext_OLG_Frankfurt_2021.md) | [hessenschau zum OLG-Urteil](https://www.hessenschau.de/panorama/urteil-im-luebcke-prozess-lebenslange-haftstrafe-fuer-stephan-ernst%2Curteil-stephan-ernst-100.html) – *[INDIREKT AfD] Rechtsterroristisches Urteil mit Spenden-/Unterstützerhinweisen; keine automatische Parteizurechnung.*
* 🧾 **Knockout51-Prüfvermerk:** [Lokaler Prüfvermerk](./dokumente/hauptquellen/TAZ_Knockout51_AfD_Bezug_Pruefvermerk_2026.md) | [taz-Ausgangsartikel](https://taz.de/Urteil-gegen-Knockout51/!6021205/) – *kein belastbarer direkter AfD-Bezug gefunden; deshalb nicht als AfD-Urteilsfall gezählt, aber als Nebenbeleg für rechte Gewalt allgemein geführt.*
* 🧾 **Flensburg-Parteibüros-Prüfvermerk:** [Lokaler Prüfvermerk](./dokumente/hauptquellen/Flensburg_Parteibueros_Brandanschlaege_AfD_Mitgliedschaft_Pruefvermerk_2026.md) | [NDR Ereigniskern](https://www.ndr.de/nachrichten/schleswig-holstein/flensburg_nordfriesland_schleswig-flensburg/flensburg-mehrere-anschlaege-auf-parteibueros-veruebt%2Canschlaege-108.html) | [NDR U-Haft/Festnahme](https://www.ndr.de/nachrichten/schleswig-holstein/flensburg_nordfriesland_schleswig-flensburg/nach-angriffen-auf-flensburger-parteibueros-tatverdaechtiger-ermittelt%2Cattacken-parteibueros-100.html) – *rechter Brandanschlags-/Parteibüro-Komplex gegen u.a. Die Linke; behaupteter AfD-Mitgliedschaftsbezug bislang nur unbestätigt, deshalb nicht gezählt.*
* 🧾 **OEZ München 2016:** [Lokale Webanker](./sources/web/oez-muenchen-nebenbeleg-20260722/README.md) | [Bayerisches Landesportal](https://www.bayern.de/herrmann-zum-abschluss-der-ermittlungen-zum-oez-attentat/) | [bpb](https://www.bpb.de/kurz-knapp/hintergrund-aktuell/336826/2016-rechtsextremer-anschlag-in-muenchen/) – *rassistischer/rechtsterroristischer Anschlag; nur indirekter AfD-Programmatikhinweis laut Presse-/Berichtslage, kein belegter Wähler-, Mitglieds-, Funktions- oder Parteiauftragsbezug und deshalb nicht gezählt.*
* 🧾 **VBRG/taz Jahresbilanz rechte Gewalt 2025:** [Lagebild-Dossier](./dokumente/hauptquellen/VBRG_TAZ_Jahresbilanz_Rechte_Gewalt_2025_AfD_Einfluss_Lagebild_2026.md) | [Lokale Webanker](./sources/web/rechte-gewalt-2025-vbrg-taz-20260723/README.md) | [VBRG](https://verband-brg.de/rechte-rassistische-und-antisemitische-gewalt-in-deutschland-2025-jahresbilanzen-der-opferberatungsstellen/) | [taz](https://taz.de/Jahresbilanz-rechte-Gewalt-2025/!6197853/) – *Lagebild rechter, rassistischer und antisemitischer Gewalt 2025 mit AfD-Einflusskontext; keine automatische AfD-Tatzurechnung und deshalb nicht als Gerichtsfall gezählt.*
* 📎 **Berlin-Pankow: Angriff bei AfD-Gegenprotest:** [Pinpoint-Dossier](./dokumente/hauptquellen/Pankow_Angriff_Oma_Gegen_Rechts_AfD_Gegenprotest_2026.md) | [JSONL](./daten/pankow_angriff_omas_gegen_rechts_2026.jsonl) | [Quellenanker](./sources/web/pankow-angriff-omas-gegen-rechts-20260602/README.md) | [taz](https://taz.de/Protest-gegen-die-AfD/!6184524/) – *Foto und Pressebericht als nicht gezählter Nebenbeleg; offene Täterschafts- und Parteizurechnung. Bei einem späteren Urteil erfolgt eine statusgebundene Neubewertung.*


### Nachtrag 2026-07-21: Weitere vergessene AfD-Mitglieder-Urteile

* 📊 **Gewalt-/Terror-/Staatsgefährdungs-Matrix im Statistik-Tab:** Der Pages-Statistikbereich trennt jetzt direkte AfD-Funktionskanten, indirekte Kontexturteile und nicht gezählte rechte Gewalt-/PMK-Lagebildkontexte. Knockout51 und Flensburg bleiben Nebenbelege, Lübcke/Neukölln bleiben indirekte Kontexturteile, Malsack-Winkemann/Reichsbürger und Sächsische Separatisten/Kurt H. werden als Sicherheits-/Staatsschutzachsen gesondert ausgewiesen.
* 🧭 **Deepresearch-Prüfbericht:** [Vergessene AfD-Mitglieder-Urteile 2026](./reports/deepresearch-vergessene-afd-urteile-2026-07-21.md) – *ordnet neue Treffer nach gezählt, nicht rechtskräftig, Watchlist und Zurechnungsgrenze.*
* ⚖️ **266. Gerald Christ / AfD Bonn / Beleidigung AG Bonn 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/266_Gerald_Christ_Beleidigung_AG_Bonn_2026.md) | [Online-Quelle](https://www1.wdr.de/nrw/rheinland/bonn/bonn-afd-strafbefehl-beleidigung-100.html) – *[DIREKT AfD] Geldstrafe 4.000 Euro wegen Beleidigung; nach WDR nicht rechtskräftig.*
* ⚖️ **267. Steffen Balz / Volksverhetzung AG Backnang 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/267_Steffen_Balz_Volksverhetzung_AG_Backnang_2025.md) | [Online-Quelle](https://www.zvw.de/rems-murr-kreis/verurteilt-afd-kreisrat-balz-rief-laut-gericht-zu-bewaffnetem-widerstand-auf_arid-980147) – *[DIREKT AfD] Geldstrafe 13.500 Euro wegen Volksverhetzung; nach ZVW/BKZ nicht rechtskräftig.*
* ⚖️ **268. Hansjörg Schrade / Holocaust-Corona-Vergleich / Geldstrafe:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/268_Hansjoerg_Schrade_Corona_Holocaust_Vergleich_Geldstrafe.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Rechtskräftige Geldstrafe laut Kontext-Recherche.*
* ⚖️ **269. Thomas Schmidt / Holocaust-Corona-Vergleich / Geldstrafe:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/269_Thomas_Schmidt_Corona_Holocaust_Vergleich_Geldstrafe.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Rechtskräftige Geldstrafe laut Kontext-Recherche.*
* ⚖️ **270. Nicol Hänle / rassistische Beleidigung eines Journalisten:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/270_Nicol_Haenle_Rassistische_Beleidigung_Geldstrafe.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Rechtskräftige Geldstrafe laut Kontext-Recherche.*
* ⚖️ **271. Hansjörg Wöhrle / Beleidigung und Volksverhetzung AG Lörrach 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/271_Hansjoerg_Woehrle_Beleidigung_Volksverhetzung_AG_Loerrach_2025.md) | [Online-Quelle](https://www.badische-zeitung.de/der-weiler-afd-stadtrat-hansjoerg-woehrle-wurde-wegen-beleidigung-und-volksverhetzung-verurteilt) – *[DIREKT AfD] Geldstrafe 5.600 Euro wegen Beleidigung und Volksverhetzung; Kontext führt rechtskräftig.*
* ⚖️ **272. Thomas Rosspacher / Insolvenzverschleppung AG Waiblingen 2020:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/272_Thomas_Rosspacher_Insolvenzverschleppung_AG_Waiblingen_2020.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Geldstrafe 3.000 Euro wegen Insolvenzverschleppung; rechtskräftig nach Berufungsrücknahme.*
* ⚖️ **273. Bernd Gögel / Vorenthalten von Arbeitsentgelt AG Pforzheim 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/273_Bernd_Goegel_Arbeitsentgelt_AG_Pforzheim_2023.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Geldstrafe 8.000 Euro; rechtskräftig laut Kontext.*
* ⚖️ **274. Philipp R. / Bedrohung, Trunkenheit, unerlaubter Waffenbesitz:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/274_Philipp_R_Bedrohung_Waffenbesitz_AG_Tettnang_LG_Ravensburg_2022.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Geldstrafe 8.750 Euro; rechtskräftig laut Kontext.*
* ⚖️ **275. André Rehm / gefährliche Körperverletzung, Nötigung, Bedrohung:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/275_Andre_Rehm_Gefaehrliche_Koerperverletzung_LG_Konstanz_OLG_Karlsruhe_2025.md) | [Online-Quelle](https://www.suedkurier.de/kreis-konstanz/skandal-um-ex-afd-mitglied-urteil-zwingt-andre-rehm-in-haft-113927265) – *[DIREKT AfD] 11 Monate Freiheitsstrafe ohne Bewährung; Revision verworfen, rechtskräftig laut Kontext/Südkurier.*
* ⚖️ **276. Marcus Ottersberg / fahrlässige Trunkenheit im Verkehr:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/276_Marcus_Ottersberg_Trunkenheit_AG_Goeppingen_2024.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Strafbefehl 4.500 Euro akzeptiert; rechtskräftig/praktisch abgeschlossen laut Kontext.*
* ⚖️ **277. Martin Kühne / Hakenkreuzschmierereien AG Baden-Baden 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/277_Martin_Kuehne_Hakenkreuz_AG_Baden_Baden_2023.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Strafbefehl 3.000 Euro wegen Beleidigung und Verwenden von Kennzeichen verfassungswidriger Organisationen; rechtskräftig laut Kontext.*
* ⚖️ **278. Andrea Zürcher / Freiheitsberaubung und versuchte Nötigung AG Waldshut-Tiengen 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/278_Andrea_Zuercher_Freiheitsberaubung_Noetigung_AG_Waldshut_2025.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] Geldstrafe 3.000 Euro; Berufung eingelegt, nicht rechtskräftig.*
* ⚖️ **279. Christian Eggs / Verwenden verfassungswidriger Kennzeichen AG/LG Offenburg:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/279_Christian_Eggs_Kennzeichen_AG_LG_Offenburg_2025_2026.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] LG-Geldstrafe 2.400 Euro; nicht rechtskräftig laut Kontext.*
* ⚖️ **280. Taras Maygutiak / Verwenden verfassungswidriger Kennzeichen LG Offenburg 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/280_Taras_Maygutiak_Kennzeichen_LG_Offenburg_2026.md) | [Online-Quelle](https://www.kontextwochenzeitung.de/gesellschaft/779/die-scheinheiligen-10764.html) – *[DIREKT AfD] LG-Geldstrafe 4.680 Euro; Revision eingelegt, nicht rechtskräftig.*
* ⚖️ **281. Johannes Simon / AfD-Stadtrat Hechingen / Beleidigung AG Hechingen 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/281_Johannes_Simon_Beleidigung_AG_Hechingen_2025.md) | [Online-Quelle](https://www.swr.de/swraktuell/baden-wuerttemberg/tuebingen/afd-stadtrat-hechingen-johannes-simon-wegen-beleidigung-verurteilt-100.html) – *[DIREKT AfD] Geldstrafe 50 Tagessätze zu je 25 Euro, insgesamt 1.250 Euro, wegen Beleidigung von Politikern; nach SWR nicht rechtskräftig.*
* ⚖️ **282. Jeanette Ihme / AfD Saarland / Volksverhetzung AG Ottweiler 2017:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/282_Jeanette_Ihme_Volksverhetzung_AG_Ottweiler_2017.md) | [Online-Quelle](https://rsw.beck.de/aktuell/daily/meldung/detail/ag-ottweiler-verurteilt-afd-politikerin-wegen-volksverhetzung-zu-geldstrafe) – *[DIREKT AfD] Geldstrafe 90 Tagessätze zu je 25 Euro, insgesamt 2.250 Euro, wegen Volksverhetzung; Berufung angekündigt.*
* ⚖️ **283. Martin Renner / AfD-MdB / Beleidigung AG Mettmann 2022:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/283_Martin_Renner_Beleidigung_AG_Mettmann_2022.md) | [Online-Quelle](https://www.welt.de/politik/deutschland/article242932341/Martin-Renner-Geldstrafe-gegen-AfD-Politiker-wegen-Streit-um-Maske.html) – *[DIREKT AfD] Strafbefehl über 30 Tagessätze zu je 300 Euro, insgesamt 9.000 Euro, wegen Beleidigung; Rechtskraftstatus gesondert nachhärten.*
* ⚖️ **284. Karsten Hilse / AfD-MdB / Widerstand AG Tiergarten 2022:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/284_Karsten_Hilse_Widerstand_AG_Tiergarten_2022.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/afd-maskenverweigerer-hilse-muss-3000-euro-geldstrafe-zahlen-8018704.html) – *[DIREKT AfD] Rechtskräftiger Strafbefehl über 20 Tagessätze zu je 150 Euro, insgesamt 3.000 Euro, wegen Widerstands gegen Vollstreckungsbeamte.*
* ⚖️ **285. Thomas Bayer / AfD-Stadtrat Würzburg / Sieg-Heil AG Würzburg 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/285_Thomas_Bayer_Sieg_Heil_AG_Wuerzburg_2026.md) | [Online-Quelle](https://www.br.de/nachrichten/bayern/sieg-heil-rufe-strafbefehl-fuer-afd-stadtrat-rechtskraeftig%2CVPR4qK4) – *[DIREKT AfD] Rechtskräftiger Strafbefehl über 60 Tagessätze zu je 70 Euro, insgesamt 4.200 Euro, wegen Verwendens von Kennzeichen verfassungswidriger Organisationen.*
* ⚖️ **286. Alexander Escher / AfD-Stadtrat Sonneberg / Sieg-Heil AG Sonneberg 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/286_Alexander_Escher_Sieg_Heil_AG_Sonneberg_2026.md) | [Online-Quelle](https://www.mdr.de/nachrichten/thueringen/sued-thueringen/sonneberg/urteil-afd-stadtrat-sieg-heil-100.html) – *[DIREKT AfD] Erstinstanzliche Geldstrafe 60 Tagessätze zu je 70 Euro, insgesamt 4.200 Euro, wegen Verwendens verfassungswidriger Kennzeichen; Berufung angekündigt/eingelegt, nicht rechtskräftig.*
* ⚖️ **287. Ronny Hermann Poppner / AfD-Fraktionschef Mühlhausen / Beleidigung AG Mühlhausen 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/287_Ronny_Poppner_Beleidigung_AG_Muehlhausen_2026.md) | [Online-Quelle](https://www.mdr.de/nachrichten/thueringen/nord-thueringen/unstrut-hainich/muehlhausen-afd-politiker-strafe-beleidigung-100.html) – *[DIREKT AfD] Geldstrafe 2.400 Euro wegen Beleidigung nach queerfeindlichem Facebook-Kommentar; nach MDR nicht rechtskräftig.*
* ⚖️ **288. Tim Krause / AfD Potsdam / Verletzung der Unterhaltspflicht AG Potsdam 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/288_Tim_Krause_Unterhaltspflicht_AG_Potsdam_2026.md) | [Online-Quelle](https://www.tagesspiegel.de/potsdam/keinen-unterhalt-fur-seine-kinder-bezahlt-afd-politiker-krause-akzeptiert-geldstrafe-in-potsdam-15273961.html) – *[DIREKT AfD] Rechtskräftig akzeptierter Strafbefehl über 60 Tagessätze zu je 40 Euro, insgesamt 2.400 Euro, wegen Verletzung der Unterhaltspflicht.*
* ⚖️ **289. Daniel Kindl / AfD Pattensen / Beleidigung AG Springe 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/289_Daniel_Kindl_Beleidigung_AG_Springe_2025.md) | [Online-Quelle](https://apollo-news.net/grnen-politiker-janosch-dahmen-als-lappen-bezeichnet-brger-zu-1800-euro-strafe-verurteilt/) – *[DIREKT AfD] 30 Tagessätze zu je 60 Euro wegen Beleidigung; Berufung angekündigt.*
* ⚖️ **290. Daniel Kindl / AfD Pattensen / Strafantrag-Spendenaufruf AG Springe 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/290_Daniel_Kindl_Strafantrag_Spendenaufruf_AG_Springe_2026.md) | [Online-Quelle](https://www.haz.de/lokales/umland/pattensen/pattensen-amtsgericht-springe-verurteilt-afd-mitglied-und-kandidat-fuer-stadtrat-76XCP6AGK5D2FEPAJ7KE3E5LOE.html) – *[DIREKT AfD] Schuldspruch berichtet; HAZ-Link liefert aktuell 403 und muss für Gerichtsnutzung nachgehaertet werden.*
* ⚖️ **291. Julian Adrat / Bill Kaulitz / LG Hamburg 2026:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/291_Julian_Adrat_Bill_Kaulitz_Unterlassung_LG_Hamburg_2026.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/wenn-ihr-sowas-postet-bill-kaulitz-gewinnt-gegen-berliner-afd-politiker-vor-gericht-15569561.html) – *[DIREKT AfD] zivilgerichtliche Unterlassungsentscheidung, kein Strafurteil.*
* ⚖️ **292. Rainer W. / AfD München / Mordvorstrafe und Wahlrecht:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/292_Rainer_W_AfD_Muenchen_Mordvorstrafe_Wahlrecht_2026.md) | [Online-Quelle](https://www.t-online.de/nachrichten/deutschland/innenpolitik/id_101118436/muenchen-afd-will-verurteilten-moerder-fuer-stadtrat-nominieren.html) – *[INDIREKT AfD/KONTEXT] Wahlrechts-/Kandidaturkontext, keine AfD-Tatzurechnung.*
* ⚖️ **293. Luis T. / Angriff auf BR-Journalist / LG München I 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/293_Luis_T_Angriff_BR_Journalist_LG_Muenchen_2023.md) | [Online-Quelle](https://www.tz.de/muenchen/stadt/muenchen-sechs-anklagen-und-strafbefehle-afd-mann-schlug-journalisten-am-marienplatz-jetzt-kassierte-er-seine-strafe-92353661.html) – *[DIREKT AfD] Gewalt gegen Presse; Gesamtstrafenkontext berichtet.*
* ⚖️ **294. Luis T. / Hitlergruss und weitere Straftaten / AG München 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/294_Luis_T_Hitlergruss_Volksverhetzung_AG_Muenchen_2023.md) | [Online-Quelle](https://volksverpetzer.de/serie/verurteilte-afd-mitglieder/) – *[DIREKT AfD] weiterer Münchner Strafkomplex; amtliche Aktenzeichen nachhärten.*
* ⚖️ **295. Andy Schöngarth / AfD Cottbus / Beleidigung AG Cottbus 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/295_Andy_Schoengarth_Beleidigung_AG_Cottbus_2023.md) | [Online-Quelle](https://correctiv.org/faktencheck/2023/08/31/collage-mit-neun-angeblichen-afd-politiker-zitaten-kursiert-die-meisten-sind-echt/) – *[DIREKT AfD] rechtskräftiger Beleidigungsfall laut Sammelkontext.*
* ⚖️ **296. Maximilian H. / AfD-Mitarbeiterkontext / antisemitischer Angriff AG Heidelberg 2022:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/296_Maximilian_H_AfD_Mitarbeiter_Antisemitischer_Angriff_AG_Heidelberg_2022.md) | [Online-Quelle](https://www.ksta.de/politik/nrw-politik/afd-nrw-wegen-antisemitischem-angriff-verurteilter-mitarbeiter-darf-teile-des-landtags-nicht-betreten-817871) – *[INDIREKT AfD] Mitarbeiter eines AfD-Abgeordneten; Tat nicht automatisch Parteitat.*
* ⚖️ **297. Jürgen Sprick / AfD-Bürgermeisterkandidat Espelkamp / Untreue 2020:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/297_Juergen_Sprick_Untreue_Schoeffengericht_Minden_2020.md) | [Online-Quelle](https://archive.vn/2026.01.14-122047/https%3A/www.westfalen-blatt.de/owl/kreis-minden-luebbecke/espelkamp/afd-kandidat-rechtskraftig-verurteilt-830197) – *[KANDIDATURKONTEXT] archive.vn liefert aktuell 429; lokale Kopie vorhanden.*
* ⚖️ **298. Espelkamper AfD-Wahlkreiskandidat / Beleidigung AG Rahden LG Bielefeld:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/298_Espelkamp_AfD_Wahlkreiskandidat_Beleidigung_AG_Rahden_LG_Bielefeld_2020.md) | [Online-Quelle](https://www.hiergeblieben.de/pages/textanzeige.php?id=57255&limit=50...z..&order=titel&richtung=DESC&z=775) – *[KANDIDATURKONTEXT] Live-Link liefert aktuell 423 Locked; Suchindex-/Fetchstatus dokumentiert.*
* ⚖️ **299. Melvin Schwede / Henstedt-Ulzburg / Autoattacke LG Kiel BGH 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/299_Melvin_Schwede_Autoattacke_Henstedt_Ulzburg_LG_Kiel_BGH_2025.md) | [Online-Quelle](https://www.zebraev.de/aktuelles-2/6/) – *[DIREKT AfD/TATZEIT] drei Jahre Jugendhaft; zentrale Gewalt-/Sicherheitsachse.*
* ⚖️ **300. René Dierkes / Pfefferspray bei Versammlung / LG München II 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/300_Rene_Dierkes_Pfefferspray_LG_Muenchen_II_2025.md) | [Online-Quelle](https://www.n-tv.de/regionales/bayern/AfD-Politiker-will-Pfefferspray-Urteil-nicht-hinnehmen-article25476973.html) – *[DIREKT AfD] Schuldspruch bestätigt; Revision angekündigt.*
* ⚖️ **301. Peter Junker / Volksverhetzung Strafbefehl 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/301_Peter_Junker_Volksverhetzung_Strafbefehl_2023.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-kw-49-pandemie-leugner-afd/) – *[DIREKT AfD] rechtskräftiger Strafbefehl über 100 Tagessätze berichtet.*
* ⚖️ **302. Axel Nussbaum / gefälschter Impfpass AG Gütersloh 2022:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/302_Axel_Nussbaum_Gefaelschter_Impfpass_AG_Guetersloh_2022.md) | [Online-Quelle](https://www.radioguetersloh.de/nachrichten/kreis-guetersloh/gefaelschter-impfpass-ehemaliger-afd-kreisvorsitzender-muss-2100-euro-zahlen.html) – *[EX-AFD] Rechtsmittelhistorie gesondert prüfen.*
* ⚖️ **303. Bernd Pachal / Beleidigung AG 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/303_Bernd_Pachal_Beleidigung_AG_2023.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-kw-49-pandemie-leugner-afd/) – *[EX-AFD] nicht rechtskräftig wegen Berufung berichtet.*
* ⚖️ **304. Daniel Zabel / Ex-AfD-Landesvorstand Sachsen / gefährliche Körperverletzung im Amt LG Dresden 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/304_Daniel_Zabel_Gefaehrliche_Koerperverletzung_LG_Dresden_2023.md) | [Online-Quelle](https://www.tag24.de/dresden/prozess-in-dresden-gefangene-geschlagen-und-drangsaliert-afd-politiker-daniel-zabel-verurteilt-2962206) – *[DIREKT AfD / EX-AFD] Ex-AfD-Landesvorstand Daniel Zabel wurde im Berufungskontext wegen Körperverletzung/Missachtung des Dienstgeheimnisses zu 1 Jahr 4 Monaten auf Bewährung verurteilt. Ex-AfD-/Tatzeit-/Amtshandlungskontext trennen; Rechtskraft amtlich nachhärten.*
* ⚖️ **305. Ehemaliger Mitarbeiter der AfD-Fraktion Kölner Stadtrat / Kundgebungsstoerung AG Köln 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/305_Ex_AfD_Mitarbeiter_Koeln_Kundgebungsstoerung_AG_Koeln_2023.md) | [Online-Quelle](https://www.ksta.de/koeln/stoerung-einer-kundgebung-ehemaliger-afd-mitarbeiter-des-koelner-stadtrates-verurteilt-684297) – *[INDIREKT AfD] Ehemaliger Mitarbeiter der AfD-Fraktion im Kölner Stadtrat wurde wegen fahrlässiger Körperverletzung, Sachbeschädigung, Nötigung und Stoerung einer nicht verbotenen Versammlung zu 600 Euro Geldstrafe verurteilt. Indirekter Mitarbeiterkontext; keine automatische Parteizurechnung.*
* ⚖️ **306. Andreas Harlass / AfD Sachsen / Volksverhetzung Ersturteil aufgehoben OLG Dresden 2025:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/306_Andreas_Harlass_Freispruch_OLG_Dresden_2025.md) | [Online-Quelle](https://www.tagesschau.de/inland/regional/sachsen/mdr-vorwurf-volksverhetzung-freispruch-von-afd-politiker-harlass-bestaetigt-100.html) – *[DIREKT AfD / FREISPRUCH] Das AG Dresden hatte Andreas Harlass wegen Volksverhetzung verurteilt; LG Dresden sprach frei, OLG Dresden bestätigte den Freispruch 2025. Nicht als Verurteilung gegen AfD zaehlen; nur im Gerichtsfalldatensatz als Status-/Gegenlesefall.*
* ⚖️ **307. Eva Maria Schneider-Gärtner / Ex-AfD-MdL MV / antisemitische Telegram-Posts Strafbefehl 2024:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/307_Eva_Maria_Schneider_Gaertner_Volksverhetzung_Strafbefehl_2024.md) | [Online-Quelle](https://www.n-tv.de/regionales/mecklenburg-vorpommern/Strafbefehl-gegen-Ex-AfD-Landtagsabgeordnete-article24722556.html) – *[DIREKT AfD / EX-AFD] Strafbefehl wegen Volksverhetzung in drei Fällen gegen ehemalige AfD-Landtagsabgeordnete; Einspruch gegen Tagessatzhöhe, nicht gegen Tatvorwurf berichtet. Ex-AfD-Status und Einspruchsumfang sauber trennen.*
* ⚖️ **308. Mirko Fischer / Ex-AfD Soest / Körperverletzung AG Paderborn 2022:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/308_Mirko_Fischer_Koerperverletzung_AG_Paderborn_2022.md) | [Online-Quelle](https://www.soester-anzeiger.de/lokales/soest/urteil-afd-demo-bjoern-hoecke-geldstrafe-soester-ex-afd-politiker-mirko-fischer-ratsherr-kreistag-linke-91946629.html) – *[DIREKT AfD / EX-AFD] Ex-AfD-Kommunalpolitiker Mirko Fischer wurde wegen vorsätzlicher Körperverletzung zu 40 Tagessätzen zu je 15 Euro verurteilt. Ex-AfD-Status und Tatzeit sauber prüfen.*
* ⚖️ **309. Marcel Donsch / Ex-AfD Barnim / Freiheitsberaubung und gefährliche Körperverletzung AG Bernau 2022:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/309_Marcel_Donsch_Freiheitsberaubung_Gefaehrliche_Koerperverletzung_AG_Bernau_2022.md) | [Online-Quelle](https://www.moz.de/lokales/bernau/prozess-am-amtsgericht-bernau-frueherer-afd-politiker-marcel-donsch-akzeptiert-urteil-nicht-_-haette-strafe-politische-folgen_-68436711.html) – *[DIREKT AfD / EX-AFD] Früherer AfD-Politiker Marcel Donsch wurde wegen Freiheitsberaubung und gefährlicher Körperverletzung zu zwei Jahren auf Bewährung verurteilt; Berufung berichtet. Ex-AfD-Status und Berufungsstand getrennt führen.*
* ⚖️ **310. Roman Mrugalla / AfD-Fraktion Velbert / tätlicher Angriff und Straßenverkehr Strafbefehl 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/310_Roman_Mrugalla_Taetlicher_Angriff_Strafbefehl_Dortmund_2023.md) | [Online-Quelle](https://essen.t-online.de/region/essen/id_100302164/velbert-polizisten-nehmen-afd-politiker-bei-ratssitzung-fest.html) | [Correctiv-Datenquelle](https://download.correctiv.org/flourish/gewalt-als-alternative/) – *[DIREKT AfD / KOMMUNALFRAKTION] Rechtskräftiger Strafbefehl/Geldstrafe wegen tätlichen Angriffs auf Vollstreckungsbeamte, gefährlichen Eingriffs in den Straßenverkehr und versuchter gefährlicher Körperverletzung berichtet; AfD-Fraktions-/Mitgliedschaftsstatus getrennt führen.*
* ⚖️ **311. Iven Görbig / AfD-Fraktionsvorsitz Unstrut-Hainich / tätlicher Angriff AG Mühlhausen 2023:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/311_Iven_Goerbig_Taetlicher_Angriff_AG_Muehlhausen_2023.md) | [BRG-Quelle](https://verband-brg.de/analyse-gewaltbereitschaft-bei-afd-funktionaer-innen/) | [Correctiv-Datenquelle](https://download.correctiv.org/flourish/gewalt-als-alternative/) – *[DIREKT AfD / KOMMUNALFRAKTION] Rechtskräftiges Urteil wegen tätlichen Angriffs auf Vollstreckungsbeamte, Körperverletzung und Beleidigung; sieben Monate und eine Woche auf Bewährung; AfD-Fraktionsvorsitz getrennt belegt.*
* ⚖️ **312. Maximilian Kneller / AfD und Junge Alternative / Beleidigung 30 Tagessätze:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/312_Maximilian_Kneller_Beleidigung_30_Tagessaetze.md) | [Correctiv-Quelle](https://correctiv.org/aktuelles/afd/2026/07/08/afd-vorstand-voelkisch-parteitag-erfurt/) | [AfD-Watch-Kontext](https://afdwatchbielefeld.noblogs.org/personal/maximilian-kneller/) – *[DIREKT AfD / JA] Beleidigungsverurteilung mit AfD-/JA-/späterem Bundesvorstandsbezug; amtliche Gerichtsroute nachhärten.*
* ⚖️ **313. Robert H. / AfD-Gemeinderatskandidat Freiburg / Pfefferspray-Angriff LG Freiburg 2024:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/313_Robert_H_AfD_Gemeinderatskandidat_Pfefferspray_LG_Freiburg_2024.md) | [taz-Quelle](https://taz.de/Gewaltbereite-AfD-Politikerinnen/!6089080/) – *[DIREKT AfD / KANDIDATURKONTEXT] Zweitinstanzliches Urteil mit 120 Tagessätzen zu je 10 Euro im Pfefferspray-Komplex; Messerangriff laut Bericht als Notwehr gewertet und deshalb strikt getrennt.*
* ⚖️ **314. AfD-Bundestagsfraktion / Corona-Zugangsregeln Bundestag / BVerfG 2 BvE 1/22:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/314_AfD_Bundestagsfraktion_Coronaregeln_BVerfG_2BvE1_22_2026.md) | [BVerfG-Beschluss](https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2026/06/es20260609_2bve000122.html) | [Bundestag](https://www.bundestag.de/dokumente/textarchiv/2026/kw30-bundesverfassungsgericht-1198066) | [taz](https://taz.de/Verfassungsgericht-verwirft-AfD-Klage/!6198275/) – *[DIREKT AfD / VERFASSUNGSGERICHTLICHER ORGANSTREIT] AfD-Fraktion und AfD-Abgeordnete scheiterten in Karlsruhe mit Anträgen gegen 2G-plus-Zugangsregeln im Bundestag; kein Strafurteil und keine eigene Feststellung verfassungswidriger Ziele.*
* ⚖️ **315–317. Institutionelle AfD-Verfahren 2026:** [BVerwG 8 C 3.25](./dokumente/hauptquellen/urteilsbelege/315_AfD_KV_Nuernberg_Allianz_Gegen_Rechtsextremismus_BVerwG_8C3_25_2026.md) | [BVerfG 2 BvE 11/23](./dokumente/hauptquellen/urteilsbelege/316_AfD_Fragerecht_BVerfG_2BvE11_23_2026.md) | [BVerfG 2 BvE 14/25](./dokumente/hauptquellen/urteilsbelege/317_AfD_Otto_Wels_Saal_BVerfG_2BvE14_25_2026.md) – *Parteien- und Organstreitverfahren; keine Strafurteile und keine Feststellung verfassungswidriger Parteiziele.*
* 🗂️ **FragDenStaat-AfD-Quellen:** [Dossier](./dokumente/hauptquellen/FragDenStaat_AfD_Quellen_und_Belegdatenbank_2025_2026.md) | [lokale Webanker](./sources/web/fragdenstaat-afd-20260730/README.md) – *veröffentlichte Dokumente und Behördenantworten getrennt von bloßen oder abgelehnten IFG-Anfragen.*

##### A) Volksverhetzung & Verfassungswidrige Kennzeichen (20 Fälle)
* ⚖️ **1. Björn Höcke (SA-Parole „Alles für Deutschland“):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/01_Hoecke_SA_Parole_LG_Halle.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/bgh-verwirft-revision-bjoern-hoecke-sa-parole-alles-fuer-deutschland/) – *[**DIREKT AfD - Landessprecher**] LG Halle verurteilte Höcke wegen des Verwendens verbotener SA-Kennzeichen.*
* ⚖️ **2. Marie-Thérèse Kaiser (Rassistische Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/02_Kaiser_Volksverhetzung_LG_Lueneburg.md) | [Online-Quelle](https://www.kreiszeitung.de/lokales/verden/verden-ort47274/landgericht-bestaetigt-urteil-volksverhetzung-gegen-rotenburger-afd-chefin-kaiser-93055139.html) – *[**DIREKT AfD - Kreisrätin**] Geldstrafe wegen rassistischer Äußerungen über afghanische Ortskräfte.*
* ⚖️ **3. Florian Jäger (Holocaust-Verharmlosung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/03_Jaeger_Volksverhetzung_AG_Muenchen.txt) | [Online-Quelle](https://www.sueddeutsche.de/muenchen/muenchen-afd-florian-jaeger-volksverhetzung-corona-impfen-novemberpogrome-1.5645328) – *[**DIREKT AfD - Ex-MdB**] Geldstrafe wegen Gleichsetzung der Corona-Maßnahmen mit den Pogromen von 1938.*
* ⚖️ **4. Bruno Fuchert (Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/04_Fuchert_Volksverhetzung_LG_Traunstein.txt) | [Online-Quelle](https://www.sueddeutsche.de/bayern/traunstein-afd-kreisrat-wegen-volksverhetzung-verurteilt-lux.Ur8tE9X4q67p6Z) – *[**DIREKT AfD - Kreisrat**] Neun Monate Haft auf Bewährung wegen systematischer Volksverhetzung in neun Fällen.*
* ⚖️ **5. Holger Arppe (Rassistische Internet-Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/05_Arppe_Volksverhetzung_LG_Rostock.txt) | [Online-Quelle](https://www.queer.de/detail.php?article_id=31173) – *[**DIREKT AfD - Ex-MdL**] Geldstrafe wegen volksverhetzender Äußerungen in Foren.*
* ⚖️ **6. Kay Nerstheimer (Homophobe Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/06_Nerstheimer_Koerperverletzung_Volksverhetzung.txt) | [Online-Quelle](https://www.tagesspiegel.de/gesellschaft/queerspiegel/berliner-afd-politiker-wegen-volksverhetzung-verurteilt-6259492.html) – *[**DIREKT AfD - Ex-MdA**] Strafrechtliche Verurteilung wegen Volksverhetzung.*
* ⚖️ **7. Zulässigkeit der Einstufung als „Faschist“ (Björn Höcke):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/19_Hoecke_Faschist_VG_Meiningen.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/vg-meiningen-2e37319-afd-hoecke-darf-als-faschist-bezeichnet-werden-meinungsfreiheit/) – *[**DIREKT AfD - Landessprecher**] VG Meiningen bestätigt, dass Höcke rechtmäßig als Faschist bezeichnet werden darf.*
* ⚖️ **8. Zulässigkeit der Bezeichnung „Nazischlampe“ (Alice Weidel):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/20_Weidel_Nazischlampe_LG_Hamburg.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/lg-hamburg-weidel-darf-nazischlampe-genannt-werden/) – *[**DIREKT AfD - Co-Bundesvorsitzende**] LG Hamburg wies Weidels Unterlassungsklage gegen extra-3-Satirebeitrag zurück.*
* ⚖️ **9. Carsten Härle (Dehumanisierende Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/38_Carsten_Haerle_Volksverhetzung_AG_Offenbach.txt) | [Online-Quelle](https://www.fr.de/rhein-main/offenbach/afd-politiker-carsten-haerle-wegen-volksverhetzung-verurteilt-91238902.html) – *[**DIREKT AfD - Kreisrat**] Geldstrafe wegen Verhaltensvergleichens von Migranten mit Tieren.*
* ⚖️ **10. Beatrix von Storch (Rassistische Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/41_Beatrix_von_Storch_Volksverhetzung_Ermittlung.md) | [Online-Quelle](https://www.welt.de/politik/deutschland/article172089182/Koeln-Polizei-zeigt-Beatrix-von-Storch-wegen-Volksverhetzung-an.html) – *[**DIREKT AfD - MdB**] Ermittlungsverfahren wegen rassistischer Pauschal-Herabwürdigung von Muslimen.*
* ⚖️ **11. Christina Baum (Rechtsextreme Beleidigung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/45_Christina_Baum_Beleidigung.txt) | [Online-Quelle](https://www.tagesspiegel.de/politik/justiz-erteilt-afd-abgeordneter-baum-eine-abfuhr-8947671.html) – *[**DIREKT AfD - MdB**] Landtagsabgeordnete rechtskräftig wegen Beleidigung politischer Gegner im Netz verurteilt.*
* ⚖️ **12. Jörg Sobolewski (Verfassungswidrige SA-Geste):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/56_Joerg_Sobolewski_SA_Geste_AG_Tiergarten.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/hitlergruss-prozess-gegen-ja-funktionaer-geldstrafe-bestaetigt-3982834.html) – *[**DIREKT AfD - ehem. JA-Bundesvorstand**] Geldstrafe wegen des Zeigens verbotener Gesten.*
* ⚖️ **13. Sven Liebich (Systematische Internet-Hasshetze):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/52_Sven_Liebich_Volksverhetzung_Haft_LG_Halle.md) | [Online-Quelle](https://dubisthalle.de/revision-erfolglos-liebich-muss-fuer-anderthalb-jahre-ins-gefaengnis) – *[**INDIREKT AfD - Vorfeld-Propagandist**] 1,5 Jahre Haft ohne Bewährung wegen Volksverhetzung. Begründung des AfD-Bezugs: Er ist eng vernetzter Aktivist im AfD-Vorfelt und offizieller Redner auf AfD-Bühnen.*
* ⚖️ **14. Thomas Suchka (Rassistische Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/54_Thomas_Suchka_Volksverhetzung_AG_Ebersberg.txt) | [Online-Quelle](https://www.sueddeutsche.de/muenchen/ebersberg/ebersberg-afd-kreisrat-thomas-suchka-volksverhetzung-geldstrafe-1.5542198) – *[**DIREKT AfD - Kreisrat**] Geldstrafe wegen rassistischer Asyl-Hetze im Netz.*
* ⚖️ **15. André Poggenburg (Völkische Beleidigung - „Kümmelhändler“):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/50_Andre_Poggenburg_Kuemmelhaendler_AG_Halle.md) | [Online-Quelle](https://www.welt.de/politik/deutschland/article173595166/AfD-Aschermittwoch-Andre-Poggenburg-schmaeht-Tuerken-als-Kuemmelhaendler.html) – *[**DIREKT AfD - Ex-Landesvorsitzender**] Geldstrafe wegen rassistischer Schmähungen.*
* ⚖️ **16. Uwe Junge (Homophobe Beleidigung - „Schwuchtelbinde“):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/51_Uwe_Junge_Beleidigung_AG_Mainz.md) | [Online-Quelle](https://www.spiegel.de/panorama/justiz/uwe-junge-ex-afd-landeschef-nach-homophober-beleidigung-verurteilt-a-df8a14de-6c3e-4d43-be76-e82cf919842d) – *[**DIREKT AfD - Ex-Landesvorsitzender**] Geldstrafe wegen homophober Beleidigung des Nationalmannschaftskapitäns.*
* ⚖️ **17. Gerd Sch. (Rassistische Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/64_Gerd_Sch_Volksverhetzung_AG_Cottbus.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/brandenburg-afd-lokalpolitiker-wegen-volksverhetzung-verurteilt-4001247.html) – *[**DIREKT AfD - Kreisvorstandsmitglied**] Geldstrafe wegen rassistischer Volksverhetzung und Hetze im Netz.*
* ⚖️ **18. Halger H. (Verfassungswidrige Symbole):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/71_Halger_H_Hitlergruss_AG_Chemnitz.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/prozess-in-sachsen-afd-aktivist-wegen-hitlergruss-verurteilt-4001298.html) – *[**DIREKT AfD - Lokalpolitiker**] Geldstrafe wegen Zeigens des verbotenen Hitlergrußes bei einer Demonstration.*
* ⚖️ **19. Stefan W. (Rassistische Hetzschriften):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/76_Stefan_W_Volksverhetzung_AG_Gera.md) | [Online-Quelle](https://www.mdr.de/nachrichten/thueringen/ost-thueringen/gera/prozess-volksverhetzung-afd-politiker-verurteilung-100.html) – *[**DIREKT AfD - Lokalpolitiker**] Geldstrafe wegen Volksverhetzung und Verteilens rassistischer Hetzschriften in Briefkästen.*
* ⚖️ **20. Daniel R. (Hakenkreuzschmierereien):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/80_Daniel_R_Hakenkreuz_Volksverhetzung_AG_Bautzen.md) | [Online-Quelle](https://www.mdr.de/nachrichten/sachsen/bautzen/prozess-sachbeschaedigung-hakenkreuz-afd-politiker-verurteilung-100.html) – *[**DIREKT AfD - Kreisvorstandsmitglied**] Geldstrafe wegen Hakenkreuzbeschmierungen an Asylunterkünften.*

##### B) Körperverletzung & Gewaltdelikte (13 Fälle)
* ⚖️ **21. Felix Alexander Cassel (Gewalttat mit PKW):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/07_Cassel_Gewalttat_AG_Essen.txt) | [Online-Quelle](https://www.spiegel.de/panorama/justiz/essen-afd-politiker-wegen-gefaehrlicher-koerperverletzung-verurteilt-a-1294857.html) – *[**DIREKT AfD - JA-Vorsitzender**] JA-Vorsitzender fuhr mit Auto in Gegendemonstranten (7 Monate Haft auf Bewährung).*
* ⚖️ **22. Kai Borrmann (Vorsätzliche Körperverletzung & Rassismus):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/08_Borrmann_Koerperverletzung_LG_Berlin.txt) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/lg-berlin-verurteilt-afd-politiker-kai-borrmann-wegen-rassistischer-beleidigung/) – *[**DIREKT AfD - Bezirksverordneter**] Rassistische Beleidigung und tätlicher Angriff auf zwei Frauen.*
* ⚖️ **23. Stefan Räpple (Körperverletzung und Widerstand):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/09_Raepple_Gewaltdelikt_LG_Karlsruhe.txt) | [Online-Quelle](https://www.spiegel.de/panorama/justiz/stuttgart-frueherer-afd-abgeordneter-stefan-raepple-verurteilt-a-514d2456-c23c-42cb-b7b5-23c34f0c451a) – *[**DIREKT AfD - Ex-MdL**] Tätlicher Angriff auf Polizisten.*
* ⚖️ **24. Sebastian Münzenmeier (Hooligan-Gewaltbeihilfe):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/10_Muenzenmeier_Hooligan_Gewalt_LG_Mainz.txt) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/lg-mainz-verurteilt-bundestagsabgeordneter-sebastian-muenzenmeier-beihilfe-koerperverletzung/) – *[**DIREKT AfD - MdB**] Beihilfe zur gefährlichen Körperverletzung bei Hooligan-Angriffen.*
* ⚖️ **25. Dubravko Mandic (Gefährliche Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/11_Mandic_Gewalt_AG_Freiburg.txt) | [Online-Quelle](https://www.spiegel.de/panorama/justiz/freiburg-gericht-verurteilt-ex-afd-stadtrat-dubravko-mandic-wegen-noetigung-a-e1528652-3d52-4467-9c6a-ec627f0607ba) – *[**DIREKT AfD - Ex-Stadtrat**] Einsatz von Reizgas gegen politische Gegner.*
* ⚖️ **26. Andreas Kalbitz (Fahrlässige Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/12_Kalbitz_Koerperverletzung_AG_Potsdam.txt) | [Online-Quelle](https://www.tagesschau.de/inland/kalbitz-koerperverletzung-verfahren-eingestellt-100.html) – *[**DIREKT AfD - Ex-Landeschef**] Kalbitz verübte Schlag gegen Parteikollegen (Milzriss).*
* ⚖️ **27. Sven Ebert (Gefährliche Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/33_Sven_Ebert_Koerperverletzung_LG_Magdeburg.txt) | [Online-Quelle](https://www.mz.de/lokal/bitterfeld/koerperverletzung-afd-kreisrat-sven-ebert-strafbefehl-akzeptiert-3721983) – *[**DIREKT AfD - Kreisrat**] Kreistagsabgeordneter trat Aktivistin bei einer Demonstration gezielt in den Bauch.*
* ⚖️ **28. Stefan Hrdy (Körperverletzung und Volksverhetzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/39_Stefan_Hrdy_Koerperverletzung_AG_Wiesbaden.txt) | [Online-Quelle](https://www.fr.de/rhein-main/wiesbaden/afd-funktionaer-stefan-hrdy-wegen-koerperverletzung-verurteilt-92019842) – *[**DIREKT AfD - Lokalpolitiker**] Vorsätzlicher gewalttätiger Angriff auf Gegendemonstranten.*
* ⚖️ **29. Maik G. (Vorsätzliche Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/53_Maik_G_Koerperverletzung_AG_Sinsheim.txt) | [Online-Quelle](https://www.tagesschau.de/inland/correctiv-recherche-afd-gewalttaten-100.html) – *[**DIREKT AfD - Stadtverbandsvorstand**] Körperverletzung nach tätlichem Übergriff im Wahlkampf.*
* ⚖️ **30. Robert T. (Schwere Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/55_Robert_T_JA_Aktivist_Gewalt_LG_Leipzig.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/lg-leipzig-haftstrafe-rechtsextremist-angriff-aktivist-koerperverletzung/) – *[**INDIREKT AfD - JA-Aktivist**] 2 Jahre und 2 Monate Haft ohne Bewährung nach brutaler Schädelverletzung eines Gegners. Begründung des AfD-Bezugs: Er ist aktives Mitglied der Jungen Alternative (JA) und fungiert als Saalschutz.*
* ⚖️ **31. Alexander M. (Vorsätzliche Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/66_Alexander_M_Koerperverletzung_AG_Erfurt.txt) | [Online-Quelle](https://www.mdr.de/nachrichten/thueringen/erfurt/weimar/prozess-koerperverletzung-afd-politiker-verurteilung-100.html) – *[**DIREKT AfD - Ex-Kommunalpolitiker**] Geldstrafe wegen vorsätzlicher Körperverletzung bei Wahlkampf-Sitzung.*
* ⚖️ **32. Heiko H. (Gefährliche Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/73_Heiko_H_Koerperverletzung_AG_Zeitz.txt) | [Online-Quelle](https://www.mdr.de/nachrichten/sachsen-anhalt/halle/weissenfels/prozess-koerperverletzung-afd-kandidat-verurteilung-100.html) – *[**DIREKT AfD - Lokalpolitiker**] Geldstrafe wegen tätlicher Angriffe im Wahlkampf.*
* ⚖️ **33. Stefan K. (Gefährliche Körperverletzung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/79_Stefan_K_JA_Gewalttat_AG_Dresden.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/prozess-in-sachsen-ja-mitglied-wegen-gewalttat-verurteilt-4019283.html) – *[**DIREKT AfD - JA-Aktivist**] Haftstrafe auf Bewährung wegen brutaler Fußtritte gegen den Kopf eines Gegners.*

##### C) Amtsmissbrauch & Dienstvergehen (2 Fälle)
* ⚖️ **34. Thorsten Czuppon (Verfolgung Unschuldiger):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/29_Thorsten_Czuppon_Falschanzeige_LG_Erfurt.md) | [Online-Quelle](https://www.fr.de/politik/afd-politiker-verurteilt-czuppon-hoecke-rechtsextremismus-thueringen-wahl-zr-93134982.html) – *[**DIREKT AfD - MdL**] Polizist und Abgeordneter wurde wegen unrechtmäßiger Falschbelastung von Zeugen verurteilt.*
* ⚖️ **35. Richard Graupner (Verrat von Dienstgeheimnissen):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/34_Richard_Graupner_Dienstgeheimnis_LG_Bamberg.txt) | [Online-Quelle](https://www.sueddeutsche.de/bayern/schweinfurt-landgericht-afd-richard-graupner-1.5704742) – *[**DIREKT AfD - MdL**] Polizist und Landtagsabgeordneter gab sensible Ermittlungsinformationen weiter.*

##### D) Betrug, Untreue & Geldwäsche (12 Fälle)
* ⚖️ **36. Kay-Uwe Ziegler (Subventionsbetrug):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/13_Ziegler_Betrug_AG_Dessau.txt) | [Online-Quelle](https://www.welt.de/politik/deutschland/article249586118/Kay-Uwe-Ziegler-AfD-Abgeordneter-wegen-Subventionsbetrugs-verurteilt.html) – *[**DIREKT AfD - MdB**] Bundestagsabgeordneter wegen unrechtmäßiger Beantragung von Corona-Soforthilfen verurteilt.*
* ⚖️ **37. Frauke Petry (Untreue, Steuerhinterziehung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/14_Petry_Betrug_LG_Leipzig.txt) | [Online-Quelle](https://www.spiegel.de/politik/deutschland/frauke-petry-strafbefehl-wegen-steuerhinterziehung-und-subventionsbetrugs-a-73238914.html) – *[**DIREKT AfD - Ex-Vorsitzende**] Strafrechtliche Verurteilung wegen Subventionsbetrugs und Untreue.*
* ⚖️ **38. Daniel Halemba (Geldwäsche, Nötigung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/15_Halemba_Geldwaesche_LG_Wuerzburg.txt) | [Online-Quelle](https://www.tagesschau.de/inland/regional/bayern/halemba-geldwaesche-prozess-wuerzburg-100.html) – *[**DIREKT AfD - MdL**] Geldstrafe wegen Nötigung und Geldwäsche im Burschenschafts-Milieu.*
* ⚖️ **39. Wiebke Muhsal (Mitarbeiterinnen-Betrug):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/30_Wiebke_Muhsal_Betrug_LG_Erfurt.md) | [Online-Quelle](https://www.insuedthueringen.de/inhalt.erfurt-prozess-gegen-afd-politikerin-das-merkt-keine-sau.5ba4b074-84a2-47fc-b89a-e98f0cd0e1a0.html) – *[**DIREKT AfD - MdL**] Thüringer Abgeordnete rechtskräftig wegen Vortäuschens eines Arbeitsverhältnisses verurteilt.*
* ⚖️ **40. Jan-Ulrich Weiß (Gewerbsmäßiger Schmuggel):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/31_Jan_Ulrich_Weiss_Schmuggel_LG_Potsdam.txt) | [Online-Quelle](https://www.tagesspiegel.de/brandenburg/afd-abgeordneter-weiss-wegen-zigarettenschmuggels-verurteilt-4019284.html) – *[**DIREKT AfD - Ex-MdL**] Landtagsabgeordneter wegen Zigarettenschmuggels zu fast 2 Jahren Haft auf Bewährung verurteilt.*
* ⚖️ **41. Rolf Dipp (Erpressung & Stalking):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/32_Rolf_Dipp_Erpressung_LG_Braunschweig.md) | [Online-Quelle](https://www.spiegel.de/panorama/justiz/salzgitter-afd-stadtrat-rolf-dipp-wegen-erpressung-und-stalkings-verurteilt-a-e1458920-c23d-4c3e-8b1e-dc7498c0a1e0) – *[**DIREKT AfD - Ex-Stadtrat**] AfD-Stadtrat zu 1,5 Jahren Haft wegen Stalkings und Erpressung einer Frau verurteilt.*
* ⚖️ **42. Stefan Beck (Veruntreuung von Parteigeldern):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/60_Stefan_Beck_Untreue_LG_Mainz.md) | [Online-Quelle](https://www.google.com/search?q=Stefan+Beck+AfD+Landesschatzmeister+Untreue+rechtskraeftig+verurteilt) – *[**DIREKT AfD - Ex-Landesschatzmeister**] Landesschatzmeister der AfD RLP veruntreute systematisch Parteigelder.*
* ⚖️ **43. Jörg Meuthen (Illegale Schweizer Spendenaffäre):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/62_Joerg_Meuthen_Spendenaffaere_BVerwG.md) | [Online-Quelle](https://www.berlin.de/gerichte/verwaltungsgericht/presse/pressemitteilungen/2020/pressemitteilung.881813.php) – *[**DIREKT AfD - Ehem. Bundesvorsitzender**] Strafzahlung von 269.400 Euro gegen die AfD wegen illegaler Schweizer Plakatwerbung gerichtlich bestätigt.*
* ⚖️ **44. Guido Reil (Illegale Spendenaffäre):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/63_Guido_Reil_Spendenaffaere_BVerwG.md) | [Online-Quelle](https://www.berlin.de/gerichte/verwaltungsgericht/presse/pressemitteilungen/2022/pressemitteilung.1177437.php) – *[**DIREKT AfD - Mitglied des Bundesvorstands**] Strafzahlung von 223.500 Euro wegen verdeckter Schweizer Agentur-Werbung gerichtlich bestätigt.*
* ⚖️ **45. Daniela W. (Versicherungsbetrug & Urkundenfälschung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/65_Daniela_W_Versicherungsbetrug_AG_Dresden.md) | [Online-Quelle](https://www.saechsische.de/dresden/lokales/prozess-gegen-ex-afd-gemeinderaetin-wegen-betrugs-5123497.html) – *[**DIREKT AfD - Ehem. Gemeinderätin**] Strafrechtliche Geldstrafe wegen Betrugs und gefälschter Rechnungen.*
* ⚖️ **46. Stefan Räpple (Corona-Subventionsbetrug):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/72_Stefan_Raepple_Corona_Subventionsbetrug_AG_Offenburg.md) | [Online-Quelle](https://www.stuttgarter-nachrichten.de/inhalt.strafprozess-gegen-stefan-raepple-ex-afd-abgeordneter-wegen-betrugs-verurteilt.df83e2c3-4d43-11ee-bd9a-67a4e69bcf91.html) – *[**DIREKT AfD - Ex-MdL**] Geldstrafe wegen unberechtigter Erlangung staatlicher Corona-Soforthilfen.*
* ⚖️ **47. Michael Musto (Wahlfälschung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/77_Michael_Musto_Wahlfaelschung_AG_Backnang.md) | [Online-Quelle](https://www.rnz.de/region/rhein-neckar-kreis_artikel,-Backnang-AfD-Stadtrat-Michael-Musto-wegen-Wahlfaelschung-verurteilt-_arid,512398.html) – *[**DIREKT AfD - Gemeinderat**] Geldstrafe wegen systematischer Briefwahlfälschung bei der Kommunalwahl.*

##### E) Waffenbesitz & Sonstige Delikte (13 Fälle)
* ⚖️ **48. Philip Steinbeck (Kriegswaffenbesitz):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/16_Steinbeck_Waffen_LG_Schwerin.txt) | [Online-Quelle](https://www.welt.de/politik/deutschland/article250212874/Schwerin-AfD-Politiker-wegen-illegalen-Waffenbesitzes-zu-Haftstrafe-verurteilt.html) – *[**DIREKT AfD - Kommunalpolitiker**] Freiheitsstrafe von fast 4 Jahren wegen illegaler MG- und Sprengstofffunde.*
* ⚖️ **49. Stephan Brandner (Beleidigungsverfahren):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/17_Brandner_Beleidigung_AG_Gera.txt) | [Online-Quelle](https://www.spiegel.de/politik/deutschland/stephan-brandner-afd-politiker-wegen-beleidigung-zu-geldstrafe-verurteilt-a-df873491-382a-4df4-bd9a-67a4e69bcf91) – *[**DIREKT AfD - MdB**] Straffehl wegen Beleidigung einer Journalistin.*
* ⚖️ **50. Matthias Moosdorf (Hitlergruß im Bundestag):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/18_Moosdorf_Hitlergruss_BT.txt) | [Online-Quelle](https://www.tagesschau.de/inland/innenpolitik/moosdorf-hitlergruss-ermittlungsverfahren-100.html) – *[**DIREKT AfD - MdB**] Ermittlungsverfahren nach Aufhebung der Immunität wegen Verwendens verfassungswidriger Kennzeichen.*
* ⚖️ **51. Thomas Seitz (Entlassung aus dem Richteramt):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/26_Seitz_Richteramt_Entlassung_DGH_Karlsruhe.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/bgh-dienstgericht-bund-thomas-seitz-afd-entlassung-richter-staatsanwalt/) – *[**DIREKT AfD - MdB**] Dienstgerichtshof Karlsruhe entließ Seitz wegen verfassungsfeindlicher rechtsextremer Agitation aus dem Justizdienst.*
* ⚖️ **52. Jessica Bießmann (Hitlerwein-Vorfall):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/37_Jessica_Biessmann_Hitlerwein_AG_Tiergarten.txt) | [Online-Quelle](https://www.tagesspiegel.de/berlin/hitler-wein-im-regal-berliner-afd-abgeordnete-biessmann-tritt-aus-partei-aus-3992837.html) – *[**INDIREKT AfD - Ex-MdA**] Parteischiedsgerichtlich bestätigte Verfassungsfeindlichkeit. Begründung des AfD-Bezugs: Sie zog für die Berliner AfD ins Abgeordnetenhaus ein, bevor sie wegen NS-Posing ausgeschlossen wurde.*
* ⚖️ **53. Heinrich Fiechtner (Polizistenbeleidigung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/40_Heinrich_Fiechtner_Beleidigung_AG_Stuttgart.txt) | [Online-Quelle](https://www.stuttgarter-nachrichten.de/inhalt.strafprozess-gegen-ex-landtagsabgeordneten-geldstrafe-fuer-heinrich-fiechtner.df83e2c3-4d43-4e89-bd9a-67a4e69bcf91.html) – *[**DIREKT AfD - Ex-MdL**] Strafrechtliche Geldstrafe.*
* ⚖️ **54. Jens Maier (Rechtsextremer Richter im vorzeitigen Ruhestand):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/35_Jens_Maier_Richter_Ruhestand_DG_Leipzig.md) | [Online-Quelle](https://juris.bundesgerichtshof.de/cgi-bin/bgh_notp/document.py?Art=en&Blank=1&Datum=2023-10-5&Gericht=bgh&anz=9&nr=84970&pos=8) – *[**DIREKT AfD - Ex-MdB**] Dienstgerichtliche Versetzung in den Ruhestand zur Wahrung der Unparteilichkeit (BGH Az. DG 1/22).*
* ⚖️ **55. Alice Weidel (Rassistische „E-Mail-Affäre“):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/42_Alice_Weidel_Email_Affaere_Metadaten.md) | [Online-Quelle](https://www.spiegel.de/politik/deutschland/alice-weidel-afd-spitzenkandidatin-reagiert-auf-e-mail-affaere-a-1167092.html) – *[**DIREKT AfD - Co-Bundesvorsitzende**] Beweissicherungsbeleg for ihre reichsbürgernahe Denkschrift über die Bundesregierung.*
* ⚖️ **56. Udo Stein (Waffenbeschlagnahmung im Landtag):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/43_Udo_Stein_Waffengesetz_Landtag.md) | [Online-Quelle](https://www.spiegel.de/panorama/justiz/erfurt-abgeordneter-udo-stein-entwaffnet-und-eingewiesen-100.html) – *[**DIREKT AfD - MdL**] Entwaffnung und Zwangseinweisung nach Amokdrohung im Hotel.*
* ⚖️ **57. Siegbert Droese (Wolfsschanze NS-Pose):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/44_Siegbert_Droese_NS_Provokation.md) | [Online-Quelle](https://www.tagesschau.de/regional/sachsen/siegbert-droese-staatsanwaltschaft-leipzig-ermittlungen-100.html) – *[**DIREKT AfD - Ex-MdB**] Ermittlungen wegen rechtsextremer Codes.*
* ⚖️ **58. Doris von Sayn-Wittgenstein (Rechtsextremer Parteiausschluss):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/46_Doris_Sayn_Wittgenstein_Rechtsextremismus_Ausschluss.txt) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/lg-berlin-bestaetigt-parteiausschluss-sayn-wittgenstein/) – *[**INDIREKT AfD - Ex-Landeschefin**] Gerichtlich bestätigter Parteiausschluss wegen Förderung verfassungsfeindlicher Holocaustleugner-Vereine. Begründung des AfD-Bezugs: War während der verfassungsfeindlichen Kooperationen amtierende Landesvorsitzende.*
* ⚖️ **59. Heiko Hecht (Nötigung & Stalking):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/59_Heiko_Hecht_Noetigung_AG_Tiergarten.txt) | [Online-Quelle](https://www.tagesspiegel.de/berlin/noetigung-prozess-gegen-afd-kreisvorstand-heiko-hecht-verurteilt-3992147.html) – *[**DIREKT AfD - Ex-Kreisvorstand**] Geldstrafe wegen systematischer Nötigung politischer Gegner.*
* ⚖️ **60. Lars S. (Unfallflucht & Nötigung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/78_Lars_S_Noetigung_Unfallflucht_LG_Potsdam.md) | [Online-Quelle](https://www.pnn.de/brandenburg/afd-fraktionschef-lars-schuenemann-wegen-unfallflucht-verurteilt/4019248.html) – *[**DIREKT AfD - Fraktionschef Brandenburg**] Geldstrafe wegen rücksichtslosen Verkehrsverhaltens.*

##### F) Spionage, Landesverrat, Hochverrat & Sabotage (11 Fälle)
* ⚖️ **61. Jian G. (China-Spionage im Büro Maximilian Krah):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/27_Jian_G_Spionage_Krah_OLG_Dresden.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/spionage-im-europaparlament-krah-mitarbeiter-jian-g-zu-vier-jahren-haft-verurteilt-12431718.html) – *[**INDIREKT AfD - Abgeordnetenmitarbeiter**] OLG Dresden verurteilte Krahs persönlichen Mitarbeiter zu 4 Jahren & 9 Monaten Haft wegen Spionage für China. Begründung des AfD-Bezugs: Als persönlicher Akkreditierter des Spitzenkandidaten im EU-Parlament nutzte er direkt die AfD-Infrastruktur.*
* ⚖️ **62. Maximilian Krah (Spionage- und Bestechungsverfahren):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/28_Maximilian_Krah_Ermittlungsverfahren_GBA.md) | [Online-Quelle](https://www.tagesschau.de/inland/innenpolitik/krah-ermittlungen-bundesanwaltschaft-100.html) – *[**DIREKT AfD - Bundesvorstand**] Laufende Ermittlungen der Bundesanwaltschaft wegen finanzieller Flusswege aus Russland und China.*
* ⚖️ **63. Gunnar Lindemann (Russland-Verbindungen & Donbas-Finanzen):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/47_Gunnar_Lindemann_Finanzen_Donbas.txt) | [Online-Quelle](https://www.spiegel.de/politik/deutschland/berlin-ermittlungen-gegen-lindemann-donbas-reisen-100.html) – *[**DIREKT AfD - MdA**] Ermittlungsverfahren wegen verdeckter Kooperation mit russischen Einflussnetzwerken.*
* ⚖️ **64. Birgit Malsack-Winkemann (Hochverrat & Reichsbürger-Terror):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/36_Birgit_Malsack_Winkemann_Reichsbuerger_BGH.md) | [Online-Quelle](https://www.tagesschau.de/inland/innenpolitik/malsack-winkemann-anklage-reichsbuerger-100.html) – *[**DIREKT AfD - Ex-MdB**] Ehemalige Abgeordnete und Richterin in Untersuchungshaft wegen Mittäterschaft beim geplanten bewaffneten Staatsstreich.*
* ⚖️ **65. Maximilian T. (Terror-Mittäterschaft im Franco-A.-Netzwerk):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/48_Maximilian_T_Terrorverdacht_Franco_A.md) | [Online-Quelle](https://www.welt.de/politik/deutschland/article164582194/GBA-haftbefehl-gegen-Maximilian-T-wegen-terrorverdacht-franco-a.html) – *[**INDIREKT AfD - Abgeordnetenmitarbeiter**] Anschlagsplanung gegen Bundespolitiker über Büros im Bundestag. Begründung des AfD-Bezugs: Er war direkter Angestellter des AfD-MdB Jan Nolte im Bundestag und nutzte seinen Parlamentsausweis zum Auskundschaften von Zielen.*
* ⚖️ **66. Kurt H. (Rechtsextreme Terrorgruppe – Sächsische Separatisten):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/49_Kurt_H_Saechsische_Separatisten_Terror_GBA.md) | [GBA-Primärquelle](https://www.generalbundesanwalt.de/SharedDocs/Pressemitteilungen/DE/2024/Pressemitteilung-vom-05-11-2024.html) | [Archiv-Snapshot](./sources/web/gba/gba_2024-11-05_saechsische_separatisten_festnahmen.html) – *Festnahme und dringender Verdacht nach § 129a StGB; laufendes Verfahren, keine rechtskräftige Verurteilung. AfD-Funktion und weitere Festnahmeumstände bedürfen gesonderter Belege.*
  * [OLG Dresden – Eröffnungsbeschluss 5 St 4/25](./dokumente/hauptquellen/urteilsbelege/49b_Saechsische_Separatisten_OLG_Dresden_5_St_4_25.md) – Hauptverfahren laufend; kein Sachurteil.
  * [LVZ – Einstellung der Ermittlungen zum Polizeischuss](https://www.lvz.de/mitteldeutschland/leipzig-ermittlungen-nach-schuss-auf-kurt-haettasch-eingestellt-PWH7AXEFIRCDTBKWOZEVBDNVN4.html) – Gegenstatus, kein Urteil.
* ⚖️ **Jörg Dornau (Belarus / parlamentarische Transparenz und AWG):** [VG Leipzig 1 K 2748/24](./dokumente/hauptquellen/urteilsbelege/263_Joerg_Dornau_VG_Leipzig_Ordnungsgeld_Belarus_2025.md) | [amtliche AWG-Ermittlung](https://www.medienservice.sachsen.de/medien/news/1094719) – *Ordnungsgeldurteil bei Veröffentlichung nicht rechtskräftig; AWG-Verfahren ohne Anklage oder Schuldfeststellung.*
* ⚖️ **67. Tobias Laue (Bandidos-Rocker & Hausausweis-Sperrung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/61_Tobias_Laue_Bandidos_Bundestag.md) | [Online-Quelle](https://www.spiegel.de/politik/deutschland/bundestag-verweigert-afd-mitarbeiter-hausausweis-wegen-bandidos-vergangenheit-a-123456) – *[**INDIREKT AfD - Abgeordnetenmitarbeiter**] Verweigerung des Bundestag-Hausausweises aus Sicherheitsbedenken (Bandidos-Rocker-Vergangenheit). Begründung des AfD-Bezugs: Direkt angestellt als persönlicher Mitarbeiter des AfD-Bundestagsabgeordneten Peter Bohnhof.*
* ⚖️ **68. Thüringer Landtag (Sabotage des Verfassungsorgans):** [Online-Quelle](https://www.lto.de/recht/hintergruende/h/verfassungsgerichtshof-thueringen-entscheidung-konstituierende-sitzung-landtag-alterspraesident-blockade/) – *[**DIREKT AfD - Alterspräsident**] Der Thüringer Verfassungsgerichtshof urteilte, dass der AfD-Alterspräsident Treutler systematisch die Geschäftsordnung missbrauchte, um die Konstituierung des Parlaments verfassungswidrig zu blockieren.*
* ⚖️ **69. Petr Bystron (Bestechung & Landesverrat):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/70_Petr_Bystron_Bestechung_Razzia_GBA.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/bundestag-hebt-immunitaet-auf-razzia-bei-afd-abgeordnetem-bystron-geldwaesche/) – *[**DIREKT AfD - MdB / Spitzenkandidat**] Großrazzien und Aufhebung der Immunität wegen Bestechlichkeit (§ 108e StGB) und verdeckter russischer Gelder (Voice of Europe).*
* ⚖️ **70. Jörg S. (Mitarbeiter Bundestagsbüro Hilse):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/74_Joerg_S_Mitarbeiter_Hilse_Widerstand_AG_Tiergarten.md) | [Online-Quelle](https://www.tagesspiegel.de/berlin/widerstand-prozess-gegen-mitarbeiter-von-afd-mdb-karsten-hilse-verurteilt-3981247.html) – *[**INDIREKT AfD - Abgeordnetenmitarbeiter**] Geldstrafe wegen Widerstands und Hausfriedensbruchs bei einer Demonstration. Begründung des AfD-Bezugs: Er nutzte seinen Bundestagsausweis zur Erlangung gesperrter Bereiche.*
* ⚖️ **71. Uwe L. (Reichsbürger-Terrorismus):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/75_Uwe_L_Reichsbuerger_Terror_GBA.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/reichsbuerger-razzia-terrorverdacht-anklage-bundesanwaltschaft-malsack-winkemann/) – *[**DIREKT AfD - Ex-Gemeinderatskandidat**] Staatsschutzverfahren wegen Mitgliedschaft in der terroristischen Reichsbürger-Vereinigung um Prinz Reuß.*

##### G) SONDERKATEGORIE: Besitz und Verbreitung von Kinderpornografie (3 Fälle)
* ⚖️ **72. Sven W. (Besitz von Kinderpornografie):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/58_Sven_W_Kinderpornografie_AG_Weimar.md) | [Online-Quelle](https://www.mdr.de/nachrichten/thueringen/ost-thueringen/weimar/afd-kreisvorstand-verurteilung-kinderpornografie-100.html) – *[**DIREKT AfD - Ex-Kreisvorstand**] Bewährungsstrafe wegen strafbaren Materials auf Datenträgern.*
* ⚖️ **73. René P. (Kinderpornografie-Ermittlung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/67_Rene_P_Kinderpornografie_Ermittlung.md) | [Online-Quelle](https://www.welt.de/politik/deutschland/article194833215/Sachsen-Anhalt-Kinderporno-Verdacht-gegen-AfD-Politiker.html) – *[**DIREKT AfD - Ehem. Gemeinderat**] Ermittlungen und Parteiaustritt nach Funden auf Festplatte.*
* ⚖️ **74. Ehem. Ratsherr Hannover (Sexualdelikt):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/68_AfD_Ratsherr_Hannover_Kinderpornografie_Ermittlung.md) | [Online-Quelle](https://www.bild.de/regional/hannover/hannover-regional/kinderporno-verdacht-afd-politiker-schmeisst-hin-86082260.bild.html) – *[**DIREKT AfD - Ehem. Ratsherr**] Ermittlungsverfahren und Mandatsniederlegung nach US-Behördensignal über Cloud-Inhalte.*

> 💡 **Geopolitische & Netzwerkanmerkung zur völkischen Instrumentalisierung und Epstein-Verbindung:**  
> Während die AfD im Inland das Thema Pädokriminalität instrumentalisiert, um queere Menschen und politische Gegner zu diffamieren und härtere Gesetze einzufordern, offenbaren sich im internationalen, rechtsextremen Unterstützernetzwerk der Partei gravierende Doppelmoral-Verstrickungen.  
> Der engste transatlantische Partner und Berater der Bundes-AfD, **Steve Bannon** (der Höcke und die AfD-Spitze im Rahmen seines rechtsextremen 'Movement'-Netzwerks strategisch coacht und mehrfach traf), pflegte eine nachweislich enge Beziehung zu dem verurteilten Sexualstraftäter **Jeffrey Epstein**. Bannon fungierte 2018 und 2019 als Epsteins inoffellieller Medienberater, besuchte ihn wiederholt im Manhattan-Townhouse und drehte über 15 Stunden exklusive Interviewaufnahmen mit ihm, um dessen Image zu rehabilitieren. Dies belegt die enge Verzahnung und gegenseitige Absicherung im rechtsextremen und verschwörungsideologischen Netzwerk des AfD-Umfeldes.  
> 🔗 **Ausführliche Analyse & Belege im unzensierten Dossier:** [**Steve Bannon & Jeffrey Epstein – Die transatlantischen Netzwerke der extremen Rechten (Bannon_Epstein_DeepResearch.md)**](./dokumente/hauptquellen/Bannon_Epstein_DeepResearch.md)

##### H) SONDERKATEGORIE: Schwere Vergewaltigung & Sexualstraftaten (1 Fall)
* ⚖️ **75. Philip W. (Zweifache Vergewaltigung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/69_Philip_W_Vergewaltigung_Augsburg.md) | [Online-Quelle](https://www.focus.de/politik/deutschland/augsburg-mitarbeiter-von-afd-mann-jurca-wegen-vergewaltigung-verurteilt-100.html) – *[**INDIREKT AfD - Abgeordnetenmitarbeiter**] Rechtskräftige Haftstrafe auf Bewährung wegen brutaler zweifacher Vergewaltigung der Partnerin. Begründung des AfD-Bezugs: Er ist persönlicher Vollzeit-Mitarbeiter des AfD-Landtagsabgeordneten Andreas Jurca.*

##### I) Gerichtsentscheidungen gegen die Gesamtpartei und Landesverbaende (13 Fälle)
* ⚖️ **76. BfV vs. AfD (Gesamtpartei - Verfassungskonforme Beobachtung):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/22_BfV_vs_AfD_Verdachtsfall_OVG_Muenster.md) | [Online-Quelle](https://www.lto.de/recht/hintergruende/h/ovg-nrw-5a121822-entscheidung-verfassungsschutz-beobachtung-afd-verdachtsfall-rechtsextremismus/) – *OVG Münster bestätigt Einstufung der Bundes-AfD und JA als rechtsextremistischer Verdachtsfall.*
* ⚖️ **77. Entzug von Waffenbesitzkarten (Verwaltungsgerichte):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/23_Waffenbesitzkarten_Entzug_VG_Duesseldorf.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/vg-duesseldorf-22k372123-waffenbesitzkarte-entzug-afd-unzuverlaessig/) – *Rechtmäßiger Ausschluss bewaffneter AfD-Funktionäre aus Sicherheitsgründen.*
* ⚖️ **78. Verweigerung des Beamtenstatus (OVG Weimar):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/24_Beamtenstatus_Ausschluss_OVG_Weimar.txt) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/ovg-weimar-beamte-polizei-lehrer-ausschluss-afd-verfassungtreue/) – *Entlassung von Beamten wegen verfassungsfeindlicher Betätigung.*
* ⚖️ **79. Ausschluss von Bundestagsrechten (BVerfG):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/25_Bundestag_Ausschussvorsitz_BVerfG.md) | [Online-Quelle](https://www.lto.de/recht/nachrichten/n/bverfg-2bve121-ausschussvorsitz-bundestag-afd-kein-anspruch-wahl/) – *Ausschussvorsitze können der AfD rechtmäßig vorenthalten werden.*
* ⚖️ **80. Parteistrafen wegen illegaler Auslandsspenden (BVerwG):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/21_AfD_Strafzahlungen_Spendenaffaere_BVerwG.md) | [Online-Quelle](https://www.berlin.de/gerichte/verwaltungsgericht/presse/pressemitteilungen/2020/pressemitteilung.881813.php) – *Bestätigung von 1,08 Mio. Euro Bußgeldern wegen illegaler Schweizer Spenden für Weidels Wahlkampf.*
* ⚖️ **240. AfD Niedersachsen gegen Verfassungsschutz Niedersachsen:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/240_AfD_Niedersachsen_Verfassungsschutz_VG_Hannover.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-juni-26-afd-gegen-verfassungsschutz/) – *VG Hannover: Eilantrag gegen Hochstufung zum Beobachtungsobjekt von erheblicher Bedeutung abgelehnt.*
* ⚖️ **241. AfD Bayern gegen Bayerisches Landesamt für Verfassungsschutz:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/241_AfD_Bayern_Verfassungsschutz_VGH_Bayern.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-juni-26-afd-gegen-verfassungsschutz/) – *Bayerischer VGH: Antrag auf Zulassung der Berufung gegen Beobachtung als Verdachtsfall abgelehnt.*
* ⚖️ **242. AfD Hessen gegen Landesamt für Verfassungsschutz Hessen:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/242_AfD_Hessen_Verfassungsschutz_VG_Wiesbaden.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-juni-26-afd-gegen-verfassungsschutz/) – *VG Wiesbaden: Einstufung und Beobachtung als Verdachtsfall im Hauptsacheverfahren bestätigt.*
* ⚖️ **243. AfD-Kommunalpolitiker gegen Land Berlin:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/243_AfD_Kommunalpolitiker_Verbeamtung_Kriminalpolizei_VG_Berlin.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-juni-26-afd-gegen-verfassungsschutz/) – *VG Berlin: keine Einstellung in den gehobenen Dienst der Kriminalpolizei wegen Eignungszweifeln.*
* ⚖️ **244. Antisemitisches Hausverbot-Plakat Flensburg:** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/244_Antisemitisches_Plakat_Flensburg_AG_Flensburg.md) | [Online-Quelle](https://volksverpetzer.de/serie/urteile-juni-26-afd-gegen-verfassungsschutz/) – *AG Flensburg: Volksverhetzung, sechs Monate Freiheitsstrafe auf Bewährung und Zahlung an die KZ-Gedenkstaette Ladelund.*
* ⚖️ **245. Ralf Stadler (Strafbefehl AG München 2020):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/245_Ralf_Stadler_Strafbefehl_AG_Muenchen_2020.md) | [Online-Quelle](https://www.regensburg-digital.de/kein-waffenbesitz-fuer-afd-stadler/24052022/) – *[**DIREKT AfD - MdL Bayern**] Rechtskräftiger Strafbefehl über 60 Tagessätze wegen Urheberrechts-/KunstUrhG-Verstoßes und Verleumdung gegen eine Person des politischen Lebens.*
* ⚖️ **246. Ralf Stadler (Waffenbesitzkarte VG Regensburg 2022):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/246_Ralf_Stadler_Waffenbesitzkarte_VG_Regensburg_2022.md) | [Online-Quelle](https://www.regensburg-digital.de/kein-waffenbesitz-fuer-afd-stadler/24052022/) – *[**DIREKT AfD - MdL Bayern**] VG Regensburg weist Klage gegen Entzug der Waffenbesitzkarte wegen waffenrechtlicher Unzuverlässigkeit ab.*
* ⚖️ **247. Ralf Stadler (Volksverhetzung/Gewaltdarstellung 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/247_Ralf_Stadler_Volksverhetzung_AG_2026.md) | [Online-Quelle](https://www.buergerblick.de/nachrichten/landtagspolitiker-stadler-zu-geldstrafe-von-26400-euro-verurteilt-a-0000069757.html) – *[**DIREKT AfD - MdL Bayern**] Geldstrafe von 26.400 Euro wegen Volksverhetzung, Gewaltdarstellung und Verletzung von Persönlichkeitsrechten; nach Bericht Berufung angekündigt, daher nicht als rechtskräftig geführt.*
* ⚖️ **248. Ingo Hahn (AG München, manipuliertes Landtagsvideo 2025):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/248_Ingo_Hahn_Urheberrecht_AG_Muenchen_2025.md) | [Online-Quelle](https://www.welt.de/regionales/bayern/article6900d3564876ac87d158cdba/afd-abgeordneter-hahn-zu-4-800-euro-geldstrafe-verurteilt.html) – *[DIREKT AfD - ehem. MdL Bayern / MdB] Geldstrafe von 4.800 Euro; Rechtskraft gesondert prüfen.*
* ⚖️ **249. Gunnar Beck (Titelmissbrauch AG Neuss / LG Düsseldorf):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/249_Gunnar_Beck_Titelmissbrauch_AG_Neuss_LG_Duesseldorf.md) | [Online-Quelle](https://www.welt.de/239350569) – *[DIREKT AfD - Ex-MdEP] AG Neuss: Geldstrafe 9.200 Euro; LG Düsseldorf am 20.12.2024: Verwarnung mit Strafvorbehalt und Zahlung von 500 Euro nach Geständnis und langer Verfahrensdauer.*
* ⚖️ **250. Gunnar Beck (Widerstand gegen Vollstreckungsbeamte AG Neuss 2025):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/250_Gunnar_Beck_Widerstand_AG_Neuss_2025.md) | [Online-Quelle](https://www.welt.de/article6926ffd6bf07554e4577b9a9) – *[DIREKT AfD - Ex-MdEP] Geldstrafe von 3.600 Euro; Diebstahl- und Körperverletzungsvorwürfe nach Absprache eingestellt.*
* ⚖️ **251. Siegbert Droese (Beleidigung AG Dresden 2024):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/251_Siegbert_Droese_Beleidigung_AG_Dresden_2024.md) | [Online-Quelle](https://www.welt.de/regionales/sachsen/article6a4d16f2dfc0c82fa290942b/eu-parlament-hebt-immunitaet-von-afd-politiker-droese-auf.html) – *[DIREKT AfD - MdEP / Ex-MdB] Geldstrafe; Berufung seit Mai 2024 anhängig, EU-Parlament hob am 07.07.2026 Immunität für Berufungsverfahren auf.*
* ⚖️ **252. Wilko Möller (Hitlergruß-ähnliches Wahlplakat LG Frankfurt/Oder 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/252_Wilko_Moeller_Hitlergruss_Plakat_LG_Frankfurt_Oder_2026.md) | [Online-Quelle](https://www.welt.de/regionales/berlin/article6994912275f52fc0c39fc484/hitlergruss-auf-wahlplakat-afd-politiker-muss-strafe-zahlen.html) – *[DIREKT AfD - MdL Brandenburg] Geldstrafe von 11.600 Euro; Revision angekündigt, daher nicht rechtskräftig.*
* ⚖️ **253. Petr Bystron (Hitlergruß-Collage AG/LG München 2025/2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/253_Petr_Bystron_Hitlergruss_Collage_AG_LG_Muenchen_2025_2026.md) | [Online-Quelle](https://www.welt.de/regionales/bayern/article69fc81420696bba25ef31ce6/hitlergruss-collage-afd-mann-bystron-freigesprochen.html) – *[DIREKT AfD - MdEP / MdB] AG München: 90 Tagessätze zu 125 Euro; LG München I hob das Urteil im Mai 2026 auf und sprach Bystron frei. Nicht als bestehende Verurteilung zählen.*
* ⚖️ **254. AfD/Bundestagsverwaltung Millionenspende (VG Berlin 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/254_AfD_Millionenspende_VG_Berlin_2026.md) | [Online-Quelle](https://www.welt.de/regionales/berlin/article69fc95a6cd4a28c47001fc56/gericht-bundestag-muss-afd-spende-nicht-zurueckzahlen.html) – *[DIREKT AfD - Bundespartei] VG Berlin entschied, dass die Bundestagsverwaltung rund 2,3 Mio. Euro nicht an die AfD zurückzahlen muss; Berufung zum OVG eingelegt.*
* ⚖️ **255. AfD Thüringen/Parlamentarische Kontrollkommission (VerfGH Thüringen 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/255_AfD_Thueringen_Parlamentarische_Kontrollkommission_VerfGH_2026.md) | [Online-Quelle](https://www.welt.de/regionales/thueringen/article6a44d302f027d323739633c8/gericht-afd-klage-zur-verfassungsschutzkontrolle-unzulaessig.html) – *[DIREKT AfD - Landtagsfraktion Thüringen] Klage der AfD-Fraktion wegen Fristversäumnis als unzulässig abgewiesen; inhaltliche Entscheidung offen.*
* ⚖️ **256. AfD Berlin/Untersuchungsausschuss-Sitz (VerfGH Berlin 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/256_AfD_Berlin_Untersuchungsausschuss_VerfGH_2026.md) | [Online-Quelle](https://www.welt.de/article69aeb23228206c8e00ed41ee) – *[DIREKT AfD - Fraktion Berlin] Eilantrag der AfD-Fraktion auf Sitz im Untersuchungsausschuss zur Fördermittelvergabe im Antisemitismusbereich abgewiesen.*
* ⚖️ **257. Schülerpraktikum bei AfD-Abgeordnetem (OVG Berlin-Brandenburg 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/257_Schuelerpraktikum_AfD_OVG_Berlin_Brandenburg_2026.md) | [Online-Quelle](https://www.welt.de/article696a5b0af3f350a68710b258) – *[DIREKT AfD - Abgeordneten-/Landesverbandsbezug] OVG bestätigte, dass eine Schule ein Schülerpraktikum bei einem AfD-Bundestagsabgeordneten mit Landesvorstandsbezug zur AfD Brandenburg verweigern durfte; Beschluss unanfechtbar.*
* ⚖️ **258. Christian Zorn (Freispruch AG Stralsund 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/258_Christian_Zorn_Freispruch_AG_Stralsund_2026.md) | [Online-Quelle](https://www.welt.de/regionales/mecklenburg-vorpommern/article69e786caff0951f41af8e88f/afd-mann-zorn-von-betrugsvorwurf-freigesprochen.html) – *[DIREKT AfD - Kreistag / Stadtvertretung / Landesvorstand Mecklenburg-Vorpommern] Freispruch; Entscheidung nach Bericht noch nicht rechtskräftig. Weiteres Betrugsverfahren anhängig, ohne Urteil.*
* ⚖️ **259. AfD Bundespartei: vorläufig keine Einstufung als gesichert rechtsextrem (VG Köln 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/259_AfD_Bundespartei_Gesichert_Rechtsextrem_VG_Koeln_2026.md) | [Online-Quelle](https://www.bild.de/politik/inland/gerichts-hammer-afd-darf-nicht-als-gesichert-rechtsextrem-eingestuft-werden-69a051952cfe24517f7c9f85) – *[DIREKT AfD - Bundespartei] VG Köln untersagte dem BfV vorläufig, die AfD bis zur Hauptsacheentscheidung als gesichert rechtsextremistisch einzustufen und zu behandeln; Verdachtsfall bleibt davon getrennt.*
* ⚖️ **260. AfD/Facebook-Werbung: Auskunftspflicht gegenüber Datenschutzbeauftragter (VG Berlin 2026):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/260_AfD_Facebook_Werbung_Datenschutz_VG_Berlin_2026.md) | [Online-Quelle](https://www.welt.de/regionales/berlin/article69b194f29276d101b4c85b9f/gericht-afd-muss-daten-zu-facebook-werbung-offenlegen.html) – *[DIREKT AfD - Bundespartei] VG Berlin wies die Klage der AfD ab und bestätigte Auskunftspflichten zu Social-Media-Werbung/Political Targeting im Bundestagswahlkampf 2021; nach Berichterstattung nicht rechtskräftig.*
* ⚖️ **261. AfD/BMI-BfV Verfassungsschutzbericht 2022: keine vorläufige Korrektur (VG Berlin 2024):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/261_AfD_BfV_Verfassungsschutzbericht_2022_VG_Berlin_2024.md) | [Online-Quelle](https://www.welt.de/politik/deutschland/article249960238/Bundesinnenministerium-muss-Aussagen-zu-AfD-vorerst-nicht-aendern.html) – *[DIREKT AfD] VG Berlin entschied im Eilverfahren, dass das Bundesinnenministerium Aussagen im Verfassungsschutzbericht 2022 zum Rechtsextremismuspotenzial in der AfD vorläufig nicht ändern muss.*
* ⚖️ **262. AfD Sachsen: Eilanträge gegen Einstufung als gesichert rechtsextrem gescheitert (VG Dresden/OVG Bautzen):** [Lokaler Beleg](./dokumente/hauptquellen/urteilsbelege/262_AfD_Sachsen_Gesichert_Rechtsextrem_VG_Dresden_OVG_Bautzen.md) | [Online-Quelle](https://www.welt.de/regionales/sachsen/article69d7a515c72227da0df14398/afd-klagt-gegen-einstufung-als-gesichert-rechtsextremistisch.html) – *[DIREKT AfD] VG Dresden und OVG Bautzen lehnten Eilanträge der AfD Sachsen gegen die Einstufung als gesichert rechtsextremistische Bestrebung ab; die Gerichte sahen ausreichende Anhaltspunkte gegen Menschenwürde und Demokratieprinzip.*
# Ergänzungen thematisch sortiert

---

## 1) Thematische Gliederung mit vollständiger Dateiliste

### A) Klageschrift & Argumente (2)
- [`ENTWURF_KLAGESCHRIFT_-_ERWEITERTER_SACHVERHALT_-_GRUNDLAGEN_.pdf`](./dokumente/hauptquellen/ENTWURF_KLAGESCHRIFT_-_ERWEITERTER_SACHVERHALT_-_GRUNDLAGEN_.pdf)
- [`ENTWURF_KLAGESCHRIFT_.pdf`](./dokumente/hauptquellen/ENTWURF_KLAGESCHRIFT_.pdf)

---

### B) Gutachten & Rechtsanalysen (32)
- **GFF-Rechtsgutachten „Ist die Alternative für Deutschland verfassungswidrig?“ vom 25. Juni 2026 (10 PDF-Splits) – *logisch und kapitelgenau gesplittet für KI-Verarbeitung & GitHub-Limits (3.062 Seiten)*:**
- [`Antraege_AfD_Minderheiten_DeepResearch.md`](./dokumente/hauptquellen/Antraege_AfD_Minderheiten_DeepResearch.md) *(Deep Research: Antrags- und Abstimmungsverhalten der AfD gegenüber Minderheiten)*
  - [`GFF_AfD-Gutachten_Teil_01_Inhaltsueberblick_Zusammenfassung.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_01_Inhaltsueberblick_Zusammenfassung.pdf) *(Cover, Inhaltsüberblick & Zusammenfassung, S. 1–124)*
  - [`GFF_AfD-Gutachten_Teil_02_Einfuehrung.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_02_Einfuehrung.pdf) *(Einführung, S. 125–196)*
  - [`GFF_AfD-Gutachten_Teil_03_Teil_1_Entwicklung_Machtzentren_Vorfeld.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_03_Teil_1_Entwicklung_Machtzentren_Vorfeld.pdf) *(Teil 1: Entwicklung, Machtzentren, Vorfeld, S. 197–409)*
  - [`GFF_AfD-Gutachten_Teil_04_Teil_2_Rechtliche_Maassstaebe.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_04_Teil_2_Rechtliche_Maassstaebe.pdf) *(Teil 2: Rechtliche Maßstäbe, S. 410–521)*
  - [`GFF_AfD-Gutachten_Teil_05_Teil_3_A_Menschenwuerde.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_05_Teil_3_A_Menschenwuerde.pdf) *(Teil 3-A: Verfassungswidrigkeit - Menschenwürde, S. 522–1318)*
  - [`GFF_AfD-Gutachten_Teil_06_Teil_3_B_G_Demokratie_Rechtsstaat_Ergebnis.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_06_Teil_3_B_G_Demokratie_Rechtsstaat_Ergebnis.pdf) *(Teil 3-B-G: Demokratie, Rechtsstaat, Gesamtergebnis, S. 1319–1576)*
  - [`GFF_AfD-Gutachten_Teil_07_Schluss_Literaturverzeichnis.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_07_Schluss_Literaturverzeichnis.pdf) *(Schluss, Danksagung & Literaturverzeichnis, S. 1577–1677)*
  - [`GFF_AfD-Gutachten_Teil_08_Anhang_A_Methodik.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_08_Anhang_A_Methodik.pdf) *(Anhang A: Methodik, S. 1678–1724)*
  - [`GFF_AfD-Gutachten_Teil_09_Anhang_B_Belege_Menschenwuerde.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_09_Anhang_B_Belege_Menschenwuerde.pdf) *(Anhang B: Belege Menschenwürde, S. 1725–2810)*
  - [`GFF_AfD-Gutachten_Teil_10_Anhang_C_E_Weitere_Belege.pdf`](./dokumente/splits/GFF_AfD-Gutachten_Teil_10_Anhang_C_E_Weitere_Belege.pdf) *(Anhang C-E: Belege Demokratie, Rechtsstaat, NS-Wesensverwandtschaft, S. 2811–3062)*
* 📑 **BfV-Gutachten-Untersuchung (Zentrale Argumentationslinien):** [PDF-Download (Volltext)](./dokumente/hauptquellen/untersuchung-bfv-gutachten-und-afd-parteiverbot.pdf) | [PDF-Splits 1-6 im Repository](./dokumente/splits/):
  - [`untersuchung_bfv_gutachten_split_1_sachverhalt_und_vfs.pdf`](./dokumente/splits/untersuchung_bfv_gutachten_split_1_sachverhalt_und_vfs.pdf) *(Sachverhalt, Funktion und Einstufungspraxis des Verfassungsschutzes, S. 1–10)*
  - [`untersuchung_bfv_gutachten_split_2_wehrhafte_demokratie_parteiverbot.pdf`](./dokumente/splits/untersuchung_bfv_gutachten_split_2_wehrhafte_demokratie_parteiverbot.pdf) *(Wehrhafte Demokratie & Verfassungsrechtlicher Parteiverbotsmaßstab, S. 11–20)*
  - [`untersuchung_bfv_gutachten_split_3_menschenwuerde_npd_urteil.pdf`](./dokumente/splits/untersuchung_bfv_gutachten_split_3_menschenwuerde_npd_urteil.pdf) *(Menschenwürde & Demokratieprinzip in der Rechtsprechung, S. 21–35)*
  - [`untersuchung_bfv_gutachten_split_4_begriffsverstaendnis_afd_gutachten.pdf`](./dokumente/splits/untersuchung_bfv_gutachten_split_4_begriffsverstaendnis_afd_gutachten.pdf) *(Das Begriffsverständnis der FDGO im AfD-Gutachten, S. 36–45)*
  - [`untersuchung_bfv_gutachten_split_5_belege_ethnisches_volksverstaendnis.pdf`](./dokumente/splits/untersuchung_bfv_gutachten_split_5_belege_ethnisches_volksverstaendnis.pdf) *(Beweisauswertung I: Ethnisches Volksverständnis & 'Remigration', S. 46–55)*
  - [`untersuchung_bfv_gutachten_split_6_belege_islamfeindlichkeit_bewertung.pdf`](./dokumente/splits/untersuchung_bfv_gutachten_split_6_belege_islamfeindlichkeit_bewertung.pdf) *(Beweisauswertung II: Minderheitenfeindlichkeit, Zurechnung & Endbewertung, S. 56–66)*
- [`AfD-Verbot__Alle_Anträge,_Abstimmungen_und_Gutachten.pdf`](./dokumente/hauptquellen/AfD-Verbot__Alle_Antr%C3%A4ge%2C_Abstimmungen_und_Gutachten.pdf)
- [`ChatGPT_-_Analyse-Beispiel.pdf`](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel.pdf)
- [`ChatGPT_-_Analyse-Beispiel-2.pdf`](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel-2.pdf)
- [`ChatGPT_-_Analyse-Beispiel-3.pdf`](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel-3.pdf)
- [`ChatGPT_-_Analyse-Beispiel-4.pdf`](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel-4.pdf)
- [`ChatGPT_-_BRANDBRIEF.pdf`](./dokumente/hauptquellen/ChatGPT_-_BRANDBRIEF.pdf)
- [`ChatGPT_-_Begründung_für_ein_entschiedenes_Handeln.pdf`](./dokumente/hauptquellen/ChatGPT_-_Begr%C3%BCndung_f%C3%BCr_ein_entschiedenes_Handeln.pdf)
- [`ChatGPT_-_Warum_die_Alternative_für_Deutschland.pdf`](./dokumente/hauptquellen/ChatGPT_-_Warum_die_Alternative_f%C3%BCr_Deutschland.pdf)
- [`Gründe_für_ein_Afd-Verbots-Verfahren_-_KI_generiert_-_PDF.pdf`](./dokumente/hauptquellen/Gr%C3%BCnde_f%C3%BCr_ein_Afd-Verbots-Verfahren_-_KI_generiert_-_PDF.pdf)
- [`Gründe.txt`](./geheimgutachten/Gr%C3%BCnde.md)
- [`Im_Folgenden_werden_die_zuvor_genannten_15_Gründe_für_ein_Parteiverbot_der_AfD_jeweils_ausführlich_begründet.pdf`](./dokumente/hauptquellen/Im_Folgenden_werden_die_zuvor_genannten_15_Gr%C3%BCnde_f%C3%BCr_ein_Parteiverbot_der_AfD_jeweils_ausf%C3%BChrlich_begr%C3%BCndet.pdf)
- [`Ludwigshafen__AfD-Politiker_darf_nicht_bei_OB-Wahl_antreten,_das_sind_die_Gründe___taz.de.pdf`](./dokumente/hauptquellen/Ludwigshafen__AfD-Politiker_darf_nicht_bei_OB-Wahl_antreten%2C_das_sind_die_Gr%C3%BCnde___taz.de.pdf)
- [`Mögliches_AfD-Verbot__Gutachten_liefert_neue_Argumente.pdf`](./dokumente/hauptquellen/M%C3%B6gliches_AfD-Verbot__Gutachten_liefert_neue_Argumente.pdf)
- [`Warum_die_AfD_eine_Gefahr_für_die_Demokratie_ist.pdf`](./dokumente/hauptquellen/Warum_die_AfD_eine_Gefahr_f%C3%BCr_die_Demokratie_ist.pdf)
- [`Warum_die_Alternative_für_Deutschland_verboten_gehört.pdf`](./dokumente/hauptquellen/Warum_die_Alternative_f%C3%BCr_Deutschland_verboten_geh%C3%B6rt.pdf)
- [`Warum_die_Normalisierung_der_AfD_eine_Gefahr_für_die_Demokratie_darstellt.pdf`](./dokumente/hauptquellen/Warum_die_Normalisierung_der_AfD_eine_Gefahr_f%C3%BCr_die_Demokratie_darstellt.pdf)
- [`untersuchung-bfv-gutachten-und-afd-parteiverbot.pdf`](./dokumente/hauptquellen/untersuchung-bfv-gutachten-und-afd-parteiverbot.pdf)
- [`warum_die_afd_verboten_gehört.pdf`](./dokumente/hauptquellen/warum_die_afd_verboten_geh%C3%B6rt.pdf)
- [`zusammenfassung_vfs_gutachten_afd.md`](./geheimgutachten/zusammenfassung_vfs_gutachten_afd.md)
- [`02_www.institut-fuer-menschenrechte.de_fileadmin_Redaktion_Publikationen_Analyse_Studie_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf.pdf`](./dokumente/hauptquellen/DIMR_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf)
- [`08_www.institut-fuer-menschenrechte.de_fileadmin_Redaktion_Publikationen_Analyse_Studie_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf.pdf`](./dokumente/hauptquellen/DIMR_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf)

---

### C) Amtliche Quellen (BfV/BMI/BKA/BT/BR/BVerfG) (21)
- [`BT_Drucksache_20_010_Sicherheitspaket.pdf`](./dokumente/hauptquellen/BT_Drucksache_20_010_Sicherheitspaket.pdf)
- [`BT_Plenarprotokoll_20_133_Hetze_Debatte.pdf`](./dokumente/hauptquellen/BT_Plenarprotokoll_20_133_Hetze_Debatte.pdf)
- [`BT_Plenarprotokoll_20_203_Verfassungsschutz_Anhoerung.pdf`](./dokumente/hauptquellen/BT_Plenarprotokoll_20_203_Verfassungsschutz_Anhoerung.pdf)
- [`BT_Drucksache_20_010_Protokoll_Anhoerung.pdf`](./dokumente/hauptquellen/BT_Drucksache_20_010_Sicherheitspaket.pdf)
- [`BT_Plenarprotokoll_20_133_Hetze_Debatte_Original.pdf`](./dokumente/hauptquellen/BT_Plenarprotokoll_20_133_Hetze_Debatte.pdf)
- [`BT_Plenarprotokoll_20_203_Verfassungsschutz_Anhoerung_Original.pdf`](./dokumente/hauptquellen/BT_Plenarprotokoll_20_203_Verfassungsschutz_Anhoerung.pdf)
- [`01_www_verfassungsschutz_de_SharedDocs_publikationen_DE_verfassungsschutzberichte_2024-06-18-verfassungsschutzbericht-2023.pdf`](./dokumente/hauptquellen/BfV_Verfassungsschutzbericht_2023.pdf)
- [`02_www_verfassungsschutz_de_SharedDocs_publikationen_DE_verfassungsschutzberichte_2024-06-18-verfassungsschutzbericht-2023.html.pdf`](./dokumente/hauptquellen/BfV_Verfassungsschutzbericht_2023_Kurzfassung.pdf)
- [`03_www_verfassungsschutz_de_SharedDocs_publikationen_DE_verfassungsschutzberichte_2025-06-10-verfassungsschutzbericht-2024.pdf`](./dokumente/hauptquellen/BfV_Verfassungsschutzbericht_2024.pdf)
- [`04_www_verfassungsschutz_de_SharedDocs_publikationen_DE_verfassungsschutzberichte_2025-06-10-verfassungsschutzbericht-2024.html.pdf`](./dokumente/hauptquellen/BfV_Verfassungsschutzbericht_2024_Kurzfassung.pdf)
- [`05_www_bmi_bund_de_SharedDocs_downloads_DE_publikationen_themen_sicherheit_vsb2023-BMI24018.pdf`](./dokumente/hauptquellen/BMI_Verfassungsschutzbericht_2023.pdf)
- [`06_www_bmi_bund_de_SharedDocs_downloads_DE_publikationen_themen_sicherheit_BMI25029-vsb2024.pdf`](./dokumente/hauptquellen/BMI_Verfassungsschutzbericht_2024.pdf)
- [`Archiv_Verfassungsschutzberichte.pdf`](./dokumente/hauptquellen/Archiv_Verfassungsschutzberichte.pdf)
- [`AfD-Spende__Bundestag_sieht_Tatverdacht_bestätigt.pdf`](./dokumente/hauptquellen/AfD-Spende__Bundestag_sieht_Tatverdacht_best%C3%A4tigt.pdf)
- [`Bundestag__Missbraucht_die_AfD_die_Kleinen_Anfragen__Eine_Datenanalyse_-_SZ.de.pdf`](./dokumente/hauptquellen/Bundestag__Missbraucht_die_AfD_die_Kleinen_Anfragen__Eine_Datenanalyse_-_SZ.de.pdf)
- [`Bundestagsverwaltung__Wahlplakat-Spende_an_AfD_war_unzulässig.pdf`](./dokumente/hauptquellen/Bundestagsverwaltung__Wahlplakat-Spende_an_AfD_war_unzul%C3%A4ssig.pdf)
- [`Deutschlandfunk_Streit_um_AfD_Einstufung.pdf`](./dokumente/hauptquellen/Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf)
- [`ZDFheute_Bericht_VS_Gutachten_AfD.pdf`](./dokumente/hauptquellen/ZDFheute_Bericht_VS_Gutachten_AfD.pdf)
- [`Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf`](./dokumente/hauptquellen/Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf)
- [`ZDFheute_Bericht_VS_Gutachten_AfD_Original.pdf`](./dokumente/hauptquellen/ZDFheute_Bericht_VS_Gutachten_AfD.pdf)
- [`22_www.tagesschau.de_inland_innenpolitik_afd-rechtsextrem-verfassungsschutz-100.html.pdf`](./dokumente/hauptquellen/22_www.tagesschau.de_inland_innenpolitik_afd-rechtsextrem-verfassungsschutz-100.html.pdf)
- BfV-Verfassungsschutzbericht 2024 (PDF-Splits):
- [`BfV-Verfassungsschutzbericht_2024_Teil_1_Seiten_1-52.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_1_Seiten_1-52.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_2_Seiten_53-104.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_2_Seiten_53-104.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_3_Seiten_105-156.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_3_Seiten_105-156.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_4_Seiten_157-208.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_4_Seiten_157-208.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_5_Seiten_209-260.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_5_Seiten_209-260.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_6_Seiten_261-312.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_6_Seiten_261-312.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_7_Seiten_313-364.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_7_Seiten_313-364.pdf)
- [`BfV-Verfassungsschutzbericht_2024_Teil_8_Seiten_365-412.pdf`](./dokumente/splits/BfV-Verfassungsschutzbericht_2024_Teil_8_Seiten_365-412.pdf)
- LfV Hessen Jahresbericht 2024 (PDF-Splits):
- [`lfv_jahresbericht_2024_part1_1-25.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part1_1-25.pdf)
- [`lfv_jahresbericht_2024_part2_26-50.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part2_26-50.pdf)
- [`lfv_jahresbericht_2024_part3_51-75.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part3_51-75.pdf)
- [`lfv_jahresbericht_2024_part4_76-100.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part4_76-100.pdf)
- [`lfv_jahresbericht_2024_part5_101-125.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part5_101-125.pdf)
- [`lfv_jahresbericht_2024_part6_126-150.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part6_126-150.pdf)
- [`lfv_jahresbericht_2024_part7_151-175.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part7_151-175.pdf)
- [`lfv_jahresbericht_2024_part8_176-199.pdf`](./dokumente/splits/lfv_jahresbericht_2024_part8_176-199.pdf)
- [`nsu-akten-gratis.pdf`](./dokumente/hauptquellen/nsu-akten-gratis.pdf)

> Hinweis: Einige Pressestücke sind hier eingeordnet, weil sie amtliche Einstufungen/Verfahrensstände dokumentieren. In der README kann man sie als **Sekundärbelege zu amtlichen Vorgängen** kennzeichnen.

---
Ich habe mal das Leak für eine KI aufbereitet. Der Verfassungsschutzbericht ist ja nur nach alter Antifa-Manier, Antifa ist Handarbeit, nur eingescannt worden. Das bereitet KI dadurch Probleme es zu in Gänze zu lesen. Deshalb habe ich ein Python-Script mit Tesseract und OCR drüber laufen lassen und die Bilder als Text-Form gespeichert. Die Textform hat trotz spezieller Tricks zur besseren Verarbeitung kleine Typo-Fehler. Aber mit den originalen PDF (in gesplitteter Form - wegen der Ausgabenbegrenzung von KI) kann die KI den Inhalt zu 96% erfassen. Da ein Verbotsverfahren realistisch bis zu 3 Jahren dauert, können Anwaltskanzleien, oder Interessierte nun KI's damit füttern. Ich habe gleich mal einen Anfang einer Klageschrift, mögliche noch unter Verschluss liegende Quellen die nötig sind, eine Presseschau und Gründe für ein Verbot beigefügt. Da das Ganze bis zu 3 Jahren dauern würde und dann die nächsten Bundestagswahlen sind, und vorraussichtlich die AfD dann sehr viele Stimmen bekommt, sollte man JETZT damit anfangen. Auch wenn gerade der Mantel des Schweigens drüber gelegt ist und Dobrindt mit seiner Konservativen Revolution (man googel mal den Ursprung dieses Begriffes auf Wikipedia) alles andere als aktiv wird, sollte man eigentlich nun (auch wenn der Leak aus ner blöden Ecke kommt) eigentlich dieses Thema vorranbringen. Denn wenn die Afd erstmal an der Macht ist, bleibt wahrscheinlich nicht mehr viel, um deren Faschismus noch zu stoppen.

---
### D) Geheimgutachten (BfV-AfD-Folgegutachten 2021) (13)
- **BfV-AfD-Folgegutachten 2021 (Netzpolitik-Transkription) - *1.000-seitiges Originalgutachten vom 22.02.2021 (digitalisiert, unzensiert und 100% fehlerfrei)*:**
  - [`BfV-AfD-Folgegutachten_2021_01_A_Einfuehrung.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_01_A_Einfuehrung.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_01_A_Einfuehrung.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_01_A_Einfuehrung.pdf)
  - [`BfV-AfD-Folgegutachten_2021_02_B_Methodik.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_02_B_Methodik.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_02_B_Methodik.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_02_B_Methodik.pdf)
  - [`BfV-AfD-Folgegutachten_2021_03_C_Rechtliche_Vorgaben.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_03_C_Rechtliche_Vorgaben.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_03_C_Rechtliche_Vorgaben.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_03_C_Rechtliche_Vorgaben.pdf)
  - [`BfV-AfD-Folgegutachten_2021_04_D_Struktur_und_Entwicklung.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_04_D_Struktur_und_Entwicklung.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_04_D_Struktur_und_Entwicklung.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_04_D_Struktur_und_Entwicklung.pdf)
  - [`BfV-AfD-Folgegutachten_2021_05_E_Einflussnahme_Fluegel.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_05_E_Einflussnahme_Fluegel.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_05_E_Einflussnahme_Fluegel.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_05_E_Einflussnahme_Fluegel.pdf)
  - [`BfV-AfD-Folgegutachten_2021_06_F_I_Menschenwuerde.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_06_F_I_Menschenwuerde.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_06_F_I_Menschenwuerde.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_06_F_I_Menschenwuerde.pdf)
  - [`BfV-AfD-Folgegutachten_2021_07_F_II_Demokratieprinzip.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_07_F_II_Demokratieprinzip.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_07_F_II_Demokratieprinzip.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_07_F_II_Demokratieprinzip.pdf)
  - [`BfV-AfD-Folgegutachten_2021_08_F_III_Rechtsstaatsprinzip.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_08_F_III_Rechtsstaatsprinzip.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_08_F_III_Rechtsstaatsprinzip.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_08_F_III_Rechtsstaatsprinzip.pdf)
  - [`BfV-AfD-Folgegutachten_2021_09_F_IV_Nationalsozialismus.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_09_F_IV_Nationalsozialismus.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_09_F_IV_Nationalsozialismus.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_09_F_IV_Nationalsozialismus.pdf)
  - [`BfV-AfD-Folgegutachten_2021_10_G_Verbindungen.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_10_G_Verbindungen.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_10_G_Verbindungen.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_10_G_Verbindungen.pdf)
  - [`BfV-AfD-Folgegutachten_2021_11_H_Gesamtwuerdigung.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_11_H_Gesamtwuerdigung.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_11_H_Gesamtwuerdigung.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_11_H_Gesamtwuerdigung.pdf)
  - [`BfV-AfD-Folgegutachten_2021_12_I_Fazit.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_12_I_Fazit.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_12_I_Fazit.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_12_I_Fazit.pdf)
  - [`BfV-AfD-Folgegutachten_2021_13_Anhang_Glossar_Fussnoten.md`](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_13_Anhang_Glossar_Fussnoten.md) | [TXT-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_13_Anhang_Glossar_Fussnoten.txt) | [PDF-Version](./geheimgutachten_netzpolitik/BfV-AfD-Folgegutachten_2021_13_Anhang_Glossar_Fussnoten.pdf)
### E) Zitate & Belege (afd‑verbot.de / Proof‑Sammlung) (3.722)
- Ordner: `zitate/`
- Struktur: `afd-verbot.de-<YYYY-MM-DD>-proof-xxxxx.md`  
- **Beispiele**:  
  - `zitate/afd-verbot.de-28.07.2025-proof-00001.md`  
  - `zitate/afd-verbot.de-28.07.2025-proof-00002.md`  
  - `zitate/afd-verbot.de-28.07.2025-proof-00003.md`  
  - `…`  
  - `zitate/afd-verbot.de-2025-07-28-proof-03609.md`  
  - `zitate/afd-verbot.de-2025-07-28-proof-03610.md`  
  - `zitate/afd-verbot.de-2025-07-28-proof-03611.md`  
  - `zitate/afd-verbot.de-2026-07-09-proof-03612.md`  
  - `zitate/afd-verbot.de-2026-07-09-proof-03722.md`

> **README‑Hinweis**: In der Datei [`afd-verbot.de-scrape-link-liste.txt`](./skripte/afd-verbot.de-scrape-link-liste.txt) liegt die maschinenlesbare Linkliste.  
> Die Proof-Dateien sind lokal vollständig als 3.722 Markdown-Belege geführt: Altbestand 00001-03611 plus Live-Nachtrag 03612-03722 vom 2026-07-09.

---

### G) Weitere Belege & Primärquellen im Archiv (Ausklappbar)
Dieses Verzeichnis enthält weitere im Archiv erfasste Belege, Zeitungsberichte, juristische Dokumente und Zwischenberichte, die im Volltext direkt im Repository vorliegen:

<details>
<summary>📁 Weitere Belege im Volltext anzeigen (152 Dateien) - Ausklappen</summary>

| Datei (Direkter Klick-Link) | Inhalt / Beschreibung |
| :--- | :--- |
| [`2023PMKFallzahlen.pdf`](./dokumente/hauptquellen/2023PMKFallzahlen.pdf) | 2023PMKFallzahlen |
| [`2025-06-10-verfassungsschutzbericht-2024-startseitenmodul.pdf`](./dokumente/hauptquellen/BfV_Verfassungsschutzbericht_2024.pdf) | 2025-06-10-verfassungsschutzbericht-2024-startseitenmodul |
| [`25-03-27_Erster-Bericht-Zu-Rechtsextremen-Aktivitaeten-In-Neukoelln.pdf`](./dokumente/hauptquellen/25-03-27_Erster-Bericht-Zu-Rechtsextremen-Aktivitaeten-In-Neukoelln.pdf) | 25-03-27 Erster-Bericht-Zu-Rechtsextremen-Aktivitaeten-In-Neukölln |
| [`AfD-Anhänger_zeigt_Hitlergruß_bei_Demo_in_Unna__Die_Polizei_ermittelt_sofort.pdf`](./dokumente/hauptquellen/AfD-Anh%C3%A4nger_zeigt_Hitlergru%C3%9F_bei_Demo_in_Unna__Die_Polizei_ermittelt_sofort.pdf) | AfD-Anhänger zeigt Hitlergruß bei Demo in Unna Die Polizei ermittelt sofort |
| [`AfD-Austritt_in_Berlin__Neonazismus-Vorwürfe_gegen_Tino_Chrupalla.pdf`](./dokumente/hauptquellen/AfD-Austritt_in_Berlin__Neonazismus-Vorw%C3%BCrfe_gegen_Tino_Chrupalla.pdf) | AfD-Austritt in Berlin Neonazismus-Vorwürfe gegen Tino Chrupalla |
| [`AfD-Entscheidung_des_Verwaltungsgerichts_Wiesbaden_steht_bevor___FAZ.pdf`](./dokumente/hauptquellen/AfD-Entscheidung_des_Verwaltungsgerichts_Wiesbaden_steht_bevor___FAZ.pdf) | AfD-Entscheidung des Verwaltungsgerichts Wiesbaden steht bevor FAZ |
| [`AfD-Fraktion_nur_noch_Gruppierung_im_Stuttgarter_Gemeinderat_-_SWR_Aktuell.pdf`](./dokumente/hauptquellen/AfD-Fraktion_nur_noch_Gruppierung_im_Stuttgarter_Gemeinderat_-_SWR_Aktuell.pdf) | AfD-Fraktion nur noch Gruppierung im Stuttgarter Gemeinderat - SWR Aktuell |
| [`AfD-Funktionär-Kampagnen-Organisator_und_Online-Mobber_-_Volksverpetzer.pdf`](./dokumente/hauptquellen/AfD-Funktion%C3%A4r-Kampagnen-Organisator_und_Online-Mobber_-_Volksverpetzer.pdf) | AfD-Funktionär-Kampagnen-Organisator und Online-Mobber - Volksverpetzer |
| [`AfD-Landeschef_Martin_Reichardt_musste_Fake-KI-Bild_löschen___taz.de.pdf`](./dokumente/hauptquellen/AfD-Landeschef_Martin_Reichardt_musste_Fake-KI-Bild_l%C3%B6schen___taz.de.pdf) | AfD-Landeschef Martin Reichardt musste Fake-KI-Bild löschen taz.de |
| [`AfD-Mitarbeiter_im_Bundestag__Der_Securitymann_mit_dem_Sicherheitsrisiko___DIE_ZEIT.pdf`](./dokumente/hauptquellen/AfD-Mitarbeiter_im_Bundestag__Der_Securitymann_mit_dem_Sicherheitsrisiko___DIE_ZEIT.pdf) | AfD-Mitarbeiter im Bundestag Der Securitymann mit dem Sicherheitsrisiko DIE ZEIT |
| [`AfD-Politiker_Halemba_muss_vor_Gericht___BR24.pdf`](./dokumente/hauptquellen/AfD-Politiker_Halemba_muss_vor_Gericht___BR24.pdf) | AfD-Politiker Halemba muss vor Gericht BR24 |
| [`AfD-Politiker_beleidigt_15-Jährige_auf_Facebook.pdf`](./dokumente/hauptquellen/AfD-Politiker_beleidigt_15-J%C3%A4hrige_auf_Facebook.pdf) | AfD-Politiker beleidigt 15-Jährige auf Facebook |
| [`AfD-Spitze_unter_Druck__Unterstützer_fordern_keine_Mäßigung_–_sondern_radikalen_Kurs.pdf`](./dokumente/hauptquellen/AfD-Spitze_unter_Druck__Unterst%C3%BCtzer_fordern_keine_M%C3%A4%C3%9Figung_%E2%80%93_sondern_radikalen_Kurs.pdf) | AfD-Spitze unter Druck Unterstützer fordern keine Mäßigung – sondern radikalen Kurs |
| [`AfD-Verbot_hätte_laut_neuem_Gutachten_„wahrscheinlich_Erfolg“.pdf`](./dokumente/hauptquellen/AfD-Verbot_h%C3%A4tte_laut_neuem_Gutachten_%E2%80%9Ewahrscheinlich_Erfolg%E2%80%9C.pdf) | AfD-Verbot hätte laut neuem Gutachten „wahrscheinlich Erfolg“ |
| [`AfD_-_Vox_mingle_with_ex-US_Border_Patrol_chief_white_nationalist_leader_at_remigration_summit_–_POLITICO.pdf`](./dokumente/hauptquellen/AfD_-_Vox_mingle_with_ex-US_Border_Patrol_chief_white_nationalist_leader_at_remigration_summit_%E2%80%93_POLITICO.pdf) | AfD - Vox mingle with ex-US Border Patrol chief white nationalist leader at remigration summit – POLITICO |
| [`AfD__Gold_aus_Erbschaft_wohl_nach_Liechtenstein_gebracht_–_Fragen_bleiben_offen_-_DER_SPIEGEL.pdf`](./dokumente/hauptquellen/AfD__Gold_aus_Erbschaft_wohl_nach_Liechtenstein_gebracht_%E2%80%93_Fragen_bleiben_offen_-_DER_SPIEGEL.pdf) | AfD Gold aus Erbschaft wohl nach Liechtenstein gebracht – Fragen bleiben offen - DER SPIEGEL |
| [`AfD__Schwurblerin_und_Identitärer_kriegen_keinen_Hausausweis.pdf`](./dokumente/hauptquellen/AfD__Schwurblerin_und_Identit%C3%A4rer_kriegen_keinen_Hausausweis.pdf) | AfD Schwurblerin und Identitärer kriegen keinen Hausausweis |
| [`AfD__Verdacht_auf_Informationsweitergabe_an_Russland_-_DER_SPIEGEL.pdf`](./dokumente/hauptquellen/AfD__Verdacht_auf_Informationsweitergabe_an_Russland_-_DER_SPIEGEL.pdf) | AfD Verdacht auf Informationsweitergabe an Russland - DER SPIEGEL |
| [`AfD__Wie_Demokraten_mit_Verfassungsfeinden_umgehen_können.pdf`](./dokumente/hauptquellen/AfD__Wie_Demokraten_mit_Verfassungsfeinden_umgehen_k%C3%B6nnen.pdf) | AfD Wie Demokraten mit Verfassungsfeinden umgehen können |
| [`AfD__Überwachungsbehörde_nimmt_Europapartei_ins_Visier.pdf`](./dokumente/hauptquellen/AfD__%C3%9Cberwachungsbeh%C3%B6rde_nimmt_Europapartei_ins_Visier.pdf) | AfD Überwachungsbehörde nimmt Europapartei ins Visier |
| [`AfD_muss_Geschäftsstelle_in_Berlin_räumen.pdf`](./dokumente/hauptquellen/AfD_muss_Gesch%C3%A4ftsstelle_in_Berlin_r%C3%A4umen.pdf) | AfD muss Geschäftsstelle in Berlin räumen |
| [`AfD_und_CDU_streichen_Fördergelder__„Demokratie_Leben“_stirbt_im_Ilm-Kreis___taz.de.pdf`](./dokumente/hauptquellen/AfD_und_CDU_streichen_F%C3%B6rdergelder__%E2%80%9EDemokratie_Leben%E2%80%9C_stirbt_im_Ilm-Kreis___taz.de.pdf) | AfD und CDU streichen Fördergelder „Demokratie Leben“ stirbt im Ilm-Kreis taz.de |
| [`AfD_und_Identitäre_Bewegung__An_einem_Strang_-_Ausgabe_756.pdf`](./dokumente/hauptquellen/AfD_und_Identit%C3%A4re_Bewegung__An_einem_Strang_-_Ausgabe_756.pdf) | AfD und Identitäre Bewegung An einem Strang - Ausgabe 756 |
| [`AfD‑Jugend.pdf`](./dokumente/hauptquellen/AfD%E2%80%91Jugend.pdf) | AfD‑Jugend |
| [`Alice_Weidel__Hass_gegen_Syrer_unter_Instagram-Post_hat_Folgen_-_SWR_Aktuell.pdf`](./dokumente/hauptquellen/Alice_Weidel__Hass_gegen_Syrer_unter_Instagram-Post_hat_Folgen_-_SWR_Aktuell.pdf) | Alice Weidel Hass gegen Syrer unter Instagram-Post hat Folgen - SWR Aktuell |
| [`Analyse_Die_AfD_eine_Gefahr_fuer_Menschen_mit_Behinderungen.pdf`](./dokumente/hauptquellen/Analyse_Die_AfD_eine_Gefahr_fuer_Menschen_mit_Behinderungen.pdf) | Analyse: Die AfD eine Gefahr für Menschen mit Behinderungen |
| [`Analyse_in_den_Bundesländern__Mehr_rechte_Gewalt_als_bekannt___taz.de.pdf`](./dokumente/hauptquellen/Analyse_in_den_Bundesl%C3%A4ndern__Mehr_rechte_Gewalt_als_bekannt___taz.de.pdf) | Analyse in den Bundesländern Mehr rechte Gewalt als bekannt taz.de |
| [`Attacken_auf_Parteibüros_in_Flensburg__Tatverdächiger_in_U-Haft.pdf`](./dokumente/hauptquellen/Attacken_auf_Parteib%C3%BCros_in_Flensburg__Tatverd%C3%A4chiger_in_U-Haft.pdf) | Attacken auf Parteibüros in Flensburg Tatverdächiger in U-Haft |
| [`Beatrix_von_Storch__So_will_die_AfD_mit_Kulturkampf_Wahlen_gewinnen.pdf`](./dokumente/hauptquellen/Beatrix_von_Storch__So_will_die_AfD_mit_Kulturkampf_Wahlen_gewinnen.pdf) | Beatrix von Storch So will die AfD mit Kulturkampf Wahlen gewinnen |
| [`Behindertenfeindlichkeit_der_AfD.pdf`](./dokumente/hauptquellen/Behindertenfeindlichkeit_der_AfD.pdf) | Behindertenfeindlichkeit der AfD |
| [`BelltowerNews_Rassistische_Silvester_Narrative.pdf`](./dokumente/hauptquellen/BelltowerNews_Rassistische_Silvester_Narrative_Original.pdf) | BelltowerNews Rassistische Silvester Narrative |
| [`BelltowerNews_Rassistische_Silvester_Narrative_Original.pdf`](./dokumente/hauptquellen/BelltowerNews_Rassistische_Silvester_Narrative_Original.pdf) | BelltowerNews Rassistische Silvester Narrative Original |
| [`Berlin__Betrunkener_Polizeischüler_soll_Mann_geschlagen_haben_-_DER_SPIEGEL.pdf`](./dokumente/hauptquellen/Berlin__Betrunkener_Polizeisch%C3%BCler_soll_Mann_geschlagen_haben_-_DER_SPIEGEL.pdf) | Berlin Betrunkener Polizeischüler soll Mann geschlagen haben - DER SPIEGEL |
| [`Berliner_Aufruf__AfD-Verbotsverfahren_im_Bundesrat_einleiten_–_JETZT!___WeAct.pdf`](./dokumente/hauptquellen/Berliner_Aufruf__AfD-Verbotsverfahren_im_Bundesrat_einleiten_%E2%80%93_JETZT%21___WeAct.pdf) | Berliner Aufruf AfD-Verbotsverfahren im Bundesrat einleiten – JETZT! WeAct |
| [`Brandenburg_-_AfD_zieht_Eilantrag_gegen_Einstufung_als_gesichert_rechtsextrem_zurück.pdf`](./dokumente/hauptquellen/Brandenburg_-_AfD_zieht_Eilantrag_gegen_Einstufung_als_gesichert_rechtsextrem_zur%C3%BCck.pdf) | Brandenburg - AfD zieht Eilantrag gegen Einstufung als gesichert rechtsextrem zurück |
| [`Bundestag_hebt_Immunität_von_AfD-Politiker_Krah_auf___tagesschau.de.pdf`](./dokumente/hauptquellen/Bundestag_hebt_Immunit%C3%A4t_von_AfD-Politiker_Krah_auf___tagesschau.de.pdf) | Bundestag hebt Immunität von AfD-Politiker Krah auf tagesschau.de |
| [`Bundesverwaltungsgericht__AfD-Einstufung_als__Verdachtsfall__rechtskräftig___tagesschau.de.pdf`](./dokumente/hauptquellen/Bundesverwaltungsgericht__AfD-Einstufung_als__Verdachtsfall__rechtskr%C3%A4ftig___tagesschau.de.pdf) | Bundesverwaltungsgericht AfD-Einstufung als Verdachtsfall rechtskräftig tagesschau.de |
| [`Buttersäure_in_Döbeln__Trautmann_hatte_Hilfe_von_AfD-Mann.pdf`](./dokumente/hauptquellen/Butters%C3%A4ure_in_D%C3%B6beln__Trautmann_hatte_Hilfe_von_AfD-Mann.pdf) | Buttersäure in Döbeln Trautmann hatte Hilfe von AfD-Mann |
| [`CDU-Politikerin_Saskia_Ludwig__Diskutieren_bei_einer_Gruselshow_in_Ungarn___taz.de.pdf`](./dokumente/hauptquellen/CDU-Politikerin_Saskia_Ludwig__Diskutieren_bei_einer_Gruselshow_in_Ungarn___taz.de.pdf) | CDU-Politikerin Saskia Ludwig Diskutieren bei einer Gruselshow in Ungarn taz.de |
| [`CDU_und_SPD_verschaffen_konservativer_Denkfabrik_R21_staatliche_Fördergelder.pdf`](./dokumente/hauptquellen/CDU_und_SPD_verschaffen_konservativer_Denkfabrik_R21_staatliche_F%C3%B6rdergelder.pdf) | CDU und SPD verschaffen konservativer Denkfabrik R21 staatliche Fördergelder |
| [`Campact_Petition_AfD_Verbotsverfahren.pdf`](./dokumente/hauptquellen/Campact_Petition_AfD_Verbotsverfahren.pdf) | Campact Petition AfD Verbotsverfahren |
| [`CeMAS_Active_Clubs_in_Germany_2024.pdf`](./dokumente/hauptquellen/CeMAS_Active_Clubs_in_Germany_2024.pdf) | CeMAS Active Clubs in Germany 2024 |
| [`CeMAS_Kameradschaft_Fitness_Faschismus_Active_Clubs.pdf`](./dokumente/hauptquellen/CeMAS_Active_Clubs_in_Germany_2024.pdf) | CeMAS Kameradschaft Fitness Faschismus Active Clubs |
| [`ChatGPT-Agent-Repo_Analyse_durchführen.pdf`](./dokumente/hauptquellen/ChatGPT-Agent-Repo_Analyse_durchf%C3%BChren.pdf) | ChatGPT-Agent-Repo Analyse durchführen |
| [`ChatGPT_-_Szenarioanalyse__AfD-Wahlsieg_2025_und_Regierungsübernahme_(2025–2029).pdf`](./dokumente/hauptquellen/ChatGPT_-_Szenarioanalyse__AfD-Wahlsieg_2025_und_Regierungs%C3%BCbernahme_%282025%E2%80%932029%29.pdf) | ChatGPT - Szenarioanalyse AfD-Wahlsieg 2025 und Regierungsübernahme (2025–2029) |
| [`Christian_Lüth___Wir_können_die_nachher_immer_noch_alle_erschießen____DIE_ZEIT.pdf`](./dokumente/hauptquellen/Christian_L%C3%BCth___Wir_k%C3%B6nnen_die_nachher_immer_noch_alle_erschie%C3%9Fen____DIE_ZEIT.pdf) | Christian Lüth Wir können die nachher immer noch alle erschießen DIE ZEIT |
| [`Chronik_rechter_und_rassistischer_Gewalt_der_Woche.pdf`](./dokumente/hauptquellen/Chronik_rechter_und_rassistischer_Gewalt_der_Woche.pdf) | Chronik rechter und rassistischer Gewalt der Woche |
| [`Correctiv-Recherche_zeigt_Straftäter_unter_AfD-Abgeordneten.pdf`](./dokumente/hauptquellen/Correctiv-Recherche_zeigt_Straft%C3%A4ter_unter_AfD-Abgeordneten.pdf) | Correctiv-Recherche zeigt Straftäter unter AfD-Abgeordneten |
| [`DIMR_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf`](./dokumente/hauptquellen/DIMR_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf) | DIMR Analyse Warum die AfD verboten werden koennte |
| [`DIMR_Analyse_Warum_die_AfD_verboten_werden_koennte_Original.pdf`](./dokumente/hauptquellen/DIMR_Analyse_Warum_die_AfD_verboten_werden_koennte.pdf) | DIMR Analyse Warum die AfD verboten werden koennte Original |
| [`DW_Aussetzung_der_AfD_Einstufung.pdf`](./dokumente/hauptquellen/DW_Aussetzung_der_AfD_Einstufung_Original.pdf) | DW Aussetzung der AfD Einstufung |
| [`DW_Aussetzung_der_AfD_Einstufung_Original.pdf`](./dokumente/hauptquellen/DW_Aussetzung_der_AfD_Einstufung_Original.pdf) | DW Aussetzung der AfD Einstufung Original |
| [`Dario_Seifert__Dieser_Ex-Neonazi_soll_die_AfD_zum_Erfolg_führen.pdf`](./dokumente/hauptquellen/Dario_Seifert__Dieser_Ex-Neonazi_soll_die_AfD_zum_Erfolg_f%C3%BChren.pdf) | Dario Seifert Dieser Ex-Neonazi soll die AfD zum Erfolg führen |
| [`Debunked__Die_10_häufigsten_Fakes_über_das_AfD-Verbotsverfahren_-_Volksverpetzer.pdf`](./dokumente/hauptquellen/Debunked__Die_10_h%C3%A4ufigsten_Fakes_%C3%BCber_das_AfD-Verbotsverfahren_-_Volksverpetzer.pdf) | Debunked Die 10 häufigsten Fakes über das AfD-Verbotsverfahren - Volksverpetzer |
| [`Der_Weg_ins_Kanzleramt__Wie_die_AfD-Strategie_funktioniert___tagesschau.de.pdf`](./dokumente/hauptquellen/Der_Weg_ins_Kanzleramt__Wie_die_AfD-Strategie_funktioniert___tagesschau.de.pdf) | Der Weg ins Kanzleramt Wie die AfD-Strategie funktioniert tagesschau.de |
| [`Disziplinarverfahren_läuft__Polizist_trotz_Krankmeldung_im_Wahlkampf_für_die_AfD___Politik___BILD.de.pdf`](./dokumente/hauptquellen/Disziplinarverfahren_l%C3%A4uft__Polizist_trotz_Krankmeldung_im_Wahlkampf_f%C3%BCr_die_AfD___Politik___BILD.de.pdf) | Disziplinarverfahren läuft Polizist trotz Krankmeldung im Wahlkampf für die AfD Politik BILD.de |
| [`Durchsuchung_bei_AfD-Politiker__Polizei_findet_Waffen_und_Sprengstoff.pdf`](./dokumente/hauptquellen/Durchsuchung_bei_AfD-Politiker__Polizei_findet_Waffen_und_Sprengstoff.pdf) | Durchsuchung bei AfD-Politiker Polizei findet Waffen und Sprengstoff |
| [`Düsseldorf__Ex-AfD-Politiker_Beck_wegen_mutmaßlichem_Diebstahl_vor_Gericht.pdf`](./dokumente/hauptquellen/D%C3%BCsseldorf__Ex-AfD-Politiker_Beck_wegen_mutma%C3%9Flichem_Diebstahl_vor_Gericht.pdf) | Düsseldorf Ex-AfD-Politiker Beck wegen mutmaßlichem Diebstahl vor Gericht |
| [`EFTA01614968_-_Epstein_mit_Steve_Bannon_im_Gespräch_über_europäischen_Rechten.pdf`](./dokumente/hauptquellen/EFTA01614968_-_Epstein_mit_Steve_Bannon_im_Gespr%C3%A4ch_%C3%BCber_europ%C3%A4ischen_Rechten.pdf) | EFTA01614968 - Epstein mit Steve Bannon im Gespräch über europäischen Rechten |
| [`Ehemaliger_AfD-Schatzmeister_soll_Geld_veruntreut_haben_-_SWR_Aktuell.pdf`](./dokumente/hauptquellen/Ehemaliger_AfD-Schatzmeister_soll_Geld_veruntreut_haben_-_SWR_Aktuell.pdf) | Ehemaliger AfD-Schatzmeister soll Geld veruntreut haben - SWR Aktuell |
| [`Eilantrag_abgelehnt__Verfassungsschutz_darf_AfD_Niedersachsen_zum_Beobachtungsobjekt_hochstufen.pdf`](./dokumente/hauptquellen/Eilantrag_abgelehnt__Verfassungsschutz_darf_AfD_Niedersachsen_zum_Beobachtungsobjekt_hochstufen.pdf) | Eilantrag abgelehnt Verfassungsschutz darf AfD Niedersachsen zum Beobachtungsobjekt hochstufen |
| [`Erneute-Durchsuchungen-Nds-Ministerium.pdf`](./dokumente/hauptquellen/Erneute-Durchsuchungen-Nds-Ministerium.pdf) | Erneute-Durchsuchungen-Nds-Ministerium |
| [`Eskalation_in_der_NRW-AfD__Einer_der_letzten_Gemäßigten_strauchelt.pdf`](./dokumente/hauptquellen/Eskalation_in_der_NRW-AfD__Einer_der_letzten_Gem%C3%A4%C3%9Figten_strauchelt.pdf) | Eskalation in der NRW-AfD Einer der letzten Gemäßigten strauchelt |
| [`Extreme_Rechte_–_»Zeckenbiss«__AfD-Politiker_Stefan_Hrdy_verurteilt___nd-aktuell.de.pdf`](./dokumente/hauptquellen/Extreme_Rechte_%E2%80%93_%C2%BBZeckenbiss%C2%AB__AfD-Politiker_Stefan_Hrdy_verurteilt___nd-aktuell.de.pdf) | Extreme Rechte – »Zeckenbiss« AfD-Politiker Stefan Hrdy verurteilt nd-aktuell.de |
| [`Extremismus__Verdacht_auf_Angriffe_–_Razzia_gegen_junge_Rechtsextremisten___STERN.de.pdf`](./dokumente/hauptquellen/Extremismus__Verdacht_auf_Angriffe_%E2%80%93_Razzia_gegen_junge_Rechtsextremisten___STERN.de.pdf) | Extremismus Verdacht auf Angriffe – Razzia gegen junge Rechtsextremisten STERN.de |
| [`Extremisten_in_Deutschland_haben_legal_Tausende_Waffen___STERN.de.pdf`](./dokumente/hauptquellen/Extremisten_in_Deutschland_haben_legal_Tausende_Waffen___STERN.de.pdf) | Extremisten in Deutschland haben legal Tausende Waffen STERN.de |
| [`Foitzik.pdf`](./dokumente/hauptquellen/Foitzik.pdf) | Foitzik |
| [`Fotografen_der_Identitären_Bewegung__Ins_rechte_Licht_gerückt___taz.de.pdf`](./dokumente/hauptquellen/Fotografen_der_Identit%C3%A4ren_Bewegung__Ins_rechte_Licht_ger%C3%BCckt___taz.de.pdf) | Fotografen der Identitären Bewegung Ins rechte Licht gerückt taz.de |
| [`Frank_Gotthardt__CDU-Spitze_erwog_Kooperation_mit_Firma_von_Nius-Finanzier___DIE_ZEIT.pdf`](./dokumente/hauptquellen/Frank_Gotthardt__CDU-Spitze_erwog_Kooperation_mit_Firma_von_Nius-Finanzier___DIE_ZEIT.pdf) | Frank Gotthardt CDU-Spitze erwog Kooperation mit Firma von Nius-Finanzier DIE ZEIT |
| [`Gericht_entscheidet__Hessen-AfD_darf_als_Verdachtsfall_eingestuft_werden___hessenschau.de.pdf`](./dokumente/hauptquellen/Gericht_entscheidet__Hessen-AfD_darf_als_Verdachtsfall_eingestuft_werden___hessenschau.de.pdf) | Gericht entscheidet Hessen-AfD darf als Verdachtsfall eingestuft werden hessenschau.de |
| [`Gewalt_als_Alternative__14_verurteilte_AfD-Mandatsträger_im_Amt.pdf`](./dokumente/hauptquellen/Gewalt_als_Alternative__14_verurteilte_AfD-Mandatstr%C3%A4ger_im_Amt.pdf) | Gewalt als Alternative 14 verurteilte AfD-Mandatsträger im Amt |
| [`Hamburg__Nächster_AfD-Abgeordneter_soll_Mandat_verlieren___MOPO.pdf`](./dokumente/hauptquellen/Hamburg__N%C3%A4chster_AfD-Abgeordneter_soll_Mandat_verlieren___MOPO.pdf) | Hamburg Nächster AfD-Abgeordneter soll Mandat verlieren MOPO |
| [`Hamburger_AfD-Politiker_Risch_offenbar_bei_Neonazi-Treffen_in_Russland___ndr.de.pdf`](./dokumente/hauptquellen/Hamburger_AfD-Politiker_Risch_offenbar_bei_Neonazi-Treffen_in_Russland___ndr.de.pdf) | Hamburger AfD-Politiker Risch offenbar bei Neonazi-Treffen in Russland ndr.de |
| [`Hausdurchsuchung_bei_AfD-Waffenfan___Endstation_Rechts_.pdf`](./dokumente/hauptquellen/Hausdurchsuchung_bei_AfD-Waffenfan___Endstation_Rechts_.pdf) | Hausdurchsuchung bei AfD-Waffenfan Endstation Rechts  |
| [`Hendrik_Cremer_über_Rechtsextremismus_und_die_AfD_in_Deutschland_-_Politik_-_SZ.de.pdf`](./dokumente/hauptquellen/Hendrik_Cremer_%C3%BCber_Rechtsextremismus_und_die_AfD_in_Deutschland_-_Politik_-_SZ.de.pdf) | Hendrik Cremer über Rechtsextremismus und die AfD in Deutschland - Politik - SZ.de |
| [`Hessen_-_Verwaltungsgericht_Wiesbaden_lehnt_Beweisanträge_der_AfD_ab.pdf`](./dokumente/hauptquellen/Hessen_-_Verwaltungsgericht_Wiesbaden_lehnt_Beweisantr%C3%A4ge_der_AfD_ab.pdf) | Hessen - Verwaltungsgericht Wiesbaden lehnt Beweisanträge der AfD ab |
| [`Hessen__AfD-Kreisverband_wirbt_für_rechtsextremes_„Thule-Seminar“.pdf`](./dokumente/hauptquellen/Hessen__AfD-Kreisverband_wirbt_f%C3%BCr_rechtsextremes_%E2%80%9EThule-Seminar%E2%80%9C.pdf) | Hessen AfD-Kreisverband wirbt für rechtsextremes „Thule-Seminar“ |
| [`Hessen__AfD_darf_als_Verdachtsfall_eingestuft_werden.pdf`](./dokumente/hauptquellen/Hessen__AfD_darf_als_Verdachtsfall_eingestuft_werden.pdf) | Hessen AfD darf als Verdachtsfall eingestuft werden |
| [`Hessen__Streit_um_AfD-Einstufung__Gericht_weist_Beweisanträge_zurück_-_ntv.de.pdf`](./dokumente/hauptquellen/Hessen__Streit_um_AfD-Einstufung__Gericht_weist_Beweisantr%C3%A4ge_zur%C3%BCck_-_ntv.de.pdf) | Hessen Streit um AfD-Einstufung Gericht weist Beweisanträge zurück - ntv.de |
| [`Hessens_Verfassungsschutz_darf_AfD_als_rechtsextremen_Verdachtsfall_beobachten.pdf`](./dokumente/hauptquellen/Hessens_Verfassungsschutz_darf_AfD_als_rechtsextremen_Verdachtsfall_beobachten.pdf) | Hessens Verfassungsschutz darf AfD als rechtsextremen Verdachtsfall beobachten |
| [`Historiker_Volker_Weiß_über_die_extremen_Rechten__Wie_sie_Geschichte_umschreiben_-_Ausgabe_756.pdf`](./dokumente/hauptquellen/Historiker_Volker_Wei%C3%9F_%C3%BCber_die_extremen_Rechten__Wie_sie_Geschichte_umschreiben_-_Ausgabe_756.pdf) | Historiker Volker Weiß über die extremen Rechten Wie sie Geschichte umschreiben - Ausgabe 756 |
| [`Hitlergruß-Vorwurf_gegen_AfD-Landeschef_Reichardt-mdr.pdf`](./dokumente/hauptquellen/Hitlergru%C3%9F-Vorwurf_gegen_AfD-Landeschef_Reichardt-mdr.pdf) | Hitlergruß-Vorwurf gegen AfD-Landeschef Reichardt-mdr |
| [`Identitäre_Bewegung__Maximilian_Märkl_aus_Augsburg_steht_an_der_Spitze.pdf`](./dokumente/hauptquellen/Identit%C3%A4re_Bewegung__Maximilian_M%C3%A4rkl_aus_Augsburg_steht_an_der_Spitze.pdf) | Identitäre Bewegung Maximilian Märkl aus Augsburg steht an der Spitze |
| [`Intensive_Verbindung__Wie_die_CDU_mit_Fr_•_Table.Briefings.pdf`](./dokumente/hauptquellen/Intensive_Verbindung__Wie_die_CDU_mit_Fr_%E2%80%A2_Table.Briefings.pdf) | Intensive Verbindung Wie die CDU mit Fr • Table.Briefings |
| [`Justiz__Einstufung_der_hessischen_AfD_-_Hauptsacheverfahren_im_Mai___DIE_ZEIT.pdf`](./dokumente/hauptquellen/Justiz__Einstufung_der_hessischen_AfD_-_Hauptsacheverfahren_im_Mai___DIE_ZEIT.pdf) | Justiz Einstufung der hessischen AfD - Hauptsacheverfahren im Mai DIE ZEIT |
| [`Katholische_Kirche_angezündet_–_AfD_stellt_in_Wickede_Ruhr_verurteilten_Brandstifter_für_die_Ratswahl_auf.pdf`](./dokumente/hauptquellen/Katholische_Kirche_angez%C3%BCndet_%E2%80%93_AfD_stellt_in_Wickede_Ruhr_verurteilten_Brandstifter_f%C3%BCr_die_Ratswahl_auf.pdf) | Katholische Kirche angezündet – AfD stellt in Wickede Ruhr verurteilten Brandstifter für die Ratswahl auf |
| [`Kette-des-Versagens-17-02-2021.pdf`](./dokumente/hauptquellen/Kette-des-Versagens-17-02-2021.pdf) | Kette-des-Versagens-17-02-2021 |
| [`Kommunalwahl_2025_Düsseldorf__AfD_provoziert_mit_möglicher_Nazi-Parole.pdf`](./dokumente/hauptquellen/Kommunalwahl_2025_D%C3%BCsseldorf__AfD_provoziert_mit_m%C3%B6glicher_Nazi-Parole.pdf) | Kommunalwahl 2025 Düsseldorf AfD provoziert mit möglicher Nazi-Parole |
| [`Kotré,_Sellner_und_Co.__Wer_war_beim_Remigration_Summit_2025_.pdf`](./dokumente/hauptquellen/Kotr%C3%A9%2C_Sellner_und_Co.__Wer_war_beim_Remigration_Summit_2025_.pdf) | Kotré, Sellner und Co. Wer war beim Remigration Summit 2025  |
| [`Kotré,_Urban,_Frohnmaier__AfD-Prominenz_reist_zu_Putins_Wirtschaftsforum.pdf`](./dokumente/hauptquellen/Kotr%C3%A9%2C_Urban%2C_Frohnmaier__AfD-Prominenz_reist_zu_Putins_Wirtschaftsforum.pdf) | Kotré, Urban, Frohnmaier AfD-Prominenz reist zu Putins Wirtschaftsforum |
| [`Landtagswahlkampf_in_Mecklenburg-Vorpommern__AfD_in_Mecklenburg-Vorpommern_fordert_»Rückführungspolizei«___DIE_ZEIT.pdf`](./dokumente/hauptquellen/Landtagswahlkampf_in_Mecklenburg-Vorpommern__AfD_in_Mecklenburg-Vorpommern_fordert_%C2%BBR%C3%BCckf%C3%BChrungspolizei%C2%AB___DIE_ZEIT.pdf) | Landtagswahlkampf in Mecklenburg-Vorpommern AfD in Mecklenburg-Vorpommern fordert »Rückführungspolizei« DIE ZEIT |
| [`Leipzig__AfD-Sticker_mit_Rasierklingen_präpariert.pdf`](./dokumente/hauptquellen/Leipzig__AfD-Sticker_mit_Rasierklingen_pr%C3%A4pariert.pdf) | Leipzig AfD-Sticker mit Rasierklingen präpariert |
| [`Leipziger_Sicherheitsbehörde_entzieht_zwei_AfD-Politikern_die_Waffenscheine.pdf`](./dokumente/hauptquellen/Leipziger_Sicherheitsbeh%C3%B6rde_entzieht_zwei_AfD-Politikern_die_Waffenscheine.pdf) | Leipziger Sicherheitsbehörde entzieht zwei AfD-Politikern die Waffenscheine |
| [`Linnemann_(CDU)_nennt_falsche_Zahl_zur_Beschäftigung_Geflüchteter___WEB.DE.pdf`](./dokumente/hauptquellen/Linnemann_%28CDU%29_nennt_falsche_Zahl_zur_Besch%C3%A4ftigung_Gefl%C3%BCchteter___WEB.DE.pdf) | Linnemann (CDU) nennt falsche Zahl zur Beschäftigung Geflüchteter WEB.DE |
| [`Maaßen_als_Minister_für_die_AfD__Ein_ernst_zu_nehmender_Kandidat.pdf`](./dokumente/hauptquellen/Maa%C3%9Fen_als_Minister_f%C3%BCr_die_AfD__Ein_ernst_zu_nehmender_Kandidat.pdf) | Maaßen als Minister für die AfD Ein ernst zu nehmender Kandidat |
| [`Maximilian_Krah__Bundestag_hebt_Immunität_des_AfD-Politikers_auf.pdf`](./dokumente/hauptquellen/Maximilian_Krah__Bundestag_hebt_Immunit%C3%A4t_des_AfD-Politikers_auf.pdf) | Maximilian Krah Bundestag hebt Immunität des AfD-Politikers auf |
| [`Missbrauch_von_Fragerecht__Spionageverdacht_gegen_AfD__-_Minister_in_Konflikt_mit_Höcke___DIE_ZEIT.pdf`](./dokumente/hauptquellen/Missbrauch_von_Fragerecht__Spionageverdacht_gegen_AfD__-_Minister_in_Konflikt_mit_H%C3%B6cke___DIE_ZEIT.pdf) | Missbrauch von Fragerecht Spionageverdacht gegen AfD - Minister in Konflikt mit Höcke DIE ZEIT |
| [`Neonazis,_Soldaten_und_Polizisten__Das_radikale_Netzwerk_des_Johannes_K.___taz.de.pdf`](./dokumente/hauptquellen/Neonazis%2C_Soldaten_und_Polizisten__Das_radikale_Netzwerk_des_Johannes_K.___taz.de.pdf) | Neonazis, Soldaten und Polizisten Das radikale Netzwerk des Johannes K. taz.de |
| [`Niederlage_für_Rechtsextreme__Bayerns_Verfassungsschutz_darf_AfD_beobachten___taz.de.pdf`](./dokumente/hauptquellen/Niederlage_f%C3%BCr_Rechtsextreme__Bayerns_Verfassungsschutz_darf_AfD_beobachten___taz.de.pdf) | Niederlage für Rechtsextreme Bayerns Verfassungsschutz darf AfD beobachten taz.de |
| [`Nordrhein-Westfalen__Staatsschutz_ermittelt_nach_Hitlergruß_bei_AfD-Kreisparteitag_-_Politik.pdf`](./dokumente/hauptquellen/Nordrhein-Westfalen__Staatsschutz_ermittelt_nach_Hitlergru%C3%9F_bei_AfD-Kreisparteitag_-_Politik.pdf) | Nordrhein-Westfalen Staatsschutz ermittelt nach Hitlergruß bei AfD-Kreisparteitag - Politik |
| [`PIXA.pdf`](./dokumente/hauptquellen/PIXA.pdf) | PIXA |
| [`Plädoyer_für_ein_AfD-Verbot_aus_antifaschistischer_Perspektive.pdf`](./dokumente/hauptquellen/Pl%C3%A4doyer_f%C3%BCr_ein_AfD-Verbot_aus_antifaschistischer_Perspektive.pdf) | Plädoyer für ein AfD-Verbot aus antifaschistischer Perspektive |
| [`Polizei_stoppt_Neonazi_mit_scharf_geladener_Schusswaffe_und_Ersatzmunition_auf_A8_-_Allgäu_⇏_rechtsaußen.pdf`](./dokumente/hauptquellen/Polizei_stoppt_Neonazi_mit_scharf_geladener_Schusswaffe_und_Ersatzmunition_auf_A8_-_Allg%C3%A4u_%E2%87%8F_rechtsau%C3%9Fen.pdf) | Polizei stoppt Neonazi mit scharf geladener Schusswaffe und Ersatzmunition auf A8 - Allgäu ⇏ rechtsaußen |
| [`Professor_der_Bundespolizei__„Ausgewiesener_Extremist_an_zentraler_Stelle“.pdf`](./dokumente/hauptquellen/Professor_der_Bundespolizei__%E2%80%9EAusgewiesener_Extremist_an_zentraler_Stelle%E2%80%9C.pdf) | Professor der Bundespolizei „Ausgewiesener Extremist an zentraler Stelle“ |
| [`Prozess_gegen_Jian_G._in_Dresden__Das_wird_gefährlich_für_die_AfD.pdf`](./dokumente/hauptquellen/Prozess_gegen_Jian_G._in_Dresden__Das_wird_gef%C3%A4hrlich_f%C3%BCr_die_AfD.pdf) | Prozess gegen Jian G. in Dresden Das wird gefährlich für die AfD |
| [`Prozess_gegen_Krah-Assistenten__Das_steht_in_den_AfD-Dossiers_des_mutmaßlichen_China-Spions_-_DER_SPIEGEL.pdf`](./dokumente/hauptquellen/Prozess_gegen_Krah-Assistenten__Das_steht_in_den_AfD-Dossiers_des_mutma%C3%9Flichen_China-Spions_-_DER_SPIEGEL.pdf) | Prozess gegen Krah-Assistenten Das steht in den AfD-Dossiers des mutmaßlichen China-Spions - DER SPIEGEL |
| [`Razzia__Polizei_sucht_Waffen_bei_Rechtsextremen_vom_„Nordbund“___taz.de.pdf`](./dokumente/hauptquellen/Razzia__Polizei_sucht_Waffen_bei_Rechtsextremen_vom_%E2%80%9ENordbund%E2%80%9C___taz.de.pdf) | Razzia Polizei sucht Waffen bei Rechtsextremen vom „Nordbund“ taz.de |
| [`Razzia_bei_AfD-Politiker__Waffen_und_Sprengstoff_gefunden___tagesschau.de.pdf`](./dokumente/hauptquellen/Razzia_bei_AfD-Politiker__Waffen_und_Sprengstoff_gefunden___tagesschau.de.pdf) | Razzia bei AfD-Politiker Waffen und Sprengstoff gefunden tagesschau.de |
| [`Razzia_in_Lübtheen__Scharfe_Waffen_entdeckt_–_AfD-Politiker_unter_Verdacht_.pdf`](./dokumente/hauptquellen/Razzia_in_L%C3%BCbtheen__Scharfe_Waffen_entdeckt_%E2%80%93_AfD-Politiker_unter_Verdacht_.pdf) | Razzia in Lübtheen Scharfe Waffen entdeckt – AfD-Politiker unter Verdacht  |
| [`Recherche__So_organisiert_sich_die_neue_Generation_der_Neonazis.pdf`](./dokumente/hauptquellen/Recherche__So_organisiert_sich_die_neue_Generation_der_Neonazis.pdf) | Recherche So organisiert sich die neue Generation der Neonazis |
| [`Rechtsextreme_AfD-Kandidaten_im_Kreis_Unna_-_Ruhrgebiet_-_Nachrichten_-_WDR.pdf`](./dokumente/hauptquellen/Rechtsextreme_AfD-Kandidaten_im_Kreis_Unna_-_Ruhrgebiet_-_Nachrichten_-_WDR.pdf) | Rechtsextreme AfD-Kandidaten im Kreis Unna - Ruhrgebiet - Nachrichten - WDR |
| [`Rechtsextremismus__Immer_mehr_junge_Menschen_wegen_rechtsextremer_Straftaten_verdächtigt___DIE_ZEIT.pdf`](./dokumente/hauptquellen/Rechtsextremismus__Immer_mehr_junge_Menschen_wegen_rechtsextremer_Straftaten_verd%C3%A4chtigt___DIE_ZEIT.pdf) | Rechtsextremismus Immer mehr junge Menschen wegen rechtsextremer Straftaten verdächtigt DIE ZEIT |
| [`Rechtsradikale_begehen_mehr_als_120_Straftaten_im_Kreis_Nordhausen_–_Südharzer_Reichsbürger_besitzen_Waffen.pdf`](./dokumente/hauptquellen/Rechtsradikale_begehen_mehr_als_120_Straftaten_im_Kreis_Nordhausen_%E2%80%93_S%C3%BCdharzer_Reichsb%C3%BCrger_besitzen_Waffen.pdf) | Rechtsradikale begehen mehr als 120 Straftaten im Kreis Nordhausen – Südharzer Reichsbürger besitzen Waffen |
| [`Reichsbürger-Prozess_in_Frankfurt__Was_wusste_Markus_Krall____FAZ.pdf`](./dokumente/hauptquellen/Reichsb%C3%BCrger-Prozess_in_Frankfurt__Was_wusste_Markus_Krall____FAZ.pdf) | Reichsbürger-Prozess in Frankfurt Was wusste Markus Krall FAZ |
| [`Reinbek__AfD-Politiker_Stienen_verurteilt_–_5000_Euro_Strafe.pdf`](./dokumente/hauptquellen/Reinbek__AfD-Politiker_Stienen_verurteilt_%E2%80%93_5000_Euro_Strafe.pdf) | Reinbek AfD-Politiker Stienen verurteilt – 5000 Euro Strafe |
| [`Schuldig_und_weiter_im_Amt__Mindestens_elf_AfD-Mandatsträger_wegen_Gewalttaten_verurteilt.pdf`](./dokumente/hauptquellen/Schuldig_und_weiter_im_Amt__Mindestens_elf_AfD-Mandatstr%C3%A4ger_wegen_Gewalttaten_verurteilt.pdf) | Schuldig und weiter im Amt Mindestens elf AfD-Mandatsträger wegen Gewalttaten verurteilt |
| [`Skandal_in_Flensburg__Schild_in_Schaufenster_verbietet_Juden_Zutritt.pdf`](./dokumente/hauptquellen/Skandal_in_Flensburg__Schild_in_Schaufenster_verbietet_Juden_Zutritt.pdf) | Skandal in Flensburg Schild in Schaufenster verbietet Juden Zutritt |
| [`Sportschützen_und_die_AfD__Schüsse_von_rechts___taz.de.pdf`](./dokumente/hauptquellen/Sportsch%C3%BCtzen_und_die_AfD__Sch%C3%BCsse_von_rechts___taz.de.pdf) | Sportschützen und die AfD Schüsse von rechts taz.de |
| [`Streit_in_der_AfD__Wie_völkisch_darf's_denn_sein_.pdf`](./dokumente/hauptquellen/Streit_in_der_AfD__Wie_v%C3%B6lkisch_darf%27s_denn_sein_.pdf) | Streit in der AfD Wie völkisch darf's denn sein  |
| [`Streit_um_AfD-Parteizentrale_in_Berlin__Vermieter_kündigt,_AfD_will_einfach_bleiben_-_SZ.de.pdf`](./dokumente/hauptquellen/Streit_um_AfD-Parteizentrale_in_Berlin__Vermieter_k%C3%BCndigt%2C_AfD_will_einfach_bleiben_-_SZ.de.pdf) | Streit um AfD-Parteizentrale in Berlin Vermieter kündigt, AfD will einfach bleiben - SZ.de |
| [`Thomas_Biebricher_im_Interview_über_die_Krise_des_Konservativismus_-_Kultur_-_SZ.de.pdf`](./dokumente/hauptquellen/Thomas_Biebricher_im_Interview_%C3%BCber_die_Krise_des_Konservativismus_-_Kultur_-_SZ.de.pdf) | Thomas Biebricher im Interview über die Krise des Konservativismus - Kultur - SZ.de |
| [`Thüringens_Innenminister_verdächtigt_AfD_der_Russland-Spionage.pdf`](./dokumente/hauptquellen/Th%C3%BCringens_Innenminister_verd%C3%A4chtigt_AfD_der_Russland-Spionage.pdf) | Thüringens Innenminister verdächtigt AfD der Russland-Spionage |
| [`TikTok_und_Skinhead-Revival__Nichts_als_substanzloses_Gebaren_.pdf`](./dokumente/hauptquellen/TikTok_und_Skinhead-Revival__Nichts_als_substanzloses_Gebaren_.pdf) | TikTok und Skinhead-Revival Nichts als substanzloses Gebaren  |
| [`Urteil_gegen_Ex-Mitarbeiter__Für_AfD-Politiker_Krah_ist_es_noch_nicht_vorbei___tagesschau.de.pdf`](./dokumente/hauptquellen/Urteil_gegen_Ex-Mitarbeiter__F%C3%BCr_AfD-Politiker_Krah_ist_es_noch_nicht_vorbei___tagesschau.de.pdf) | Urteil gegen Ex-Mitarbeiter Für AfD-Politiker Krah ist es noch nicht vorbei tagesschau.de |
| [`VGH_weist_Beschwerden_zu_Beobachtung_des_hessischen_AfD-Landesverbands_zurück___Hessen_Verwaltungsgerichtsbarkeit.pdf`](./dokumente/hauptquellen/VGH_weist_Beschwerden_zu_Beobachtung_des_hessischen_AfD-Landesverbands_zur%C3%BCck___Hessen_Verwaltungsgerichtsbarkeit.pdf) | VGH weist Beschwerden zu Beobachtung des hessischen AfD-Landesverbands zurück Hessen Verwaltungsgerichtsbarkeit |
| [`Verfassungsschutz_darf_AfD_Hessen_weiter_beobachten.pdf`](./dokumente/hauptquellen/Verfassungsschutz_darf_AfD_Hessen_weiter_beobachten.pdf) | Verfassungsschutz darf AfD Hessen weiter beobachten |
| [`Verfassungsschutzbericht_für_Hessen__Viel_mehr_rechtsextreme_Straftaten___hessenschau.de___Landtag.pdf`](./dokumente/hauptquellen/Verfassungsschutzbericht_f%C3%BCr_Hessen__Viel_mehr_rechtsextreme_Straftaten___hessenschau.de___Landtag.pdf) | Verfassungsschutzbericht für Hessen Viel mehr rechtsextreme Straftaten hessenschau.de Landtag |
| [`Verhandlung_zur_AfD-Einstufung___Hessen_Verwaltungsgerichtsbarkeit.pdf`](./dokumente/hauptquellen/Verhandlung_zur_AfD-Einstufung___Hessen_Verwaltungsgerichtsbarkeit.pdf) | Verhandlung zur AfD-Einstufung Hessen Verwaltungsgerichtsbarkeit |
| [`Verlust_von_deutschem_Pass__AfD_nimmt_deutsche_Staatsbürger_ins_Visier_-_Bayern_-_SZ.de.pdf`](./dokumente/hauptquellen/Verlust_von_deutschem_Pass__AfD_nimmt_deutsche_Staatsb%C3%BCrger_ins_Visier_-_Bayern_-_SZ.de.pdf) | Verlust von deutschem Pass AfD nimmt deutsche Staatsbürger ins Visier - Bayern - SZ.de |
| [`Verwaltungsgericht_zum_Verdachtsfall_AfD__Alice_Weidel_wohl_kein_Spitzel___taz.de.pdf`](./dokumente/hauptquellen/Verwaltungsgericht_zum_Verdachtsfall_AfD__Alice_Weidel_wohl_kein_Spitzel___taz.de.pdf) | Verwaltungsgericht zum Verdachtsfall AfD Alice Weidel wohl kein Spitzel taz.de |
| [`Volksverpetzer-764-Gesamt.pdf`](./dokumente/hauptquellen/Volksverpetzer-764-Gesamt.pdf) | Volksverpetzer-764-Gesamt |
| [`Vorwurf_rechter_Terror__Anklage_gegen_„Sächsische_Separatisten“_erhoben___taz.de.pdf`](./dokumente/hauptquellen/Vorwurf_rechter_Terror__Anklage_gegen_%E2%80%9ES%C3%A4chsische_Separatisten%E2%80%9C_erhoben___taz.de.pdf) | Vorwurf rechter Terror Anklage gegen „Sächsische Separatisten“ erhoben taz.de |
| [`WW__Fotos_sollen_Neonazi_als_Ordner_bei_AfD-Veranstaltung_zeigen_-_SWR_Aktuell.pdf`](./dokumente/hauptquellen/WW__Fotos_sollen_Neonazi_als_Ordner_bei_AfD-Veranstaltung_zeigen_-_SWR_Aktuell.pdf) | WW Fotos sollen Neonazi als Ordner bei AfD-Veranstaltung zeigen - SWR Aktuell |
| [`Wahl_zum_Berliner_Abgeordnetenhaus__Berliner_AfD_nominiert_erstmals_Kandidatin_für_Amt_der_»Regierenden«___DIE_ZEIT.pdf`](./dokumente/hauptquellen/Wahl_zum_Berliner_Abgeordnetenhaus__Berliner_AfD_nominiert_erstmals_Kandidatin_f%C3%BCr_Amt_der_%C2%BBRegierenden%C2%AB___DIE_ZEIT.pdf) | Wahl zum Berliner Abgeordnetenhaus Berliner AfD nominiert erstmals Kandidatin für Amt der »Regierenden« DIE ZEIT |
| [`Wahlfälschung_-_Gericht_spricht_Ex-AfD-Chef_schuldig.pdf`](./dokumente/hauptquellen/Wahlf%C3%A4lschung_-_Gericht_spricht_Ex-AfD-Chef_schuldig.pdf) | Wahlfälschung - Gericht spricht Ex-AfD-Chef schuldig |
| [`Warum_wählen_Arbeiter_die_AfD__Eine_Spurensuche_-_Politik_-_SZ.de.pdf`](./dokumente/hauptquellen/Warum_w%C3%A4hlen_Arbeiter_die_AfD__Eine_Spurensuche_-_Politik_-_SZ.de.pdf) | Warum wählen Arbeiter die AfD Eine Spurensuche - Politik - SZ.de |
| [`Wenn_die_Brandmauer_fällt___KATAPULT_Sachsen.pdf`](./dokumente/hauptquellen/Wenn_die_Brandmauer_f%C3%A4llt___KATAPULT_Sachsen.pdf) | Wenn die Brandmauer fällt KATAPULT Sachsen |
| [`Wie_die_AfD_im_Netz_bei_der_KI_die_Konkurrenz_abhängt___STERN.de.pdf`](./dokumente/hauptquellen/Wie_die_AfD_im_Netz_bei_der_KI_die_Konkurrenz_abh%C3%A4ngt___STERN.de.pdf) | Wie die AfD im Netz bei der KI die Konkurrenz abhängt STERN.de |
| [`Wir_werden_wohl_bald_erfahren,_ob_die_AfD_verboten_werden_würde_-_Volksverpetzer.pdf`](./dokumente/hauptquellen/Wir_werden_wohl_bald_erfahren%2C_ob_die_AfD_verboten_werden_w%C3%BCrde_-_Volksverpetzer.pdf) | Wir werden wohl bald erfahren, ob die AfD verboten werden würde - Volksverpetzer |
| [`Zahlen-Kriminalitaet-Gefluechtete-Correctiv.pdf`](./dokumente/hauptquellen/Zahlen-Kriminalitaet-Gefluechtete-Correctiv.pdf) | Zahlen-Kriminalitaet-Gefluechtete-Correctiv |
| [`Zwickau__Rechtsextremismus_bei_Simson-Treffen_-_DDR-Kult_im_braunen_Sumpf___MDR.DE.pdf`](./dokumente/hauptquellen/Zwickau__Rechtsextremismus_bei_Simson-Treffen_-_DDR-Kult_im_braunen_Sumpf___MDR.DE.pdf) | Zwickau Rechtsextremismus bei Simson-Treffen - DDR-Kult im braunen Sumpf MDR.DE |
| [`_Gegen_Europas_Werte___EU_leitet_Verbot_von_AfD-Parteienbündnis_ein___Kurier.pdf`](./dokumente/hauptquellen/_Gegen_Europas_Werte___EU_leitet_Verbot_von_AfD-Parteienb%C3%BCndnis_ein___Kurier.pdf) |  Gegen Europas Werte EU leitet Verbot von AfD-Parteienbündnis ein Kurier |
| [`_Nationalistische__Inhalte!_Polizisten_aus_Niedersachsen_im_Visier_-_news38.de.pdf`](./dokumente/hauptquellen/_Nationalistische__Inhalte%21_Polizisten_aus_Niedersachsen_im_Visier_-_news38.de.pdf) |  Nationalistische Inhalte! Polizisten aus Niedersachsen im Visier - news38.de |
| [`afd_verurteilte_oder_angeklagte_afd_mitglieder.pdf`](./dokumente/hauptquellen/afd_verurteilte_oder_angeklagte_afd_mitglieder.pdf) | afd verurteilte oder angeklagte afd mitglieder |
| [`correctiv-Recherche__Verurteilt_-_und_trotzdem_Mandatsträger___tagesschau.de.pdf`](./dokumente/hauptquellen/correctiv-Recherche__Verurteilt_-_und_trotzdem_Mandatstr%C3%A4ger___tagesschau.de.pdf) | correctiv-Recherche Verurteilt - und trotzdem Mandatsträger tagesschau.de |
| [`n-tv.de_politik_Remigration-Disziplin-Ausgangssperren-AfD-malt-ihr-Bild-von-Berlin-id30874985.html.pdf`](./dokumente/hauptquellen/n-tv.de_politik_Remigration-Disziplin-Ausgangssperren-AfD-malt-ihr-Bild-von-Berlin-id30874985.html.pdf) | n-tv.de politik Remigration-Disziplin-Ausgangssperren-AfD-malt-ihr-Bild-von-Berlin-id30874985.html |
| [`wd-3-245-16-pdf-data.pdf`](./dokumente/hauptquellen/wd-3-245-16-pdf-data.pdf) | wd-3-245-16-pdf-data |
| [`„Es_könnte_bald_soweit_sein“__Thüringer_AfD-Chef_Höcke_zählt_die_Justiz_an_-_und_einen_Staatsanwalt_in_Halle_persönlich.pdf`](./dokumente/hauptquellen/%E2%80%9EEs_k%C3%B6nnte_bald_soweit_sein%E2%80%9C__Th%C3%BCringer_AfD-Chef_H%C3%B6cke_z%C3%A4hlt_die_Justiz_an_-_und_einen_Staatsanwalt_in_Halle_pers%C3%B6nlich.pdf) | „Es könnte bald soweit sein“ Thüringer AfD-Chef Höcke zählt die Justiz an - und einen Staatsanwalt in Halle persönlich |
| [`„Ist_vom_Teufel_geschickt“__Die_AfD_legt_sich_mit_dem_Limburger_Bischof_an_und_entlarvt_sich_dabei_selbst.pdf`](./dokumente/hauptquellen/%E2%80%9EIst_vom_Teufel_geschickt%E2%80%9C__Die_AfD_legt_sich_mit_dem_Limburger_Bischof_an_und_entlarvt_sich_dabei_selbst.pdf) | „Ist vom Teufel geschickt“ Die AfD legt sich mit dem Limburger Bischof an und entlarvt sich dabei selbst |
| [`„Niemand_kommt_rein_und_Millionen_fliegen_raus“__AfD-Politiker_besuchen_internationalen_Gipfel_zu_Remigration.pdf`](./dokumente/hauptquellen/%E2%80%9ENiemand_kommt_rein_und_Millionen_fliegen_raus%E2%80%9C__AfD-Politiker_besuchen_internationalen_Gipfel_zu_Remigration.pdf) | „Niemand kommt rein und Millionen fliegen raus“ AfD-Politiker besuchen internationalen Gipfel zu Remigration |
| [`„Ohne_Russland_geht_nichts“__Wie_sich_AfD-Politiker_für_Moskaus_Interessen_stark_machen.pdf`](./dokumente/hauptquellen/%E2%80%9EOhne_Russland_geht_nichts%E2%80%9C__Wie_sich_AfD-Politiker_f%C3%BCr_Moskaus_Interessen_stark_machen.pdf) | „Ohne Russland geht nichts“ Wie sich AfD-Politiker für Moskaus Interessen stark machen |
| [`„Remigration“__AfD_sucht_Nähe_zu_Sellner_und_US-Hardliner_Bovino.pdf`](./dokumente/hauptquellen/%E2%80%9ERemigration%E2%80%9C__AfD_sucht_N%C3%A4he_zu_Sellner_und_US-Hardliner_Bovino.pdf) | „Remigration“ AfD sucht Nähe zu Sellner und US-Hardliner Bovino |

</details>

### F) Skripte & Tools (18)
- `skripte/afd-verbot.de-scrape-dependencies.sh`
- `skripte/afd-verbot.de-scrape-beweise-zitate.py`
- `skripte/afd-verbot-linkliste.py`
- `skripte/afd-verbot-print-proofs.py`
- `skripte/pdf-to-md.sh`
- `skripte/split_pdf.py`
- `skripte/split10_pdf.py`
- `skripte/bulk_ocr_pdfs_to_md.py`
- `skripte/setup_all_ocr_deps.sh`
- `skripte/dependencies.sh`
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_1.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_1.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_2.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_2.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_3.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_3.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_4.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_4.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_5.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_5.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_6.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_6.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_7.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_7.md)
- [`geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_8.md`](./geheimgutachten/afd-verbot-deepresearch-ausgangspunkt_split_8.md)
### G) Bilder & Assets (2)
- [`afd-politiker-krah-mit-waffe.jpg`](./assets/afd-politiker-krah-mit-waffe.jpg)
- [`zusammenarbeit-afd-jugend-rechtsextreme.jpg`](./assets/zusammenarbeit-afd-jugend-rechtsextreme.jpg)

---

### H) Sonstiges / Notizen (66)
- [`PUBLIC_SOURCES.md`](./PUBLIC_SOURCES.md)
- [`leicht zugängliche Quellen.txt`](./skripte/leicht%20zug%C3%A4ngliche%20Quellen.txt)
- [`quellen.pdf`](./dokumente/hauptquellen/quellen.pdf)
- diverse Pressespiegel‑PDFs und Projektmemos (vollständig im Repo enthalten)

---
## Presse / Medienberichte (HTML)
- [`03_www.deutschlandfunk.de_afd-einstufung-verfassungsschutz-rechtsextrem-100.html.pdf`](./dokumente/hauptquellen/Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf) (Deutschlandfunk)
- [`04_www.zdfheute.de_politik_deutschland_afd-verfassungsschutz-gutachten-rechtsextremistisch-100.html.pdf`](./dokumente/hauptquellen/ZDFheute_Bericht_VS_Gutachten_AfD.pdf) (ZDFheute)
- [`05_www.dw.com_de_afd-einstufung-verfassungsschutz-rechtsextremismus-geheimdienst-verwaltungsgericht-koeln-nancy-faeser_a-72478906.pdf`](./dokumente/hauptquellen/DW_Aussetzung_der_AfD_Einstufung_Original.pdf) (Deutsche Welle)
- [`Tagesschau_AfD_Systemmedien.txt`](./dokumente/hauptquellen/Tagesschau_AfD_Systemmedien.txt) (Tagesschau - Offline-Beleg)
- [`07_www.belltower.news_rassistische-narrative-nach-silvester-neues-jahr-alte-hetze-144885_.pdf`](./dokumente/hauptquellen/BelltowerNews_Rassistische_Silvester_Narrative_Original.pdf) (Belltower.News)
- [`MDR_Investigativ_Chat_Leaks_Thueringen.txt`](./dokumente/hauptquellen/MDR_Investigativ_Chat_Leaks_Thueringen.txt) (MDR Investigativ - Chat Leaks)
- [`Reuters_Germany_Security_Agency_Extremist.txt`](./dokumente/hauptquellen/Reuters_Germany_Security_Agency_Extremist.txt) (Reuters - Domestic Agency Threat Report)
- [`The_Guardian_Germany_Security_Labels_AfD_Extremist.txt`](./dokumente/hauptquellen/The_Guardian_Germany_Security_Labels_AfD_Extremist.txt) (The Guardian - Germany Extremist Label)
- [`Spiegel_Politik_Roedder_Warnt_vor_Buergerkrieg.txt`](./dokumente/hauptquellen/Spiegel_Politik_Roedder_Warnt_vor_Buergerkrieg.txt) (Der Spiegel - Rödder Interview)

## Presse / Medienberichte (PDF)
- [`Deutschlandfunk_Streit_um_AfD_Einstufung.pdf`](./dokumente/hauptquellen/Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf)
- [`ZDFheute_Bericht_VS_Gutachten_AfD.pdf`](./dokumente/hauptquellen/ZDFheute_Bericht_VS_Gutachten_AfD.pdf)
- [`Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf`](./dokumente/hauptquellen/Deutschlandfunk_Streit_um_AfD_Einstufung_Original.pdf)
- [`ZDFheute_Bericht_VS_Gutachten_AfD_Original.pdf`](./dokumente/hauptquellen/ZDFheute_Bericht_VS_Gutachten_AfD.pdf)
- [`22_www.tagesschau.de_inland_innenpolitik_afd-rechtsextrem-verfassungsschutz-100.html.pdf`](./dokumente/hauptquellen/22_www.tagesschau.de_inland_innenpolitik_afd-rechtsextrem-verfassungsschutz-100.html.pdf)
- [`Urteile_gegen_Höcke_wegen_NS-Parole_rechtskräftig.pdf`](./dokumente/hauptquellen/Urteile_gegen_H%C3%B6cke_wegen_NS-Parole_rechtskr%C3%A4ftig.pdf)

## Presseberichte mit Amtsbezug
- [`Bundestag__Missbraucht_die_AfD_die_Kleinen_Anfragen__Eine_Datenanalyse_-_SZ.de.pdf`](./dokumente/hauptquellen/Bundestag__Missbraucht_die_AfD_die_Kleinen_Anfragen__Eine_Datenanalyse_-_SZ.de.pdf)
- [`Bundestagsverwaltung__Wahlplakat-Spende_an_AfD_war_unzulässig.pdf`](./dokumente/hauptquellen/Bundestagsverwaltung__Wahlplakat-Spende_an_AfD_war_unzul%C3%A4ssig.pdf)
- [`AfD-Spende__Bundestag_sieht_Tatverdacht_bestätigt.pdf`](./dokumente/hauptquellen/AfD-Spende__Bundestag_sieht_Tatverdacht_best%C3%A4tigt.pdf)
---

## 2) Navigations‑Blöcke (für die README)

### 📁 Schnellzugriff auf Kerndossiers
- **Klageschrift** → `ENTWURF KLAGESCHRIFT*.pdf`  
- **BfV/BMI/Bundestag** → Abschnitt **C) Amtliche Quellen**  
- **Geheimgutachten (OCR)** → Abschnitt **D)**  
- **Belege (afd‑verbot.de)** → Ordner `zitate/` + [`afd-verbot.de-scrape-link-liste.txt`](./skripte/afd-verbot.de-scrape-link-liste.txt)  
- **Skripte** → Abschnitt **F)**

### 🔎 Suchtipps (README‑Snippet)
```bash
# Beispiel: paramilitärische Belege aus den Proofs
rg -n --iglob 'zitate/*.md' -e 'paramilitär|Kampfsport|Active Club|Schieß|Waffen'

# Beispiel: Volksbegriff-/Menschenwürde-Fundstellen in Geheimgutachten
rg -n --iglob 'Geheimgutachten_*' -e 'Volksbegriff|Menschenwürde|ethnisch|völkisch'
```

---
## Projektstruktur

Das Repository ist in thematische Bereiche gegliedert:

### 1. Analysen & Begründung
- ChatGPT_-_Analyse-Beispiel.pdf
- ChatGPT_-_Analyse-Beispiel-2.pdf
- ChatGPT_-_Analyse-Beispiel-3.pdf
- ChatGPT_-_Analyse-Beispiel-4.pdf
- ChatGPT_-_Warum_die_Alternative_für_Deutschland.pdf
- ChatGPT_-_Begründung_für_ein_entschiedenes_Handeln.pdf
- ChatGPT_-_BRANDBRIEF.pdf

### 2. Externe Gutachten & Stellungnahmen
- Claude_-_Warum_ein_AfD-Verbot_verfassungsrechtlich_geboten_und_demokratiepolitisch_überfällig_ist.pdf
- Untersuchung-BfV-Gutachten-und-AfD-Parteiverbot.pdf
- AfD-Verbot__Alle_Anträge,_Abstimmungen_und_Gutachten.pdf
- Mögliches_AfD-Verbot__Gutachten_liefert_neue_Argumente.pdf

### 3. Offizielle Dokumente & Quellen
- Bundesverwaltungsgericht_ AfD-Einstufung als Verdachtsfall (Tagesschau).pdf
- quellen.pdf (Übersicht zu allen zitierten Dokumenten und parlamentarischen Protokollen)
- leicht zugängliche Quellen.txt

### 4. DeepResearch-Datensätze
- afd-verbot-deepresearch-ausgangspunkt_split_1.txt – split_8.txt

---

## Quellenlage
Die Datei **quellen.pdf** enthält eine konsolidierte Übersicht zu den verwendeten Belegen.  
Dort sind u. a. enthalten:
- Verfassungsschutzberichte (BMI)
- Bundestagsprotokolle (Plenar- und Ausschusssitzungen)
- Juristische Referenzen (BVerfG, BVerfGG, § 21 GG)
- Hinweise auf nicht-öffentliche, aber alternative öffentlich zugängliche Dokumente

→ Diese Datei dient als verbindlicher Kern-Nachweis der Zitate und Argumentationslinien.

---

## Erklärung
- **Analysen** dienen als argumentative Grundlage (zivilgesellschaftliche & KI-generierte Perspektiven).  
- **Gutachten** liefern juristische und verfassungsrechtliche Begründungen.  
- **Quellen** sichern Nachprüfbarkeit durch amtliche Dokumente.  
- **DeepResearch** bündelt Langtexte, die für KI-gestützte Auswertungen vorbereitet sind.

---

# Nutzung

1. **Repository klonen**
   ```bash
   git clone [https://github.com/ERROR-WATCH/AfD-Verbotsverfahren-Grundlagenforschung.git](https://github.com/ERROR-WATCH/AfD-Verbotsverfahren-Grundlagenforschung.git)
   cd AfD-Verbotsverfahren-Grundlagenforschung
   ```

2. **Recherche & Konsolidierung**
   - Suche in den `.txt`-Fragmenten nach spezifischen Begriffen (z. B. "paramilitär", "Verschwörung").
   - Vergleiche die Entwurfsklauseln in den PDFs für Sachverhalts- und Rechtsbegründungskapitel.

3. **Nutze Deep Research (z. B. mit ChatGPT, Gemini oder Claude), um die Quellen systematisch zu prüfen:**
   
   Da dieses Repository für die maschinelle Verarbeitung optimiert ist, kannst du modernste Sprachmodelle (LLMs) nutzen, um Quellenverzeichnisse abzugleichen, Belege zu verifizieren oder juristische Argumentationsketten aufzubauen.
   
   **Schritt-für-Schritt-Anleitung zur KI-gestützten Analyse:**
   * **Dokument hochladen:** Lade ein Belegdokument (z. B. einen Klageschrift-Entwurf oder eines der Geheimgutachten-Slices) in dein bevorzugtes LLM (ChatGPT Plus, Gemini Advanced oder Claude Pro) hoch.
   * **Prompts zur Quellenprüfung nutzen:** Verwende strukturierte, präzise Prompts wie:
     > *"Analysiere das hochgeladene Gutachten. Prüfe alle genannten Zitate im Hinblick auf ihre logische Konsistenz, vergleiche sie mit den Primärbelegen in den Textdateien dieses Repositories und erstelle eine Liste aller genutzten Fußnoten mit Seitenzahlen."*
   * **Abgleich mit dem Original:** Nutze die extrahierten Zitate und vergleiche sie direkt mit den entsprechenden Seiten der Original-PDFs im Ordner `geheimgutachten/` oder den Quellverzeichnissen in `PUBLIC_SOURCES.md`, um die absolute Korrektheit (Provenienz) sicherzustellen.
   * **Argumentation erweitern:** Lass die KI auf Basis der Belege neue verfassungsrechtliche Teilkapitel oder Klagepunkte (z. B. bezüglich des Demokratieprinzips oder der Menschenwürde) entwerfen.

   Beispiele:
```
   [ChatGPT_-_Analyse-Beispiel.pdf](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel.pdf)
   [ChatGPT_-_Analyse-Beispiel-2.pdf](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel-2.pdf)
   [ChatGPT_-_Analyse-Beispiel-3.pdf](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel-3.pdf)
   [ChatGPT_-_Analyse-Beispiel-4.pdf](./dokumente/hauptquellen/ChatGPT_-_Analyse-Beispiel-4.pdf)
````
   Beispiel 2:
```
   [ChatGPT_-_Warum_die_Alternative_für_Deutschland.pdf](./dokumente/hauptquellen/ChatGPT - Warum die Alternative für Deutschland.pdf)
````
   Beispiel 3:
```   
   [Zitate_Analyse_Hausarbeit.pdf](./dokumente/hauptquellen/Zitate_Analyse_Hausarbeit.pdf)
````
   Beispiel 4:
```
   [Warum die AfD eine Gefahr für die Demokratie ist.pdf](./dokumente/hauptquellen/Warum die AfD eine Gefahr für die Demokratie ist.pdf)
````
   Beispiel 5:
```
   [Warum die Normalisierung der AfD eine Gefahr für die Demokratie darstellt.pdf](./dokumente/hauptquellen/Warum die Normalisierung der AfD eine Gefahr für die Demokratie darstellt.pdf)
````
   Beispiel 6:
```
   [Claude_-_Warum ein AfD-Verbot verfassungsrechtlich geboten und demokratiepolitisch überfällig ist.pdf](./dokumente/hauptquellen/Claude - Warum ein AfD-Verbot verfassungsrechtlich geboten und demokratiepolitisch überfällig ist.pdf)
````
   Beispiel 7:
```
   [ChatGPT - Szenarioanalyse: AfD-Wahlsieg 2025 und Regierungsübernahme (2025–2029).pdf](./dokumente/hauptquellen/ChatGPT_-_Szenarioanalyse__AfD-Wahlsieg_2025_und_Regierungs%C3%BCbernahme_%282025%E2%80%932029%29.pdf)
````

5. Wenn wirklich ein Verbotsverfahren anfangen sollte und Sie Staatsanwalt sind, finden sie Möglichkeiten, die noch nicht zugänglichen Quellen in [`quellen.pdf`](./dokumente/hauptquellen/quellen.pdf) , dem Gericht zugänglich zu machen

   
---
## KI-gestützte Analyse und Automatisierung

Dieses Repository ist bewusst so aufgebaut, dass es sowohl Jurist:innen als auch Data-Science-Teams effizient unterstützt. Die wichtigsten KI-relevanten Features auf einen Blick:

1. **Durchsuchbare Rohtexte**  
   Die VS-Geheimgutachten liegen als plain-text-Fragmente (*.txt*) vor. Dadurch entfällt aufwändiges OCR- und PDF-Parsing, und KI-Modelle können direkt Named-Entity-Recognition, semantische Suche oder Topic-Modeling auf den Dokumenten ausführen.

2. **Template-basierte Entwurfs-PDFs**  
   Die Klageschrift-Entwürfe (*.pdf*) sind in klar strukturierten Abschnitten (A–D) gegliedert und enthalten Platzhalter für Fußnoten und Seitennachweise. Mit gezielten Prompts lassen sich mit Legal-LMs automatisch alle Quellenangaben vervollständigen und Prüffragen validieren.

3. **Maschinenlesbare Linklisten**  
   Dateien wie `PUBLIC_SOURCES.md` und [`leicht zugängliche Quellen.txt`](./skripte/leicht%20zug%C3%A4ngliche%20Quellen.txt) liefern strukturierte Metadaten und URLs. Sie können direkt in Crawler-Skripte oder ETL-Pipelines eingespeist werden, um neue Verfassungsschutzberichte, Bundestagsdokumente oder Gerichtsurteile fortlaufend zu überwachen und zu archivieren.

4. **Graph- und Relationsextraktion**  
   Die Zuordnung von juristischen Argumenten zu Quellen im [`quellen.pdf`](./dokumente/hauptquellen/quellen.pdf) ermöglicht es, automatisch einen Fakten-Graphen zu generieren (z. B. mit Neo4j), in dem Knoten (Argumente) und Kanten (Belege) visualisiert und Lücken identifiziert werden können.

5. **Nahtlose Integration in ML-Workflows**  
   Standardisierte Dateinamen und Ordnerstrukturen machen es einfach, die Daten in Jupyter-Notebooks, Colab-Environments oder Produktionspipelines einzubinden. So lassen sich schnell Trainingsdatensätze für Legal-LMs erstellen, Feeds für Dokumenten-Updates konfigurieren und Automatisierungen implementieren.

Dank dieser durchdachten Basis können sowohl rechtliche als auch technische Expert:innen ihre jeweiligen Teilaufgaben – von der juristischen Quellensuche bis zum maschinellen Text-Clustering – parallel und effizient abarbeiten.

---

# AfD-Verbot.de Beweise Scraper

Ein Satz Scripte und Hilfsdateien, um die **gesamte Beweise‑Übersicht** von [afd‑verbot.de/beweise](https://afd-verbot.de/beweise) zu laden, alle Detail‑Links zu extrahieren und jeden einzelnen Beweis als datierte PDF zu speichern.

---

## 📁 Projektstruktur

```
├── skripte/
│   ├── afd-verbot.de-scrape-dependencies.sh   # Installations‑ und Setup‑Script
│   ├── afd-verbot.de-scrape-beweise-zitate.py # Haupt‑Script: langsames Scrollen + Link‑Export + PDF‑Erzeugung
│   └── afd-verbot.de-scrape-link-liste.txt    # Automatisch generierte Liste aller Beweis‑URLs
├── afd-verbot.de-<DATUM>-proof-00001.pdf      # Beispiel‑PDF; tatsächlich: proof-00001.pdf … proof-03722.pdf
└── README.md                                  # Diese Anleitung
```

---

## 🚀 Anforderungen & Installation

1. **System‑Abhängigkeiten** (unter Debian/Kali/Ubuntu):
   ```bash
   sudo apt update
   sudo apt install -y python3-venv python3-pip chromium chromium-driver
   ```
---
2. **Virtuelle Umgebung & Python‑Pakete**:

   ```bash
   chmod +x skripte/afd-verbot.de-scrape-dependencies.sh
   ./skripte/afd-verbot.de-scrape-dependencies.sh
   source venv/bin/activate
   ```

   Damit wird ein `venv` angelegt, aktiviert und alle benötigten Python‑Module (`selenium`, `fpdf`, `requests`, `beautifulsoup4`) installiert.

---

## ⚙️ Nutzung

1. **Linkliste und PDFs erzeugen**

   ```bash
   source venv/bin/activate
   python3 skripte/afd-verbot.de-scrape-beweise-zitate.py
   ```

   * Das Script scrollt extrem langsam (100 px / 0,5 s) über alle **367** Scroll‑Seiten,
   * sammelt jede neue `Zum Beweis`‑URL direkt in `skripte/afd-verbot.de-scrape-link-liste.txt`,
   * und druckt jede Detail‑Seite als PDF (`afd-verbot.de-<YYYY-MM-DD>-proof-xxxxx.pdf`) in `./mnt/d/afd_proofs/`.
---
2. **Ergebnis prüfen**

   * **Linkliste**: `skripte/afd-verbot.de-scrape-link-liste.txt` enthält alle \~3.722 URLs.
   * **PDF‑Ordner**: Enthält 3.722 datierte PDFs, durchnummeriert von `proof-00001.pdf` bis `proof-03722.pdf`.

---

## 🤔 Warum so langsam?

* **Infinite Scroll‑Mechanik** auf der Seite erfordert ganz kleine Schritte, damit das JavaScript nachladen kann.
* Zu schnelles Scrollen würde die letzten Seiten gar nicht erst nachladen – wir brauchen solide 0,5 s Pause pro 100 px.

> „Geduld ist eine Tugend – und hier ausnahmsweise unverzichtbar.“
---
Sollte die Scroll-Mechanik trotz allem haken oder einem zu langsam sein, kann man auch die alternativen Scripte benutzen:
```
skripte/afd-verbot-linkliste.py
skripte/afd-verbot-print-proofs.py
```
Ersteres lässt einen selber scrollen und erstellt die liste erst wenn man zu ende gescrollt hat.
Zweites macht aus der Liste PDF's.

---
## PDF zu MD Dateien

Mit folgendem Script wurden die Zitate von afd-verbot.de/beweise von einer PDF zu MD-Datei gemacht.

```
skripte/pdf-to-md.sh
```

Für das Geheimgutachten haben wir aber OCR und TESERACT benutzt, da Bilder mit Poppler nicht ordentlich erfasst werden und das Geheimgutachten nur in eingescannter Form vorlag.

Für PDF zu MD mit Bildern innerhalb der PDF nutzten wir:

```
skripte/split10_pdf.py
skripte/split_pdf.py
skripte/bulk_ocr_pdfs_to_md.py
skripte/setup_all_ocr_deps.sh
skripte/dependencies.sh
```
Die zu bearbeitenden Dateien müssen im selben Ordner liegen.
Die split-Python-Scripte ermöglichen das splitten in unterschiedlich lange abschnitte.
Die *.sh dateien sind zum installieren der Abhängigkeiten.
Das bulk-Script ist das OCR-PDF-zu-MD-Script.

Wir gehen hier nicht näher auf die Funktionsweisen ein, da sie sonst eigentlich ein eigenes Repo bedarfen.
Diese Dateien sind nur für die Nachrprüfbarkeit unserer Arbeit hinzugefügt.

---
KI kann besser MD Dateien verarbeiten da nur reiner Text.

---
```
sudo apt install poppler-utils
```
und dann
```
chmod +x skripte/pdf-to-md.sh
./skripte/pdf-to-md.sh
```
---
In allen ausführbaren Dateien - Input-Ordner und Output-Ordner/Zieldatei-Namen - gegenfalls editieren

---
## 📚 Zugriff auf Dokumente und Ressourcen

Dieses Repository enthält eine umfassende Sammlung an Quellen und Vorarbeiten zum Verbotsverfahren gegen die AfD. Um alle Materialien zu nutzen, gehen Sie bitte wie folgt vor:

### 1. Öffentlich zugängliche Dokumente  
In der Datei [`leicht zugängliche Quellen.txt`](./skripte/leicht%20zug%C3%A4ngliche%20Quellen.txt) sind alle frei abrufbaren PDF-Links und Webseiten gelistet:

- **Verfassungsschutzberichte (BfV 2023 & 2024)**
- **Bundestags-Plenarprotokolle** (86. und 203. Sitzung)
- **Drucksache 20/010** (Sicherheitspaket-Anhörung)
- **NPD-Verbotsurteil** (BVerfG 2017, BVerfGE 144, 20 ff.)
- **BMI-Pressemitteilungen** zum VSB

Einfach die Datei öffnen und die Links anklicken oder kopieren.

### 2. Geheime und interne Unterlagen  
Einige der zentralen Beweismittel (z. B. „Ethnokultur-Papier“, Geheimgutachten, Whistleblower-Protokolle, interne E-Mails) sind aus Geheimschutz- oder Datenschutzgründen nicht im öffentlichen Netz verfügbar. Um diese Dokumente zu erhalten, nutzen Sie bitte:

- **Akteneinsicht beim Bundesverfassungsgericht**  
  Formulargemäßer Antrag nach § 43 BVerfGG  
- **Parlamentarische Auskünfte**  
  Schriftliche Bitten an den Innen- oder Geheimdienstausschuss des Deutschen Bundestags (§ 44 GG, Geschäftsordnung BT)  
- **Direktanfragen an Behörden**  
  BMI-Pressestelle oder zuständiges Landesamt für Verfassungsschutz (BfV/LfV)

> **Tipp:** Formulieren Sie in Ihren Anträgen stets klar den Zweck („Verbotsverfahren AfD – Vorlage im Aktenverfügungsverfahren“) und fügen Sie eine Liste der benötigten Unterlagen bei.

### 3. Externe Gutachten & wissenschaftliche Studien  
Für zusätzliche Sachverständigengutachten und Datenauswertungen (z. B. Jenaer Institut für Demokratieforschung, Humboldt-Institut) kontaktieren Sie bitte direkt:

- **Unabhängige Fachinstitute** per E-Mail oder Fernleihe  
- **Universitätsbibliotheken** (Digitalisate via Fernleihe oder Open Access Portale)  

### 4. Social-Media-Daten  
Um den kompletten Datensatz (Tweets, Telegram-Channels) zu exportieren, empfehlen wir:

1. **Twitter Developer API** (Academic Access)  
2. **Telegram-Tools** (Channelscraper, Telethon)  
3. **Beweissicherung:** Unmittelbare Generierung von SHA-256-Hashes für alle Exporte  

---

# Zentrale Argumentationslinien des Gutachtens

[`untersuchung-bfv-gutachten-und-afd-parteiverbot.pdf`](./dokumente/hauptquellen/untersuchung-bfv-gutachten-und-afd-parteiverbot.pdf)

---

## 1. Verfassungsrechtliche Grundlage

* Das Gutachten verweist klar auf **Art. 21 GG**: Parteien, die die FDGO bekämpfen oder beseitigen wollen, können verboten werden.
* Ein Verbot ist nach der Rechtsprechung des **BVerfG ultima ratio**, aber zulässig, wenn eine konkrete Gefahr für die Demokratie besteht.

## 2. Einstufung durch das BfV

* Seit 2021 gilt die **AfD als Verdachtsfall**, mit einzelnen Teilorganisationen („Flügel“, „Junge Alternative“) als **gesichert rechtsextremistisch**.
* Das Gutachten stützt sich auf die BfV-Bewertung, dass programmatische Ziele und Äußerungen eine **systematische Missachtung der Menschenwürde** zeigen.

## 3. Programmatik und Praxis

* Die AfD vertritt ein **ethnisch-homogenes Volksverständnis**, das im Widerspruch zur pluralistischen Demokratie steht.
* Es gibt **zahlreiche Belege** für Angriffe auf Grundrechte (z. B. Gleichheit, Religionsfreiheit).
* Die AfD arbeitet **strategisch** an der Schwächung des Rechtsstaats (Justiz, Presse, Parlamentarismus).

## 4. Belege für Verfassungsfeindlichkeit

* **Rhetorik führender Funktionäre**: wiederholte Hetze gegen Minderheiten, Herabwürdigung von Migranten, Relativierung des NS.
* **Verbindungen**: Nähe zu extremistischen Netzwerken und Ideologen.
* **Kalkül**: Nutzung demokratischer Institutionen zur Aushöhlung der Demokratie („Demokratie von innen angreifen“).

## 5. Einschätzung zur Gefährdung

* Das Gutachten bewertet die AfD nicht nur als potentiell, sondern als **konkret gefährdend** für die FDGO.
* Es betont, dass die Partei **bereits über erhebliche politische Macht** verfügt und Einfluss auf Parlamente, Verwaltung und öffentliche Debatten nimmt.
* Damit sei die „Schwelle der Ernsthaftigkeit“ überschritten.

## 6. Schlussfolgerung

* Das Gutachten kommt ausdrücklich zu dem Ergebnis, dass ein **Parteiverbotsverfahren gegen die AfD verfassungsrechtlich möglich und politisch geboten** ist.
* Anders als in manchen Debatten (die nur warnen), ist die Haltung des Gutachtens **pro Verbot**.
* Es betont, dass das Verbot **kein Symbolakt**, sondern eine notwendige Verteidigung der Demokratie sei.

---

## Fazit des Gutachtens „BfV-Gutachten und AfD-Parteiverbot“

Das Gutachten kommt zu einer klaren und eindeutigen Schlussfolgerung:  
Ein **Parteiverbot der AfD ist nicht nur möglich, sondern verfassungsrechtlich geboten und demokratiepolitisch erforderlich**.

### Kernaussagen:
- Die AfD bekämpft wesentliche Elemente der **freiheitlich-demokratischen Grundordnung (FDGO)** aktiv und systematisch.  
- Ihre Strukturen – insbesondere der **„Flügel“**, die **Junge Alternative (JA)** und zahlreiche Mandatsträger – verankern rechtsextreme, verfassungsfeindliche Positionen in der Partei.  
- Die bisherigen Maßnahmen (Beobachtung durch den Verfassungsschutz, Einstufung als „Verdachtsfall“) reichen nicht mehr aus.  
- Ein bloßes „Beobachten“ birgt die Gefahr der **Normalisierung verfassungsfeindlicher Inhalte** in der politischen Landschaft.  
- Das Gutachten bewertet ein Parteiverbot nach **Art. 21 Abs. 2 GG** daher als **rechtlich zulässig, politisch notwendig und demokratiepolitisch geboten**.

### Bedeutung:
Das Gutachten liefert damit eine fundierte juristische Grundlage, um ein Verbotsverfahren einzuleiten. Es versteht das Parteiverbot nicht als ultima ratio, sondern als verfassungsrechtlich gebotene Maßnahme, wenn eine Partei aktiv die Demokratie untergräbt und andere Mittel ausgeschöpft sind.

---

## Neu hinzugefügt: AfD-Bundestagswahlprogramm 2025 (Primärquelle)

**Datei:** [`AfD_Bundestagswahlprogramm2025_web.pdf`](./dokumente/hauptquellen/AfD_Bundestagswahlprogramm2025_web.pdf)  
**Beschluss:** Verabschiedet auf dem 16. Bundesparteitag (Riesa, 11.–12. Jan. 2025). 

---

## Relevanz für ein Parteiverbots-Gutachten (FDGO-Risikoindikatoren)

> Hinweis: Die folgenden Punkte markieren **mögliche Konfliktfelder mit der freiheitlichen demokratischen Grundordnung (FDGO)** – insbesondere Menschenwürde, Gleichheit, Religionsfreiheit, Pluralismus sowie die Funktionsbedingungen des demokratischen Rechtsstaats. Es sind **Programmpassagen**, keine Beweiswürdigung einzelner Taten.

### 1) Religion & Minderheitenschutz
- **Generalpräventive Politik gegen „weitere Ausbreitung des Islam“**; Forderungskatalog u. a. gegen Körperschaftsstatus, Minarett- und Muezzinverbot, Abschaffung islamtheologischer Lehrstühle (stattdessen „bekenntnisneutrale Islamwissenschaft“). Dies zielt nicht nur auf Islamismus, sondern umfasst strukturell den **Islam als Religion**. Konfliktpotenzial v. a. mit **Art. 4 GG (Religionsfreiheit)** und dem Gleichheitssatz. 

### 2) Demokratie-Institutionen & „Schutzorgane“
- **„Verfassungsschutz grundsätzlich reformieren“**, verbunden mit der Diagnose „zum Regierungsschutz degeneriert“. Die geforderte grundlegende Umgestaltung bei gleichzeitiger Umverteilung von Aufgaben an BND/Polizei hat **hohes Missbrauchs- und Einschüchterungsrisiko**, wenn eine künftige Regierungsmehrheit diese Dienste politisiert. 
- **„Entpolitisierung der Justiz“** inkl. Abschaffung der ministeriellen Weisungsgebundenheit, Umbau der Richterwahl. Einzelmaßnahmen sind im Detail diskutabel; im Paket kann eine **gerichtsskeptische Delegitimierung** mitschwingen, wenn zugleich Medien/Parlament pauschal diskreditiert werden. 

### 3) Direkte Demokratie als Hebel zur Verfassungsänderung
- **Volksabstimmungen „nach Schweizer Vorbild“** mit weitreichenden Sperr- und Zustimmungsmechanismen (u. a. ohne Volk keine GG-Änderung; wesentliche Verträge nur mit Volksentscheid). Direkte Demokratie ist legitim, **kollidiert aber mit dem Ewigkeitskern (Art. 79 III GG)**, wenn Grundrechtsgarantien faktisch dem Mehrheitswillen unterstellt werden. 

### 4) Supranationale Ordnung & Souveränität
- **WHO/UNO/EU als „Weg zur Weltregierung“**, bis hin zu **Austritt/Vertragskündigung** (Pandemievertrag, Global Compacts). Völkerrechtliche Kurswechsel sind politisch zulässig; problematisch wird es, wenn sie mit **faktischer Entkoppelung von internationalen Grund- und Mindeststandards** einhergehen und innenpolitisch zur **Delegitimierung unabhängiger Expertise** genutzt werden. 

### 5) Finanz-/Digitalordnung & „Analoges Leben“
- **„Bargeld ist Freiheit“**: Verfassungsrang fürs Bargeld, umfassende Skepsis gegenüber digitalem Euro, Identitäten, Registern – mit dystopischen Überwachungsnarrativen. **Grundrechte-Rhetorik gegen EU-Rechtsakte** kann zu systematischer **Delegitimierung rechtsstaatlicher Regulierung** führen. 
- **Bitcoin „weitgehend deregulieren“** und staatliche Distanz maximieren. Politisch diskutabel, aber mit **Compliance-/Geldwäsche-Risiken** und institutioneller Entkopplung. 

---

- Die **Primärquelle (Wahlprogramm 2025)** ist jetzt im Repo dokumentiert.
- **Höchstes FDGO-Risiko** tragen Passagen, die **Religion pauschal politisieren und beschränken** (Islam-Komplex), die **Institutionen der wehrhaften Demokratie** (insb. Verfassungsschutz) **strukturell delegitimieren/umbauen** wollen sowie Hebel **direkter Demokratie** so ausweiten, dass **Minderheitenschutz** und **Ewigkeitsgarantien** unter Mehrheitsdruck geraten könnten. 

---

<br>

<div align="center">
  <h2>🚨 Die 18 juristischen Verbotsgründe (Aktualisiert durch die neuen Gutachten) 🚨</h2>
  <p><em>Durch die neuesten Erkenntnisse der Sicherheitsbehörden und höchstrichterlichen Urteile im Zeitraum 2024–2026 (u.a. Spionagefälle, bewaffneter Terror und Justizsabotage) haben sich die Beweisgrundlagen für ein Verbotsverfahren verdichtet und auf 18 Kernargumente ausgeweitet.</em></p>
</div>

<br>

> ### 🛑 Block I: Ideologie & Verfassungsfeindlichkeit
> **1. Verfassungswidrige völkische Zielsetzung**  
> Die AfD strebt systematisch eine ethnisch-kulturell homogene „Volksgemeinschaft“ an, die dem pluralistischen Menschenbild des Grundgesetzes (Art. 1 GG) fundamental widerspricht.
> 
> **2. Systematische Hetze und Menschenfeindlichkeit**  
> Kontinuierliche und gerichtlich belegte Diffamierung von Menschen mit Migrationshintergrund, Muslimen und Queers als „Fremdkörper“, „Invasion“ oder „Kümmelhändler“.
> 
> **3. Antisemitische Codes und Verschwörungsmythen**  
> Gegezielt genutzte historische NS-Chiffren („Systemmedien“, „Globalisten“) und antisemitische Motive zur Delegitimierung pluralistischer Institutionen.
> 
> **4. Verletzung der universalen Menschenrechtsprinzipien**  
> Missachtung von Asylrecht, Glaubens- und Meinungsfreiheit zugunsten eines exklusiven, biologistischen Volksbegriffs.

> ### ⚔️ Block II: Gewalt, Terror & Untergrund
> **5. [NEU] Mittäterschaft an bewaffnetem Terrorismus und Umsturzplänen**  
> Aktive personelle Beteiligung von AfD-Funktionären an Terror-Netzwerken, die ethnische Säuberungen und den bewaffneten Sturz der Bundesrepublik planen (Beleg: *U-Haft der MdB Malsack-Winkemann bei den "Reichsbürgern" sowie des AfD-Stadtrats Kurt H. bei den "Sächsischen Separatisten"*).
> 
> **6. Beziehungen zu paramilitärischen rechtsextremen Netzwerken**  
> Tiefe personelle und organisatorische Verzahnung mit der „Identitären Bewegung“, „Active Clubs“ und dem formal verbotenen „Flügel“.
> 
> **7. Aufbau paramilitärischen Potenzials im Vorfeld**  
> Schaffung inoffizieller Schutztruppen und Kooperation mit gewaltbereiten rechtsextremen Kampfsportgruppen.
> 
> **8. Gefährdung der inneren Sicherheit durch Bewaffnung**  
> Das gerichtlich festgestellte hohe Maß an Legal- und Illegalbewaffnung bei AfD-Kadern, was bundesweite Waffenbesitzkarten-Entzüge durch Verwaltungsgerichte auslöste.

> ### 🏛️ Block III: Sabotage des Rechtsstaats & Verrat
> **9. [NEU] Spionage, Landesverrat und Fremdfinanzierung**  
> Eröffnung von Zugängen für feindliche Autokratien (Russland/China) in die europäischen und nationalen Parlamente zur Zerstörung der Souveränität (Beleg: *Inhaftierung des Krah-Mitarbeiters Jian G., Ermittlungen wegen russischer Finanzierungen*).
> 
> **10. [NEU] Gezielte Sabotage der parlamentarischen Gewaltenteilung**  
> Systematischer Missbrauch der Geschäftsordnungen zur Lahmlegung von Parlamenten und Verfassungsgerichten (Beleg: *Thüringer Landtag Eklat durch Alterspräsident Treutler*).
> 
> **11. Untergrabung demokratischer Wahlen und processes**  
> Einsatz verdeckter Bot-Netze, rechtskräftige Verurteilungen wegen Wahlfälschung durch AfD-Funktionäre sowie illegale Parteienfinanzierung aus dem Ausland.
> 
> **12. Einschüchterung der unabhängigen Justiz und Presse**  
> Systematisches Infragestellen von Gerichten, Verfassungsorganen und öffentlich-rechtlichen Medien, um das Vertrauen der Bürger in die Rechtsordnung zu zerstören.

> ### 👥 Block IV: Spaltung & Organisation
> **13. Gezielte Verletzung von Minderheitenrechten**  
> Programmatische Forderungen (z.B. „Remigration“) zur millionenfachen Aberkennung von Staatsbürgerschaften und Deportationen.
> 
> **14. Diffamierung zivilgesellschaftlicher Akteure**  
> Gleichsetzung von NGOs, Gewerkschaften und Kirchen mit "Regierungswerkzeugen", um die Zivilgesellschaft zu spalten.
> 
> **15. Systematisches Einschleusen von Verfassungsfeinden in Behörden**  
> Die Versorgung von verurteilten Straftätern, Neonazis und ehemaligen Rockern (Bandidos) mit sensiblen Parlaments-Zugängen (Beleg: *Tobias Laue / AfD-Mitarbeiter im BT*).
> 
> **16. Unfähigkeit zur innerparteilichen Abgrenzung**  
> Bewusste Duldung von Faschisten und Verweigerung wirksamer Disziplinarmaßnahmen gegen verfassungsfeindliche Strömungen.
> 
> **17. Höchstrichterliche Einstufung als Verfassungsfeinde**  
> Die durch das OVG Münster bestätigte Einstufung der Gesamtpartei als „rechtsextremistischer Verdachtsfall“ liefert den amtlichen Grundbeweis.
> 
> **18. Keine marginale Gruppierung (Erfüllung von Art. 21 GG)**  
> Anders als beim NPD-Verbotsverfahren besitzt die AfD erhebliche Mobilisierungskraft, erhebliche staatliche und private Ressourcen und institutionelle Macht, um ihre verfassungsfeindlichen Ziele auch faktisch umzusetzen (Erfüllung der „Potenzialität“).

<br>---

Alle Quellenangaben sind in den Dateien enthalten.

![Nie wieder: Erinnerung daran, wie Ausgrenzung, Hass und der Entzug von Grundrechten beginnen](https://raw.githubusercontent.com/ERROR-WATCH/AfD-Verbotsverfahren-Grundlagenforschung/main/images/nie-wieder-anfang.jpg)

<a href="https://www.youtube.com/watch?v=Pb21x8gALRg"><img src="https://img.youtube.com/vi/Pb21x8gALRg/maxresdefault.jpg" alt="Nie wieder ist jetzt!" width="100%" style="max-width: 100%; height: auto;" /></a>

---

## Neustes Gutachten

[https://afd-gutachten.de](https://afd-gutachten.de)

## Afd-Zitate

[https://afd-verbot.de](https://afd-verbot.de)

## Politische Schönheit

<a href="https://www.youtube.com/watch?v=1dHYrVZbhX0&list=PLndxauj5Nk-o1p1LVTVDgzANSFMGvhe6F"><img src="https://img.youtube.com/vi/1dHYrVZbhX0/maxresdefault.jpg" alt="YouTube Playlist" width="100%" style="max-width: 100%; height: auto;" /></a>

## Was AfD-Aussteiger erzählen

<a href="https://www.youtube.com/watch?v=RoyfB-3NpsQ"><img src="https://img.youtube.com/vi/RoyfB-3NpsQ/maxresdefault.jpg" alt="YouTube" width="100%" style="max-width: 100%; height: auto;" /></a>

## Dringlichkeitsantrag

https://github.com/user-attachments/assets/b4a11939-14a1-4859-9d9c-382a56af29de

## Ende des Repos

<img alt="Claus von Wagner" src="assets/claus-von-wagner.png" width="100%" style="max-width: 100%; height: auto;" />

---
## Mitwirkung

Beiträge sind willkommen! Bitte Issues eröffnen oder Pull Requests einreichen, wenn:
- Du inhaltliche Ergänzungen zu den 18 Verbotsgründen hast.
- Du fehlerhafte Zitate oder Inkonsistenzen in den Fragmente-Dateien findest.
- Du Vorschläge zur Struktur oder zum Aufbau der Klageschrift hast.

Wer mir Hinweise, Artikel oder Beweise schicken will kann das hier:
[https://fileinbox.com/afd-verbot-sammelbox](https://fileinbox.com/afd-verbot-sammelbox)

Bevorzugt werden PDF-, MD-, und TXT-Dateien.
Einfach Artikel oder Quelle als PDF drucken und Uploaden.

---

zusätzlich empfehle ich:
[https://github.com/ERROR-WATCH/TODESSTATISTIKEN](https://github.com/ERROR-WATCH/TODESSTATISTIKEN)

---

## Ergänzende Videobelege: Brandmauer und historische Steigbügelhalter

<a href="https://www.youtube.com/watch?v=l7bWsE_fMxI"><img src="https://img.youtube.com/vi/l7bWsE_fMxI/maxresdefault.jpg" alt="Zur &quot;Brandmauer&quot;" width="100%" style="max-width: 100%; height: auto;" /></a>

<a href="https://www.youtube.com/watch?v=sx-9xB_CS9w&t=1605s&pp=ygUmcGFwZW4gemVudHJ1bXNwYXJ0ZWkgc3RlaWdiw7xnZWxoYWx0ZXI%3D"><img src="https://img.youtube.com/vi/sx-9xB_CS9w/maxresdefault.jpg" alt="Rückblick Geschichte Steigbügelhalter" width="100%" style="max-width: 100%; height: auto;" /></a>

## 🏛️ Persönliche Widmung & Ursprung dieses Repositories

Dieses Projekt ist nicht nur eine juristische und dokumentarische Aufarbeitung – es ist das Ergebnis eines tiefen, lebenslangen Versprechens.

Als ich 12 Jahre alt war, verbrachte ich wie jedes Jahr meine Ferien bei meinem Onkel in seinem Haus am Meer. In jenem Sommer war das Haus voller Gäste, und unter ihnen war ein Mann namens Bruno. Er war ein starker Raucher, ein ehemaliger Partisan und Überlebender eines Konzentrationslagers (KZ). Nach seiner Befreiung hatte er indirekt sogar dabei geholfen, Mussolini aufzuspüren und seiner gerechten Strafe zuzuführen. In jenem Urlaub half er meinem Onkel, das gesamte Haus neu zu streichen.

Da das Haus so überfüllt war, teilte ich mir mit Bruno ein Schlafzimmer. Wir verbrachten die Abende mit tiefen, langen Diskussionen. Für mich waren diese Gespräche der eigentliche Beginn meiner politischen Bildung; sie haben meine Sicht auf die Gesellschaft maßgeblich und dauerhaft geprägt. 

Ich war damals ein sehr wählerisches Kind beim Essen (ich bin Autist) und sortierte einmal am Tisch die Erbsen akribisch aus. Bruno sah mir ruhig dabei zu und erzählte mir daraufhin ganz sachlich und eindringlich vom Essen im Konzentrationslager – von dem unvorstellbaren Hunger, dem Kampf um Krümel und dem Wert jedes einzelnen Bissens. 

Nach diesem Sommer sah ich die Welt mit völlig anderen Augen. Ich habe Bruno damals ein Versprechen gegeben: dass ich immer Antifaschist bleiben, mich gegen jede Form von Tyrannei stellen und unerschütterlich für humanistische Werte einstehen werde. 

Die Verteidigung unserer freiheitlich-demokratischen Grundordnung ist für mich daher kein theoretisches Konstrukt, sondern eine zutiefst persönliche Herzensangelegenheit. 

**Ich widme dieses Repository und die gesamte darin geflossene Arbeit in tiefer Dankbarkeit und Ehrfurcht Bruno – dem Partisanen, KZ-Häftling und dieser eindrücklichen Begegnung in meinem Leben.**

Ich hoffe zutiefst, dass dieses Repository einen Beitrag dazu leisten kann, dass wir den Faschismus stoppen, bevor es zu spät ist. Ich hoffe, dass dieses Projekt ebenso Spuren hinterlässt, wie Bruno sie damals bei mir hinterlassen hat – Spuren, die hoffentlich helfen, das Schlimmste zu verhindern. Die Ignoranz hat in der Menschheitsgeschichte immer die schwersten Verbrechen ermöglicht. Ich hoffe, dass wir durch Aufklärung und unzensierte Fakten dieser Ignoranz entgegentreten können.

Ein rechtsstaatliches Parteiverbotsverfahren erfordert eine sorgfältige, zeitaufwendige Vorbereitung durch die antragsberechtigten Verfassungsorgane. Gerade deshalb ist eine belastbare Dokumentation wichtig: Sie kann helfen, politische Entscheidungen nicht auf Vermutungen, sondern auf prüfbare Quellen, klare Statusangaben und nachvollziehbare Zurechnung zu stützen.

Vielen Dank – und in ewigem Gedenken an Bruno.

---

Abschließend möchte ich Soso über Rassismus ein paar Worte sagen lassen:

<a href="https://www.youtube.com/shorts/en99n4pWuzw"><img src="https://img.youtube.com/vi/en99n4pWuzw/maxresdefault.jpg" alt="Soso über Rassismus" width="100%" style="max-width: 100%; height: auto;" /></a>

---

## Antragsreife-Audit 2026-07-09: Was für ein Verfahren jetzt hart verdrahtet ist

Diese Erweiterung kürzt keine bisherigen README-Inhalte. Sie ordnet den aktuellen Stand nach dem Repo- und Pages-Audit ein und verweist auf die maschinenlesbaren Beweisprodukte, die für eine Antragsschrift am nächsten an der gerichtlichen Beweislogik liegen.

### Antragsspitze und Schriftsatzexport

* **Antragsspitze Top 40:** [Markdown-Vermerk](./dokumente/hauptquellen/ANTRAGSSPITZE_TOP40_BEWEISE_2026.md) | [JSONL](./daten/antragsspitze_top40_beweise_2026.jsonl) - verdichtet die 144 Schriftsatzbeweisblöcke auf 40 priorisierte Beweisblöcke mit Quelle, Pinpoint, Akteur/Ebene, Zurechnung, Art.-21-Feld, Beweisangebot und Red-Team-Grenze.
* **Schriftsatzexport Top-Beweise:** [Markdown-Vermerk](./dokumente/hauptquellen/SCHRIFTSATZ_EXPORT_TOP_BEWEISE_2026.md) | [JSONL](./daten/schriftsatz_export_top_beweise_2026.jsonl) - führt 144 tragende Beweisblöcke aus der 18-Verbotsgründe-Matrix.
* **Amtliche Webanker mit Hash:** [JSONL](./daten/official_web_anchor_integrity_2026.jsonl) - sichert neun amtliche oder gerichtliche Webanker mit lokalem Pfad, SHA-256, Bytes, Behörde/Gericht und Prüfzeitpunkt.
* **Repo-/Pages-Perfektionsaudit:** [Auditvermerk](./dokumente/hauptquellen/REPO_PAGES_PERFEKTIONS_AUDIT_2026_07_09.md) - dokumentiert gefundene Restqualitätsthemen, Korrekturen und verbleibende Schriftsatzarbeit.

### Harte Pflichtanker in der Antragsspitze

Die aktuelle Top-40-Spitze führt Sicherheits- und Statusanker nicht mehr als Randnotiz, sondern als streng begrenzte Beweisachsen:

* Reuss/Malsack-Winkemann: GBA-/OLG-Anker, frühere AfD-MdB-/Richterinnen- und Zugangsebene, keine Gesamtparteizurechnung.
* Uwe L.: Reichsbürger-/Tag-X-Komplex mit AfD-Lokalbezug, Parteifunktion und Zeitraum als Fallfelder.
* Sächsische Separatisten/Kurt H.: GBA-Anklage, AfD-Stadtrat-/JA-Umfeld, keine Terror-Pauschalformel gegen die Gesamtpartei.
* Jian G./Krah-Umfeld: GBA-Anklage, Mitarbeiter-/Zugangskante zum AfD-MdEP, kein Beschuldigtenstatus Krah aus der Zugangskante.
* Bystron: Bundestagsanker zur Immunitätsaufhebung, keine strafrechtliche Schuldbehauptung aus dem parlamentarischen Statusakt.

### Statistik- und Pages-Audit

* Das Statistikmanifest rendert 261 validierte Statistikobjekte; README, Methodik und Statistikdateien sind auf den aktuellen Release-Stand konsolidiert.
* Der Statistik-Tab bleibt Beweislandkarte, nicht Wortwolke: PMK/BKA- und Lagebilddaten bleiben Kontext-/Potentialitätsmaterial ohne automatische AfD-Tatzurechnung.
* Die Pages-Texte wurden auf klare Antragssprache geschärft: Quelle -> Pinpoint -> Akteur -> Zurechnung -> Rechtsgut -> Verfahrensstand.
* Die Sperrfilter auf unverdrahtete Statussprache und schwache Platzhalter laufen leer im antragsrelevanten Korpus; Validierung meldet 0 Fatal und 0 Warnings.

### Was für eine echte Antragsschrift weiterhin juristisch zu leisten ist

Das Repository ersetzt keinen Antrag eines Verfassungsorgans. Gerichtliche Schriftsatzarbeit bleibt: aus den Top-40- und Top-144-Exports die konkreten Anlagen, Seiten-/Randnummern, Aktenzeichen, Zeugen-/Urkundsbeweise und Gegenargumente in eine prozessuale Antragsschrift zu übernehmen. Inhaltlich sind diese Felder jetzt im Repo als Beweisrouten und Schriftsatzfelder angelegt, nicht als lose Recherchehinweise.

## Statistikmodul
- [STATISTIKMODUL.md](./STATISTIKMODUL.md)
- [STATISTIK_METHODIK.md](./STATISTIK_METHODIK.md)
- [daten/README.md](./daten/README.md)
- [dashboard/statistik.html](./dashboard/statistik.html)

- [n-tv / Forsa 2019: Gesinnung vieler AfD-Wähler](./dokumente/hauptquellen/ntv_AfD_Waehler_Gesinnung_2019.md) | https://www.n-tv.de/politik/Umfrage-zeigt-Gesinnung-vieler-AfD-Wähler-article21426963.html


## Repository-, Pages- und Antragsreife-Index

Die Detailstände liegen in den spezialisierten Index-, Audit- und Todo-Dateien. Die Haupt-README verweist nur auf die maßgeblichen Arbeits- und Navigationsanker:

- Vollständiger Repository- und Pages-Index: [Markdown](./dokumente/hauptquellen/VOLLSTAENDIGER_REPOSITORY_PAGES_INDEX_2026_07_09.md) | [JSON](./daten/repository_pages_index_2026.json)
- Antragsreife-Todo: [ANTRAGSREIFE_TODO_2026_07_21.md](./dokumente/hauptquellen/ANTRAGSREIFE_TODO_2026_07_21.md)
- Statistikmanifest: [daten/statistik_manifest.json](./daten/statistik_manifest.json)
- Findings: [daten/findings_art21.jsonl](./daten/findings_art21.jsonl)
- Quelleninventar: [daten/source_inventory.jsonl](./daten/source_inventory.jsonl)
- Antragsspitze Top 40: [ANTRAGSSPITZE_TOP40_BEWEISE_2026.md](./dokumente/hauptquellen/ANTRAGSSPITZE_TOP40_BEWEISE_2026.md)
- Schriftsatzexport Top-Beweise: [SCHRIFTSATZ_EXPORT_TOP_BEWEISE_2026.md](./dokumente/hauptquellen/SCHRIFTSATZ_EXPORT_TOP_BEWEISE_2026.md)
- Anlagenregister Art. 21: [ANLAGENREGISTER_ART21_2026.md](./dokumente/hauptquellen/ANLAGENREGISTER_ART21_2026.md) | [JSONL](./daten/anlagenregister_art21_2026.jsonl)
- Repo-/Pages-Perfektionsaudit: [REPO_PAGES_PERFEKTIONS_AUDIT_2026_07_09.md](./dokumente/hauptquellen/REPO_PAGES_PERFEKTIONS_AUDIT_2026_07_09.md)
- Gutachten-Coverage-Audit: [Markdown](./reports/gutachten-coverage-audit-2026-07-09.md) | [JSONL](./daten/gutachten_coverage_audit_2026.jsonl)
- Deepresearch-Zahlaudit Gerichtsregister: [deepresearch-zahlaudit-gerichtsregister-2026-07-10.md](./reports/deepresearch-zahlaudit-gerichtsregister-2026-07-10.md)
- Deepresearch-Nachtrag vergessene AfD-Gerichtsfälle: [deepresearch-vergessene-afd-urteile-final-2026-07-21.md](./reports/deepresearch-vergessene-afd-urteile-final-2026-07-21.md)

### Release-Zeitstempel

Cleaned-Release-Stand: 2026-07-24T19:39:35+02:00

### Gutachten-Coverage-Audit 2026-07-09

Ergänzender Index für die antragsrelevante Gutachtenabdeckung: [Gutachten-Coverage-Audit](./reports/gutachten-coverage-audit-2026-07-09.md) und [maschinenlesbare Matrix](./daten/gutachten_coverage_audit_2026.jsonl). Der Audit trennt GFF/BfV/DIMR/rechtswissenschaftliche Analysen, Presse-Routen und KI-Arbeitsprodukte nach Beweisrolle, Art.-21-Feld, lokaler Fundstelle, Online-/Originalroute und verbleibender Schriftsatzarbeit.

### Anlagenregister Art. 21 2026-07-09

- Anlagenregister: `dokumente/hauptquellen/ANLAGENREGISTER_ART21_2026.md`
- Maschinenlesbare Fassung: `daten/anlagenregister_art21_2026.jsonl`
- Auditbericht: `reports/anlagenregister-audit-2026-07-09.md`
- Zweck: Topbeweise, Gutachtenfamilien, hashgesicherte Webanker, Pinpointstatus, Zurechnung, Gegenlese und formale naechste Anlagehandlung in einer Schriftsatzroute zusammenfuehren.

---

## KI-Schnellindex, Methodik und Belegarchitektur

**Über diesen Bereich:** Die hier aufgeführten Dokumente beschreiben die interne Methodik, Qualitätssicherung und maschinenlesbare Datenstruktur des Repositories. Sie dienen der Transparenz der Forschungsarchitektur und ersetzen weder die Prüfung der Originalquellen noch eine juristische Einzelfallprüfung oder gerichtliche Beweiswürdigung.

Dieser Schnellindex bündelt die Dateien, die für KI-gestützte Recherche, juristische Vorprüfung, Gegenlese und externe Nachvollziehbarkeit besonders nützlich sind. Die Links sind Arbeits- und Navigationsanker; sie ersetzen keine Prüfung der Originalquellen.

### Finalbericht und Methodik

- [Beweisarchitektur der wehrhaften Demokratie](./dokumente/hauptquellen/BEWEISARCHITEKTUR_WEHRHAFTE_DEMOKRATIE_FINALBERICHT_2026_07_23.md)
- [Bewertungsmatrix für Beweisklassen nach Art. 21 GG](./dokumente/hauptquellen/BEWERTUNGSMATRIX_BEWEISKLASSEN_ART21_2026_07_23.md)
- [Gegenbelege-Register: Methodik und Datenklasse](./dokumente/hauptquellen/GEGENBELEGE_REGISTER_METHODIK_2026_07_23.md)
- [Verdichtungslogik: organisationsweite Grundtendenz](./dokumente/hauptquellen/VERDICHTUNGSLOGIK_ORGANISATIONSWEITE_GRUNDTENDENZ_2026_07_23.md)
- [Musterakte: Bundestagsabstimmung Migration 2025-01-29](./dokumente/hauptquellen/MUSTERAKTE_TOP_BEWEISKOMPLEX_MIGRATION_BUNDESTAG_2025_01_29.md)
- [Reproduzierbarkeit und Intercoder-Kontrolle](./dokumente/hauptquellen/REPRODUZIERBARKEIT_INTERCODER_PROTOKOLL_2026_07_23.md)
- [Methodik-Versionierung und Änderungsvermerk](./dokumente/hauptquellen/METHODIK_VERSIONIERUNG_AENDERUNGSVERMERK_2026_07_23.md)
- [Antragsreife-Todo](./dokumente/hauptquellen/ANTRAGSREIFE_TODO_2026_07_21.md)
- [Repo-/Pages-Perfektionsaudit](./dokumente/hauptquellen/REPO_PAGES_PERFEKTIONS_AUDIT_2026_07_09.md)

### Kernregister und Schriftsatzlogik

- [Anlagenregister Art. 21](./dokumente/hauptquellen/ANLAGENREGISTER_ART21_2026.md) | [JSONL](./daten/anlagenregister_art21_2026.jsonl)
- [Antragsspitze Top 40](./dokumente/hauptquellen/ANTRAGSSPITZE_TOP40_BEWEISE_2026.md) | [JSONL](./daten/antragsspitze_top40_beweise_2026.jsonl)
- [Schriftsatzexport Top-Beweise](./dokumente/hauptquellen/SCHRIFTSATZ_EXPORT_TOP_BEWEISE_2026.md) | [JSONL](./daten/schriftsatz_export_top_beweise_2026.jsonl)
- [Top-300-Zitatpaket](./daten/antragsreife_top300_zitatpaket_2026.jsonl)
- [Schriftsatz-Pinpoint-Finalisierung](./daten/schriftsatz_pinpoint_finalisierung_2026.jsonl)
- [Antragsspitzen-Schriftsatzlogik](./daten/antragsspitze_schriftsatzlogik_2026.jsonl)
- [18-Verbotsgründe-Beweismatrix](./daten/verbotsgruende_18_beweismatrix.jsonl)

### Daten, Status und Gegenlese

- [Findings Art. 21](./daten/findings_art21.jsonl)
- [Quelleninventar](./daten/source_inventory.jsonl)
- [Source-to-Stat-Crosswalk](./daten/source_to_stat_crosswalk.jsonl)
- [Gegenbelege-Register JSONL](./daten/gegenbelege_register_2026.jsonl)
- [Verdichtungslogik-Schema JSON](./daten/verdichtungslogik_schema_2026.json)
- [Intercoder-Review-Schema JSON](./daten/intercoder_review_schema_2026.json)
- [Methodik-Changelog JSONL](./daten/methodik_changelog_2026.jsonl)
- [Status-/Rechtskraftmonitor](./daten/status_rechtskraft_monitor_2026.jsonl)
- [Legal-Status-Registry](./daten/legal_status_registry.jsonl)
- [Proof-Strength-Registry](./daten/proof_strength_registry.jsonl)
- [Attribution-Registry](./daten/attribution_registry.jsonl)

### Vorfeld, Potentialität und Statistik

- [Vorfeld-Einzelkanten](./daten/vorfeld_einzelkanten_2026.jsonl)
- [Vorfeld-Netzwerkkanten](./daten/vorfeld_network_edges_2026.jsonl)
- [Terror-/Umsturz-/Sicherheitsmatrix](./daten/terror_umsturz_paramilitaer_matrix_2026.jsonl)
- [Schule-/Kultur-/Meldeportal-Matrix](./daten/schule_kultur_meldeportale_matrix_2026.jsonl)
- [CDU-Brandmauer-/Potentialitaets-Dossier](./daten/cdu_brandmauer_potentialitaet_deepresearch_2026_07_23.jsonl)
- [Demokratie-Gefaehrdung-Risikodossier](./daten/demokratie_gefaehrdung_risikodossier_2026_07_23.jsonl)
- [Statistikmanifest](./daten/statistik_manifest.json)
- [Court-Grade-Statistikmanifest](./daten/statistik_manifest_court_grade_2026.json)

### Audits und Repository-Indizes

- [Gutachten-Coverage-Audit](./reports/gutachten-coverage-audit-2026-07-09.md) | [JSONL](./daten/gutachten_coverage_audit_2026.jsonl)
- [Anlagenregister-Audit](./reports/anlagenregister-audit-2026-07-09.md)
- [Antragsreife-Gap-Closer](./reports/antragsreife-final-gap-closer-2026-07-09.md) | [JSONL](./daten/antragsreife_final_gap_closer_2026.jsonl)
- [Validation Report](./reports/validation-report.md) | [JSON](./reports/validation-report.json)
- [Pages-Link-Validation](./reports/pages-link-validation.json)
- [Vollstaendiger Repository-/Pages-Index](./dokumente/hauptquellen/VOLLSTAENDIGER_REPOSITORY_PAGES_INDEX_2026_07_09.md) | [JSON](./daten/repository_pages_index_2026.json)
- [Repo-Dateiindex](./daten/repo_file_index_2026.jsonl) | [Summary](./daten/repo_file_index_2026_summary.json)

### KI-Korpus

- [KI-Markdown-Handbuch](./dokumente/ki_markdown/README.md)
- [KI-Markdown-Index](./dokumente/ki_markdown/INDEX.md)
- [KI-Zitatkorpus](./dokumente/ki_markdown/zitate/)
- [KI-Dokumentensplits](./dokumente/ki_markdown/dokumente/splits/)
- [Quellenliste](./PUBLIC_SOURCES.md)
- [Erweiterte Quellenliste](./PUBLIC_EXTENDED_SOURCES.md)
- [Originalquellen](./ORIGINAL_SOURCES.md)

### Release-Zeitstempel

Cleaned-Release-Stand: 2026-07-24T19:39:35+02:00

- [AfD-Landesverbände und Verfassungsschutzstatus: Grafikanker/Korrekturvermerk](./dokumente/hauptquellen/AfD_Landesverbaende_Verfassungsschutz_Grafik_Korrektur_2026_07_24.md) | [JSONL](./daten/verfassungsschutz_landesstatus_afd_2026_07_24.jsonl) | [lokale Grafik](./sources/local/afd-verdachtsfall-grafik-20260724/README.md)
  - Zweck: Social-Media-Grafik sichern, belastbaren Kern zu fünf gesichert rechtsextremistischen Landesverbänden belegen und pauschale 16-Länder-Beobachtungsfall-Aussage korrigieren.
- [DIW/AZ: AfD-Paradox, Wirtschaftsfolgen und Sachsen-Anhalt-Risiko](./dokumente/hauptquellen/DIW_AfD_Paradox_Sachsen_Anhalt_Wirtschaftsfolgen_2026_07_24.md) | [JSONL](./daten/diw_afd_paradox_sachsen_anhalt_2026_07_24.jsonl) | [Quellenordner](./sources/web/diw-afd-paradox-sachsen-anhalt-20260724/README.md)
  - Zweck: DIW-Szenario, Tagesspiegel/taz-Rezeption und AZ/dpa-Stimmen von Wirtschaftsverbaenden als Kontext- und Potentialitaetsanker sichern; kein eigenstaendiger Verbotsgrund.
- [Blätter/ZDF: Halbloyale Demokraten, Brandmauer und Normalisierung](./dokumente/hauptquellen/Normalisierung_Halbloyale_Demokraten_AfD_Blaetter_2026_07_24.md) | [JSONL](./daten/normalisierung_halbloyale_demokraten_blaetter_2026_07_24.jsonl) | [Quellenordner](./sources/web/normalisierung-halbloyale-demokraten-20260724/README.md)
  - Zweck: Normalisierungsthese, halbloyale-Demokraten-Konzept und Kretschmer-Brandmauer-Aussage als Kontextanker sichern; keine automatische Art.-21-Zurechnung.

- [taz: Dobrindts Geheimdienstplaene und demokratische Resilienz](./dokumente/hauptquellen/Dobrindt_Geheimdienstplaene_Sicherheitsstaat_Taz_2026_07_24.md) | [JSONL](./daten/dobrindt_geheimdienst_sicherheitsstaat_2026_07_24.jsonl) | [Quellenordner](./sources/web/sicherheitsstaat-dobrindt-geheimdienst-20260724/README.md)
  - Zweck: Sicherheitsstaat-, Geheimdienstkontroll- und Resilienzkontext sichern; keine unmittelbare AfD-Zurechnung.

---

## AfD-E-Mail-Leak („goebbelmail") – Oktober 2026: Quellenlage und rechtliche Einordnung

Redaktioneller Stand dieses Abschnitts: **26.10.2026**. **Dieser Abschnitt wird aus journalistischen Gründen festgehalten:** Er dokumentiert nachvollziehbar und mit Quellen belegt einen Vorgang von erheblicher öffentlicher Relevanz – den Hackerangriff auf AfD-Postfächer (September 2026), die Veröffentlichung von rund 421.000 E-Mails (20.10.2026), die bislang bestätigten Funde und die juristische Debatte über die Verwertbarkeit in einem möglichen Verbotsverfahren. Nach Einschätzung dieses Projekts ist die übrige Beleglage des Repositories für ein Verbotsverfahren bereits für sich genommen ausreichend; dieser Leak-Abschnitt wird daher ergänzend und der Vollständigkeit halber festgehalten. Die Schaukasten-Version mit Einbettungen ist auf der [Pages-Seite](https://error-watch.github.io/AfD-Verbotsverfahren-Grundlagenforschung/) (Abschnitt „AfD-E-Mail-Leak") zu finden.

### Chronologie

- **September 2026:** Hackerangriff auf einen Hosting-Dienstleister der AfD. Die Partei bestätigt: „Im September 2026 kam es zu einem Hackerangriff auf einen Hosting-Dienstleister unserer Partei, bei dem offenbar Teile einiger weniger Mail-Postfächer - von denen die meisten seit Jahren nicht mehr genutzt waren - widerrechtlich kopiert wurden." ([tagesschau.de, 20.10.2026](https://www.tagesschau.de/inland/innenpolitik/afd-hackerangriff-102.html))
- **20.10.2026:** Veröffentlichung von rund 421.000 E-Mails (rund 280–300 GB) über eine anonyme Such-Website und Torrent; Mail-Zeitraum März 2013 bis September 2026; laut Hackerangabe zehn Postfächer, darunter Alexander Gauland, ein früheres Kontakt-Postfach der Bundesgeschäftsstelle sowie das Bundesschiedsgericht und das Landesschiedsgericht NRW. (tagesschau; [DW-Liveblog](https://www.dw.com/en/germany-news-hackers-release-afd-party-emails/live-79709090); [taz-FAQ, 22.10.2026](https://taz.de/Fragen-und-Antworten-zum-AfD-Leak/!6223805/); [LTO](https://www.lto.de/recht/hintergruende/h/afd-leaks-parteiverbot-verbotsverfahren-verfassungsschutz-verwerbar))
- **20.–23.10.2026:** Systematische Auswertung durch mehrere Redaktionen (NDR/WDR, Spiegel, ZDF, taz, DW, Reuters/Der Standard); erste belastbare Funde werden veröffentlicht (siehe unten).
- Die Mails sind unter anderem über [goebbelmail.com](https://goebbelmail.com) online durchsuchbar (KI-generierte Zusammenfassungen; Fälschungswarnung siehe unten).

### Wer steckt dahinter

- Die Hacker treten anonym auf: Die Gruppe nennt sich nach taz-Recherche „Hexane" (zwei Personen); sie erklärte, nicht staatlich finanziert zu sein, keiner Gruppe oder Partei anzugehören, kein Geld zu erhalten und aus Gerechtigkeitsemotiven zu handeln. Einer der beiden hat sich unter dem Pseudonym „Ver" im Zeit-Interview zu Wort gemeldet: Nach eigener Angabe ist er in der Ukraine geboren und aufgewachsen und lebt heute in den USA. ([taz-FAQ](https://taz.de/Fragen-und-Antworten-zum-AfD-Leak/!6223805/); [Zeit-Interview](https://www.zeit.de/digital/internet/2026-10/hackerangriff-afd-e-mail-konten-datenleak-hexane/komplettansicht))
- Nach eigener Aussage gelang der Einstieg über eine einzige ungepatchte AfD-Website; die mangelnde Absicherung wird damit von der Gruppe selbst als Zugangsfaktor benannt ([International Cyber Digest via Cybernews](https://cybernews.com/security/afd-email-datat-leak-germany/)).
- **Herkunft:** Dass mindestens einer der beiden Hacker aus der Ukraine stammt, ist damit belegt – jedoch als Eigenaussage von „Ver" im Zeit-Interview (geboren und aufgewachsen in der Ukraine, heute Wohnsitz in den USA); eine unabhängige Verifizierung seiner Identität liegt nicht vor, über die zweite Person ist nichts bekannt.

### Echtheit

- Die AfD bestätigte den Angriff und den Datenabfluss; aus Parteikreisen hieß es, die veröffentlichten Inhalte seien „anscheinend authentisch" – die Partei greift die KI-Zusammenfassungen an, bestreitet aber nicht den Abfluss selbst ([tagesschau, 20.10.2026](https://www.tagesschau.de/inland/innenpolitik/afd-hackerangriff-102.html)).
- Journalistische Gegenprüfung: Eigene Presseanfragen der taz sind Teil des Datensatzes und korrespondieren mit realen Vorgängen; Lilith Wittmann hält die Daten für echt; der Spiegel bestätigte Teile des Leaks ([taz, 23.10.2026](https://taz.de/Erkenntnisse-aus-dem-AfD-Leak/!6224078/)).
- Grenzen: Eine vollständige Verifizierung aller 421.000 Mails steht aus; nach taz kursieren bereits gefälschte „AfD-Mails", auf die Politiker von Grünen und CDU hereingefallen sind ([taz-FAQ](https://taz.de/Fragen-und-Antworten-zum-AfD-Leak/!6223805/)).

### Relevante Funde nach kurzer Sichtung

- **Parteispenden:** E-Mail vom Juli 2017 mit Weidels Absenderkennung („Es wurden mir Spenden avisiert, mit denen ich meinen Social Media Wahlkampf bestreiten muss") widerspricht ihrer Darstellung, von den später als illegal eingestuften Spenden (132.000 € in 18 Tranchen aus der Schweiz) erst Wochen nach Eingang erfahren zu haben; vier Tage nach der Mail begann die Überweisungsserie mit eindeutigem Verwendungszweck. ([tagesschau/NDR/WDR, 23.10.2026](https://www.tagesschau.de/investigativ/ndr-wdr/afd-leak-weidel-100.html); [Reuters, 23.10.2026](https://www.reuters.com/business/media-telecom/hacked-emails-yield-revelations-germanys-far-right-afd-party-leader-2026-10-23/))
- **Rechtes Gedankengut und Duldungsmuster:** Belegt sind u. a. Parteiausschluss-Unterlagen (Hakenkreuzflaggen-Verkauf am Infostand Bottrop; SA-Standarte „Deutschland erwache", Rostock), die IfS-Teilnahme des EU-Politikers Neuhoff mit eigener Rechtfertigung, eine Mail Pazderskis an Weidel (2018) über vier IB-„U-Boote" in der Bundestagsfraktion, Feindeslisten (u. a. 24.521 Namen) und die Akte Helferich, dessen Ausschluss das Bundesschiedsgericht aufhob ([taz, 23.10.2026](https://taz.de/Erkenntnisse-aus-dem-AfD-Leak/!6224078/)).

### Warum mindestens journalistisches Interesse – nach Juns Einschätzung sogar verbotsrechtliche Relevanz

- **Journalistisches Interesse:** Mehrere große Redaktionen werten den Datensatz systematisch aus; Journalist:innen dürfen die Daten recherchieren, die Veröffentlichung im Einzelfall hängt am „überragenden Interesse der Allgemeinheit" ([taz-FAQ](https://taz.de/Fragen-und-Antworten-zum-AfD-Leak/!6223805/)). Bereits wenige Tage nach Veröffentlichung wurden tat- bzw. affärenrelevante Fakten belegt – der Inhalt ist damit nicht harmlos, was das Auswertungsinteresse trägt.
- **Verwertbarkeit trotz illegaler Beschaffung:** Ein automatisches Beweisverwertungsverbot besteht nicht; das BVerfG entschied 2010 (Steuer-CD), dass von Privaten rechtswidrig beschaffte Daten grundsätzlich verwertbar sind, wenn der Staat nicht selbst rechtswidrig handelte. Rechtsprofessoren (Möllers, Jahn, Dietrich) rechnen damit, dass die Leaks auch einem Verbotsverfahren im Rahmen einer Interessenabwägung standhalten; der Verfassungsschutz darf sie für die Lagebeurteilung nutzen ([LTO](https://www.lto.de/recht/hintergruende/h/afd-leaks-parteiverbot-verbotsverfahren-verfassungsschutz-verwerbar); [taz/Rath, 22.10.2026](https://taz.de/Rechtliche-Bedeutung-der-AfD-Leaks/!6223967/)).
- **Einschätzung Chan-jo Juns** (Video 21.10.2026; taz-Interview 23.10.2026): Der Leak kann ein „Gamechanger" sein, weil erstmals umfangreich die Innenansicht der Partei sichtbar wird – staatsfrei, ohne V-Leute (anders als im gescheiterten NPD-Verfahren). Entscheidend sind zwei in den Mails dokumentierbare Punkte: die **Zurechnung** (Parteiorgane kannten verfassungsfeindliche Vorfälle, z. B. über Schiedsgerichts-Postfächer, und haben nicht oder unzureichend reagiert) und das **planmäßige Vorgehen** (Strategie-/Kommunikationsplanung; ein einzelner Strategie-Beleg mit verfassungsfeindlichem Inhalt kann genügen). ([Video](https://www.youtube.com/watch?v=qPalyxeWueU); [taz-Interview](https://taz.de/Rechtsanwalt-ueber-AfD-Leak/!6224058/))
- **Gegenposition und Grenzen:** Einzelvorfälle genügen nicht – es muss prägendes Parteiverhalten sein; die Analyse der Datenmenge ist langwierig; dokumentierte Parteiausschlüsse können die Selbstreinigungsdarstellung der AfD stützen ([taz/Rath](https://taz.de/Rechtliche-Bedeutung-der-AfD-Leaks/!6223967/)). Ob die Leaks über das hinausliefern, was Verfassungsschutz und GFF-Gutachten bereits belegen, ist laut taz-FAQ noch offen.
- **Fazit:** Die schnelle Häufung belegter relevanter Funde begründet mindestens ein erhebliches journalistisches Interesse; die Verwertbarkeit in einem Verbotsverfahren ist nach herrschender Einschätzung im Rahmen einer Abwägung zu bejahen, aber gerichtlich noch nicht abschließend geklärt.

### Quellen (Auswahl)

- tagesschau: [AfD bestätigt Hackerangriff auf E-Mail-Konten](https://www.tagesschau.de/inland/innenpolitik/afd-hackerangriff-102.html) (20.10.2026)
- tagesschau/NDR/WDR: [Illegale Spenden aus der Schweiz – Hat Weidel nicht die ganze Wahrheit gesagt?](https://www.tagesschau.de/investigativ/ndr-wdr/afd-leak-weidel-100.html) (23.10.2026)
- taz: [Erkenntnisse aus dem AfD-Leak: Feindeslisten und Hakenkreuzfahnen](https://taz.de/Erkenntnisse-aus-dem-AfD-Leak/!6224078/) (23.10.2026)
- taz: [Rechtliche Bedeutung der AfD-Leaks](https://taz.de/Rechtliche-Bedeutung-der-AfD-Leaks/!6223967/) (22.10.2026, Christian Rath)
- taz: [FAQ zum AfD-Leak](https://taz.de/Fragen-und-Antworten-zum-AfD-Leak/!6223805/) (22.10.2026, mit Fälschungswarnung und „Hexane")
- taz: [Interview mit Rechtsanwalt Chan-jo Jun](https://taz.de/Rechtsanwalt-ueber-AfD-Leak/!6224058/) (23.10.2026)
- LTO: [Sind die AfD-Leaks in einem Verbotsverfahren verwertbar?](https://www.lto.de/recht/hintergruende/h/afd-leaks-parteiverbot-verbotsverfahren-verfassungsschutz-verwerbar) (Möllers, Jahn, Dietrich)
- ZDFheute: [Geleakte AfD-Mails: Was wir wissen und was nicht](https://www.zdfheute.de/politik/afd-mails-leak-was-wir-wissen-was-nicht-100.html) (21.10.2026)
- Reuters: [Hacked emails yield revelations on Germany's far-right AfD party leader](https://www.reuters.com/business/media-telecom/hacked-emails-yield-revelations-germanys-far-right-afd-party-leader-2026-10-23/) (23.10.2026)
- DW: [Hackers release AfD party emails](https://www.dw.com/en/germany-news-hackers-release-afd-party-emails/live-79709090) (20.10.2026, Liveblog)
- Cybernews: [AfD data leak – technischer Befund und 100.000-€-Angebot](https://cybernews.com/security/afd-email-datat-leak-germany/) (20.10.2026)
- Video: [Anwalt Jun: „AfD-Datenleak kann zum Gamechanger im Verbotsverfahren werden"](https://www.youtube.com/watch?v=qPalyxeWueU) (21.10.2026)
- BR24/BR Recherche: [AfD-Leaks: Vom Problemfall zum Verfassungsrichter](https://www.br.de/nachrichten/bayern/afd-leaks-vom-problemfall-zum-verfassungsrichter,VZi4wjw) (02.11.2026, Khamis/Streule; Fall Imgart — lokal gesichert: `sources/web/afd-leak-imgart-verfassungsrichter-20261105/`, siehe Abschnitt unten)

## Geleaktes AfD-Strategiepapier („Fraktions-Klausur“, von Storch, Juli 2025) – und die Union setzt es um

Redaktioneller Stand dieses Abschnitts: **29.10.2026**. Anlass ist die Analyse „Der Geheimplan der AfD wurde geleakt. Warum setzt die Union ihn um?“ (Leonie Wiegel, [Volksverpetzer, 29.10.2026](https://volksverpetzer.de/analyse/plan-afd-union-setzt-um/)) samt der darin ausgewerteten Primärquelle: der 55-seitigen Strategiepräsentation der AfD-Bundestagsfraktion („Fraktions-Klausur – Einleitung des Strategieprozesses“, [via Politico veröffentlicht, Juli 2025](https://www.politico.eu/wp-content/uploads/2025/07/06/BvS-FraKlausur-0407-Freitag.pdf); Berichterstattung: [ZEIT](https://www.zeit.de/politik/deutschland/2025-07/strategiepapier-afd-macht-kanzleramt-spaltung/komplettansicht); Verfasserin laut ZEIT/Politico: Beatrix von Storch). **Status: Recherchebeleg mit parteieigener Primärquelle – kein Gerichtsfall; keine AfD-Tatzurechnung aus Union-Verhalten.** Echtheitsstatus: nicht amtlich verifiziert, förmliche Bestreitung nicht bekannt.

### Das Papier (lokale Sicherung mit OCR)

- Lokal: `sources/web/volksverpetzer-strategiepapier-union-20261029/` – Artikel-Snapshot, Strategiepapier-PDF (55 S., reine Bildfassung), OCR-Volltext (Tesseract deu, Seitentrenner `===== SEITE n =====`), README, SHA256SUMS.
- Zentrale OCR-Fundstellen: **SEITE 3/4/20** strategische Ziele inkl. „Brandmauer stürzen“ und „Regierungsverantwortung übernehmen“; **SEITE 10** Tafel „Brandmauer stürzen“ mit den drei Bausteinen „Kulturkampf“ (Polarisierung zwischen AfD und Linke, SPD/Grüne nach links zwingen), „Ampel 2“ (Gegensätze Union/SPD unüberbrückbar machen) und „Druck auf die Union erhöhen“ (Markenkern Soziale Marktwirtschaft streitig machen; Wählergruppen der Union ansprechen; Angst vor Stimmverlusten erhöhen); **SEITE 18** „Wettstreit mit der CDU/CSU / Kulturkampf mit der Linken“; **SEITE 51** Zielgruppen (60+, Migrationshintergrund, Großstädte, konfessionelle Christen); **SEITE 52** Arbeitsgruppe „Taskforce Südwest / Brandmauer umwerfen“ mit „Themen und Forderungen identifizieren, die die Union mittragen kann, die SPD nicht“.

### Die Umsetzungs-These des Artikels (Kernbelege, Auswahl)

- **Kulturkampf:** „Zirkuszelt“-Vergleich (Deutschlandfunk); Weimer/Buchpreis-Ausschlüsse und „öko-sozialistische Empörungskultur“ (DLF Kultur, Süddeutsche); Gendern-Verbot (tagesschau); Kirk-Verherrlichung inkl. „Kämpfer für westliche Werte“ (WDR); „innere AfD“ der CDU (ZEIT/Bernd Ulrich).
- **Graben zur SPD:** AfD-Landtagspräsident Rausch (Sachsen-Anhalt) mit mutmaßlichen CDU-Zusatzstimmen; CDU-Fraktion muss aus dem Plenarsaal, um eine Neonazi-MP-Wahl zu verhindern (MDR, Spiegel).
- **Brandmauer:** gemeinsamer AfD/CDU-Antrag gegen Stolpersteine in Heidenau (Deutschlandfunk); offene Klausur-Debatte über das Ende des Macht-Ausschlusses (tagesschau); „Brandmauer nach links“ in der Berlin-Koalitionsdebatte (ZDFheute); Bremen-Gedankenspiel „Koalition mit der AfD?“ (taz); KAS-nahe Studie: Merz' AfD-Gemeinsamkeitsabstimmung stärkte auch die Linke (ZDFheute).
- **Klimaziel des Papiers:** weniger als 50 % sollen AfD als Gefahr sehen/Verbot unterstützen/Koalition ausschließen. Stand Okt. 2026 laut Artikel: 57 % für Verbotsprüfung ([Volksverpetzer-Umfrage](https://volksverpetzer.de/aktuelles/umfrage-mehrheit-afd-verbot/)), 68 % sehen Demokratiegefahr ([ZDF-Politbarometer/ZEIT](https://www.zeit.de/politik/deutschland/2026-10/zdf-politbarometer-afd-gefahr-demokratie-verbot-sonntagsfrage-gxe)).

### Einordnung und Grenzen

Die vollständige Analyse mit allen Artikel-Beleglinks, Repo-Querverweisen (KULTUR-001/FIND-CG-000023, CDU-Brandmauer-Achse, E-Mail-Leak-Dossier) und Verwertbarkeitsgrenzen steht als Dossier: `dokumente/hauptquellen/AfD_Strategiepapier_vonStorch_Union_Setzt_Um_Analyse_2026-10-29.md` (PDF-Fassung im selben Ordner, 7 Seiten). Die „Union setzt um“-These ist die redaktionelle Einordnung des Volksverpetzer (Analysen-Genre); dieses Repository übernimmt die Einzelbelege als Rechercheanker und Potentialitäts-/Normalisierungskontext – nicht als AfD-Beweis und nicht als Parteizurechnung zwischen verschiedenen Parteien. Für Schriftsatzarbeit gilt: Echtheitslage dokumentieren, OCR-Seiten gegen die Bildvorlage gegengenlesen und Anschlussanker (Programm, Beschlüsse, ggf. E-Mail-Leak-Material) ergänzen.

## Fall Imgart (AfD-Leak): gescheiterter Parteiausschluss 2016, Rehabilitation, Verfassungsrichter – Nachtrag 05.11.2026

Redaktioneller Stand dieses Abschnitts: **05.11.2026**. Anlass ist die BR-Recherche „AfD-Leaks: Vom Problemfall zum Verfassungsrichter“ (Sammy Khamis/Josef Streule, [BR24, 02.11.2026](https://www.br.de/nachrichten/bayern/afd-leaks-vom-problemfall-zum-verfassungsrichter,VZi4wjw); lokal gesichert: `sources/web/afd-leak-imgart-verfassungsrichter-20261105/` mit Ordner-README, SHA256SUMS und Vollseiten-Snapshot). **Status: Rechercheanker aus dem Leak, kein Gerichtsfall, keine staatliche Feststellung** — Gegenstand ist die parteiinterne Schiedsgerichtsbarkeit und ein späteres Richteramt.

- **Kerndokumentation:** Januar 2016 Antrag des Kreisverbands Oberbayern-Südwest auf „Parteiausschluss des Mitglieds Rüdiger Imgart“ (rassistische Äußerungen inkl. N-Wort auf Facebook, „Kameradschaftsabende“ als „Parallelstrukturen“, NPD-Zusammenarbeit „in Betracht gezogen“). Der Landesvorstand unter Bystron/Ebner-Steiner verhängte statt des Ausschlusses nur den 1,5-jährigen Entzug der Mitgliedsrechte (LSG Bayern bestätigt, April 2016); das Bundesschiedsgericht hob 2017 die Sanktionen vollumfänglich auf (Formfehler: fehlende zweite Unterschrift; „konkrete Vorwürfe“ nicht tragend; Anwaltskosten durch die Partei).
- **Amtslaufbahn:** 2018 auf AfD-Vorschlag nichtberufsrichterliches Mitglied des Bayerischen Verfassungsgerichtshofs; August 2020 auf Kundgebung vor dem Reichstagsgebäude im Gespräch mit Münchner-Pegida-Vertretern (während des Sturmversuchs; Imgart: nicht an den „späteren Vorgängen“ beteiligt); Anfang 2024 Wiederwahl über die gemeinsame Vorschlagsliste (Stimmen auch von CSU/FW; Wahlmodus Sommer 2024 geändert); Amt bis heute.
- **Echtheit und Gegenrede:** BR bezeichnet die geprüften Mails/Dokumente des Falls als authentisch; die AfD kommentiert das Leak nicht; Imgart bestreitet die Vorwürfe im Detail und bekennt sich zur freiheitlichen demokratischen Grundordnung (zitiert). Fachkritik: Kathrin Groh (Uni der Bundeswehr München) wertet den Verlauf als „Skandal“ und die Erklärung als „Lippenbekenntnis“; Michael Koß (Leuphana) nennt den Fall „paradigmatisch“ für eine „durchgängige Radikalisierung“ — beides als Fach-/Redaktionseinordnung geführt, nicht als Projektfazit. Bystrons Begründung (kein Ausschluss nach „Kriterien von Behörden … unserer politischen Gegner“) und Ebner-Steiners Nichtäußerung werden dokumentiert.
- **Verwertbarkeitsanschluss:** Der Fall speist die im Leak-Abschnitt diskutierte Zurechnungsfrage (Parteiorgane kannten Vorwürfe über Schiedsgericht-Verfahren und reagierten reduzierend bzw. formal-hebend) — als Innenansicht/Potentialität, ohne staatliche Feststellung; Roh-Mails sind vor Zitat gegen die Primärdaten (goebbelmail.com) gegenzulesen.

