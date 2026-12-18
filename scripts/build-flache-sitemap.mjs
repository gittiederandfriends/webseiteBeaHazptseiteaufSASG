import { readFile, writeFile, rm } from 'node:fs/promises';

// @astrojs/sitemap erzeugt immer einen Index (sitemap-index.xml), der nur auf sitemap-0.xml verweist.
// Hier wird daraus eine einzige Sitemap: sitemap-index.xml enthält die Seiten direkt,
// sitemap-0.xml entfällt. Die Adresse in robots.txt und Search Console bleibt gleich.
const dist = new URL('../dist/', import.meta.url);
const quelle = await readFile(new URL('sitemap-0.xml', dist), 'utf8');

const urls = [...quelle.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) {
  console.error('Sitemap: keine Seiten in sitemap-0.xml gefunden, Abbruch.');
  process.exit(1);
}

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') +
  '\n</urlset>\n';

await writeFile(new URL('sitemap-index.xml', dist), xml, 'utf8');
await rm(new URL('sitemap-0.xml', dist));
console.log(`Sitemap: ${urls.length} Seiten direkt in sitemap-index.xml, sitemap-0.xml entfernt.`);
