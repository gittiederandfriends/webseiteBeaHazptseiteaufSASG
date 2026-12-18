import { stat, readFile, writeFile } from 'node:fs/promises';

// Die Vorschaukopie darf nicht live gehen (keine noindex-Auszeichnung, wäre eine Dublette).
// Sie wird nur erzeugt, solange "preview" in src/data/site.json true ist.
const site = JSON.parse(await readFile(new URL('../src/data/site.json', import.meta.url), 'utf8'));
if (!site.preview) {
  console.log('Livebuild: vorschau-resilienz.html wird nicht erzeugt.');
  process.exit(0);
}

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
