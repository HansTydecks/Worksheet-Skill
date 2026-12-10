#!/usr/bin/env node
/*
 * render.cjs – Arbeitsblatt-HTML → zwei PDFs (Arbeitsblatt + Musterlösung) + Vorschaubilder
 *
 *   node render.cjs <arbeitsblatt.html> [--out <ordner>] [--keine-vorschau]
 *
 * Erzeugt im Ausgabeordner (Standard: Ordner der HTML-Datei):
 *   <name>.pdf                 Schülerfassung
 *   <name>_Musterloesung.pdf   gleiches Layout, Lösungen eingeblendet
 *   vorschau/<name>-farbe-<n>.png, -sw-<n>.png, -loesung-<n>.png
 *
 * Das HTML braucht keine eigene CSS-Einbindung: worksheet.css und die Schriften
 * werden hier eingefügt. Kopfzeile (Kicker, „n / N“) und Fußzeile (Link, Seite n)
 * werden aus den data-Attributen von <body> erzeugt:
 *   data-fach="Informatik · Algorithmen"  data-thema="Rekursion"  data-url="https://…" (optional)
 *
 * Prüft außerdem: Überlauf je Seite, überlaufende Lösungen, Aufzählungslisten,
 * Aufgaben ohne fetten Operator, Name/Klasse-Felder.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

function loadPlaywright() {
  for (const mod of ['playwright', 'playwright-core', '@playwright/test']) {
    try { return require(mod); } catch (_) { /* weiter */ }
  }
  // globale npm-Installation
  try {
    const { execSync } = require('child_process');
    const root = execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    for (const mod of ['playwright', 'playwright-core']) {
      try { return require(path.join(root, mod)); } catch (_) { /* weiter */ }
    }
  } catch (_) { /* weiter */ }
  console.error('Playwright nicht gefunden. Installieren mit:\n  npm install -g playwright && npx playwright install chromium');
  process.exit(2);
}

const args = process.argv.slice(2);
if (!args.length || args.includes('-h') || args.includes('--help')) {
  console.log('Aufruf: node render.cjs <arbeitsblatt.html> [--out <ordner>] [--keine-vorschau]');
  process.exit(args.length ? 0 : 1);
}
const input = path.resolve(args[0]);
const outIdx = args.indexOf('--out');
const outDir = path.resolve(outIdx >= 0 ? args[outIdx + 1] : path.dirname(input));
const preview = !args.includes('--keine-vorschau');
const name = path.basename(input).replace(/\.html?$/i, '');

const skillDir = path.resolve(__dirname, '..');
const cssPath = path.join(skillDir, 'assets', 'worksheet.css');
const fontDir = path.join(skillDir, 'assets', 'fonts');

function fontFaces() {
  const f = (family, file, weight, style = 'normal') => {
    const p = path.join(fontDir, file);
    if (!fs.existsSync(p)) return '';
    return `@font-face{font-family:"${family}";src:url("${pathToFileURL(p).href}") format("woff2");font-weight:${weight};font-style:${style};}`;
  };
  return [
    f('Inter', 'Inter-Regular.woff2', 400),
    f('Inter', 'Inter-Italic.woff2', 400, 'italic'),
    f('Inter', 'Inter-Medium.woff2', 500),
    f('Inter', 'Inter-SemiBold.woff2', 600),
    f('Inter', 'Inter-Bold.woff2', 700),
    f('JetBrains Mono', 'JetBrainsMono-Regular.woff2', 400),
    f('JetBrains Mono', 'JetBrainsMono-Bold.woff2', 700),
  ].join('\n');
}

