import site from '../data/site.json';

// Solange "preview" in site.json true ist, bleibt die Seite für Suchmaschinen gesperrt.
// KI-Suchsysteme sind ausdrücklich erlaubt. Eine eigene Gruppe ersetzt für den jeweiligen Bot die Gruppe "*",
// deshalb steht die Sperre für /intern/ in jeder Gruppe.
const KI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended',
];
const REGELN = 'Allow: /\nDisallow: /intern/\n';

export function GET() {
  const body = site.preview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\n${REGELN}\n${KI_BOTS.map((b) => `User-agent: ${b}\n${REGELN}`).join('\n')}\nSitemap: ${site.siteUrl}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
