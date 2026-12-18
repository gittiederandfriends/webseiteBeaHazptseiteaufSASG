---
title: "Offene Punkte und Freigaben (intern)"
description: "Interne Liste für Bea und Simon: Was im Entwurf noch bestätigt oder ergänzt werden muss."
h1: "Offene Punkte und Freigaben"
eyebrow: "Intern, nicht für die Veröffentlichung"
lead: "Diese Seite gehört nur zur Vorschau und kommt nicht live. Sie zeigt, was Bea bestätigen oder ergänzen muss, bevor die Seiten veröffentlicht werden."
kind: info
noindex: true
---

## Fragen an Bea (bitte direkt klären)

| Nr. | Thema | Stand im Entwurf | Frage |
|---|---|---|---|
| 1 | **Domain** | Platzhalter `ederandfriends.com` | `.com` oder `.de`? Beide gehören Bea und liegen bei All-Inkl. |
| 2 | **Preis Integrations-Check** | „Festpreis, nenne ich im Vorgespräch“ | Betrag oder Spanne? Anrechnung auf Folgeauftrag ja/nein? |
| 3 | **Adresse und Impressum** | Platzhalter | Private Anschrift oder Geschäftsadresse? USt-IdNr. vorhanden? |
| 4 | **Arbeitgeber nennen?** | „international tätiger Anlagenbau-Konzern“, keine Firmennamen | Ab wann und wie sollen Kraftanlagen, consense, Kantar genannt werden? (Austritt Ende Januar 2027) |
| 5 | **Fotos** | Kleine Platzhalterfotos (Bea, Andrea) | Neue Porträts? Bilder von Workshops, Region? |
| 6 | **Andrea Prehofer** | Kurzer Absatz „Netzwerk“ auf „Über mich“ | Soll Andrea auf der Seite stehen? Text und Foto freigeben. |
| 7 | **Zertifikate** | Liste aus Beas Trainerprofil plus neue Einträge aus Bea.md | Stimmen Namen, Institute und Jahreszahlen? Soll **NLP-Master** genannt werden? (Fachlich umstritten, bei Psychologie-affinem Publikum eher Risiko) |
| 8 | **Wirtschaftsmediation** | „ausgebildete Wirtschaftsmediatorin“ | Genauer Abschluss (Konstanzer Schule für Mediation)? |
| 9 | **Online-Termine** | Hinweis „wird noch eingerichtet“ | Nextcloud „Termine“ (SASG): Link bereitstellen. |
| 10 | **Telefon und E-Mail** | 0174 9426507, bea.eder@ederandfriends.com | Stimmen beide, auch für die Website? |
| 11 | **Regionale Beispiele** | Allgemein formuliert, ohne Branchen und Zahlen | Welche typischen Anlässe und Branchen im Oberland, in München und Rosenheim kann Bea nennen? |
| 12 | **Fälle und Zitate** | Keine Referenzen, keine Logos | Zwei anonymisierte Fälle mit Freigabe der Kunden? Kurzes Zitat mit Funktion? |
| 13 | **Rhythmus Coaching** | Bewusst offen formuliert | Typische Dauer und Rhythmus? Orte (beim Kunden, online, eigene Räume)? |
| 14 | **Förderung (BAFA)** | Nicht genannt | Registrierung als Beraterin prüfen. Erst danach aufnehmen. |
| 15 | **Gewohnheiten** | Anrede „Sie“, „ich“-Form | Passt der Ton? |
| 16 | **Signal** | Link `signal.me/#p/+491749426507` auf der Kontaktseite, Absatz in der Datenschutzerklärung | Nutzt Bea Signal mit dieser Nummer? In Signal unter Einstellungen → Datenschutz → Telefonnummer: „Wer kann mich finden“ muss auf „Alle“ stehen, sonst läuft der Link ins Leere. Alternativ Benutzernamen-Link anlegen. |

## Offene Aufgaben Homepage (Netzwerkseite „friends“)

| Nr. | Thema | Stand | Aufgabe |
|---|---|---|---|
| A | **Dr. Angela Schmidt, Fachärztin für Psychiatrie** | Am 18.12.2026 vorläufig von der Seite genommen (stand ohne Foto und Text in `src/data/netzwerk.json`) | Schreibweise des Vornamens prüfen („Angela“, im Entwurf stand „Agela“). Bea klärt Einwilligung, Kurztext, Foto, Website. Dann wieder aufnehmen. |
| B | **Josef Maiwald** | Am 18.12.2026 von der Seite genommen (stand nur mit Namen und falsch geschrieben als „Mailwald“ in `src/data/netzwerk.json`) | Schreibweise „Maiwald“ übernehmen. Rolle, Kurztext, Foto, Website und Einwilligung klären, dann wieder aufnehmen. |

## Prüfpunkte vor Livegang

- **Quellen:** Alle Literaturangaben und Links im Ratgeber noch einmal öffnen und prüfen (DOIs, Titel, Jahreszahlen).
- **IfM-Zahl:** „knapp 35.000 Übergaben in Bayern 2026 bis 2030“ im Original (IfM Bonn) nachlesen und Quelle verlinken.
- **Aussagen zu Methoden:** „Appreciative Inquiry nur durch Fallstudien belegt“, „Losada-Verhältnis widerlegt“, „Meta-Analyse 2025“ gegenlesen.
- **Rechtstexte:** Impressum und Datenschutz mit Anwältin oder Generator abschließen.
- **PERMA-Lead®:** Schreibweise mit ®. Marke gehört Markus Ebner, Zertifizierung gilt laut Bea.
- **Keine Kundenlogos** (Regel).
- **Kontaktformular:** PHP-Skript bei All-Inkl noch nicht gebaut. Bis dahin Telefon und E-Mail.

## Technische Entscheidungen (Simon)

| Thema | Stand |
|---|---|
| Repo | `simeder/eder-friends.de` liefert 404. Anlegen oder neu benennen. |
| Hosting | FTP bei All-Inkl (vorgesehen) oder Cloudflare Pages (Vorschau pro Änderung). |
| CMS | Sveltia, damit Bea Texte selbst pflegen kann. Anbindung noch offen. |
| Schriften | Selbst gehostet (keine Google Fonts), das passt zur Datenschutzerklärung. |
