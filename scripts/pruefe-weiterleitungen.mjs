// Prüft alle alten Adressen gegen eine laufende Seite.
// Aufruf:  node scripts/pruefe-weiterleitungen.mjs https://ederandfriends.com
// Erwartet je alter Adresse: HTTP 301 mit Ziel = neue Seite. Meta-Refresh (Status 200) wird als "nur Astro" gemeldet.
import { readFile } from 'node:fs/promises';

const basis = (process.argv[2] || '').replace(/\/$/, '');
if (!basis) { console.error('Basis-URL fehlt, z. B. https://ederandfriends.com'); process.exit(2); }

const daten = JSON.parse(await readFile(new URL('../src/data/weiterleitungen.json', import.meta.url), 'utf8'));
const pruefungen = [
  ...daten.seiten.map((w) => ({ von: w.von, nach: w.nach })),
  ...daten.nurServer.map((w) => ({ von: w.von, nach: w.nach })),
  ...daten.seiten.filter((w) => w.id).map((w) => ({ von: `/?p=${w.id}`, nach: w.nach, kurzlink: true })),
  // gleiche Adressen ohne Schrägstrich
  ...daten.seiten.slice(0, 12).map((w) => ({ von: w.von.replace(/\/$/, ''), nach: w.nach })),
];

let ok = 0, nurAstro = 0, falsch = 0;
for (const p of pruefungen) {
  let text;
  try {
    const r = await fetch(basis + p.von, { redirect: 'manual' });
    const ort = r.headers.get('location') || '';
    const ortPfad = ort.replace(/^https?:\/\/[^/]+/, '');
    if (r.status === 301 && ortPfad === p.nach) { ok++; continue; }
    if (r.status === 200) {
      const html = await r.text();
      if (html.includes(`url=${p.nach}`) || html.includes(`url=${basis}${p.nach}`)) { nurAstro++; text = `nur Astro (Meta-Refresh, kein 301): ${p.von}`; console.log('~ ' + text); continue; }
    }
    falsch++; console.log(`X ${p.von}  -> Status ${r.status}, Ziel "${ort}", erwartet 301 nach ${p.nach}`);
  } catch (e) {
    falsch++; console.log(`X ${p.von}  -> Fehler ${e.message}`);
  }
}
console.log(`\n${ok} korrekt (301), ${nurAstro} nur Astro, ${falsch} falsch, gesamt ${pruefungen.length}`);
process.exit(falsch ? 1 : 0);
