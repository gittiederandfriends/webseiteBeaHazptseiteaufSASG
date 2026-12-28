# eder & friends – Webseite

Astro-Projekt, statisch gebaut. **Alle Texte stehen in Dateien**, nie im Code. So kann später ein Git-CMS (z. B. Sveltia) direkt auf diese Dateien zugreifen.

## Wo steht welcher Text?

| Was | Datei | Format |
|---|---|---|
| Inhaltsseiten (Angebote, Region, Über Bea, Fragen, Kontakt, Impressum, Datenschutz) | `src/content/seiten/*.md` | Markdown mit Kopfdaten (Titel, Beschreibung, H1, FAQ, Quellen) |
| Ratgeber-Artikel | `src/content/seiten/ratgeber/*.md` | wie oben, `kind: ratgeber` |
| Netzwerkprofile | `src/data/netzwerk.json` | JSON |
| Startseite | `src/data/start.json` | JSON |
| Menü und Fußzeilen-Links | `src/data/navigation.json` | JSON |
| Feste Beschriftungen (Buttons, Überschriften, 404, Ratgeber-Übersicht) | `src/data/texte.json` | JSON |
| Kontaktdaten, Firmenname, Adresse der Seite, Vorschau-Schalter | `src/data/site.json` | JSON |
| Fotos | `public/img/` | JPG |

Das Aussehen steht in `src/styles/site.css`, die Vorlagen in `src/layouts/` und `src/pages/`.

## Design „Bänder“ (weiß und hellgrau im Wechsel)

Einzelne Seiten können auf das hellere Design umgestellt werden: `design: baender` in die Kopfdaten. Regeln, Farbwerte und Schritte: [`DESIGN-BAENDER.md`](DESIGN-BAENDER.md).

## Übergangsdomain und Livegang

- `siteUrl` in `src/data/site.json` ist die Adresse der Seite (Canonical, Sitemap, Schema).
- Solange `preview` in `site.json` auf `true` steht, sind alle Seiten auf `noindex`, `robots.txt` sperrt alles, und der Build bleibt für die Übergangsdomain konfiguriert.
- **Livegang (erledigt am 18.12.2026):** `siteUrl` steht auf der echten Domain, `preview` ist `false`, die interne Seite `freigabe.md` ist entfernt. Die offenen Punkte stehen jetzt außerhalb des Repos in `60_offene-punkte_homepage.md`.

## Weiterleitungen von der alten WordPress-Seite

Alle alten Adressen und ihre neuen Ziele stehen in **einer** Datei: `src/data/weiterleitungen.json`.

- Astro baut daraus Weiterleitungsseiten (Meta-Refresh, Absicherung).
- `scripts/build-htaccess.mjs` erzeugt beim Build `dist/.htaccess` mit echten 301 (Apache). Der Build bricht ab, wenn ein Ziel nicht existiert.
- Neue Weiterleitung: Eintrag in `weiterleitungen.json` ergänzen, bauen, fertig.
- Prüfen nach dem Livegang: `npm run pruefe-weiterleitungen -- https://ederandfriends.com` (erwartet 301 mit richtigem Ziel).
- HTTP→HTTPS und www→ohne www stellt **nicht** die `.htaccess`, sondern das ISPConfig-Panel ein (Tab „Umleitung“).

## Veröffentlichen

Push auf `main` startet die GitHub Action (`.github/workflows/deploy.yml`): bauen und per FTP hochladen. Zugangsdaten liegen als Secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` im Repo.

## Vorschau vor dem Veröffentlichen

Push auf `vorschau` oder einen `claude/…`-Branch lädt die Seite nach https://vs.ederandfriends.com/ (Passwort, für Suchmaschinen gesperrt),
Workflow `.github/workflows/vorschau.yml`. Nach Freigabe wird der Branch in `main` übernommen, erst dann ist es live.

## Lokal ansehen

`10_vorschau_starten.bat` (startet `npx astro dev` auf http://127.0.0.1:4321/).
