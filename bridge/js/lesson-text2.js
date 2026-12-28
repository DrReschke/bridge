/* Lektionstexte, Teil 2: die \u00fcbrigen Themen in kurzen Schritten (Format siehe cards.js) */
(function (G) {
  'use strict';
  var T = {};

  // ================= Reizung =================
  T['rz-stark'] = `## Zu stark f\u00fcr eine 1er-Er\u00f6ffnung
Er\u00f6ffnest du 1 in Farbe, darf Partner mit 0 bis 5 Punkten passen. Mit einem Riesenblatt w\u00e4re das schade. Daf\u00fcr gibt es drei starke Er\u00f6ffnungen. Der Club spielt sie nach **Benjamin**.

@gebote 2\u2663 2\u2666 2SA | 2\u2663: sehr stark. 2\u2666: noch st\u00e4rker. 2SA: 20 bis 21, ausgeglichen.
---
## 2\u2663: fast ein Vollspiel
2\u2663 sagt nichts \u00fcber Treff. Es hei\u00dft: Ich habe etwa acht bis neun **Spielstiche** in einer Farbe, oder 22 bis 23 Punkte und ein ausgeglichenes Blatt.

@blatt AKDB97.A5.KD4.83 | Mit Pik als Trumpf machst du fast alles allein: Er\u00f6ffne 2\u2663. | f

Partner antwortet meistens **2\u2666**. Auch das ist k\u00fcnstlich und hei\u00dft nur: \u201eErz\u00e4hl weiter.\u201c
---
## 2\u2666: Vollspiel ist sicher
Mit 24 oder mehr Punkten, oder wenn du das Vollspiel allein in der Hand hast, er\u00f6ffnest du 2\u2666. Danach darf niemand passen, bis das Vollspiel erreicht ist.

@gebote Du:2\u2666 Partner:2\u2665 Du:2\u2660 | 2\u2665 ist das Wartegebot. Erst jetzt zeigst du deine Farbe.
---
## 2SA: 20 bis 21
Ausgeglichen mit 20 bis 21 Punkten. Partner fragt mit 3\u2663 nach Oberfarben (Stayman) oder zeigt mit 3\u2666 und 3\u2665 eine lange Oberfarbe (Transfer), genau wie nach 1SA, nur eine Stufe h\u00f6her.`;

  T['rz-schwach'] = `## Schwach er\u00f6ffnen, um zu st\u00f6ren
Mit wenig Punkten und einer langen Farbe kannst du den Gegnern den Platz zum Reizen wegnehmen. Das nennt man eine **Sperransage**.

@blatt KDB973.84.D62.75 | Sechs gute Pik, 8 Punkte: Er\u00f6ffne 2\u2660. | f
---
## 2\u2665 und 2\u2660: Weak Two
Weak Two hei\u00dft \u201eschwache Zwei\u201c. Du zeigst eine **Sechserfarbe** und **6 bis 10 Figurenpunkte**. Die Punkte sollten vor allem in der langen Farbe stecken.
---
## 3 in Farbe: sieben Karten
Mit einer Siebenerfarbe springst du gleich auf die 3er-Stufe.

@blatt 6.KDB9753.84.973 | Sieben Herz, 6 Punkte: Er\u00f6ffne 3\u2665. | f

Bist du in Gefahr, kosten verlorene Stiche mehr. Dann muss die Farbe besser sein.
---
## Was macht der Partner?
- **Mit Fit heben**, auch mit wenig Punkten. So wird die Sperre h\u00f6her.
- **Mit starkem Blatt 2SA fragen** (ab etwa 15 Punkten): Partner beschreibt sein Blatt genauer.
- **Sonst passen.** Der Er\u00f6ffner hat sein Blatt schon erz\u00e4hlt.`;

  T['rz-gegen'] = `## Der Gegner hat er\u00f6ffnet
Du darfst trotzdem mitreizen. Das lohnt sich aus drei Gr\u00fcnden: Ihr findet vielleicht selbst einen Kontrakt, Partner wei\u00df, was er ausspielen soll, und die Gegner haben weniger Platz.

@gebote Gegner:1\u2666 Du:? | Du hast drei Werkzeuge: eine Farbe, 1SA oder Kontra.
---
## Eine Farbe nennen
Du brauchst eine **gute F\u00fcnferfarbe** und auf der 1er-Stufe etwa 10 Punkte. Auf der 2er-Stufe sollte beides besser sein.

@blatt AKB85.94.D73.862 | Der Gegner er\u00f6ffnet 1\u2666. F\u00fcnf gute Pik: Du sagst 1\u2660. | f
---
## 1SA
Mit **16 bis 18** Punkten, ausgeglichen, und einem **Stopper**. Das ist eine Karte, die die Gegnerfarbe aufh\u00e4lt, zum Beispiel A oder K D.
---
## Kontra: \u201ePartner, w\u00e4hle du!\u201c
Das **Informationskontra** zeigt Er\u00f6ffnungsst\u00e4rke und wenig Karten in der Gegnerfarbe. Die anderen drei Farben passen dir.

@blatt KD84.AB73.5.K962 | Der Gegner er\u00f6ffnet 1\u2666. Kurz in Karo, alles andere zu viert: Kontra. | f
---
## Partner muss antworten
- **0 bis 8 Punkte:** die l\u00e4ngste Farbe, so billig wie m\u00f6glich.
- **9 bis 11 Punkte:** im Sprung.
- **Ab 12 Punkten:** die Farbe des Gegners nennen. Das hei\u00dft **\u00dcberruf** und ist k\u00fcnstlich.`;

  T['rz-wettbewerb'] = `## Der Gegner funkt dazwischen
Partner er\u00f6ffnet, und noch bevor du antworten kannst, nennt der Gegner eine Farbe. Oft kannst du dein Blatt dann nicht mehr normal zeigen.

@gebote Partner:1\u2666 Gegner:1\u2660 Du:X | X ist Kontra. Hier hei\u00dft es: \u201eIch habe vier Herz und Punkte.\u201c
---
## Das Negativkontra
Dieses Kontra will den Gegner nicht bestrafen. Es zeigt die **Oberfarbe, die noch niemand genannt hat**.

- Auf der 1er-Stufe ab 6 Punkten.
- Auf der 2er-Stufe ab 8 Punkten.

@blatt 84.KB73.K52.D964 | Nach 1\u2666 und 1\u2660: 9 Punkte und vier Herz, also Kontra. | f
---
## Mit Fit bleibt alles einfach
Hast du drei Karten in Partners Oberfarbe, hebst du ihn wie ohne St\u00f6rung. Bist du stark und hast einen Fit, nennst du die **Farbe des Gegners**. Dieser \u00dcberruf zeigt: Fit und mindestens Interesse am Vollspiel.`;

  T['rz-schlemm'] = `## Zw\u00f6lf oder dreizehn Stiche
Ein **Kleinschlemm** sind 12 Stiche, ein **Gro\u00dfschlemm** alle 13. Daf\u00fcr gibt es eine hohe Pr\u00e4mie.

@formel 33 | gemeinsame Punkte | So viel braucht ihr meistens f\u00fcr 6SA. Mit Trumpf und kurzen Farben reicht oft weniger.
---
## Fehlen zwei Asse?
Wenn die Gegner zwei Asse abziehen, ist jeder Schlemm verloren. Deshalb fragst du mit **4SA** nach. Die Frage hei\u00dft **Key Card** und z\u00e4hlt f\u00fcnf Schl\u00fcsselkarten: die vier Asse und den Trumpf-K\u00f6nig.

@karten \u2660A \u2665A \u2666A \u2663A \u2665K | , , , , Trumpf-K\u00f6nig | Herz ist Trumpf: Das sind die f\u00fcnf Schl\u00fcsselkarten.
---
## Die Antworten
| Antwort | Schl\u00fcsselkarten |
|---|---|
| 5\u2663 | 0 oder 3 |
| 5\u2666 | 1 oder 4 |
| 5\u2665 | 2, ohne Trumpf-Dame |
| 5\u2660 | 2, mit Trumpf-Dame |

Merkhilfe f\u00fcr die ersten beiden: **0-3-1-4**.
---
## Ausnahme nach SA
Hat Partner 1SA er\u00f6ffnet und du springst direkt auf 4SA, fragst du nicht nach Assen. Du l\u00e4dst ein: \u201eMit Maximum bitte 6SA.\u201c`;

  // ================= Alleinspiel Farbe =================
  T['farb-abwurf'] = `## Verlierer verschwinden lassen
Hat der Tisch in einer Farbe mehr hohe Karten, als du Karten hast, wirfst du darauf Verlierer aus einer anderen Farbe ab.

@tisch N:\u2663A* \u2663K* \u2663D* | S:\u26637 \u26634 \u26668 | du:S | Auf die Treff-Dame wirfst du die Karo-8 ab. Ein Verlierer weniger.
---
## Erst Trumpf oder erst abwerfen?
Stell dir eine Frage: **Kommen die Gegner beim Trumpfziehen an den Stich und k\u00f6nnen ihren Verlierer sofort kassieren?**

- **Ja:** Zuerst abwerfen, dann Trumpf ziehen.
- **Nein:** Zuerst Trumpf ziehen. Sonst sticht dir jemand die hohe Karte, auf die du abwerfen willst.`;

  T['farb-neben'] = `## Kleine Karten werden gro\u00df
Der Tisch hat eine lange Nebenfarbe. Du spielst sie und stichst sie in der Hand. Jedes Mal m\u00fcssen die Gegner bedienen, bis sie keine mehr haben. Dann sind die kleinen Karten am Tisch hoch.

@tisch \u2666 | N:A K 7 5 3 | S:8 2 | W:D 10 6 | O:B 9 4 | Ass, K\u00f6nig, dann eine Runde in der Hand stechen: 7 und 5 sind jetzt Stiche.
---
## Kommst du noch zum Tisch?
Hohe Karten am Tisch helfen nur, wenn du sie erreichst. Z\u00e4hle vorher die **\u00dcberg\u00e4nge**:

- einen f\u00fcr jede Runde, die du in der Hand stichst,
- einen, um die fertigen Karten abzuholen.

Oft sind die Tr\u00fcmpfe am Tisch diese \u00dcberg\u00e4nge. Dann ziehst du nicht alle Tr\u00fcmpfe zu fr\u00fch.`;

  T['farb-kreuz'] = `## Hin und her stechen
Haben beide H\u00e4nde eine kurze Farbe, kannst du auf Trumpfziehen verzichten und abwechselnd in beiden H\u00e4nden stechen. Jeder Trumpf macht so einen eigenen Stich. Das hei\u00dft **Cross-Ruff**.

@tisch N:\u2665\u2013 S:\u2666\u2013 | du:S | Der Tisch sticht Herz, deine Hand sticht Karo, immer im Wechsel.
---
## Zuerst die sicheren Stiche
Zieh vorher die Asse und K\u00f6nige der anderen Farben ab. Sp\u00e4ter werfen die Gegner diese Farbe ab und stechen dir dein Ass.
---
## Klein anfangen
Stich am Anfang mit kleinen Tr\u00fcmpfen und hebe die hohen f\u00fcr sp\u00e4ter auf. Je l\u00e4nger das Spiel dauert, desto eher kann ein Gegner **\u00fcberstechen**.`;

  // ================= Techniken =================
  T['tech-endspiel'] = `## Die Gegner f\u00fcr dich spielen lassen
Manche Farben willst du nicht selbst anspielen. Spielt der Gegner sie, bekommst du einen Stich geschenkt. Beim **Endspiel** bringst du ihn genau dann an den Stich, wenn ihm nichts anderes bleibt.

@tisch \u2666 | N:A B 5 | S:K 10 4 | W:? | O:? | Wo sitzt die Dame? Spielst du selbst, musst du raten. Spielt der Gegner Karo, verlierst du keinen Stich.
---
## Drei Schritte
1. **Trumpf ziehen**, aber in beiden H\u00e4nden Tr\u00fcmpfe behalten.
2. **Aufr\u00e4umen:** Spiele die anderen Nebenfarben ab, bis Tisch und Hand dort keine Karte mehr haben. Das hei\u00dft **Elimination**.
3. **Einspielen:** Gib dem Gegner einen Stich, den du sowieso verlierst.
---
## Warum er festsitzt
Jetzt hat er nur noch schlechte Karten zur Auswahl. Spielt er die heikle Farbe, hilft er dir. Spielt er eine Farbe, die ihr beide nicht mehr habt, stichst du auf einer Seite und wirfst auf der anderen einen Verlierer ab.`;

  T['tech-doppelchicane'] = `## Beide H\u00e4nde sind leer
**Chicane** hei\u00dft: keine Karte in einer Farbe. Fehlt sie im Tisch **und** in deiner Hand, ist es eine **Doppelchicane**.

Spielt ein Gegner diese Farbe, schnappst du in einer Hand und wirfst aus der anderen einen Verlierer ab.

@tisch W:\u26639 N:\u26604* S:\u26667* | du:S | Pik ist Trumpf. Der Tisch sticht, und du wirfst die verlorene Karo-7 weg.
---
## Im Gegenspiel vermeiden
Als Gegenspieler schenkst du dem Alleinspieler damit fast immer einen Stich. Merke dir, welche Farben Tisch und Alleinspieler nicht mehr haben, und spiel lieber etwas anderes.

Die seltene Ausnahme: Der Alleinspieler hat keinen Verlierer mehr, den er abwerfen k\u00f6nnte.`;

  // ================= Gegenspiel =================
  T['gs-ducken'] = `## Die lange Farbe am Tisch stoppen
Der Tisch hat eine lange, starke Farbe, aber sonst keinen Stich, mit dem der Alleinspieler hinkommt. Du hast das Ass.

@tisch \u2666 | N:K D B 10 5 | W:A* 7 3 | S:9 4 | du:W | Nimmst du das Ass sofort, macht der Tisch vier Stiche. Wartest du eine Runde, macht er nur einen.
---
## Wie lange warten?
Bis der Alleinspieler **seine letzte Karte** in der Farbe spielt. Dann nimmst du das Ass, und er kommt nicht mehr zum Tisch.

Wie viele Karten er hat, verr\u00e4t dir Partner mit der **L\u00e4ngenmarke**: erst hoch, dann niedrig hei\u00dft gerade Anzahl. Niedrig, dann hoch hei\u00dft ungerade.`;

  T['gf-regeln'] = `## Zweite Hand klein
Der Alleinspieler spielt klein an, und du bist als N\u00e4chster dran. Meistens legst du klein. Partner kommt noch nach dir, und deine hohe Karte bleibt als Gefahr stehen.

@tisch \u2660 | N:K B 5 | W:A 8 2* | S:4 | du:W | Legst du die 2, muss der Alleinspieler raten: K\u00f6nig oder Bube?
---
## Figur auf Figur
Legt er dagegen eine **Figur** vor, deckst du sie mit einer h\u00f6heren. So kosten zwei hohe Karten nur einen Stich, und darunter wird vielleicht eine Karte bei dir oder Partner hoch.

@tisch \u2665 | N:D 6 3 | O:K 7 2 | S:A B 9 | du:O | Kommt die Dame vom Tisch, legst du den K\u00f6nig. Partners 10 kann jetzt hoch werden.

Liegen zwei Figuren nebeneinander, etwa D B, deckst du erst die **zweite**.
---
## Dritte Hand hoch
Spielt Partner klein aus und am Tisch liegt nichts Hohes, legst du deine h\u00f6chste Karte. Hast du mehrere gleich hohe nebeneinander, nimmst du die **niedrigste** davon.`;

  T['gf-aktiv'] = `## Angreifen oder abwarten?
Schau auf den Tisch, sobald er liegt. Er sagt dir, ob ihr es eilig habt.
---
## Lange Farbe am Tisch: angreifen
Hat der Tisch eine lange, starke Nebenfarbe, wird der Alleinspieler darauf seine Verlierer abwerfen. Ihr m\u00fcsst eure Stiche **vorher** holen, auch wenn du daf\u00fcr von einem K\u00f6nig wegspielst.

@tisch N:\u2666A \u2666K \u2666D \u2666B \u26667 | du:S | Karo am Tisch: Auf diese Farbe verschwinden bald alle Verlierer. Jetzt angreifen.
---
## Flacher Tisch: abwarten
Hat der Tisch keine lange Farbe, muss der Alleinspieler alles selbst anfassen. Spiel sicher zur\u00fcck und warte. Jeder Schnitt, den er versucht, kann f\u00fcr euch ausgehen.
---
## Kurze Farbe am Tisch: Trumpf
Will der Tisch schnappen, spielst du **Trumpf**. Jede Runde nimmt ihm eine Schnappm\u00f6glichkeit.`;

  T['gf-schnapper'] = `## Partner will stechen
Partner spielt eine einzelne Karte aus. Du gewinnst den Stich und spielst die Farbe zur\u00fcck. Partner sticht sie mit Trumpf.

@tisch \u2666 | W:7* | N:K 9 4 | O:A 10 6 2 | S:D 8 | du:O | Du nimmst mit dem Ass und spielst Karo zur\u00fcck. Partner sticht.
---
## Und wie kommt er wieder zu dir?
Die H\u00f6he deiner Karte sagt es ihm. Das ist das **Lavinthal**-Signal:

- **hohe Karte:** \u201eKomm mit der h\u00f6heren der beiden anderen Farben zur\u00fcck.\u201c
- **niedrige Karte:** \u201eMit der niedrigeren.\u201c

Trumpf z\u00e4hlt dabei nicht mit.
---
## Trumpfpromotion
Manchmal haben Partner und Alleinspieler beide eine Farbe nicht mehr. Spielst du sie trotzdem, sticht Partner m\u00f6glichst hoch. Der Alleinspieler muss noch h\u00f6her stechen, und dadurch wird ein Trumpf bei dir hoch, der sonst nichts wert gewesen w\u00e4re.`;

  // ================= Markierung, Ausspiel, Reizung lesen =================
  T['mk-welche'] = `## Drei Fragen, drei Signale
Frag dich zuerst: **Wer hat die Farbe angespielt?**

| Was passiert | Was du zeigst |
|---|---|
| Partner spielt aus | Gef\u00e4llt mir oder nicht (positiv, negativ) |
| Alleinspieler spielt an | Wie viele Karten ich habe (L\u00e4nge) |
| Du kannst nicht bedienen | Welche Farbe ich m\u00f6chte (Lavinthal) |
| Du gibst Partner einen Schnapper | Welche Farbe zur\u00fcckkommen soll (Lavinthal) |
---
## Ein Signal ist kein Befehl
Partner bekommt eine Auskunft und entscheidet dann mit dem, was er selbst sieht. Und denk daran: Der Alleinspieler liest mit. Zeig nur, was Partner wirklich braucht.`;

  T['as-karte'] = `## Die Karte erz\u00e4hlt etwas
Aus deiner ersten Karte liest Partner, was du in der Farbe hast. Deshalb ist nicht nur die Farbe wichtig, sondern auch die Karte. Zwei Regeln reichen f\u00fcr den Anfang.
---
## Hohe Karten in Folge: die h\u00f6chste
Hast du Figuren, die direkt aufeinander folgen, spielst du die h\u00f6chste davon. Das hei\u00dft **Sequenz**.

@karten \u2665K* \u2665D \u2665B \u26654 | ausspielen, , , | Der K\u00f6nig sagt: \u201eIch habe auch die Dame.\u201c
---
## Sonst: eine kleine Karte
Gegen SA nimmst du die **vierth\u00f6chste** Karte, gegen Farbkontrakte die **dritte oder f\u00fcnfte**.

@karten \u2660K \u266010 \u26607 \u26605* \u26602 | , , , gegen SA, gegen Farbe | Von f\u00fcnf Karten: gegen SA die 5, gegen einen Farbkontrakt die 2.
---
## Zum Nachschauen
| Du hast | gegen SA | gegen Farbe |
|---|---|---|
| A K x | A | A |
| K D B x | K | K |
| D B 10 x | D | D |
| K B 10 x | B | B |
| D 7 4 | 4 | 4 |
| 8 5 | 8 | 8 |`;

  T['gf-ausspiel'] = `## Schnelle Stiche z\u00e4hlen
Gegen einen Farbkontrakt bringt eine lange Farbe wenig, denn sie wird nach zwei Runden gestochen. Du suchst schnelle Stiche.
---
## Gute Ausspiele
- **Die h\u00f6chste Karte einer Sequenz**, zum Beispiel K von K D.
- **Partners Farbe**, wenn er gereizt hat.
- **Eine einzelne Karte**, wenn du danach stechen kannst.

@karten \u2666K \u2666D \u26667 | ausspielen, , | Sicher und stark: Der K\u00f6nig holt das Ass heraus, die Dame ist danach hoch.
---
## Lieber nicht
- **Klein unter dem Ass weg.** Der Alleinspieler macht dann oft einen einzelnen K\u00f6nig.
- **Ein Ass ohne den K\u00f6nig.** Asse sollen K\u00f6nige fangen.
- **Von A D oder K B weg**, wenn es etwas Besseres gibt.
---
## Wann Trumpf?
Hat die Reizung gezeigt, dass der Tisch eine kurze Farbe hat und schnappen will, spielst du Trumpf aus.`;

  T['as-farbe'] = `## Erst die Reizung, dann die Karte
Vor dem Ausspiel siehst du nur 13 Karten. Aber du hast die ganze Reizung geh\u00f6rt. Geh sie in Ruhe noch einmal durch.
---
## Vier Fragen
1. **Was hat Partner gereizt?** Seine Farbe ist fast immer eine gute Wahl.
2. **Was haben die Gegner nicht gereizt?** Dort sind sie oft schwach.
3. **Wie haben sie gereizt?** Haben sie sich m\u00fchsam ins Vollspiel geschleppt, spielst du sicher aus. Hat einer eine lange Nebenfarbe gezeigt, musst du angreifen.
4. **Wie hoch ist der Kontrakt?** Gegen Schlemm z\u00e4hlt jeder schnelle Stich.
---
## Ein Beispiel
@gebote West:1\u2660 Ost:2\u2666 West:2\u2660 Ost:4\u2660 | Niemand hat Herz oder Treff genannt. Dort suchst du dein Ausspiel.`;

  T['ls-gebote'] = `## Jedes Gebot ist eine Auskunft
Du kennst die Regeln der Reizung. Also wei\u00dft du auch, was die anderen damit verraten.

| Gebot | Das hei\u00dft |
|---|---|
| Er\u00f6ffnung 1\u2665 oder 1\u2660 | ab 12 Punkte, mindestens f\u00fcnf Karten |
| Er\u00f6ffnung 1SA | 15 bis 17, ausgeglichen |
| Einfache Hebung | 6 bis 10 |
| Hebung im Sprung | 11 bis 12, Einladung |
| Passe auf Partners Er\u00f6ffnung | weniger als 6 |
---
## Auch Schweigen sagt etwas
Wer nicht er\u00f6ffnet hat, hat keine 12 Punkte. Wer nach der gegnerischen Er\u00f6ffnung passt, hat meistens keine gute F\u00fcnferfarbe mit 10 Punkten.
---
## Die beste Frage
Frag dich bei jedem Gebot: **Was h\u00e4tte er mit mehr gereizt? Was mit weniger?** Dann kennst du seine Punkte ziemlich genau.`;

  T['ls-punkte'] = `## Es sind immer 40
Im ganzen Spiel gibt es genau 40 Figurenpunkte. Zwei Bl\u00e4tter siehst du: deins und den Tisch. Eins kennst du aus der Reizung. Der Rest geh\u00f6rt Partner.

@formel 40 \u2212 16 \u2212 9 \u2212 8 = 7 | alle, Alleinspieler, Tisch, du, Partner | Der Alleinspieler hat 1SA er\u00f6ffnet: etwa 16 Punkte. F\u00fcr Partner bleiben etwa 7.
---
## So hilft es dir
Partner hat schon ein Ass und einen K\u00f6nig gezeigt? Das sind 7 Punkte. Mehr hat er nicht. **Jede andere fehlende Figur sitzt also beim Alleinspieler.**

Genauso rechnet der Alleinspieler. Hat ein Gegner gepasst und schon 10 Punkte gezeigt, kann er nicht auch noch das fehlende Ass haben.`;

  T['ls-verteilung'] = `## Zweimal die 13
Jede Farbe hat 13 Karten. Jede Hand hat 13 Karten. Mehr brauchst du nicht zum Z\u00e4hlen.
---
## Aus der Reizung
F\u00fcnf Karten f\u00fcr 1\u2660, vier Karten f\u00fcr die zweite Farbe: Damit kennst du schon neun Karten des Alleinspielers.

@formel 5 + 4 + 2 + ? = 13 | Pik, Herz, Karo, Treff | Er hat f\u00fcnf Pik und vier Herz gereizt und zweimal Karo bedient. Es bleiben h\u00f6chstens zwei Treff.
---
## Aus dem Spiel
Wer nicht bedient, verr\u00e4t seine L\u00e4nge ganz genau. In diesem Moment kennst du die Farbe bei allen vier Spielern.
---
## Fang klein an
Alles mitzuz\u00e4hlen ist anfangs zu viel. Z\u00e4hle zuerst nur **Trumpf**, danach eine Nebenfarbe dazu.`;

  var L = G.Learn;
  Object.keys(T).forEach(function (id) { if (L.map[id]) { L.map[id].th = T[id]; L.richIds.push(id); } });
})(window);
