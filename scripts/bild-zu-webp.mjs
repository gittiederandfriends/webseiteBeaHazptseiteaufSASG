import sharp from 'sharp';

// Einmalig von Hand ausführen (nicht Teil des Builds):
//   node scripts/bild-zu-webp.mjs public/img/bea-freigestellt.png
// Erzeugt daneben eine .webp-Datei (Qualität 90, Transparenz verlustfrei). Das Original bleibt liegen.
const quelle = process.argv[2];
if (!quelle) {
  console.error('Aufruf: node scripts/bild-zu-webp.mjs <bild.png|jpg>');
  process.exit(1);
}
const ziel = quelle.replace(/\.(png|jpe?g)$/i, '.webp');
const info = await sharp(quelle).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(ziel);
console.log(`${ziel}: ${info.width} x ${info.height}, ${(info.size / 1024).toFixed(1)} KB`);
