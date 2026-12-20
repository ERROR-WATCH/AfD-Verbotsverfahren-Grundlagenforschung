# CODEBOOK Rechtsstatus

Codebook-Version: 2026.12.20. Kanonische Quelle: `methodik/codebooks.json`; erzeugt mit `node scripts/build-codebooks.mjs`.

Beschreibt Verfahrens- oder Aeusserungsstatus getrennt von Zurechnung und Beweisstufe. Die Labels bleiben vorerst Dokumentationswerte, da Bestandsdaten freiere Statusangaben verwenden.

**Leseregel:** Die Beispiele sind schematische Erlaeuterungen und keine neuen Fallbelege. Quellenstaerke, Beweisklasse, Zurechnung und Rechtsstatus sind getrennte Dimensionen.

## `rechtskraeftiges_urteil` – rechtskraeftiges Urteil

**Definition:** Rechtskraeftig abgeschlossene gerichtliche Entscheidung.

**Einschluss:** Ausdruecklich dokumentierte Rechtskraft.

**Abgrenzung:** Blosses Urteil ohne Rechtskraftangabe.

**Gegenbeispiel:** Ein erstinstanzliches Urteil ist nicht automatisch rechtskraeftig.

**Beispiel:** Schematisch: Rechtskraft wird nur mit ausdruecklicher Quelle oder Rechtsmittelerschöpfung vermerkt.

## `nicht_rechtskraeftiges_urteil` – nicht rechtskraeftiges Urteil

**Definition:** Gerichtliche Entscheidung ohne abgeschlossene Rechtskraft.

**Einschluss:** Anhaengige Rechtsmittel oder fehlende Rechtskraft.

**Abgrenzung:** Darstellung als endgueltige Entscheidung.

**Gegenbeispiel:** Ein Urteil mit offener Berufung bleibt nicht rechtskraeftig.

**Beispiel:** Schematisch: Ein Urteil mit angekuendigter Berufung wird als nicht rechtskraeftig gefuehrt.

## `strafbefehl` – Strafbefehl

**Definition:** Strafbefehl mit gesondert zu pruefendem Rechtsstatus.

**Einschluss:** Erlass, Zustellung und etwaiger Einspruch.

**Abgrenzung:** Gleichsetzung mit rechtskraeftiger Verurteilung ohne Statuspruefung.

**Gegenbeispiel:** Ein Einspruch veraendert den Verfahrensstatus.

**Beispiel:** Schematisch: Ein Strafbefehl wird mit Zustelldatum und Einspruchsstand registriert.

## `laufendes_ermittlungsverfahren` – laufendes Ermittlungsverfahren

**Definition:** Anhaengiges Ermittlungsverfahren ohne abschliessende Entscheidung.

**Einschluss:** Ermittlungsstand mit Datum und Quelle.

**Abgrenzung:** Behandlung einer Ermittlungsbehauptung als verurteilte Tat.

**Gegenbeispiel:** Ein Ermittlungsvermerk beweist keine Schuld.

**Beispiel:** Schematisch: Ein laufendes Verfahren wird mit Stand und ohne Schuldzuweisung gefuehrt.

## `laufendes_gerichtsverfahren` – laufendes Gerichtsverfahren

**Definition:** Anhaengiges Gerichtsverfahren.

**Einschluss:** Gericht, Aktenzeichen und Verfahrensstand.

**Abgrenzung:** Vorwegnahme des Ausgangs.

**Gegenbeispiel:** Eine Klage oder Klageerwiderung ist keine Entscheidung.

**Beispiel:** Schematisch: Ein Schriftsatz im Hauptsacheverfahren wird als Parteivortrag und laufendes Verfahren gefuehrt.

## `eingestelltes_verfahren` – eingestelltes Verfahren

**Definition:** Eingestelltes Ermittlungs- oder Gerichtsverfahren.

**Einschluss:** Einstellungsgrund und Zeitpunkt.

**Abgrenzung:** Automatische Aussage ueber Schuld oder Unschuld.

**Gegenbeispiel:** Eine Einstellung ist nicht in jedem Fall ein Freispruch.

**Beispiel:** Schematisch: Die Einstellung wird mit ihrem ausdruecklichen Grund und ohne weitergehende Wertung dokumentiert.

## `verwaltungsgerichtliche_entscheidung` – verwaltungsgerichtliche Entscheidung

**Definition:** Entscheidung der Verwaltungsgerichtsbarkeit.

**Einschluss:** Gericht, Aktenzeichen, Instanz und Rechtskraft.

**Abgrenzung:** Vermischung mit strafrechtlichem Schuldspruch.

**Gegenbeispiel:** Ein verwaltungsgerichtlicher Eilbeschluss entscheidet nicht die Hauptsache endgueltig.

