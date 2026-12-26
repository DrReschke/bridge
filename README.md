# Bridge

Bridge analysieren, lernen, üben und nachschlagen, dazu der Kinderkurs „Bridge for Kids“. Reines HTML, CSS und JavaScript, ohne Bauschritt.

## Öffnen

- **Ohne Server:** Repository über „Code“ und „Download ZIP“ laden, entpacken und `bridge/index.html` doppelklicken. Lernen, Üben, Analyse, Wissen und der Kinderkurs laufen so auch ohne Internet. Meldungen und der Meister-Zugang brauchen Netlify.
- **Netlify:** Veröffentlicht wird der Ordner `bridge`, die Einstellungen stehen in `netlify.toml`.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `bridge/` | die Seite |
| `netlify/functions/` | Meldungen speichern, Meister-Zugang, Antworten des Bridge-Mate |
| `bridge-app/` | frühere App „Bridge-Schule“, ihre Inhalte stecken in „Lernen“ und „Üben“ |

## Server

- Meldungen, Korrekturen und der Meister-Schlüssel liegen in Netlify Blobs (Region Frankfurt).
- `EINRICHTUNGSCODE` (Umgebungsvariable, mindestens 16 Zeichen) erlaubt einmal, das Meister-Passwort festzulegen. Für ein neues Passwort einen neuen Code setzen und neu veröffentlichen.
- Der Bridge-Mate antwortet über Netlifys AI Gateway mit Claude Opus 5.6, nur für den angemeldeten Meister, weil es Netlify-Guthaben kostet.

Die Schriften in `bridge/schrift/` stehen unter der SIL Open Font License, die Texte liegen dort bei.
