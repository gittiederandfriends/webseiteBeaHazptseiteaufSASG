import { stat, readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const source = await readFile(new URL('resilienz-im-betrieb/index.html', dist), 'utf8');
const internalUrl = /\b(href|src)="\/(?!\/)([^"#]*)(#[^"]*)?"/g;
const localPaths = new Map();

for (const [, , path] of source.matchAll(internalUrl)) {
  if (localPaths.has(path)) continue;
  const entry = await stat(new URL(path, dist));
  localPaths.set(path, entry.isDirectory() ? `${path}index.html` : path);
}

const preview = source.replace(internalUrl, (_, attribute, path, fragment = '') =>
  `${attribute}="./${localPaths.get(path)}${fragment}"`
);
await writeFile(new URL('vorschau-resilienz.html', dist), preview, 'utf8');
