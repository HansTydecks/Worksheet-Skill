# Stilregeln

Diese Regeln gelten für jedes Arbeitsblatt. Das Designsystem (`assets/worksheet.css`) setzt Typografie, Farben und Abstände bereits um; hier steht, wie du es verwendest und wie du schreibst.

## Seitenaufbau

| Element | Regel |
|---|---|
| Format | A4 hoch, jede Seite ist eine `<section class="seite">`. Inhalte brechen nicht automatisch um: du verteilst die Aufgaben bewusst auf die Seiten. |
| Kopf | Kicker in Versalien „FACH · BEREICH“ (aus `data-fach`), darunter der Seitentitel als `h1`, rechts „1 / 2“. Dicke dunkle Linie darunter. |
| Seitentitel | Jede Seite hat einen eigenen Titel, der den Inhalt der Seite benennt („Rekursion verfolgen, implementieren, vergleichen“), nicht „Seite 2“. Titel auf Seite 1 darf Thema + Doppelpunkt + Leitfrage sein. |
| Lernziele | Nur auf Seite 1, direkt unter dem Kopf: „**Ziele:** Ich kann …“ als ein Satz mit Operatoren. |
| Kein Name/Klasse/Datum | Wird nie eingefügt. |
| Einstieg | Graue Box mit Badge „Einstieg“, links Grafik, rechts kurzer Impuls und Arbeitsauftrag. |
| Aufgaben | Karten mit Badge „A1“, „A2“ … fortlaufend über alle Seiten. Titel benennt Inhalt oder Methode („Fehleranalyse“, „Begriffe definieren“). Rechts im Kopf die Sozialform. Reflexionskarte bekommt Badge „R“. |
| Kicker | „FACH · BEREICH“, z. B. „Biologie · Stoffwechsel der Pflanzen“. Die Jahrgangsstufe nur auf Wunsch. |
| Merkkasten | Dunkel umrandet, Badge „Merke“. Das ist die Sicherung, die die Mitschrift ersetzt. Pro Blatt mindestens ein Merkkasten oder ein Definitionsraster. |
| Fuß | Links: Website-Link + „· Thema“ (nur wenn eine URL angegeben ist, sonst nur das Thema). Rechts: „Seite n“. Wird automatisch erzeugt. |
| Füllung | Jede Seite soll zu 85–100 % gefüllt sein. Die letzte Karte einer Seite bekommt bei Bedarf `class="aufgabe wachsen"`, damit der Rahmen bis zum Fuß reicht. Bei viel Leerraum: Linien ergänzen oder eine Aufgabe nachziehen. |

## Typografie

Inter (Sans Serif) für alles, JetBrains Mono für Code, Funktionsnamen und Formeln mit Code-Charakter. Schriftgrößen nicht ändern. Fett nur für Operatoren, Fachbegriffe bei der Einführung und Teilaufgabenbuchstaben. Kursiv für Variablen in mathematischen Ausdrücken (*n*). Farbiger Text nur, wenn er sich auf eine Farbe in einer Grafik bezieht („den Basisfall **grün**“), immer über `.gruen`, `.blau`, `.orange`, `.rot`.

## Arbeitsaufträge formulieren

1. **Operator zuerst und fett**: `<b class="op">Beschreibe</b>, wie …`. Trennbare Verben: beide Teile fett (`<b class="op">Stelle</b> … <b class="op">auf</b>`). Ein kurzer Situations- oder Materialsatz darf vor dem Auftrag stehen („Die korrigierte Version enthält … **Erläutere**, …“); der Auftragssatz selbst beginnt mit dem Operator.
2. **Eine Handlung pro Satz**, höchstens zwei Operatoren pro Teilaufgabe.
3. **Du-Form** bei Einzelarbeit („Beschreibe“), **Ihr-Form** bei Partner- und Gruppenarbeit („Vergleicht“, „Tauscht … aus“).
4. **Kurze, eindeutige Sätze** (Richtwert unter 20 Wörter). Kein Schachtelsatz, keine doppelte Verneinung.
5. Das erwartete Produkt nennen, wenn es nicht offensichtlich ist („… in einer Tabelle“, „… in zwei Sätzen“, „… als Skizze“).
6. Teilaufgaben a), b), c) statt Aufzählungen. Material, auf das sich eine Aufgabe bezieht, steht direkt daneben oder darüber.

## Verboten

1. Spiegelstrich- und Bullet-Listen (`<ul>`, `<ol>`, Zeilen mit „-“, „–“, „•“ am Anfang). Stattdessen Fließtext, Teilaufgaben, Tabellen, Begriffsraster oder Wortspeicher.
2. KI-typische Floskeln und Füllwörter: „Tauche ein in …“, „spannende Welt“, „Lass uns …“, „Super!“, „Viel Spaß!“, „Wichtig:“ am Satzanfang, Ausrufezeichen-Häufungen, Emojis.
3. Erfundene Fakten, Quellen oder URLs. Quellen bei Material immer angeben (`.info .quelle`), wenn das Material nicht selbst formuliert ist.
4. Unklare Operatoren ohne Produkt („Beschäftige dich mit …“, „Denke über … nach“).
5. Farben als einzige Unterscheidung (siehe `grafiken.md`).

## Deutsche Typografie

Anführungszeichen „…“, Gedankenstrich mit Leerzeichen „ – “, Abkürzungen mit Leerzeichen („z. B.“, „d. h.“), Zahl und Einheit mit Leerzeichen („5 mm“), Malpunkt „·“, Minuszeichen „−“ in Formeln, Pfeile „→“.

## Schreibraum

`.linien` mit `--z` = Anzahl Zeilen (Zeilenabstand 25 px ≈ 6,6 mm). Richtwert: eine Zeile pro 8–10 erwarteter handschriftlicher Wörter, mindestens 2 Zeilen bei offenen Fragen, 3–4 bei Erklärungen auf AFB II/III. Die Musterlösung muss auf die Linien passen, sonst meldet das Render-Skript „LÖSUNG ZU LANG“. Lücken (`.luecke`) mit `--b` so breit machen, dass die Antwort handschriftlich hineinpasst (Richtwert 3 mm pro Buchstabe).

## Musterlösung

Gleiches Layout, roter Badge „Musterlösung“ im Kopf, Lösungen in Dunkelrot. AFB erscheint bei jeder Teilaufgabe. Bei offenen Aufgaben: knapper Erwartungshorizont mit den entscheidenden Aspekten statt eines ausformulierten Aufsatzes. Bei Markierungsaufgaben die erwartete Markierung in der Grafik zeigen (`class="loes"` im SVG).
