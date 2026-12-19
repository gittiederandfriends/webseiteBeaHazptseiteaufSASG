import { getCollection } from 'astro:content';
import site from '../data/site.json';
import nav from '../data/navigation.json';

export async function GET() {
  const headers = { 'Content-Type': 'text/plain; charset=utf-8' };
  if (site.preview) return new Response(null, { headers });

  const seiten = await getCollection('seiten', ({ id, data }) => !data.noindex && id !== 'intern' && !id.startsWith('intern/'));
  const beschreibungen = new Map(seiten.map(({ id, data }) => [`/${id}/`, data.description]));
  const oeffentlichePfade = new Set(['/', '/ratgeber/', '/friends/', ...beschreibungen.keys()]);
  const verwendet = new Set<string>();
  const angebotsseiten = seiten
    .filter(({ data }) => ['hub', 'angebot'].includes(data.kind))
    .map(({ id, data }) => ({ url: `/${id}/`, title: data.h1 }));

  const abschnitt = (titel: string, links: { url: string; title: string; text?: string }[]) => {
    const zeilen = [];
    for (const { url, title, text } of links) {
      if (!oeffentlichePfade.has(url) || verwendet.has(url)) continue;
      verwendet.add(url);
      const linkText = title.replace(/[\\[\]]/g, '\\$&');
      const beschreibung = text || beschreibungen.get(url);
      zeilen.push(`- [${linkText}](${new URL(url, site.siteUrl).href})${beschreibung ? `: ${beschreibung}` : ''}`);
    }
    return zeilen.length ? [`## ${titel}`, zeilen.join('\n')] : [];
  };

  const body = [
    `# ${site.name}`,
    `> ${site.orgDescription}`,
    ...abschnitt('Angebote', [...nav.angebote, ...angebotsseiten]),
    ...abschnitt('Weitere Seiten', [{ url: '/', title: site.name }, ...nav.hauptmenue, ...nav.footerMehr]),
    ...abschnitt('Regionen', nav.regionen),
  ].join('\n\n');

  return new Response(`${body}\n`, { headers });
}
