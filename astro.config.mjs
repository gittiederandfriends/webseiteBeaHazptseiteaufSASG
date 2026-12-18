import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Die Adresse der Seite steht in src/data/site.json (siteUrl).
// Beim Umzug auf die echte Domain nur dort ändern und "preview" auf false setzen.
const site = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf-8'));

// Alte WordPress-Adressen -> neue Seiten. Quelle: src/data/weiterleitungen.json
// Astro baut daraus Meta-Refresh-Seiten (Absicherung). Die echten 301 erzeugt
// scripts/build-htaccess.mjs beim Build aus derselben Datei.
const weiterleitungen = JSON.parse(readFileSync(new URL('./src/data/weiterleitungen.json', import.meta.url), 'utf-8'));
const redirects = Object.fromEntries(weiterleitungen.seiten.map((w) => [w.von, w.nach]));

// Seiten, die in ihren Kopfdaten "noindex: true" haben (Rechtstexte).
const NOINDEX_SEITEN = ['/impressum/', '/datenschutz/'];

export default defineConfig({
  site: site.siteUrl,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  // Seiten mit noindex gehören nicht in die Sitemap (sonst widersprüchliche Signale für Google).
  integrations: [sitemap({ filter: (page) => !page.includes('/intern/') && !NOINDEX_SEITEN.some((p) => page.endsWith(p)) })],
});
