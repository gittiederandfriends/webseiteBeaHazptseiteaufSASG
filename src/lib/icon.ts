import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const versionen = new Map<string, string>();

export function bildUrl(pfad: string): string {
  let version = versionen.get(pfad);
  if (!version) {
    const datei = join(process.cwd(), 'public', pfad);
    version = createHash('sha1').update(readFileSync(datei)).digest('hex').slice(0, 8);
    versionen.set(pfad, version);
  }
  return `${pfad}?v=${version}`;
}

export function iconUrl(name: string): string {
  return bildUrl(`/img/leistungen/${name}.svg`);
}
