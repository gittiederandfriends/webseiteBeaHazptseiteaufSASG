import site from '../data/site.json';

// Solange "preview" in site.json true ist, bleibt die Seite für Suchmaschinen gesperrt.
export function GET() {
  const body = site.preview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /intern/\n\nSitemap: ${site.siteUrl}/sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
