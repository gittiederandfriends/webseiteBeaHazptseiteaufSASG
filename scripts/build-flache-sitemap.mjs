import { readFile, writeFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// @astrojs/sitemap erzeugt immer einen Index (sitemap-index.xml), der nur auf sitemap-0.xml verweist.
// Hier wird daraus eine einzige Sitemap: sitemap-index.xml enthält die Seiten direkt,
// sitemap-0.xml entfällt. Die Adresse in robots.txt und Search Console bleibt gleich.
// <lastmod> kommt aus dem Git-Datum der Dateien, aus denen die Seite besteht. Ist die Git-Historie
// nicht vollständig (z. B. Checkout mit Tiefe 1), wird kein lastmod geschrieben statt eines falschen.
const root = fileURLToPath(new URL('..', import.meta.url));
const dist = new URL('../dist/', import.meta.url);
const quelle = await readFile(new URL('sitemap-0.xml', dist), 'utf8');

const urls = [...quelle.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) {
  console.error('Sitemap: keine Seiten in sitemap-0.xml gefunden, Abbruch.');
  process.exit(1);
}

const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
let historieVollstaendig = false;
try { historieVollstaendig = git('rev-parse', '--is-shallow-repository') === 'false'; } catch { /* kein Git */ }

// Quelldateien je Seite (Pfad der URL -> Dateien)
const quellen = (pfad) => {
  if (pfad === '/') return ['src/pages/index.astro', 'src/data/start.json'];
  if (pfad === '/friends/') return ['src/pages/friends.astro', 'src/data/netzwerk.json'];
  if (pfad === '/ratgeber/') return ['src/pages/ratgeber/index.astro'];
  return [`src/content/seiten${pfad.replace(/\/$/, '')}.md`];
};
const lastmod = (pfad) => {
  if (!historieVollstaendig) return null;
  try {
    const datum = git('log', '-1', '--format=%cs', '--', ...quellen(pfad));
    return /^\d{4}-\d{2}-\d{2}$/.test(datum) ? datum : null;
  } catch { return null; }
};

let mitDatum = 0;
const eintraege = urls.map((u) => {
  const d = lastmod(new URL(u).pathname);
  if (d) mitDatum++;
  return `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`;
});

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  eintraege.join('\n') +
  '\n</urlset>\n';

await writeFile(new URL('sitemap-index.xml', dist), xml, 'utf8');
await rm(new URL('sitemap-0.xml', dist));
console.log(`Sitemap: ${urls.length} Seiten direkt in sitemap-index.xml (${mitDatum} mit lastmod), sitemap-0.xml entfernt.`);
