# CODEBOOK Beweisklasse fuer die Anlagenpruefung (A–E)

Codebook-Version: 2026.12.20. Kanonische Quelle: `methodik/codebooks.json`; erzeugt mit `node scripts/build-codebooks.mjs`.

Bewertet die Vorbereitung eines Befunds fuer eine professionelle Anlagenpruefung. Diese Dimension wird nicht aus der A–F-Quellenstaerke umgerechnet.

**Leseregel:** Die Beispiele sind schematische Erlaeuterungen und keine neuen Fallbelege. Quellenstaerke, Beweisklasse, Zurechnung und Rechtsstatus sind getrennte Dimensionen.

## `A` – A: anlagenreif

**Definition:** Primaerquelle oder amtliche/gerichtliche Quelle, praeziser Pinpoint, Akteur, Funktion, Status und Zurechnung sind dokumentiert.

**Einschluss:** Vollstaendige formale und inhaltliche Prüfkette fuer die Uebergabe an eine professionelle Anlagenpruefung.

**Abgrenzung:** Aussage, der Beleg sei bereits gerichtlich als Verbotsgrund anerkannt.

**Gegenbeispiel:** Auch anlagenreif codiert bedeutet nicht gerichtsfest oder rechtskraeftig entschieden.

**Beispiel:** Schematisch: Ein Urteil mit Aktenzeichen, Seite, Parteirolle und Status kann als A fuer die Anlagenpruefung vorbereitet sein.

## `B` – B: antragsnah

**Definition:** Quelle und Pinpoint sind vorhanden; Zurechnung und Kontext sind weitgehend geklaert, einzelne Formalien oder Gegenlese fehlen noch.

**Einschluss:** Befund, der fuer eine Antragsschrift weitgehend vorbereitend geprueft werden kann.

**Abgrenzung:** Darstellung als ohne weitere Pruefung gerichtsfest.

**Gegenbeispiel:** Ein fehlender Gegenbeleg wird nicht durch eine hohe Quellenstaerke ersetzt.

**Beispiel:** Schematisch: Ein belegter Funktionstraegerbefund mit offenem Gegenlese-Vermerk wird als antragsnah statt anlagenreif gefuehrt.

## `C` – C: stuetzender Kontext

**Definition:** Der Beleg ist plausibel und relevant, aber nicht vollstaendig primaerquellen- oder zurechnungsfest.

**Einschluss:** Unterstuetzung von Mustern, Umfeld oder Recherchewegen.

**Abgrenzung:** Alleintraegende Art.-21-Subsumtion.

**Gegenbeispiel:** Mehrere Kontextbelege addieren sich nicht automatisch zu einem organisationsweiten Beweis.

**Beispiel:** Schematisch: Ein thematisch passender Bericht ohne vollstaendige Organisationskette bleibt stuetzender Kontext.

## `D` – D: Recherchehinweis

**Definition:** Der Fund ist noch nicht ausreichend verifiziert oder nur als Suchroute nutzbar.

**Einschluss:** Hinweis auf zu pruefende Originalquellen und dokumentierte naechste Pruefschritte.

**Abgrenzung:** Verwendung als Tatsachenbeweis.

**Gegenbeispiel:** Ein Suchtreffer beweist nicht den Inhalt der noch nicht geprüften Zielquelle.

**Beispiel:** Schematisch: Ein Hinweis auf ein moegliches Amtsdokument wird als Recherchehinweis mit offener Originalpruefung gefuehrt.

## `E` – E: Gegen- oder Begrenzungsbeleg

**Definition:** Entlastende, relativierende oder statusbegrenzende Information.

**Einschluss:** Freispruch, Distanzierung, Sanktion, Verfahrensgrenze oder andere begruendete Einschraenkung.

**Abgrenzung:** Automatische Erledigung der Gesamtpruefung oder Einstufung als minderwertige Quelle.

**Gegenbeispiel:** Ein Gegenbeleg ist nicht F der Quellenstaerke und loescht belastende Befunde nicht automatisch aus.

**Beispiel:** Schematisch: Eine dokumentierte parteiinterne Sanktion wird als Begrenzungsbeleg neben dem Ausgangsbefund gefuehrt.
