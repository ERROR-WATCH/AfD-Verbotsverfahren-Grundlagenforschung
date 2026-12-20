# CODEBOOK Quellentypen

Codebook-Version: 2026.12.20. Kanonische Quelle: `methodik/codebooks.json`; erzeugt mit `node scripts/build-codebooks.mjs`.

Klassifiziert die Art der Quelle, nicht ihre Beweisstufe oder ihren Verfahrensstatus.

**Leseregel:** Die Beispiele sind schematische Erlaeuterungen und keine neuen Fallbelege. Quellenstaerke, Beweisklasse, Zurechnung und Rechtsstatus sind getrennte Dimensionen.

## `amtlich` – amtlich

**Definition:** Dokument einer staatlichen Stelle.

**Einschluss:** Behoerde, Gericht oder Parlament als Herausgeber.

**Abgrenzung:** Pressebericht ueber eine Amtliche Quelle.

**Gegenbeispiel:** Ein Artikel ueber einen Bericht macht den Artikel nicht amtlich.

**Beispiel:** Schematisch: Eine Behoerden-PDF auf dem amtlichen Server wird als amtlich registriert.

## `gerichtlich` – gerichtlich

**Definition:** Gerichtliche Entscheidung oder sonstiger gerichtlicher Volltext.

**Einschluss:** Urteil, Beschluss oder Verfahrensakte mit Gericht und Aktenzeichen.

**Abgrenzung:** Journalistische Wiedergabe ohne Volltext.

**Gegenbeispiel:** Nicht jede behördliche Einstufung ist eine gerichtliche Entscheidung.

**Beispiel:** Schematisch: Ein Beschluss mit Gericht, Datum und Aktenzeichen wird als gerichtlich gefuehrt.

## `parlamentarisch` – parlamentarisch

**Definition:** Dokument oder Vorgang eines Parlaments.

**Einschluss:** Drucksache, Protokoll, Antrag oder Beschluss.

**Abgrenzung:** Pressemitteilung eines einzelnen Politikers ohne Parlamentsdokument.

**Gegenbeispiel:** Eine Parteipresseerklaerung ist nicht automatisch ein Parlamentsdokument.

**Beispiel:** Schematisch: Eine Bundestagsdrucksache mit Drucksachennummer wird als parlamentarisch registriert.

## `wissenschaftlich` – wissenschaftlich

**Definition:** Wissenschaftliche Ausarbeitung mit nachvollziehbarer Methodik.

**Einschluss:** Studie, Gutachten oder Fachaufsatz mit Belegapparat.

**Abgrenzung:** Unbelegte Meinungsäusserung.

**Gegenbeispiel:** Ein akademischer Titel allein ersetzt keine transparente Methodik.

**Beispiel:** Schematisch: Ein Fachgutachten mit Methodik und Fundstellen wird als wissenschaftlich klassifiziert.

## `journalistisch` – journalistisch

**Definition:** Redaktioneller Beitrag mit erkennbare Rechercheleistung.

**Einschluss:** Bericht, Interview oder Recherche mit Quellenlage.

**Abgrenzung:** Verwechslung mit der darin zitierten Primärquelle.

**Gegenbeispiel:** Der Artikel und das von ihm zitierte Urteil bleiben getrennte Quellen.

**Beispiel:** Schematisch: Eine Recherche mit Originaldokument wird als journalistisch und das Dokument separat registriert.

## `NGO / Monitoring` – NGO / Monitoring

**Definition:** Dokumentation einer zivilgesellschaftlichen oder Monitoring-Organisation.

**Einschluss:** Bericht mit Herkunft, Methodik und Dokumentationszeitraum.

**Abgrenzung:** Staatliche oder gerichtliche Verbindlichkeit der Bewertung.

**Gegenbeispiel:** Eine Monitoring-Einstufung ist keine behördliche Feststellung.

**Beispiel:** Schematisch: Ein Vereinsbericht mit Methodikabschnitt wird als NGO / Monitoring gefuehrt.

## `Social Media` – Social Media

**Definition:** Beitrag oder Kontoinhalt einer Social-Media-Plattform.

**Einschluss:** Originalpost mit URL, Archivstand und Kontext.

**Abgrenzung:** Unkontextualisierte Weiterverbreitung.

**Gegenbeispiel:** Reichweite erhoeht nicht automatisch die Quellenqualitaet.

**Beispiel:** Schematisch: Ein archivierter Originalpost mit Abrufdatum wird als Social Media registriert.

## `Partei / Original-Parteidokument` – Partei / Original-Parteidokument

**Definition:** Originaldokument oder offizieller Kanal einer Partei.

**Einschluss:** Programm, Satzung, Beschluss oder offizieller Parteienkanal.

**Abgrenzung:** Sekundaere Darstellung durch Dritte.

**Gegenbeispiel:** Ein Parteidokument beweist seinen Inhalt, nicht automatisch dessen Verfassungskonformitaet.

**Beispiel:** Schematisch: Ein Beschluss mit Parteigremium und Datum wird als Original-Parteidokument gefuehrt.

## `internes Archiv / OCR` – internes Archiv / OCR

**Definition:** Interne Arbeitskopie, OCR oder Transkription.

**Einschluss:** Lokaler Snapshot, Split oder maschinenlesbare Arbeitsfassung.

**Abgrenzung:** Ausschliessliche Zitiergrundlage ohne Gegenlesen der Originalvorlage.

**Gegenbeispiel:** Ein OCR-Text ist nicht fehlerfrei nur weil er maschinenlesbar ist.

**Beispiel:** Schematisch: Ein OCR-Split wird als Arbeitskopie gefuehrt und Zitate werden gegen das PDF geprueft.

## `generierte Kopie / Navigation` – generierte Kopie / Navigation

**Definition:** Automatisch erzeugte Kopie oder blosser Navigationsanker.

**Einschluss:** Markdown-Spiegel, Index oder Suchroute.

**Abgrenzung:** Verwendung als eigenstaendiger Tatsachenbeweis.

**Gegenbeispiel:** Eine generierte Zusammenfassung ersetzt nicht die Quelle.

**Beispiel:** Schematisch: Ein KI-Markdown-Spiegel verweist auf das Original und wird nicht als unabhaengiger Beleg gezaehlt.
