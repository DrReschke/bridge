/* Logbuch der Umbauten am Programm selbst, neueste zuerst. Bei jeder Auslieferung oben eine Zeile erg\u00e4nzen:
   [Zeit in UTC oder nur Datum, was sich f\u00fcr die Besucher ge\u00e4ndert hat]
   \u00c4nderungen aus dem Bridge-Mate stehen nicht hier, die speichert der Server selbst (korrekturen). */
// \u00c4nderungen aus dem Bridge-Mate, die inzwischen fest in der Quelle oder im neuen Film stecken (Kennung k\u2026): Sie gelten dann nicht mehr doppelt.
window.Eingebaut = [];
window.Umbauten = [
  ['2027-01-02T17:51:26Z', 'Lernvideos: \u201eMarkierungen\u201c \u00fcberarbeitet und jetzt in drei Teilen: hoch oder tief, L\u00e4nge und Lavinthal, Elferregel mit den f\u00fcnf h\u00e4ufigsten Fehlern und einem Quiz; langsamer erkl\u00e4rt, mit Fragen zum Mitdenken und neuen Beispielbl\u00e4ttern'],
  ['2027-01-02T17:25:49Z', 'Lernvideos: \u201eDer Schnitt\u201c, Teil 3 \u00fcberarbeitet: vier Fragen vor \u201eAcht immer, neun nie\u201c und ein neues Blatt mit dem gef\u00e4hrlichen Gegner; das Blatt \u201eBeides in einem Spiel\u201c ist daf\u00fcr entfallen'],
  ['2027-01-02T17:17:32Z', 'Lernvideos: \u201eDer Spielplan\u201c, Teil 2 \u00fcberarbeitet: Ducken, warum die Siebenerregel nur ein Daumenwert ist, wann man sofort nimmt, und ein neues Blatt mit zwei Stoppern'],
  ['2027-01-02T16:46:00Z', 'Wissen \u00fcberarbeitet: dritte Hand, Markierungen und Abw\u00fcrfe, Holdup, \u201eAcht immer, neun nie\u201c, Verliererz\u00e4hlung und Regel der 17 mit mehr Beispielen; neu: Neunerregel, Achterregel gegen 1 SA, Schnellstiche und 4-4-Fit'],
  ['2027-01-01T20:09:32Z', 'Wissen: Die Eintr\u00e4ge f\u00fchren jetzt auch zu den f\u00fcnf neuen Filmreihen (Karten z\u00e4hlen, Spielplan, Ausspiel, Gegenreizung, Clubabend)'],
  ['2027-01-01T20:05:21Z', 'Neue Lernvideos: \u201eKarten z\u00e4hlen\u201c in drei Teilen (Tr\u00fcmpfe z\u00e4hlen, eine Hand ausz\u00e4hlen, die fehlende Dame finden) unter Spieltechniken'],
  ['2027-01-01T20:03:46Z', 'Lernvideos: neue Reihe \u201eDer Spielplan des Alleinspielers\u201c in drei Teilen (Gewinner z\u00e4hlen, Ass zur\u00fcckhalten, Verlierer z\u00e4hlen) unter Spieltechniken'],
  ['2027-01-01T19:59:55Z', 'Neue Lernvideos: \u201eDas Ausspiel\u201c in zwei Teilen (Welche Farbe? Welche Karte?)'],
  ['2027-01-01T19:57:03Z', 'Lernvideos: Wenn der Gegner mitreizt in drei Teilen (Farbeinmischung, Informationskontra, Negativkontra)'],
  ['2027-01-01T19:49:34Z', 'Neue Lernvideos: \u201eDein erster Clubabend\u201c in zwei Teilen (Board, Bietbox, Stopp und Alert; Ausspiel, Stiche ablegen, Turnierleiter)'],
  ['2027-01-01T19:27:22Z', 'Wissen: 18 neue Eintr\u00e4ge (Paarturnier mit Prozent-Rechner, Clubturnier, Masterpunkte, online spielen, englische Begriffe, h\u00e4ufige Fehler, Karten merken und mehr); Eintr\u00e4ge f\u00fchren zum passenden Film'],
  ['2027-01-01T15:40:44Z', 'Neu: Merken und Mitz\u00e4hlen (\u00dcben), Spickzettel zum Drucken und \u201eDein erster Clubabend\u201c (Wissen); Revoke-Regel berichtigt'],
  ['2026-12-28T20:26:39Z', 'Lernvideos: alle sechs neuen Filme noch ruhiger, mit Fragen und Antworten, jetzt in Teilen von h\u00f6chstens zehn Minuten'],
  ['2026-12-28T19:58:44Z', 'Analyse, Turnier: Namen an Nord, Ost, S\u00fcd und West, das eigene Paar gr\u00fcn, die Gegner rot'],
  ['2026-12-28T19:35:04Z', 'Analyse, Turnier: Board und Turnier stehen immer dabei, Spielpaar w\u00e4hlbar, Knopf \u201eWie im Turnier\u201c, Ergebnisse aller Tische'],
  ['2026-12-28T19:16:19Z', 'Lernvideos: sechs Filme ruhiger, mit mehr Pausen und Zwischenfragen, und \u201eAss\u201c richtig gesprochen'],
  ['2026-12-28T19:03:30Z', 'Anmeldung f\u00fcr Sch\u00fcler und Admin: Das Passwort entscheidet; Bridge-Mate und Logbuch nur noch f\u00fcr Admins; Zugang f\u00fcr den Wochenbericht'],
  ['2026-12-28T18:56:12Z', 'Bridge-Mate erkennt, was gerade offen ist (Film mit Stelle, Wissen, Lektion, \u00dcbung), und blendet Berichtigungen direkt im Film ein'],
  ['2026-12-28T18:27:02Z', 'Wissen neu gestaltet: einfache S\u00e4tze, Beispiele zum Durchklicken, Fragen und kleine Rechner; vier Fehler im Wissen berichtigt'],
  ['2026-12-28T18:24:10Z', 'Lernvideos: Schnitt, Impass und Expass'],
  ['2026-12-28T18:19:18Z', 'Lernvideos: Das Endspiel, Er\u00f6ffnen mit Sans Atout'],
  ['2026-12-28T18:17:00Z', 'Bridge-Mate nur mit Name und Passwort, Fehler werden direkt umgebaut, Logbuch und Admin-Bereich'],
  ['2026-12-28T18:15:33Z', 'Lernvideos: Grundlagen, Er\u00f6ffnen in Oberfarbe und in Unterfarbe'],
  ['2026-12-28T18:12:50Z', 'Bridge for Kids: Stich-Bilder in den Lektionen richtig gezeichnet'],
  ['2026-12-28T18:03:36Z', 'Lernvideos in Untergruppen: Grundlagen, Reizung, Spieltechniken'],
  ['2026-12-28T12:50:35Z', 'Passwort f\u00fcr die ganze Seite, Bridge-Mate mit Passwort, Bereich Lernvideos mit zwei Filmen'],
  ['2026-12-28T06:57:19Z', 'Analyse: Boards aus Turnieren der DBV-Ergebnisseite holen'],
  ['2026-12-26', 'Zu zweit reizen: Partnertraining an zwei Ger\u00e4ten'],
  ['2026-12-26', 'Die Seite ist online unter bridge-reschke.netlify.app'],
  ['2026-12-25', 'Komplettumbau der Seite: Analyse, Lernen, \u00dcben, Wissen, Bridge for Kids']
];
