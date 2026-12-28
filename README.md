# Bridge

Bridge analysieren, lernen, üben und nachschlagen, dazu der Kinderkurs „Bridge for Kids“. Reines HTML, CSS und JavaScript, ohne Bauschritt.

## Öffnen

- **Ohne Server:** Repository über „Code“ und „Download ZIP“ laden, entpacken und `bridge/index.html` doppelklicken. Lernen, Üben, Analyse, Wissen und der Kinderkurs laufen so auch ohne Internet. Meldungen der Meister-Zugang und die Lernvideos brauchen Netlify.
- **Netlify:** Veröffentlicht wird der Ordner `bridge`, die Einstellungen stehen in `netlify.toml`.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `bridge/` | die Seite |
| `netlify/edge-functions/` | Passwortschutz der ganzen Seite |
| `netlify/functions/` | Anmeldung, Meldungen speichern, Meister-Zugang, Antworten des Bridge-Mate, Partner-Training |
| `bridge-app/` | frühere App „Bridge-Schule“, ihre Inhalte stecken in „Lernen“ und „Üben“ |

## Server

- **Passwort für die ganze Seite:** `edge-functions/tuer.ts` prüft jede Anfrage, `functions/tuer.mts` nimmt das Passwort an. Es steht nur bei Netlify in der Umgebungsvariable `SEITENPASSWORT`, dazu `SEITENSCHLUESSEL` (zufällig, mindestens 32 Zeichen). Nach einer Änderung neu veröffentlichen, dann müssen sich alle neu anmelden. Die Anmeldung hält 180 Tage.
- Meldungen, Korrekturen und der Meister-Schlüssel liegen in Netlify Blobs (Region Frankfurt).
- Turniere: `dbv` und `dbv-anmelden` holen Boards von ergebnisse.bridge-verband.de. Die Zugangsdaten werden nur durchgereicht, die DBV-Sitzung liegt als HttpOnly-Cookie beim Besucher; übernommen werden Verteilungen, Spielpaare und die Ergebnisse der Tische, gespeichert wird davon nichts.
- Partner-Training: Jeder Raum ist ein Eintrag in Netlify Blobs. Der Server teilt aus, zeigt jedem nur das eigene Blatt und reizt für die Gegner mit demselben Rechner wie die Seite (`bridge/js/bidder.js`). 30 Tage unbenutzte Räume löscht `raum-putzen` täglich.
- **Logbuch:** Jede Änderung aus dem Bridge-Mate wird mit Zeit, Name und Auftrag gespeichert und nie gelöscht. Der Admin-Bereich (`#admin`) zeigt sie zusammen mit offenen Wünschen und den Umbauten am Programm (`bridge/js/logbuch.js`, bei jedem Umbau ergänzen).
- `EINRICHTUNGSCODE` (Umgebungsvariable, mindestens 16 Zeichen) erlaubt einmal, das Meister-Passwort festzulegen. Für ein neues Passwort einen neuen Code setzen und neu veröffentlichen.
- Der Bridge-Mate antwortet über Netlifys AI Gateway mit Claude Opus 5.6, nur für den angemeldeten Meister, weil es Netlify-Guthaben kostet. Änderungen des Meisters gelten sofort und lassen sich zurücknehmen.

Die Schriften in `bridge/schrift/` stehen unter der SIL Open Font License, die Texte liegen dort bei.

**Filme berichtigen:** Der Bridge-Mate blendet Fehler in Lernvideos sofort als Berichtigung ein (`js/ort.js`) und schreibt den Umbau des Films als offenen Wunsch ins Logbuch. Ist der Film neu gebaut und ausgeliefert, die Berichtigung im Logbuch zurücknehmen und den Wunsch auf „Erledigt“ setzen, sonst steht sie an der alten Sekunde im neuen Film.

**Rollen:** Das Seitenpasswort macht zum Schüler, das Bridge-Mate-Passwort zum Admin (`functions/tuer.mts`). Nur Admins sehen Bridge-Mate und Logbuch. Die Admin-Anmeldung bleibt 30 Tage im Browser (IndexedDB), „Abmelden“ steht unten auf jeder Seite.

**Wochenbericht:** `GET /api/bericht` liefert Meldungen und Änderungen, `POST {"erledigt":[ids],"antwort":"…"}` hakt Meldungen ab. Kopfzeile `Authorization: Bearer <BERICHTSCHLUESSEL>` (Netlify-Variable).
