// Liste der Produkte für public/anfrage.php (id -> Name), erzeugt aus src/data/produkte.json.
// So muss die Liste nur an einer Stelle gepflegt werden.
import daten from '../data/produkte.json';

export function GET() {
  const liste: Record<string, string> = { erstgespraech: daten.formular.produktAllgemein };
  for (const p of daten.produkte) liste[p.id] = p.name;
  return new Response(JSON.stringify(liste), { headers: { 'Content-Type': 'application/json' } });
}
