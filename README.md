# Arbeitsblatt-Skill für Claude Code

Ein Claude-Code-Skill, der Arbeitsblätter in einem festen Stil baut und dabei immer zwei PDFs liefert: das **Arbeitsblatt** und die **Musterlösung** (gleiches Layout, Lösungen rot eingesetzt).

Aufruf in Claude Code:

```
/arbeitsblatt Fotosynthese, Biologie Klasse 8, 2 Seiten, https://meine-seite.de/fotosynthese
```

Thema und Jahrgangsstufe sind Pflicht, alles andere optional. Die Website erscheint nur in der Fußzeile, wenn du sie angibst. Die Ergebnisse landen in `./arbeitsblaetter/<thema>/`.

## Was der Skill festlegt

Sans-Serif-Schrift (Inter), kein Name/Klasse-Feld, operationalisierte Aufträge mit fett gesetzten Operatoren, keine Spiegelstrichlisten, saubere SVG-Grafiken mit schwarz-weiß-tauglicher Palette, Fußzeile mit Link und Seitenzahl, abwechslungsreiche Formate und Sozialformen, AFB I–III. Alle Regeln stehen in `arbeitsblatt/SKILL.md` und `arbeitsblatt/references/`.

## Aufbau

```
arbeitsblatt/
  SKILL.md                 Ablauf und Checkliste
  references/              Stilregeln, Operatoren, Aufgabenformate, Grafikregeln, Positivbeispiel (PDF)
  assets/worksheet.css     Designsystem
  assets/vorlage.html      Bausteinkatalog / Startvorlage
  assets/fonts/            Inter, JetBrains Mono (SIL OFL)
  scripts/render.cjs       HTML → Arbeitsblatt-PDF + Musterlösungs-PDF + Vorschaubilder, mit Prüfungen
  beispiele/                Nachbau des Positivbeispiels (Rekursion) und fachfremdes Beispiel (Fotosynthese), je mit PDFs
```

## Installation

Voraussetzung: Node.js und Playwright mit Chromium.

```bash
npm install -g playwright
```

```bash
npx playwright install chromium
```

Skill für alle Projekte verfügbar machen (Repo-Pfad anpassen):

```bash
mkdir -p ~/.claude/skills && ln -s "$(pwd)/arbeitsblatt" ~/.claude/skills/arbeitsblatt
```

Innerhalb dieses Repos ist der Skill über `.claude/skills/arbeitsblatt` bereits eingebunden.

## Manuell rendern

```bash
node arbeitsblatt/scripts/render.cjs arbeitsblatt/beispiele/rekursion.html --out ausgabe
```

## Stil anpassen

Farben, Abstände und Schriftgrößen: `arbeitsblatt/assets/worksheet.css` (Variablen oben in `:root`). Regeln für Sprache und Aufbau: `arbeitsblatt/references/stilregeln.md`. Nach Änderungen das Beispiel neu rendern und die Vorschaubilder prüfen.
