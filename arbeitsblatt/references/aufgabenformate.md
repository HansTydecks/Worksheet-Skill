# Aufgabenformate und Sozialformen

Ein gutes Arbeitsblatt wechselt Formate und Sozialformen ab und folgt einem Bogen vom Einstieg bis zur Sicherung. Bausteine mit HTML-Beispiel: `assets/vorlage.html`.

## Didaktischer Bogen

| Phase | Zweck | Typische Formate |
|---|---|---|
| Einstieg | Vorwissen aktivieren, Neugier wecken, Merkbild schaffen | Bild beschriften, Alltagsbeispiel, provozierende These, kurze Beobachtung |
| Erarbeitung | Neues verstehen | Material/Grafik analysieren, Struktur erkennen, Regel ableiten |
| Sicherung | Mitschrift ersetzen | Merkkasten mit Lücken, Begriffsraster, Gleichungsgerüst, Lückentext |
| Übung | Festigen | Tracetabelle, Rechnen, Zuordnen, Ankreuzen, Fehler finden |
| Transfer | Auf Neues übertragen (AFB III) | neues Beispiel, Implementierung, Entwurf, Beurteilung |
| Reflexion | Lernstand bewusst machen | Selbsteinschätzung, Satzanfänge, Austausch über Strategien |

Nicht jede Phase muss eine eigene Karte sein. Auf zwei Seiten passen typischerweise ein Einstieg, 4–6 Aufgabenkarten und ein Merkkasten (Platzbudget in `SKILL.md`). Reflexion nur, wenn Platz bleibt; sonst als letzte Teilaufgabe einer Karte.

## Sozialformen (Kennzeichnung rechts im Aufgabenkopf)

| Klasse | Anzeige | Einsatz |
|---|---|---|
| `sozial einzel` | Einzelarbeit | Standard für Erarbeitung und Übung |
| `sozial partner` | Partnerarbeit | Definitionen vergleichen, gegenseitig erklären, Lösungen prüfen, Lerntempo-Duett |
| `sozial gruppe` | Gruppenarbeit | Vergleiche, Diskussionen, Expertenteile, Plakat/Placemat |
| `sozial austausch` | Austausch | Think-Pair-Share: erst allein, dann zu zweit/in der Gruppe abgleichen |
| `sozial plenum` | Plenum | Ergebnisse im Kurs zusammentragen |
| `sozial reflexion` | Reflexion | Selbsteinschätzung, Lernweg reflektieren |

Kooperative Aufträge so formulieren, dass klar ist, **was** ausgetauscht wird und **was danach auf dem Blatt steht** („**Vergleicht** eure Definitionen und **ergänzt**, was fehlt.“). Wechsel der Sozialform innerhalb einer Aufgabe im Aufgabentext benennen („**Definiere** allein, dann **vergleicht** zu zweit.“).

## Formatkatalog

| Format | Baustein | Hinweise |
|---|---|---|
| Beschriften | SVG + `class="loes"`-Texte | Begriffe im Auftrag fett nennen oder im Wortspeicher anbieten |
| Lückentext | `.lueckentext` + `.luecke` + `.wortspeicher` | Wortspeicher mit 1–2 Ablenkern; Lücken nur für Fachbegriffe, nicht für Füllwörter |
| Merkkasten mit Lücken | `.merke` + `.luecke` | ersetzt die Mitschrift; nach der Erarbeitung platzieren |
| Begriffe definieren | `.begriffe` + `.linien` | 2 Spalten, je 2 Linien |
| Offene Schreibaufgabe | `.teil` + `.linien` | Linienzahl an erwartete Antwortlänge anpassen |
| Tabelle/Vergleich | `table.raster` | Kriterien vorgeben, Zellen leer; erste Spalte grau (`td.k`) bei Tracetabellen |
| Tracetabelle | `table.raster.zentriert` | Startwerte vorgeben, Rest leer |
| Gleichungsgerüst | `.fall` | Fallunterscheidungen, Rekursionsgleichungen, Funktionsdefinitionen (Monospace) |
| Wort-/Reaktionsgleichung | `.gleichung` + `.pfeil` (`.oben`, `.unten`) + `.luecke` | Chemie, Biologie, Physik; Pfeilbeschriftung oben/unten |
| Diagramm zeichnen | SVG-Achsenkreuz (Snippet in `grafiken.md`), Lösungssäulen als `<g class="loes">` | Achsen beschriftet vorgeben, Skala vorgeben |
| Richtig/Falsch mit Berichtigung | `table.raster` mit `th.kreuz`/`td.kreuz` | Kreuz in der Lösung als `<span class="loes">✗</span>` |
| Zuordnen | `.zuordnen` + `.kaestchen` | Buchstaben eintragen lassen, Reihenfolge mischen |
| Ankreuzen | `.ankreuzen` (+ `.richtig` für Lösung) | Mehrfachauswahl klar ankündigen („Kreuze alle zutreffenden an“) |
| Fehleranalyse | `pre.code.fehler` oder Material mit Fehler | Fehler finden, erklären, korrigieren (II–III) |
| Code schreiben | `.codefeld` | Kopfzeile vorgeben, gestrichelte Zeilen |
| Skizze/Diagramm | `.feld.kariert` (`--h`) | für Zeichnungen, Graphen, Mindmaps |
| Material/Quelle | `.info` + `.quelle` | Quelle immer angeben; `.quelle` funktioniert überall (auch im Einstieg) |
| Gestufte Hilfe | `.tipp` | Differenzierung ohne Extrablatt |
| Selbsteinschätzung | `table.skala` | 2–4 „Ich kann …“-Zeilen passend zu den Zielen; die Karte braucht trotzdem einen Auftrag mit Operator („**Schätze** ein, wie sicher du …“) |

## Differenzierung

Gestufte Hilfen als `.tipp` direkt unter der Aufgabe. Transferaufgaben (AFB III) als letzte Teilaufgabe, damit schnelle Lernende weiterarbeiten können. Wortspeicher machen Lückentexte leichter; ohne Wortspeicher sind sie anspruchsvoller.
