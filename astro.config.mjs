import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domain ist noch nicht entschieden (.com oder .de). Erst nach Entscheidung hier eintragen.
export default defineConfig({
  site: 'https://ederandfriends.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/intern/') })],
});
