import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Leistungs-Icons werden eine Woche im Browser zwischengespeichert (siehe scripts/build-htaccess.mjs).
// Der Inhalts-Hash im Dateinamen-Parameter sorgt dafür, dass ein geändertes Icon sofort neu geladen wird.
const versionen = new Map<string, string>();

export function iconUrl(name: string): string {
  let v = versionen.get(name);
  if (!v) {
    const datei = join(process.cwd(), 'public', 'img', 'leistungen', `${name}.svg`);
    v = createHash('sha1').update(readFileSync(datei)).digest('hex').slice(0, 8);
    versionen.set(name, v);
  }
  return `/img/leistungen/${name}.svg?v=${v}`;
}