**Beispiel:** Schematisch: Ein Eilbeschluss wird als verwaltungsgerichtliche Entscheidung mit eingeschränktem Verfahrensgegenstand gefuehrt.

## `verfassungsgerichtliche_entscheidung` – verfassungsgerichtliche Entscheidung

**Definition:** Entscheidung eines Verfassungsgerichts.

**Einschluss:** Gericht, Aktenzeichen und Entscheidungsumfang.

**Abgrenzung:** Übertragung auf nicht entschiedene Fragen.

**Gegenbeispiel:** Ein Nichtannahmebeschluss ist nicht mit einer positiven Verfassungsfeststellung gleichzusetzen.

**Beispiel:** Schematisch: Der Tenor und die Begrenzung einer Verfassungsgerichtsentscheidung werden getrennt wiedergegeben.

## `zivilrechtliche_entscheidung` – zivilrechtliche Entscheidung

**Definition:** Entscheidung in einem zivilrechtlichen Verfahren.

**Einschluss:** Parteien, Gericht, Aktenzeichen und Rechtskraft.

**Abgrenzung:** Automatische straf- oder verfassungsrechtliche Aussage.

**Gegenbeispiel:** Ein zivilrechtlicher Unterlassungsanspruch beweist nicht automatisch eine Straftat.

**Beispiel:** Schematisch: Ein zivilrechtliches Urteil wird auf seinen konkreten Antragsgegenstand begrenzt.

## `parlamentarischer_vorgang` – parlamentarischer Vorgang

**Definition:** Parlamentarisches Verfahren oder Dokumentation.

**Einschluss:** Antrag, Abstimmung, Anfrage oder Beschluss.

**Abgrenzung:** Gerichtliche oder behördliche Feststellung.

**Gegenbeispiel:** Ein Parlamentsbeschluss ist nicht allein wegen seines Gegenstands ein Urteil.

**Beispiel:** Schematisch: Eine namentliche Abstimmung wird mit Protokoll und Ergebnis als parlamentarischer Vorgang gefuehrt.

## `behoerdliche_einstufung` – behördliche Einstufung

**Definition:** Einstufung oder Bewertung durch eine Behoerde.

**Einschluss:** Stelle, Datum, Einstufung und gerichtlicher Überprüfungsstand.

**Abgrenzung:** Gleichsetzung mit gerichtlicher Bestaetigung.

**Gegenbeispiel:** Eine Behoerdenbewertung kann Gegenstand eines laufenden Gerichtsverfahrens sein.

**Beispiel:** Schematisch: Eine Behördeneinstufung wird zusammen mit einem etwaigen Eilbeschluss und Hauptsacheverfahren gefuehrt.

## `wissenschaftliche_bewertung` – wissenschaftliche Bewertung

**Definition:** Fachliche Bewertung ohne eigene Entscheidungsgewalt.

**Einschluss:** Gutachten oder Studie mit Urheberschaft und Methodik.

**Abgrenzung:** Darstellung als gerichtliche Feststellung.

**Gegenbeispiel:** Ein Rechtsgutachten entscheidet keinen Rechtsstreit.

**Beispiel:** Schematisch: Eine wissenschaftliche Einschätzung wird als Bewertung und nicht als Urteil bezeichnet.

## `journalistische_recherche` – journalistische Recherche

**Definition:** Redaktionell recherchierter Sachverhalt.

**Einschluss:** Bericht mit Quellen und Gegenpruefung.

**Abgrenzung:** Behoerdliche oder gerichtliche Verbindlichkeit.

**Gegenbeispiel:** Eine Rechercheueberschrift ist kein Verfahrensstatus.

**Beispiel:** Schematisch: Ein Recherchebefund bleibt als journalistische Recherche mit Primärankern gefuehrt.

## `social_media_beleg` – Social-Media-Beleg

**Definition:** Beleg aus einem Social-Media-Kanal.

**Einschluss:** Originalpost und Archivkontext.

**Abgrenzung:** Hoehere Beweiskraft allein durch Verbreitung.

**Gegenbeispiel:** Ein Post beweist nicht automatisch die Wahrheitsgehalt seiner Behauptung.

**Beispiel:** Schematisch: Ein Originalpost wird mit URL und Archivstand als Social-Media-Beleg gefuehrt.

## `politische_meinungsaeusserung` – politische Meinungsaeusserung

**Definition:** Politische Aeusserung ohne eigenen Verfahrensstatus.

**Einschluss:** Rede, Interview oder Stellungnahme mit Kontext.

**Abgrenzung:** Darstellung als Tatsachenfeststellung oder Gerichtsentscheidung.

**Gegenbeispiel:** Eine politische Wertung ist nicht mit einer behördlichen Einstufung gleichzusetzen.

**Beispiel:** Schematisch: Ein Interview wird mit Wortlaut und Kontext als politische Meinungsaeusserung dokumentiert.
