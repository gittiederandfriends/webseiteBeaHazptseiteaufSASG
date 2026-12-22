// Erzeugt dist/.htaccess mit echten 301-Weiterleitungen aus src/data/weiterleitungen.json.
// Läuft nach "astro build" (siehe package.json, postbuild).
// Bricht ab, wenn ein Ziel nicht als Seite im Build existiert (kein Weiterleiten ins Leere).
import { readFile, writeFile, stat } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const daten = JSON.parse(await readFile(new URL('../src/data/weiterleitungen.json', import.meta.url), 'utf8'));

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function zielExistiert(pfad) {
  const rel = pfad.replace(/^\//, '');
  const kandidat = pfad.endsWith('/') ? `${rel}index.html` : rel;
  try { return (await stat(new URL(kandidat || 'index.html', dist))).isFile(); } catch { return false; }
}

const fehler = [];
for (const w of [...daten.seiten, ...daten.praefixe, ...daten.nurServer]) {
  if (!(await zielExistiert(w.nach))) fehler.push(`${w.von} -> ${w.nach} (Ziel nicht im Build)`);
}
const alleVon = daten.seiten.map((w) => w.von);
for (const von of alleVon) if (alleVon.filter((x) => x === von).length > 1) fehler.push(`doppelt: ${von}`);
if (fehler.length) {
  console.error('Weiterleitungen fehlerhaft:\n - ' + fehler.join('\n - '));
  process.exit(1);
}

const zeilen = [];
zeilen.push('# Automatisch erzeugt aus src/data/weiterleitungen.json (scripts/build-htaccess.mjs). Nicht von Hand ändern.');
zeilen.push('ErrorDocument 404 /404.html');
zeilen.push('AddDefaultCharset UTF-8');
zeilen.push('');
zeilen.push('# Statusdatei der FTP-Deploy-Action nicht ausliefern (nur Befehle der Klasse FileInfo, wie die Weiterleitungen)');
zeilen.push('RedirectMatch 404 ^/\\.ftp-deploy-sync-state\\.json$');
zeilen.push('');
zeilen.push('# Sicherheits-Header (nur wenn mod_headers vorhanden ist). HSTS zunächst 7 Tage, später auf 1 Jahr erhöhen.');
zeilen.push('<IfModule mod_headers.c>');
zeilen.push('  Header always set Strict-Transport-Security "max-age=604800"');
zeilen.push('  Header always set X-Content-Type-Options "nosniff"');
zeilen.push('  Header always set X-Frame-Options "SAMEORIGIN"');
zeilen.push('  Header always set Referrer-Policy "strict-origin-when-cross-origin"');
zeilen.push('  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()"');
zeilen.push('');
zeilen.push('  # 304 Not Modified: mod_deflate hängt "-gzip" an die ETag. Der Browser schickt sie so zurück, der Server findet sie');
zeilen.push('  # nicht wieder und antwortet immer mit 200. Das Suffix wird deshalb vor dem Vergleich entfernt.');
zeilen.push('  RequestHeader edit "If-None-Match" \'^"(.*)-gzip"$\' \'"$1"\'');
zeilen.push('');
zeilen.push('  # Zwischenspeicher: HTML immer prüfen lassen (304 bei Gleichstand), Schriften/CSS/JS mit Versionsnamen lange, Bilder eine Woche');
zeilen.push('  <FilesMatch "\\.html$">');
zeilen.push('    Header set Cache-Control "no-cache"');
zeilen.push('  </FilesMatch>');
zeilen.push('  <FilesMatch "\\.(woff2|css|js)$">');
zeilen.push('    Header set Cache-Control "public, max-age=31536000, immutable"');
zeilen.push('  </FilesMatch>');
zeilen.push('  <FilesMatch "\\.(jpg|jpeg|png|svg|ico|webp)$">');
zeilen.push('    Header set Cache-Control "public, max-age=604800"');
zeilen.push('    Header set Cache-Control "public, max-age=31536000, immutable" "expr=%{QUERY_STRING} =~ m#^v=[0-9a-f]{8}$#"');
zeilen.push('  </FilesMatch>');
zeilen.push('</IfModule>');
zeilen.push('');
zeilen.push('# 1. Alte WordPress-Kurzlinks (?p=ID, ?page_id=ID)');
zeilen.push('RewriteEngine On');
for (const w of daten.seiten.filter((x) => x.id)) {
  zeilen.push(`RewriteCond %{QUERY_STRING} ^(p|page_id)=${w.id}$`);
  zeilen.push(`RewriteRule ^$ ${w.nach}? [R=301,L]`);
}
zeilen.push('');
zeilen.push('# 2. Einzelne Seiten (mit und ohne Schrägstrich am Ende)');
for (const w of [...daten.seiten, ...daten.nurServer]) {
  const muster = '^' + escapeRegex(w.von.replace(/\/$/, '')) + '/?$';
  zeilen.push(`RedirectMatch 301 ${muster} ${w.nach}`);
}
zeilen.push('');
zeilen.push('# 3. Ganze Bereiche der alten Seite (Auffangregeln, nach den Einzelregeln)');
for (const p of daten.praefixe) {
  zeilen.push(`RedirectMatch 301 ^${escapeRegex(p.von)}.+ ${p.nach}`);
}
zeilen.push('');

await writeFile(new URL('.htaccess', dist), zeilen.join('\n'), 'utf8');
console.log(`dist/.htaccess geschrieben (${daten.seiten.length} Seiten, ${daten.praefixe.length} Bereiche, ${daten.nurServer.length} nur Server).`);
