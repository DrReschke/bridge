# Bridge-Schule

Web-App zum Bridge-Lernen: Kurs, Reiztrainer und freies Spiel gegen den Computer.
Reines HTML, CSS und JavaScript ohne Server, ohne Build-Schritt und ohne fremde Bibliotheken.

## Starten

`index.html` im Browser öffnen (Doppelklick genügt). Getestet in Edge und Chrome, auch direkt von der Festplatte.
Der Lernstand liegt im `localStorage` des Browsers unter dem Schlüssel `bridge-schule.v1`.

## Bereiche

| Bereich | Adresse | Inhalt |
|---|---|---|
| Kurs | `#kurs`, `#lektion/<id>/<n>` | 10 Lektionen, 68 Schritte, 26 Fragen, 10 Kartenübungen |
| Reiztrainer | `#trainer`, `#blatt/<kapitel>/<n>` | 11 Kapitel mit je 24 Blättern, Bewertung und Erklärung jedes Gebots |
| Freies Spiel | `#spiel`, `#tisch` | Reizen und Spielen, Vergleichstisch (IMP), MiniBridge, eigene Blätter, PBN-Import, Analyse |
| Nachschlagen | `#wissen` | Bietsystem, Punkte, Verteilungen, Glossar |
| Einstellungen | `#optionen` | Bedienung, Spielstärke, Lernstand sichern und laden |

## Aufbau

| Datei | Aufgabe |
|---|---|
| `js/engine.js` | Karten, Reizregeln, Abrechnung, IMP, Double-Dummy-Solver |
| `js/bidding.js` | Bietsystem als Regelliste (5er-Oberfarben, 1SA 15–17, Stayman, Transfer, Weak Two, RKCB) |
| `js/play.js` | Ausspielregeln und Kartenspiel des Computers (Simulation ohne Blick in verdeckte Hände) |
| `js/chapters.js`, `js/deals.js` | Kapitel und Blätter des Reiztrainers |
| `js/content.js`, `js/exercises.js` | Kurstexte, Fragen und Kartenübungen |
| `js/app.js` | Oberfläche, Seiten und Spielablauf |
| `css/app.css` | Gestaltung, auch für schmale Bildschirme |

Die Skripte sind klassische Skripte (keine Module) und werden in `index.html` der Reihe nach geladen.
Die Rechenarbeit läuft in Web-Workern, die `app.js` zur Laufzeit aus den Funktionen selbst erzeugt.

## Prüfen (Node.js)

```
node tools/test-engine.js 400      # Solver gegen Vollsuche, Abrechnung
node tools/test-bidding.js 6000    # Reizungen enden, Auffälligkeiten
node tools/verify-deals.js         # Trainerblätter passen zu den Bietregeln
node tools/check-ex.js             # Kartenübungen sind lösbar
node tools/check-content.js        # Bietfragen des Kurses passen zum System
```

Nach Änderungen an `js/bidding.js` immer `verify-deals.js` laufen lassen. Fällt ein Blatt durch,
erzeugt `node tools/make-deals.js <kapitel>` neue Blätter für das Kapitel.

## Inhalte

Alle Texte, Blätter und Übungen sind eigens für diese App geschrieben.
