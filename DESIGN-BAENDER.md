# Design „Bänder“: weiß und taupe im Wechsel

Versuch vom 28.12.2026 auf Wunsch von Bea Eder, zuerst auf der Seite „Teamentwicklung“, danach auf allen sechs Leistungsseiten und am selben Tag auf der ganzen Website.
Anlass: Auf der bisherigen Seite stört das viele Grau (durchgehend `#F5F1EB`).
Vorbild im Stil ist https://comteamgroup.com/consulting/. Übernommen ist nur das Gestaltungsprinzip,
keine Bilder, Logos oder Texte.

## Was wurde geändert?

| Element | Vorher | Jetzt | Beim Vorbild |
|---|---|---|---|
| Hintergrund | durchgehend `#F5F1EB` | Abschnitte über die volle Breite, `#FFFFFF` und Taupe `#F5F1EB` im Wechsel | ebenso, mit neutralem Grau `#F4F4F4` |
| Kopfleiste | `#FAF6EE` | weiß | weiß |
| Fußzeile | `#F5F1EB` | unverändert `#F5F1EB` | `#F4F4F4` |
| Überschriften | H1 46, H2 36, H3 28, Unterzeile 32 px | H1 36, H2 28, H3 21, Unterzeile 22 px (Handy: 27, 23, 21, 19) | H1 85, H2 20 px |
| Kästen | beige mit Rahmen und goldener Oberkante | in der Farbe des jeweils anderen Abschnitts, ohne Rahmen, Goldkante und Schatten, Ecken 8 px, Innenabstand 24 bis 36 px | weiß, Schatten grau |
| Abstand oben und unten im Abschnitt | uneinheitlich | 48 bis 80 px je nach Bildschirm | 70 px |
| Textbreite | bis 1056 px | höchstens 860 px | etwa 950 px |
| Schaltflächen im Inhalt | leicht gerundet | ganz rund | ganz rund |
| Seitenkopf | nur Text | dazu groß das Symbol der Leistung, ohne Ring | großes Foto |

**Unverändert, damit es eder & friends bleibt:** Schriftarten, Blau, Gold und Terrakotta, der dunkelblaue Block zum Erstgespräch und alle Texte.

## Regeln

1. Der Seitenkopf ist immer weiß. Danach wechseln sich taupe und weiß ab.
2. Jede Überschrift der Ebene 2 (`##`) beginnt einen neuen Abschnitt. Die Farbe wird automatisch vergeben.
3. Ablauf, Referenzen, „Häufige Fragen“ und „Weiterlesen“ sind je ein eigener Abschnitt und zählen im Wechsel mit.
4. Quellen gehören zum letzten Textabschnitt und behalten dessen Farbe.
5. Kästen haben immer die Gegenfarbe: taupe auf weißen Abschnitten, weiß auf taupefarbenen. Das geschieht automatisch.
   Keine Schatten: Blau und Rotbraun wurden probiert und gefielen nicht (Bea Eder, 28.12.2026).
6. Einen Kasten im Text schreibt man als Zitatblock: jede Zeile mit `> ` beginnen, die Überschrift mit `> ### `.
7. Lange Abschnitte mit Kästen gliedern. Kurze Abschnitte und einfache Aufzählungen bleiben ohne Kasten, sonst wird es unruhig.
   Eine Liste wird zum Raster, wenn sie so eingefasst ist (Leerzeilen sind nötig):

   ```html
   <div class="kaesten">

   - **Überschrift** Text dazu
   - **Überschrift** Text dazu

   </div>
   ```

   Nummerierte Listen bekommen automatisch große goldene Ziffern. Geht das Fettgedruckte im Satz weiter
   („**Fusion** zweier Firmen“), stattdessen `class="kaesten kaesten-satz"` nehmen, dann bleibt der Satz in einer Zeile.
   Mehrere Zitatblöcke hintereinander trennt man mit `<!-- Trenner: neuer Kasten -->`.

## Neue Seiten und Ausnahmen

Seit dem 28.12.2026 gilt das Design für die ganze Website. Eine neue Datei in `src/content/seiten/` bekommt es von selbst.
Freiwillig in den Kopfdaten:

```yaml
icon: team            # Symbol neben der Überschrift: Name einer Datei aus public/img/leistungen ohne .svg
design: standard      # nur falls eine Seite das bisherige Design behalten soll
```

Das Symbol steht groß (230 px, Handy 130 px) und ohne goldenen Ring neben der Überschrift. Auf der Startseite bleiben die Ringe.

Symbole: Change Management und Change bei Digitalisierung `change`, Führungskräfte-Coaching `coaching`,
Unternehmensnachfolge `nachfolge`, Teamentwicklung `team`, Integration und Integrations-Check `integration`,
Resilienz `resilienz`, Firmenübernahme `uebernahme`, Organisationsumbau `umbau`.

Danach auf der Vorschau prüfen, am Computer und am Handy: Wechselt die Farbe bei jedem Abschnitt?
Ist kein Abschnitt so kurz, dass er wie ein Streifen wirkt? Dann zwei Abschnitte unter einer `##` zusammenfassen
oder kurze Texte als Kästen nebeneinander stellen (Beispiel: „Meine Stärken, Netzwerk, Kontakt“ in `ueber-bea.md`).
`<!-- neuer Abschnitt -->` beginnt einen Abschnitt ohne Überschrift.

`##` nur als normale Überschrift verwenden, nicht innerhalb von Kästen oder HTML-Blöcken, weil der Text dort geteilt wird.
Bei Seiten mit Foto (`portrait`) kein `icon` setzen, sonst stehen beide nebeneinander.

**Impressum und Datenschutz** (`kind: recht`) bleiben durchgehend weiß.

**Startseite, „friends“ und Ratgeber-Übersicht** haben eigene Vorlagen in `src/pages/`. Dort sind die Blöcke von Hand
eingefärbt: `band` (weiß) und `band band-taupe`, auf der Startseite `block` (weiß) und `block alt` (taupe).

## Wo steht die Technik?

- `src/styles/baender.css`: alle Farben, Abstände und Schatten. Gilt für alle Seiten ohne `design: standard`.
- `src/pages/[...slug].astro`: teilt den Text in Abschnitte und vergibt die Farben.
- `src/content.config.ts`: die Felder `design` und `icon`.
