---
name: arbeitsblatt
description: Erstellt druckfertige Arbeitsblätter (PDF) samt Musterlösung (PDF) in einem festen, eigenen Stil für jedes Fach und jede Jahrgangsstufe. Verwenden, wenn ein Arbeitsblatt, AB, Worksheet, Übungsblatt oder Lernblatt zu einem Thema gebaut werden soll, z. B. „/arbeitsblatt Rekursion, Informatik Q1, 2 Seiten“.
---

# Arbeitsblatt-Skill

Du baust ein Arbeitsblatt im festgelegten Stil und lieferst **immer zwei PDFs**: das Arbeitsblatt und die Musterlösung. Beide entstehen aus **einer** HTML-Datei, damit das Layout identisch ist. Das Arbeitsblatt soll die Mitschrift der Lernenden weitgehend ersetzen: alles Wichtige steht darauf oder wird darauf erarbeitet.

Stilreferenz (Positivbeispiel des Nutzers): `references/beispiel_rekursion.pdf`, nachgebaut in `beispiele/rekursion.html`. Ein zweites, fachfremdes Beispiel ist `beispiele/fotosynthese.html` (Biologie Kl. 7: Beschriften, Zuordnen, Wortgleichung, Diagramm zeichnen, Richtig/Falsch-Tabelle). Lies mindestens eines davon, bevor du das erste Arbeitsblatt einer Sitzung schreibst: Es zeigt Ton, Dichte und Bausteine.

## 1. Eingaben klären

Aus dem Aufruf entnehmen: **Thema**, **Fach**, **Jahrgangsstufe/Niveau**, **Umfang** (Seiten, Standard 2), **Website-URL** (optional), Schwerpunkte oder Vorwissen (optional).
Fehlen Thema oder Jahrgangsstufe, kurz nachfragen. Alles andere sinnvoll annehmen und in der Antwort nennen.
Die **URL kommt nur in die Fußzeile, wenn der Nutzer sie angegeben hat**. Nie eine URL erfinden.
Die Jahrgangsstufe steuert Niveau, Sprache und Operatoren, erscheint aber nicht auf dem Blatt (außer der Nutzer wünscht es, dann im Kicker: „Biologie · Klasse 7“).

## 2. Didaktisch planen (vor dem HTML)

Kurz notieren (nicht ausgeben, außer der Nutzer fragt):
1. **Lernziele** als ein „Ich kann …“-Satz mit Operatoren.
2. **Aufgabenbogen**: Einstieg → Erarbeitung → Sicherung (Merkkasten/Definitionen, ersetzt die Mitschrift) → Übung/Anwendung → Transfer → ggf. Reflexion.
3. **Formatmix** aus `references/aufgabenformate.md`: mindestens drei verschiedene Formate (z. B. Beschriften, Lückentext, Tabelle, Fehleranalyse, Zuordnen, Schreibaufgabe) und mindestens eine kooperative Phase (Partnerarbeit, Gruppe oder Austausch). Reflexion, wenn es passt.
4. **AFB-Verteilung**: jede Teilaufgabe bekommt AFB I, II oder III. Richtwert: etwa 30 % I, 50 % II, 20 % III. Mindestens eine AFB-III-Aufgabe pro Blatt (Transfer, Beurteilung, Entwicklung).
5. **Grafiken**: wo eine Abbildung Verständnis schafft (Modell, Ablauf, Struktur, Vergleich), eine saubere SVG-Grafik planen. Regeln in `references/grafiken.md`.
6. **Platz budgetieren**, bevor du schreibst (siehe Tabelle unten). Zwei Seiten fassen realistisch: Einstieg + 4–6 Karten (mit zwei großen Grafiken eher 4–5) + Merkkasten. Lieber eine Aufgabe weniger und dafür genug Schreibraum.

**Platzbudget** (nutzbare Inhaltshöhe pro Seite ≈ 1020 px; Seite 1 abzüglich Lernziele ≈ 980 px; Abstand zwischen Bausteinen 9 px):

| Baustein | Höhe ca. |
|---|---|
| Einstieg mit Grafik | 200–240 px |
| Aufgabenkarte: Kopf + Rahmen | 55 px |
| Textzeile einer Teilaufgabe | 18 px (+ 8 px Abstand je Teilaufgabe) |
| Schreiblinie (`.linien`) | 25 px pro Zeile |
| Tabellenzeile (`table.raster`) | 27 px, zweizeilige Zelle 45 px |
| Zuordnen-Zeile, Ankreuz-Zeile | 30 px |
| Codeblock / Codefeld | 20 px pro Codezeile + 20 px bzw. 26 px pro Schreibzeile |
| Merkkasten mit 3 Zeilen Lückentext | 130–150 px |
| SVG-Grafik | ihre Höhe (bei voller Kartenbreite höchstens ≈ 660 px breit) |

Nach dem ersten Entwurf sofort rendern: Das Skript nennt den Überlauf in px und die betroffenen Bausteine.

## 3. HTML schreiben

