import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Die Adresse der Seite steht in src/data/site.json (siteUrl).
// Beim Umzug auf die echte Domain nur dort ändern und "preview" auf false setzen.
const site = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf-8'));

// Alte WordPress-Adressen -> neue Seiten. Quelle: src/data/weiterleitungen.json
// Astro baut daraus Meta-Refresh-Seiten (Absicherung). Die echten 301 erzeugt
// scripts/build-htaccess.mjs beim Build aus derselben Datei.
const weiterleitungen = JSON.parse(readFileSync(new URL('./src/data/weiterleitungen.json', import.meta.url), 'utf-8'));
const redirects = Object.fromEntries(weiterleitungen.seiten.map((w) => [w.von, w.nach]));

// Seiten, die in ihren Kopfdaten "noindex: true" haben (z. B. Rechtstexte), kommen nicht in die Sitemap.
// Die Liste wird beim Build aus den Dateien in src/content/seiten gelesen, nichts von Hand pflegen.
const seitenOrdner = fileURLToPath(new URL('./src/content/seiten/', import.meta.url));
const NOINDEX_SEITEN = readdirSync(seitenOrdner, { recursive: true })
  .filter((f) => String(f).endsWith('.md'))
  .filter((f) => /^noindex:\s*true\s*$/m.test(readFileSync(seitenOrdner + f, 'utf-8').split(/^---\s*$/m)[1] ?? ''))
  .map((f) => '/' + String(f).replace(/\\/g, '/').replace(/\.md$/, '').replace(/\/index$/, '') + '/');

export default defineConfig({
  site: site.siteUrl,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  // Seiten mit noindex gehören nicht in die Sitemap (sonst widersprüchliche Signale für Google).
  integrations: [sitemap({ filter: (page) => !page.includes('/intern/') && !NOINDEX_SEITEN.some((p) => page.endsWith(p)) })],
});
