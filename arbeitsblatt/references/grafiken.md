# Grafiken

Grafiken sind Inline-SVG im HTML. Sie sollen sauber, ruhig und schematisch sein (Stil: klare Flächen und Linien wie in `beispiele/rekursion.html`, keine Fotos, keine Verläufe, keine Schatten, kein 3D). Farbe ist erwünscht, wo sie Bedeutung trägt, aber das Blatt wird **schwarz-weiß gedruckt**.

## Palette

| Name | Farbe | Grau im S/W-Druck (0 = schwarz) | Bedeutung (durchgängig gleich verwenden) |
|---|---|---|---|
| Navy | `#1F2433` | 14 | Text, Konturen, neutrale Objekte |
| Grün | `#1E8449` | 37 | Basis, Start, korrekt, Ziel erreicht |
| Rot | `#D64545` | 44 | Fehler, Warnung, Konflikt (nicht direkt neben Grün als Unterscheidung) |
| Blau | `#3F8CF0` | 50 | Hauptobjekt, Prozess, Aufruf, „vorher“ |
| Orange | `#F2A12E` | 67 | Ergänzung, Ergebnis, Rückgabe, „nachher“, Hervorhebung |
| Grau | `#A3A9B5` | 66 | Hilfslinien, Achsen, Boden |
| Helle Flächen | `#EAF2FD` blau, `#E6F4EC` grün, `#FDF2E0` orange, `#FBEAEA` rot, `#F3F4F7` grau | 94–96 | Füllungen hinter Konturen |

Texte in Grafiken in den dunkleren Textvarianten: Blau `#1F63C6`, Grün `#1E8449`, Orange `#C77A0A`, Grau `#5B6272`.
Pro Grafik höchstens drei Akzentfarben. Lösungsfarbe `#C0262D` nur für `class="loes"`.

## Schwarz-Weiß-Regeln

1. **Farbe nie allein**: Jede farblich unterschiedene Kategorie zusätzlich durch Beschriftung, Strichart (durchgezogen, gestrichelt `stroke-dasharray="5 3"`, gepunktet `"1.5 3"`), Form oder Muster unterscheiden.
2. **Helligkeitsabstand**: Farben, die nebeneinander unterschieden werden müssen, liegen in der Tabelle mindestens 13 Graupunkte auseinander (z. B. Grün 37, Blau 50, Orange 67). Blau neben Rot (50/44) oder Grün neben Rot (37/44) nur mit zusätzlicher Strichart oder Schraffur.
3. **Direkt beschriften** statt Legende, wo möglich.
4. **Helle Flächen nur mit Kontur**: Eine hellblaue Fläche ohne Rand verschwindet im S/W-Druck.
5. **Schraffur** für eine weitere Kategorie:
   ```html
   <defs><pattern id="schraffur" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
     <line x1="0" y1="0" x2="0" y2="6" stroke="#1F2433" stroke-width="1.2"/></pattern></defs>
   <rect … fill="url(#schraffur)" stroke="#1F2433"/>
   ```
6. Nach dem Rendern die `-sw-`-Vorschau ansehen: Ist jede Information noch lesbar?

## Technik

1. `<svg width="…" height="…" viewBox="…" aria-label="…">` mit festen Maßen; Breite höchstens Spaltenbreite (volle Kartenbreite ≈ 660 px, halbe ≈ 320 px). Größere SVGs werden automatisch verkleinert.
2. Schrift in SVG erbt Inter; Code-Beschriftung mit `class="mono"`. Mindestgröße 10,5 px, Standard 12 px.
3. Strichstärken: Konturen 1,2–1,6, Pfeile 2–3, Hilfslinien 1. Ecken `rx="4"` bis `rx="8"`.
4. Pfeile über `<marker>` mit `orient="auto-start-reverse"` (siehe Aufrufstapel im Beispiel).
5. Wiederholte Formen mit `<defs><g id="…">` und `<use href="#…" transform="translate(…) scale(…)">`; bei Skalierung `vector-effect="non-scaling-stroke"` setzen.
6. IDs (Marker, Muster) pro Blatt eindeutig halten, da alle SVGs in einem Dokument stehen.
7. Lösungen in Grafiken: `<text class="loes">` oder `<g class="loes">`; im Arbeitsblatt unsichtbar.
8. Diagramme mit Daten (Säulen, Linien): Achsen grau, Beschriftung direkt an den Daten, keine Gitternetze außer dezenten Hilfslinien, Werte nur wenn sie für die Aufgabe nötig sind.

## Motive

Bewährt: Modelle als Flächen und Konturen (Zelle, Stapel, Baum, Netzwerk), Abläufe mit Pfeilen, Vorher-Nachher-Paare, einfache Strichfiguren und Gegenstände (Matrjoschka im Beispiel: weiße Fläche, Navy-Kontur, ein Akzent). Menschen und Gegenstände stark vereinfacht, nie fotorealistisch.
