# Design „Bänder“: weiß und hellgrau im Wechsel

Versuch vom 28.12.2026 auf Wunsch von Bea Eder, zuerst auf der Seite „Teamentwicklung“.
Anlass: Auf der bisherigen Seite stört das viele Grau (durchgehend `#F5F1EB`).
Vorbild im Stil ist https://comteamgroup.com/consulting/. Übernommen ist nur das Gestaltungsprinzip,
keine Bilder, Logos oder Texte.

## Was wurde geändert?

| Element | Vorher | Jetzt | Beim Vorbild |
|---|---|---|---|
| Hintergrund | durchgehend `#F5F1EB` | Abschnitte über die volle Breite, `#FFFFFF` und `#F4F4F4` im Wechsel | ebenso, gleiche Farbwerte |
| Kopfleiste | `#FAF6EE` | weiß | weiß |
| Fußzeile | `#F5F1EB` | `#F4F4F4` | `#F4F4F4` |
| Kästen | beige mit Rahmen und goldener Oberkante | weiß, ohne Rahmen und Goldkante, Ecken 8 px, Innenabstand 24 bis 36 px, Schatten rundum im Rotbraun der Marke `#9A4F33` (58 %, 10 px weich) | ebenso, Schatten grau |
| Abstand oben und unten im Abschnitt | uneinheitlich | 48 bis 80 px je nach Bildschirm | 70 px |
| Textbreite | bis 1056 px | höchstens 860 px | etwa 950 px |
| Schaltflächen im Inhalt | leicht gerundet | ganz rund | ganz rund |
| Seitenkopf | nur Text | dazu das Symbol der Leistung im goldenen Kreis | großes Foto |

**Unverändert, damit es eder & friends bleibt:** Schriften, Blau, Gold und Terrakotta, der dunkelblaue Block zum Erstgespräch und alle Texte.

## Regeln

1. Der Seitenkopf ist immer weiß. Danach wechseln sich grau und weiß ab.
2. Jede Überschrift der Ebene 2 (`##`) beginnt einen neuen Abschnitt. Die Farbe wird automatisch vergeben.
3. Ablauf, Referenzen, „Häufige Fragen“ und „Weiterlesen“ sind je ein eigener Abschnitt und zählen im Wechsel mit.
4. Quellen gehören zum letzten Textabschnitt und behalten dessen Farbe.
5. Kästen sind immer weiß, auf beiden Hintergründen, mit rotbraunem Schatten auf allen vier Seiten (Wunsch von Bea Eder, 28.12.2026).

## Auf eine andere Seite übertragen

**Inhaltsseiten** (`src/content/seiten/*.md`): zwei Zeilen in die Kopfdaten, sonst nichts.

```yaml
design: baender
icon: team        # freiwillig, Name einer Datei aus public/img/leistungen ohne .svg
```

Symbole der Leistungen: Change Management `change`, Führungskräfte-Coaching `coaching`,
Unternehmensnachfolge `nachfolge`, Teamentwicklung `team`, Integration `integration`, Resilienz `resilienz`.

Danach auf der Vorschau prüfen, am Computer und am Handy: Wechselt die Farbe bei jedem Abschnitt?
Ist kein Abschnitt so kurz, dass er wie ein Streifen wirkt? Dann zwei Abschnitte unter einer `##` zusammenfassen.

`##` nur als normale Überschrift verwenden, nicht innerhalb von Kästen oder HTML-Blöcken, weil der Text dort geteilt wird.
Bei Seiten mit Foto (`portrait`) kein `icon` setzen, sonst stehen beide nebeneinander.

**Startseite, „friends“ und Ratgeber-Übersicht** haben eigene Vorlagen in `src/pages/`. Dort `design="baender"` an `<Base>`
übergeben und den Blöcken die Klassen `band` (weiß) und `band band-grau` geben. Das ist noch nicht erprobt.

**Zurück zum alten Design:** die beiden Zeilen wieder entfernen.

## Wo steht die Technik?

- `src/styles/baender.css`: alle Farben, Abstände und Schatten. Gilt nur für Seiten mit diesem Design.
- `src/pages/[...slug].astro`: teilt den Text in Abschnitte und vergibt die Farben.
- `src/content.config.ts`: die Felder `design` und `icon`.
