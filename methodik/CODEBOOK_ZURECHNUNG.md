# CODEBOOK AfD-Zurechnung

Codebook-Version: 2026.12.20. Kanonische Quelle: `methodik/codebooks.json`; erzeugt mit `node scripts/build-codebooks.mjs`.

Ordnet einen Befund einer Partei, Gliederung, Teilorganisation, einem Funktionstraeger oder nur einem Kontextfeld zu. Die Kategorie beantwortet nicht die Beweisstaerke und keinen Verfahrensstatus.

**Leseregel:** Die Beispiele sind schematische Erlaeuterungen und keine neuen Fallbelege. Quellenstaerke, Beweisklasse, Zurechnung und Rechtsstatus sind getrennte Dimensionen.

## `direkt` – direkt

**Definition:** Der Befund ist ueber eine dokumentierte Partei-, Mandats-, Funktions-, Mitarbeiter- oder Organisationskante unmittelbar der AfD oder einer ihrer Gliederungen zugeordnet.

**Einschluss:** Amtliches Parteiorgan, Mandatstraeger, Funktionstraeger, Mitarbeiter, Gliederung oder parteieigener Kanal mit belegtem zeitlichem Bezug.

**Abgrenzung:** Nur aehnliche Positionen, ungeklaerte Namen oder Kontaktaufnahme ohne dokumentierte Funktion oder Organisationsbruecke.

**Gegenbeispiel:** Eine Äusserung einer Person ohne belegten AfD-Bezug wird nicht allein wegen inhaltlicher Naehe als direkt codiert.

**Beispiel:** Schematisch: Ein dokumentierter Beschluss eines AfD-Landesverbands wird mit Gremium, Datum und Protokollfundstelle als direkt codiert.

## `indirekt` – indirekt

**Definition:** Die Zuordnung erfolgt ueber eine konkret belegte Vermittlungs- oder Wirkungskante, nicht ueber eine unmittelbare Parteifunktion.

**Einschluss:** Dokumentierte Beauftragung, organisatorische Anbindung, nachweisbare Steuerung oder eine ausdruecklich belegte Vermittlungsrolle.

**Abgrenzung:** Blosses Umfeld, gemeinsame Themen oder eine nicht belegte Kette aus mehreren Kontaktpersonen.

**Gegenbeispiel:** Ein gemeinsamer Veranstaltungsort begruendet ohne weitere Kante keine indirekte Parteizurechnung.

**Beispiel:** Schematisch: Ein externer Dienstleister wird nur indirekt zugeordnet, wenn Auftrag, Zeitraum und verbindende Stelle quellenbelegt sind.

## `umfeld_vorfeld` – Umfeld / Vorfeld

**Definition:** Der Befund betrifft ein Umfeld oder Vorfeld mit einer gesondert zu belegenden Schnittstelle zur AfD.

**Einschluss:** Organisationen, Milieus oder Akteursgruppen, deren Verbindung zur Partei als eigene Kante dokumentiert wird.

**Abgrenzung:** Automatische Zurechnung jeder rechtsextremen Umfelderscheinung zur Gesamtpartei.

**Gegenbeispiel:** Die Mitgliedschaft in einem rechtsextremen Milieu allein beweist keine AfD-Funktion oder Parteiansweisung.

**Beispiel:** Schematisch: Ein Vorfeldtreffen wird als Umfeld / Vorfeld gefuehrt; eine AfD-Kante wird nur mit separatem Beleg ergaenzt.

## `allgemeiner_rechtsextremismusbezug` – allgemeiner Rechtsextremismusbezug

**Definition:** Der Befund ordnet ein Phänomen in den allgemeinen Rechtsextremismus ein, ohne eine AfD-Zurechnung zu behaupten.

**Einschluss:** Lagebilder, allgemeine Szenekenntnisse oder Vergleichsmaterial mit ausdruecklicher Zurechnungsgrenze.

**Abgrenzung:** Verwendung als Ersatz fuer eine fehlende Partei-, Organisations- oder Akteurskante.

**Gegenbeispiel:** Eine allgemeine PMK-Zahl wird nicht als Zahl von AfD-Taten ausgegeben.

**Beispiel:** Schematisch: Eine bundesweite Lagezahl wird als allgemeiner Rechtsextremismusbezug mit dem Vermerk keine automatische AfD-Zurechnung gespeichert.

## `unklar` – unklar

**Definition:** Die vorhandene Dokumentation reicht fuer eine fachlich begruendbare Zuordnung nicht aus.

**Einschluss:** Widerspruechliche oder fehlende Angaben zu Funktion, Organisation, Zeitraum oder verbindender Kante.

**Abgrenzung:** Verwendung als technischer Sammelstatus fuer einen nicht durchgefuehrten Migrations-Mapping-Schritt.

**Gegenbeispiel:** Ein unbearbeiteter Importfehler wird nicht fachlich als unklar codiert, sondern technisch als unresolved gefuehrt.

**Beispiel:** Schematisch: Bei zwei widerspruechlichen Funktionsangaben bleibt die Zurechnung unklar und der Pruefgrund wird dokumentiert.