// Läuft im Browser: Kopf/Fuß ergänzen, Seitenzahlen setzen, Prüfungen durchführen.
function prepareAndCheck(mode) {
  const body = document.body;
  if (mode === 'loesung') body.classList.add('loesung');
  const fach = body.dataset.fach || '';
  const thema = body.dataset.thema || '';
  const url = (body.dataset.url || '').trim();
  const seiten = [...document.querySelectorAll('.seite')];
  const bezeichnung = (el) => {
    const b = el.querySelector('.badge');
    if (b) return b.textContent.trim();
    return el.className ? '.' + el.className.split(' ')[0] : el.tagName.toLowerCase();
  };
  const n = seiten.length;
  const meldungen = [];

  seiten.forEach((s, i) => {
    // Kopf
    let kopf = s.querySelector(':scope > .kopf');
    if (kopf) {
      if (!kopf.querySelector('.kicker') && fach) {
        const k = document.createElement('div'); k.className = 'kicker'; k.textContent = fach;
        kopf.prepend(k);
      }
      const tz = kopf.querySelector('.titelzeile');
      if (tz) {
        if (!tz.querySelector('.ml-badge')) {
          const b = document.createElement('span'); b.className = 'ml-badge'; b.textContent = 'Musterlösung';
          tz.append(b);
        }
        let sz = tz.querySelector('.seitenzahl');
        if (!sz) { sz = document.createElement('span'); sz.className = 'seitenzahl'; tz.append(sz); }
        sz.textContent = n > 1 ? `${i + 1} / ${n}` : '';
      }
    } else {
      meldungen.push(`Seite ${i + 1}: kein <header class="kopf"> gefunden.`);
    }
    // Fuß
    let fuss = s.querySelector(':scope > .fuss');
    if (!fuss) { fuss = document.createElement('footer'); fuss.className = 'fuss'; s.append(fuss); }
    if (!fuss.dataset.manuell) {
      fuss.innerHTML = '';
      const links = document.createElement('span');
      if (url) {
        const a = document.createElement('a');
        a.href = url;
        a.textContent = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
        links.append(a);
        if (thema) links.append(document.createTextNode(' · ' + thema));
      } else {
        links.textContent = thema;
      }
      const rechts = document.createElement('span');
      rechts.textContent = `Seite ${i + 1}`;
      fuss.append(links, rechts);
    }
    // Überlauf und Füllgrad der Seite (Subpixel-genau, mit Angabe der betroffenen Bausteine)
    const inhalt = s.querySelector(':scope > .inhalt');
    if (inhalt) {
      const ir = inhalt.getBoundingClientRect();
      let maxBottom = ir.top;
      const abgeschnitten = [];
      for (const c of inhalt.children) {
        const r = c.getBoundingClientRect();
        if (r.bottom > ir.bottom + 0.5) {
          abgeschnitten.push(`${bezeichnung(c)}${r.top >= ir.bottom - 1 ? ' (ganz unsichtbar)' : ' (unten abgeschnitten)'}`);
        }
        // natürliche Höhe: bei .wachsen-Karten zählt der Inhalt, nicht der gestreckte Rahmen
        let b = r.bottom;
        if (c.classList.contains('wachsen') && c.lastElementChild) b = c.lastElementChild.getBoundingClientRect().bottom + 10;
        maxBottom = Math.max(maxBottom, b);
      }
      if (abgeschnitten.length) {
        const zuviel = Math.max(...[...inhalt.children].map((c) => c.getBoundingClientRect().bottom)) - ir.bottom;
        meldungen.push(`ÜBERLAUF Seite ${i + 1}: ${Math.ceil(zuviel)} px (≈ ${Math.ceil(zuviel * 0.2646)} mm) zu viel. Betroffen: ${abgeschnitten.join(', ')}.`);
      } else {
        const fuellung = (maxBottom - ir.top) / ir.height;
        if (fuellung < 0.85) meldungen.push(`HINWEIS Seite ${i + 1}: nur zu ${Math.round(fuellung * 100)} % gefüllt – Schreibraum vergrößern oder Aufgabe ergänzen.`);
      }
    }
  });

  // Überlaufende Lösungen in Schreibflächen (nur in Lösungsfassung relevant)
  if (mode === 'loesung') {
    document.querySelectorAll('.linien, .codefeld .zeilen, .feld').forEach((el) => {
      if (el.scrollHeight > el.clientHeight + 8) {
        const auf = el.closest('.aufgabe');
        const nr = auf && auf.querySelector('.badge') ? auf.querySelector('.badge').textContent : '?';
        meldungen.push(`LÖSUNG ZU LANG in ${nr}: Lösungstext passt nicht auf die Linien (mehr Zeilen oder kürzer formulieren).`);
      }
    });
  }

  if (mode === 'schueler') {
    // Stilprüfungen
    if (document.querySelector('ul, ol')) meldungen.push('STIL: Aufzählungsliste (<ul>/<ol>) gefunden – keine Spiegelstriche/Bullets verwenden.');
    const text = document.body.innerText;
    if (/^\s*[-–•]\s+/m.test(text)) meldungen.push('STIL: Zeile beginnt mit Spiegelstrich/Bullet.');
    if (/\b(Name|Klasse|Datum)\s*:/.test(text)) meldungen.push('STIL: Name/Klasse/Datum-Feld gefunden – wird nicht gewünscht.');
    document.querySelectorAll('.aufgabe').forEach((a) => {
      const nr = a.querySelector('.badge') ? a.querySelector('.badge').textContent : '?';
      if (!a.querySelector('.op')) meldungen.push(`STIL: Aufgabe ${nr} enthält keinen fett markierten Operator (<b class="op">) – auch Reflexionskarten brauchen einen Arbeitsauftrag.`);
      if (!a.querySelector('.sozial')) meldungen.push(`HINWEIS: Aufgabe ${nr} hat keine Sozialform-Kennzeichnung.`);
      a.querySelectorAll('.teil').forEach((t) => {
        if (!t.querySelector('.afb') && !a.querySelector(':scope > header .afb')) {
          meldungen.push(`HINWEIS: In Aufgabe ${nr} fehlt bei einer Teilaufgabe die AFB-Angabe.`);
        }
      });
    });
    document.querySelectorAll('.einstieg').forEach((e) => {
      if (!e.querySelector('.op')) meldungen.push('STIL: Der Einstieg enthält keinen fett markierten Operator.');
    });
    if (!url) meldungen.push('INFO: Keine data-url angegeben – Fußzeile zeigt nur das Thema.');
  }
  // Layout-Fingerabdruck: Position aller Bausteine (für den Vergleich AB ↔ Lösung)
  const layout = [...document.querySelectorAll('.seite .inhalt > *, .titelzeile h1')]
    .map((el) => { const r = el.getBoundingClientRect(); return `${bezeichnung(el)}:${Math.round(r.top)}:${Math.round(r.height)}`; });
  return { seiten: n, meldungen: [...new Set(meldungen)], layout };
}

