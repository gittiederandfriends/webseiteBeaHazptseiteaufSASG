import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Die Adresse der Seite steht in src/data/site.json (siteUrl).
// Beim Umzug auf die echte Domain nur dort ändern und "preview" auf false setzen.
const site = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf-8'));

export default defineConfig({
  site: site.siteUrl,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/intern/') })],
});