1. Ausgabeordner: `./arbeitsblaetter/<thema-slug>/` im aktuellen Arbeitsverzeichnis. Slug: Kleinbuchstaben, Umlaute ausgeschrieben (ä → ae, ß → ss), Leerzeichen → Bindestrich (z. B. `lineare-funktionen`). Datei: `AB_<Thema>.html` mit großem Anfangsbuchstaben, ohne Leerzeichen und Umlaute (z. B. `AB_LineareFunktionen.html`).
2. Ausgangspunkt ist `assets/vorlage.html` (Bausteinkatalog mit Kommentaren). Nur Klassen aus `assets/worksheet.css` verwenden, kein eigenes CSS außer kleinen Inline-Anpassungen (`--z`, `--b`, `--h`, Spaltenbreiten).
3. `<body data-fach="…" data-thema="…" data-url="…">` setzen. Kopf-Kicker, „1 / 2“, Fußzeile und Seitenzahl erzeugt das Render-Skript.
4. Jede Seite ist eine `<section class="seite">` mit eigenem, aussagekräftigem Seitentitel (`h1`).
5. **Lösungen direkt mitschreiben**: `<span class="loes">…</span>` in Lücken, auf Linien, in Tabellenzellen, Codefeldern und SVGs (`class="loes"`). Bei offenen Aufgaben einen knappen Erwartungshorizont auf die Linien schreiben. Die Lösung muss auf den vorgesehenen Platz passen. `.nur-loesung` (Inhalt nur in der Lösung, ohne reservierten Platz) nicht verwenden: es verschiebt das Layout und wird vom Skript als Fehler gemeldet.
7. Messwerte und Beispieldaten müssen realistisch sein und als „Beispielwerte“ gekennzeichnet werden, wenn sie nicht aus einer Quelle stammen. Historische Angaben und Zitate mit Quelle (`<p class="quelle">`).
6. Stil- und Sprachregeln aus `references/stilregeln.md` einhalten, Operatoren aus `references/operatoren.md` verwenden.

## 4. Rendern und prüfen

```bash
node <Skill-Ordner>/scripts/render.cjs arbeitsblaetter/<slug>/AB_<Thema>.html
```

Erzeugt `AB_<Thema>.pdf`, `AB_<Thema>_Musterloesung.pdf` und `vorschau/*.png` (Farbe, Schwarz-Weiß, Lösung).
Das Skript meldet Überlauf (mit betroffenen Bausteinen), zu lange Lösungen, Layout-Abweichungen zwischen AB und Lösung und Stilverstöße und endet dann mit Code 3. **Alle Meldungen beheben** (kürzen, Linienzahl anpassen, Aufgabe auf die nächste Seite schieben) und neu rendern, bis „✓ Fertig.“ erscheint. HINWEIS/INFO-Zeilen prüfen, aber nicht zwingend beheben.

Danach **jede Vorschau ansehen** (Read-Tool auf die PNGs), mindestens `-sw-` und `-loesung-`, und gegen die Checkliste prüfen. Bei Mängeln korrigieren und erneut rendern.

Fehlt Playwright: `npm install -g playwright && npx playwright install chromium`.

## 5. Checkliste vor der Abgabe

1. Kein Feld für Name, Klasse oder Datum.
2. Jeder Arbeitsauftrag enthält einen **fett** gesetzten Operator (`<b class="op">`) am Anfang des Auftragssatzes, auch im Einstieg und in der Reflexion („**Schätze** ein …“). Ein kurzer Situationssatz davor ist erlaubt („Ein Blatt wird mit Vaseline bestrichen. **Erkläre**, …“). Höchstens zwei Operatoren pro Teilaufgabe.
3. Keine Spiegelstrich- oder Bullet-Listen, keine KI-Floskeln.
4. Schwarz-Weiß-Vorschau: Alle Informationen sind ohne Farbe erkennbar (Beschriftung, Strichart, Muster). Farbe ist nie einziger Informationsträger.
5. Fußzeile: Link nur bei angegebener URL, Seitenzahl auf jeder Seite.
6. Abwechslung: mehrere Formate, mindestens eine kooperative Phase, AFB I bis III vertreten.
7. Schreibraum reicht für handschriftliche Antworten; jede Seite ist gut gefüllt (kein großer Leerraum unten, kein Überlauf).
8. Musterlösung vollständig: jede Lücke, Linie, Tabelle und Grafik hat eine Lösung. AFB steht bei jeder Teilaufgabe der Karten A1, A2 … (Einstieg und Reflexion brauchen keinen AFB).
9. Fachlich korrekt, altersgerecht, Lernziele werden durch die Aufgaben tatsächlich erreicht.

## 6. Abgabe

Nenne dem Nutzer die beiden PDF-Pfade (und die HTML-Quelle für spätere Änderungen) und fasse in zwei, drei Sätzen zusammen, was das Blatt enthält (Aufgabenfolge, Sozialformen, AFB). Annahmen, die du getroffen hast, kurz erwähnen. Änderungswünsche setzt du in der HTML-Datei um und renderst neu.