(async () => {
  if (!fs.existsSync(input)) { console.error('Datei nicht gefunden: ' + input); process.exit(1); }
  fs.mkdirSync(outDir, { recursive: true });
  const { chromium } = loadPlaywright();
  let browser;
  try {
    browser = await chromium.launch();
  } catch (e) {
    console.error('Chromium-Start fehlgeschlagen: ' + e.message.split('\n')[0] + '\nFalls nötig: npx playwright install chromium');
    process.exit(2);
  }
  const css = fontFaces() + '\n' + fs.readFileSync(cssPath, 'utf8');
  let fehler = false;
  const layouts = {};

  for (const mode of ['schueler', 'loesung']) {
    const ctx = await browser.newContext({ deviceScaleFactor: 1.5 });
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(input).href, { waitUntil: 'load' });
    await page.addStyleTag({ content: css });
    await page.evaluate(() => document.fonts.ready);
    const res = await page.evaluate(prepareAndCheck, mode);

    layouts[mode] = res.layout;
    if (mode === 'loesung') {
      const a = layouts.schueler, b = res.layout;
      const diff = a.findIndex((x, k) => x !== b[k]);
      if (a.length !== b.length || diff >= 0) {
        res.meldungen.push(`LAYOUT: Musterlösung weicht vom Arbeitsblatt ab (ab ${b[Math.max(diff, 0)] || 'Ende'}). Lösungsinhalte dürfen keinen zusätzlichen Platz belegen (.nur-loesung vermeiden).`);
      }
    }
    const label = mode === 'schueler' ? 'Arbeitsblatt' : 'Musterlösung';
    console.log(`\n${label}: ${res.seiten} Seite(n)`);
    for (const m of res.meldungen) {
      console.log('  ' + m);
      if (/^(ÜBERLAUF|LÖSUNG ZU LANG|STIL|LAYOUT)/.test(m)) fehler = true;
    }

    const pdfName = mode === 'schueler' ? `${name}.pdf` : `${name}_Musterloesung.pdf`;
    await page.emulateMedia({ media: 'print' });
    await page.pdf({
      path: path.join(outDir, pdfName),
      preferCSSPageSize: true,
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
    console.log('  → ' + path.join(outDir, pdfName));

    if (preview) {
      const vdir = path.join(outDir, 'vorschau');
      fs.mkdirSync(vdir, { recursive: true });
      await page.emulateMedia({ media: 'screen' });
      await page.addStyleTag({ content: '.seite{margin:0!important;box-shadow:none!important}' });
      const seiten = await page.$$('.seite');
      const varianten = mode === 'schueler' ? [['farbe', ''], ['sw', 'grayscale(1)']] : [['loesung', '']];
      for (const [tag, filter] of varianten) {
        await page.evaluate((f) => { document.documentElement.style.filter = f; }, filter);
        for (let i = 0; i < seiten.length; i++) {
          const p = path.join(vdir, `${name}-${tag}-${i + 1}.png`);
          await seiten[i].screenshot({ path: p });
        }
      }
      await page.evaluate(() => { document.documentElement.style.filter = ''; });
      console.log('  → Vorschau: ' + vdir);
    }
    await ctx.close();
  }
  await browser.close();
  if (fehler) {
    console.log('\n✗ Es gibt Punkte, die vor der Abgabe behoben werden müssen (siehe oben).');
    process.exit(3);
  }
  console.log('\n✓ Fertig.');
})();
