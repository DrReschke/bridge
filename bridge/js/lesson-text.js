/* Lektionstexte f\u00fcr Anf\u00e4nger: kurze Schritte, jede Regel erkl\u00e4rt, mit Kartenbildern (Format siehe cards.js) */
(function (G) {
  'use strict';
  var T = {};

  // ================= Mini-Bridge =================
  T['mini-stich'] = `## Vier Spieler, zwei Paare
Bridge spielt man zu viert. Wer sich gegen\u00fcbersitzt, spielt zusammen: Nord mit S\u00fcd, Ost mit West.

Jeder bekommt 13 Karten. In jeder Runde legt jeder eine Karte in die Mitte. Diese vier Karten hei\u00dfen ein **Stich**. Weil jeder 13 Karten hat, gibt es 13 Stiche.

@karten \u2660A \u2665K \u2666D \u2663B | Pik, Herz (Coeur), Karo, Treff (Kreuz) | Die vier Farben. A = Ass, K = K\u00f6nig, D = Dame, B = Bube.
---
## Wer gewinnt den Stich?
Die erste Karte bestimmt die Farbe. Alle anderen m\u00fcssen diese Farbe zugeben, wenn sie eine haben. Das hei\u00dft **bedienen**.

Die h\u00f6chste Karte der Farbe gewinnt. Die Reihenfolge von oben: A, K, D, B, 10, 9 bis hinunter zur 2.

@tisch W:\u2660K N:\u26603 O:\u26607 S:\u2660A* | West spielt den Pik-K\u00f6nig aus. S\u00fcd hat das Ass und gewinnt den Stich.

Wer den Stich gewinnt, spielt die n\u00e4chste Karte aus.
---
## Trumpf sticht
Oft ist eine Farbe **Trumpf**. Wer die ausgespielte Farbe nicht mehr hat, darf eine Trumpfkarte legen. Schon der kleinste Trumpf schl\u00e4gt jede Karte einer anderen Farbe.

@tisch W:\u2660A N:\u26603 O:\u26607 S:\u26652* | Herz ist Trumpf. S\u00fcd hat kein Pik mehr und sticht das Ass mit der kleinen Herz-2.

Spielt man ohne Trumpf, hei\u00dft das **SA** (Sans Atout, franz\u00f6sisch f\u00fcr \u201eohne Trumpf\u201c).`;

  T['mini-punkte'] = `## Wie stark ist mein Blatt?
Hohe Karten machen Stiche. Deshalb z\u00e4hlt man sie. Nur vier Karten bringen Punkte:

@karten \u2660A \u2660K \u2660D \u2660B | 4 Punkte, 3 Punkte, 2 Punkte, 1 Punkt | Diese Punkte hei\u00dfen Figurenpunkte, abgek\u00fcrzt **F**.

Alle anderen Karten, auch die Zehn, z\u00e4hlen null.
---
## So z\u00e4hlst du
Geh dein Blatt Farbe f\u00fcr Farbe durch und z\u00e4hl zusammen.

@blatt AK52.D83.B7.K964 | Ass 4 + K\u00f6nig 3, Dame 2, Bube 1, K\u00f6nig 3. | f

Zum Vergleich: In jeder Farbe stecken 10 Punkte, im ganzen Kartenspiel also 40. Geteilt durch vier Spieler sind das 10 Punkte im Schnitt. Mit 12 oder mehr hast du ein gutes Blatt.`;

  T['mini-ablauf'] = `## Mini-Bridge: spielen ohne Reizen
Im richtigen Bridge verabredet man vor dem Spiel, wie viele Stiche man machen will. Das hei\u00dft Reizen und kommt sp\u00e4ter. Mini-Bridge l\u00e4sst das Reizen weg, damit du gleich spielen kannst.

1. Jeder sagt der Reihe nach seine Figurenpunkte an.
2. Das Paar mit mehr Punkten spielt. Wer von den beiden mehr hat, ist der **Alleinspieler**.
3. Sein Partner legt alle Karten offen hin. Dieses Blatt hei\u00dft **Tisch**.
---
## Der Alleinspieler bestimmt
Der Alleinspieler sieht jetzt 26 Karten: seine und die des Tisches. Er spielt f\u00fcr beide. Er sagt an, was Trumpf sein soll (oder SA) und wie viele Stiche er machen will. Diese Ansage ist der **Kontrakt**.

@formel 7 | Stiche mindestens | Ein Kontrakt verlangt immer mehr als die H\u00e4lfte der 13 Stiche.

Dann spielt der Gegner links vom Alleinspieler die erste Karte aus.
---
## Teilkontrakt und Vollspiel
Wer viele Stiche ansagt und schafft, bekommt eine gro\u00dfe Pr\u00e4mie. Das hei\u00dft **Vollspiel**.

@formel 9 10 11 | in SA, in Herz oder Pik, in Treff oder Karo | So viele Stiche braucht ein Vollspiel.

Alles darunter ist ein **Teilkontrakt**. Der bringt weniger Punkte, ist aber auch leichter zu schaffen.`;

  T['mini-kontrakt'] = `## Erste Frage: Trumpf oder SA?
Z\u00e4hl in jeder Farbe deine Karten und die des Tisches zusammen. Habt ihr in einer Farbe **acht oder mehr**, ist das ein **Fit**. Dann wird diese Farbe Trumpf.

@tisch \u2665 | N:K 9 6 4 | S:A D 8 5 | Vier und vier sind acht Herz: ein Fit. Die Gegner haben nur f\u00fcnf.

Ohne Fit spielst du SA.
---
## Zweite Frage: Wie hoch?
Z\u00e4hl eure Figurenpunkte zusammen.

@formel 25 | Punkte zusammen | Ab etwa 25 gemeinsamen Punkten lohnt sich das Vollspiel. Darunter spielst du einen Teilkontrakt.

Herz und Pik hei\u00dfen **Oberfarben**. Dort reichen 10 Stiche f\u00fcr das Vollspiel. Treff und Karo hei\u00dfen **Unterfarben** und brauchen 11. Mit Fit nur in einer Unterfarbe ist deshalb oft SA mit 9 Stichen das bessere Vollspiel.`;

  // ================= Grundlagen =================
  T['gr-kontrakt'] = `## Was ein Gebot sagt
Ein Gebot hat zwei Teile: eine Zahl von 1 bis 7 und eine Farbe oder SA.

@gebote 4\u2665 | \u201eIch mache 10 Stiche, und Herz ist Trumpf.\u201c

Die Zahl hei\u00dft **Stufe**. Sechs Stiche sind immer schon eingerechnet:

@formel 4 + 6 = 10 | Stufe, , Stiche | Stufe plus sechs ergibt die Stiche, die du machen musst.
---
## Die Rangfolge
Jedes Gebot muss h\u00f6her sein als das vorige. Auf jeder Stufe gilt diese Reihenfolge von unten nach oben:

@gebote 1\u2663 1\u2666 1\u2665 1\u2660 1SA | Treff ist die niedrigste Farbe, SA steht \u00fcber allen. Nach 1SA geht es mit 2\u2663 weiter.
---
## Vollspiel und Schlemm
F\u00fcr hohe Kontrakte gibt es Pr\u00e4mien.

@gebote 3SA 4\u2665 4\u2660 5\u2663 5\u2666 | Das sind die Vollspiele: 9, 10 oder 11 Stiche.

Noch mehr gibt es f\u00fcr 12 Stiche (**Kleinschlemm**, 6er-Stufe) und f\u00fcr alle 13 (**Gro\u00dfschlemm**, 7er-Stufe).

Auf den Spielk\u00e4rtchen steht au\u00dferdem, wer **in Gefahr** ist. In Gefahr sind Pr\u00e4mien h\u00f6her, aber auch die Strafe, wenn du deinen Kontrakt nicht schaffst.`;

  T['gr-bewertung'] = `## Schritt 1: Figurenpunkte (F)
Zuerst z\u00e4hlst du die hohen Karten. Nur diese vier bringen Punkte:

@karten \u2660A \u2660K \u2660D \u2660B | A = 4, K = 3, D = 2, B = 1 | Figurenpunkte, kurz **F**.

@blatt AK52.D83.B7.K964 | Dieses Blatt hat 4 + 3 + 2 + 1 + 3. | f
---
## Schritt 2: Lange Farben sind mehr wert (FL)
Mit einer langen Farbe machst du auch mit kleinen Karten Stiche, weil die Gegner irgendwann keine mehr haben. Deshalb gibt es einen Punkt extra f\u00fcr **jede Karte ab der f\u00fcnften** in einer Farbe.

@blatt AD975.K4.KB3.862 | 13 F, dazu 1 Punkt f\u00fcr die f\u00fcnfte Pik-Karte. | l

@formel 13 + 1 = 14 | F, L\u00e4nge, FL | Figurenpunkte plus L\u00e4ngenpunkte hei\u00dfen **FL**.

Mit FL bewertest du dein Blatt, solange ihr noch keine gemeinsame Farbe gefunden habt.
---
## Schritt 3: Mit Fit z\u00e4hlt K\u00fcrze (FV)
Habt ihr einen **Fit** gefunden (acht oder mehr gemeinsame Karten in der Trumpffarbe), werden kurze Farben wertvoll: Dort kannst du fr\u00fch mit Trumpf stechen.

@formel 1 3 5 | Double: nur 2 Karten, Single: nur 1 Karte, Chicane: keine Karte | Zusatzpunkte f\u00fcr jede kurze Nebenfarbe.

Figurenpunkte plus diese Verteilungspunkte hei\u00dfen **FV**.
---
## Ab wann er\u00f6ffnest du?
Wer als Erster etwas anderes als \u201ePasse\u201c sagt, **er\u00f6ffnet**. Daf\u00fcr brauchst du

@formel 12 13 | F, oder FL | Das ist etwas mehr als der Durchschnitt von 10.

Mit 12 F hast du immer genug. Auch mit 11 F und einer F\u00fcnferfarbe kommst du auf 13 FL.
---
## Die 20er-Regel f\u00fcr Grenzf\u00e4lle
Manchmal hast du nur 10 oder 11 F, aber zwei sch\u00f6ne lange Farben. Dann hilft eine einfache Rechnung: Z\u00e4hl zu deinen Figurenpunkten die Kartenzahl deiner **beiden l\u00e4ngsten Farben**.

@blatt AKT85.KB93.72.64 | 11 F. Die l\u00e4ngsten Farben: f\u00fcnf Pik und vier Herz. | f

@formel 11 + 5 + 4 = 20 | F, Pik-Karten, Herz-Karten, | Ergibt das 20 oder mehr, darfst du er\u00f6ffnen. Hier: 1\u2660.

Zum Vergleich ein Blatt, das passt:

@blatt KD4.B73.D852.K96 | 11 F, l\u00e4ngste Farben vier und drei: 11 + 4 + 3 = 18. Das reicht nicht. | f

Warum das funktioniert: Stehen deine Punkte in langen Farben, arbeiten Figuren und L\u00e4nge zusammen und bringen mehr Stiche als dieselben Punkte in einem flachen Blatt.`;

  // ================= Reizung =================
  T['rz-eroeffnung'] = `## Darf ich er\u00f6ffnen?
Du er\u00f6ffnest ab **12 F** oder **13 FL** (Figurenpunkte plus ein Punkt f\u00fcr jede Karte ab der f\u00fcnften). Im Grenzfall hilft die 20er-Regel aus der Lektion Blattbewertung.

Hast du genug, kommt die zweite Frage: Mit welchem Gebot? Geh die n\u00e4chsten Schritte der Reihe nach durch.
---
## Erst pr\u00fcfen: 1SA
Hast du **15 bis 17 F** und ein **ausgeglichenes** Blatt, er\u00f6ffnest du 1SA. Ausgeglichen hei\u00dft: keine Farbe mit nur einer Karte, h\u00f6chstens eine Farbe mit zwei.

@blatt KD4.AB7.K983.D52 | 15 F, Verteilung 3-3-4-3: Er\u00f6ffnung 1SA. | f
---
## Dann: eine F\u00fcnfer-Oberfarbe
Hast du **f\u00fcnf oder mehr Karten in Herz oder Pik**, er\u00f6ffnest du diese Farbe. Dein Partner wei\u00df dann sofort: mindestens f\u00fcnf Karten.

@blatt AD975.K4.KB3.862 | 13 F, f\u00fcnf Pik: Er\u00f6ffnung 1\u2660. | f

Mit zwei F\u00fcnferfarben nimmst du die rangh\u00f6here zuerst.
---
## Sonst: die l\u00e4ngere Unterfarbe
Ohne F\u00fcnfer-Oberfarbe und ohne 1SA-Blatt er\u00f6ffnest du 1\u2663 oder 1\u2666, je nachdem, welche l\u00e4nger ist. Das k\u00f6nnen auch nur drei Karten sein.

@blatt A84.K7.KB63.D952 | 13 F, vier Karo und vier Treff: Er\u00f6ffnung 1\u2666. | f

Bei gleicher L\u00e4nge: mit vier und vier Karo, mit drei und drei Treff.
---
## Starke und besondere Er\u00f6ffnungen
- **2SA:** 20 bis 21 F, ausgeglichen.
- Noch st\u00e4rker: die Benjamin-Er\u00f6ffnungen 2\u2663 und 2\u2666. Dazu gibt es eine eigene Lektion.
- Haben drei Spieler vor dir gepasst, hilft die **15er-Regel**: Figurenpunkte plus Zahl deiner Pik-Karten mindestens 15, dann er\u00f6ffnest du.`;

  T['rz-sa'] = `## Partner er\u00f6ffnet 1SA
Jetzt wei\u00dft du viel: Partner hat 15 bis 17 F und ein ausgeglichenes Blatt. Du rechnest eure Punkte zusammen und entscheidest, wie hoch es geht.

@formel 25 | gemeinsame Punkte | Ab 25 zusammen spielt ihr Vollspiel. Mit 10 eigenen Punkten ist das sicher, mit 8 bis 9 l\u00e4dst du ein.

Zwei Hilfsgebote finden heraus, ob ihr einen Fit in Herz oder Pik habt.
---
## 2\u2663 Stayman: \u201eHast du eine Vierer-Oberfarbe?\u201c
Mit vier Karten in Herz oder Pik und mindestens 8 Punkten bietest du 2\u2663. Das hat nichts mit Treff zu tun, es ist eine Frage.

@blatt KB84.D7.A962.853 | 10 F und vier Pik: Du fragst mit 2\u2663. | f

@gebote Partner:1SA Du:2\u2663 Partner:2\u2660 Du:4\u2660 | Partner zeigt vier Pik, ihr habt den Fit. Ohne Vierer-Oberfarbe antwortet er 2\u2666.
---
## Transfer: Partner soll die Farbe nennen
Mit **f\u00fcnf oder mehr** Karten in Herz oder Pik bietest du die Farbe **direkt darunter**: 2\u2666 zeigt Herz, 2\u2665 zeigt Pik. Partner bietet dann deine Farbe.

@blatt D9763.84.K52.973 | F\u00fcnf Pik, nur 5 F: Du bietest 2\u2665, Partner bietet 2\u2660, du passt. | f

Der Vorteil: Das starke Blatt bleibt verdeckt und wird Alleinspieler. Transfer geht schon mit null Punkten.
---
## Ohne Oberfarbe
- **Passe:** bis 7 Punkte.
- **2SA:** Einladung. Im Club: genau 9 FL.
- **3SA:** ab 10 Punkten, zum Spielen.`;

  T['rz-antwort'] = `## Partner er\u00f6ffnet 1 in Farbe
Mit **6 oder mehr Punkten** antwortest du immer, denn Partner kann bis zu 20 Punkte haben. Mit weniger passt du.

Dann gehst du der Reihe nach durch:
---
## Habt ihr einen Oberfarb-Fit?
Er\u00f6ffnet Partner 1\u2665 oder 1\u2660, hat er f\u00fcnf Karten. Mit **drei eigenen** habt ihr acht: einen Fit. Dann hebst du seine Farbe, je st\u00e4rker, desto h\u00f6her.

@blatt 83.K742.A953.864 | Partner er\u00f6ffnet 1\u2665. Du hast vier Herz und 7 F: Du hebst auf 2\u2665. | f

- 6 bis 10 FV: auf die 2er-Stufe.
- 11 bis 12 FV: auf die 3er-Stufe, das l\u00e4dt zum Vollspiel ein.
- Ab 13 FV: Ihr spielt Vollspiel.

FV hei\u00dft: Figurenpunkte plus Punkte f\u00fcr kurze Farben.
---
## Kein Fit: eigene Farbe zeigen
Hast du selbst vier Karten in einer Farbe, die du auf der **1er-Stufe** nennen kannst, bietest du sie. Partner muss darauf noch einmal bieten.

@gebote Partner:1\u2666 Du:1\u2660 | \u201eIch habe mindestens vier Pik und mindestens 6 Punkte.\u201c

Eine neue Farbe auf der **2er-Stufe** verspricht mehr: ab 11 FL.
---
## Nichts davon passt: 1SA
Mit 6 bis 10 F, ohne Fit und ohne Farbe f\u00fcr die 1er-Stufe, antwortest du 1SA.

Im Club gilt au\u00dferdem: Ein Sprung in eine neue Oberfarbe (1\u2666 \u2013 2\u2660) ist schwach, mit 6 bis 10 Punkten und einer Sechserfarbe.`;

  T['rz-wiedergebot'] = `## Dein zweites Gebot als Er\u00f6ffner
Mit der Er\u00f6ffnung hast du nur gesagt: \u201eIch habe 12 oder mehr.\u201c Das k\u00f6nnen 12 sein oder 20. Im zweiten Gebot sagst du, wie stark du wirklich bist.

@formel 12\u201314 15\u201317 18+ | Minimum, mittel, stark | Die drei St\u00e4rkezonen des Er\u00f6ffners.
---
## Minimum: billig bleiben
Mit 12 bis 14 machst du das niedrigste Gebot, das dein Blatt beschreibt: Partners Farbe einfach heben, die eigene Farbe wiederholen, 1SA, oder eine neue Farbe ohne Sprung.

@gebote Du:1\u2665 Partner:1\u2660 Du:2\u2665 | \u201eIch habe nur ein Minimum, aber sechs Herz.\u201c
---
## Mehr als Minimum: springen
Mit 15 bis 17 springst du eine Stufe h\u00f6her als n\u00f6tig. Mit 18 oder mehr springst du in eine neue Farbe oder in 2SA, oder du sagst das Vollspiel an.

@gebote Du:1\u2665 Partner:1\u2660 Du:3\u2665 | \u201eSechs Herz und 15 bis 17.\u201c
---
## Vorsicht: Reverse
Bietest du auf der 2er-Stufe eine Farbe, die **h\u00f6her** ist als deine erste, zwingst du Partner auf die 3er-Stufe, wenn er deine erste Farbe lieber mag. Das darfst du nur mit 16 oder mehr.

@gebote Du:1\u2666 Partner:1\u2660 Du:2\u2665 | Herz steht \u00fcber Karo: Das ist ein Reverse und zeigt St\u00e4rke.`;

  // ================= Alleinspiel im SA =================
  T['sa-plan'] = `## Erst planen, dann spielen
Der Tisch liegt offen, der Gegner hat ausgespielt. Spiel jetzt noch keine Karte. Stell dir vorher drei Fragen.

**Erste Frage: Wie viele Stiche brauche ich?** Stufe plus sechs. In 3SA sind das neun.
---
## Zweite Frage: Wie viele habe ich sicher?
Sichere Stiche sind Karten, die sofort gewinnen, ohne dass die Gegner vorher an den Stich kommen. Z\u00e4hl Farbe f\u00fcr Farbe, Tisch und Hand zusammen.

@blatt K4.A73.KDT85.962 | Der Tisch

@blatt A73.K85.B4.AK743 | Deine Hand

@formel 2 + 2 + 0 + 2 = 6 | Pik A K, Herz A K, Karo, Treff A K, sicher | In Karo fehlt das Ass, dort ist noch nichts sicher.
---
## Dritte Frage: Woher kommen die fehlenden?
Du brauchst neun und hast sechs. Es fehlen drei. Die liefert fast immer eure **l\u00e4ngste gemeinsame Farbe**, hier Karo.

@tisch \u2666 | N:K D 10 8 5 | S:B 4 | Spiel Karo, bis die Gegner ihr Ass nehmen. Danach geh\u00f6ren dir vier Karo-Stiche.

Das Wichtigste im SA: **Zuerst die fehlenden Stiche entwickeln**, solange du in den anderen Farben noch die hohen Karten hast. Wer erst seine Asse und K\u00f6nige abzieht, hat den Gegnern die Farben freiger\u00e4umt.`;

  T['sa-entwickeln'] = `## Weg 1: Figuren hochspielen
Fehlt dir nur das Ass, spielst du die Farbe einfach an. Die Gegner m\u00fcssen ihr Ass nehmen, und deine restlichen Figuren sind danach **hoch**, also die h\u00f6chsten Karten der Farbe.

@tisch \u2665 | N:K D B | S:6 4 2 | Du spielst den K\u00f6nig. Nimmt ein Gegner das Ass, geh\u00f6ren dir Dame und Bube.
---
## Weg 2: L\u00e4nge
Habt ihr viele Karten einer Farbe, gehen den Gegnern die Karten aus. Dann gewinnen auch deine kleinen.

@tisch \u2663 | N:A K 6 5 3 | S:7 4 2 | W:D 10 | O:B 9 8 | Ass, K\u00f6nig, dann noch eine Runde abgeben. Jetzt haben die Gegner kein Treff mehr, und die 6 und die 5 sind Stiche.

Fehlen euch f\u00fcnf Karten, sind sie meistens 3 und 2 verteilt, so wie hier.
---
## Zwei Dinge, die Anf\u00e4nger oft \u00fcbersehen
**Fr\u00fch abgeben.** Den Stich, den du ohnehin verlierst, gibst du gleich am Anfang ab. Dann hast du in den anderen Farben noch deine hohen Karten und kommst wieder ans Spiel.

**Hohe Karten der kurzen Hand zuerst.** Sonst steckst du in der falschen Hand fest.

@tisch \u2660 | N:A K 7 5 3 | S:D 4 | Zuerst die Dame, dann die 4 zum Ass. So bleibt die Farbe nicht h\u00e4ngen.`;

  T['sa-ducken'] = `## Das Problem
Die Gegner spielen ihre lange Farbe aus, und du hast dort nur eine einzige hohe Karte, einen **Stopper**. Nimmst du das Ass sofort, passiert sp\u00e4ter Folgendes: Ost kommt an den Stich, spielt die Farbe zur\u00fcck, und West macht alle seine restlichen Karten.

@tisch \u2660 | N:6 4 | S:A 7 3 | W:K D B 9 5 | O:10 8 2 | West spielt den K\u00f6nig aus. Er hat f\u00fcnf Pik, Ost hat drei.
---
## Die L\u00f6sung: Ducken
**Ducken** hei\u00dft: einen Stich absichtlich nicht nehmen, obwohl du k\u00f6nntest. Du l\u00e4sst K\u00f6nig und Dame laufen und nimmst erst die dritte Runde mit dem Ass.

Jetzt hat Ost **kein Pik mehr**. Kommt er sp\u00e4ter an den Stich, kann er Wests Farbe nicht mehr zur\u00fcckspielen. Die Verbindung zwischen den Gegnern ist gekappt.
---
## Wie oft? Die 7er-Regel
Z\u00e4hl deine Karten in der Farbe und die des Tisches zusammen und zieh sie von 7 ab.

@formel 7 \u2212 5 = 2 | , eigene Karten, mal ducken | Mit drei Karten in der Hand und zwei am Tisch duckst du zweimal.

Nicht ducken solltest du, wenn die Gegner dann in eine andere Farbe wechseln k\u00f6nnten, die dir noch mehr wehtut.`;

  T['sa-gefahr'] = `## Nicht jeder Gegner ist gleich gef\u00e4hrlich
Nach dem Ducken hat nur noch **ein** Gegner die langen Karten. Kommt er an den Stich, zieht er sie ab. Der andere hat keine Karte der Farbe mehr und kann dir nichts tun.

@tisch \u2660 | N:\u2013 | S:\u2013 | W:9 5 | O:\u2013 | Nach drei Runden Pik: West hat noch zwei hohe Pik, Ost keines. West ist der gef\u00e4hrliche Gegner.
---
## Verlier an den Richtigen
Musst du noch einen Stich abgeben, um eine Farbe zu entwickeln, dann so, dass ihn h\u00f6chstens der **ungef\u00e4hrliche** Gegner bekommt.

@tisch \u2666 | N:A B 10 4 | S:K 7 3 | W:? ? | O:? ? | Du spielst vom Tisch den Buben und l\u00e4sst ihn laufen. Verliert er, dann an West. Ist West der Ungef\u00e4hrliche, bist du sicher.

Dieselbe Farbe kannst du auch andersherum spielen (K\u00f6nig, dann klein zum Buben). Dann verliert der Schnitt an Ost. Du w\u00e4hlst die Richtung nach der Gefahr.`;

  // ================= Farbkontrakt =================
  T['farb-plan'] = `## Im Farbspiel z\u00e4hlst du Verlierer
Im SA hast du Gewinner gez\u00e4hlt. Mit Trumpf rechnest du andersherum: **Welche Stiche gebe ich ab?**

Erst das Ziel: In 4\u2660 brauchst du 10 Stiche, du darfst also 3 abgeben.

@formel 13 \u2212 10 = 3 | Stiche, brauche ich, darf ich abgeben | So viele Verlierer sind erlaubt.
---
## So z\u00e4hlst du Verlierer
Schau auf deine Hand (die mit den meisten Tr\u00fcmpfen) und nimm den Tisch dazu. In jeder Farbe z\u00e4hlen nur die ersten drei Karten. Jede davon, die nicht durch Ass, K\u00f6nig oder Dame bei dir oder am Tisch gedeckt ist, ist ein Verlierer.

@blatt AKD74.83.K62.A95 | Deine Hand. Pik ist Trumpf.

@blatt B63.A4.D754.K832 | Der Tisch

Pik: keiner. Herz: einer (die 3, das Ass deckt die 8). Karo: zwei (das Ass fehlt, und eine kleine). Treff: einer (die dritte Karte).
---
## Zu viele Verlierer? Vier Wege
Hier sind es vier, erlaubt sind drei. Einer muss weg. Daf\u00fcr gibt es vier Mittel:

- **Am Tisch schnappen:** eine kleine Karte mit einem Trumpf des Tisches stechen.
- **Abwerfen:** auf eine hohe Karte des Tisches eine Verliererkarte loswerden.
- **Schneiden:** mit einer Figur einen Stich versuchen, obwohl die Gegner eine h\u00f6here haben.
- **Eine lange Nebenfarbe** hochspielen.

Erst wenn du wei\u00dft, welchen Weg du gehst, entscheidest du, ob du sofort Trumpf ziehst.`;

  T['farb-trumpf'] = `## Warum Trumpf ziehen?
Solange die Gegner Trumpfkarten haben, k\u00f6nnen sie deine Asse und K\u00f6nige stechen. **Trumpf ziehen** hei\u00dft: so lange Trumpf spielen, bis die Gegner keinen mehr haben.

@tisch \u2660 | N:B 6 3 | S:A K D 7 4 | W:10 8 | O:9 5 2 | Ihr habt acht Pik, die Gegner f\u00fcnf. Nach Ass, K\u00f6nig, Dame haben sie keinen mehr.
---
## Mitz\u00e4hlen
Rechne vor dem ersten Trumpf aus, wie viele die Gegner haben, und z\u00e4hl bei jeder Runde mit.

@formel 13 \u2212 5 \u2212 3 = 5 | Tr\u00fcmpfe, bei dir, am Tisch, bei den Gegnern | Diese f\u00fcnf musst du herausholen.

Hat ein Gegner am Ende nur noch **einen hohen** Trumpf, der sowieso einen Stich macht, l\u00e4sst du ihn drau\u00dfen. Daf\u00fcr zwei eigene Tr\u00fcmpfe zu opfern lohnt sich nicht.
---
## Wann du wartest
Trumpf ziehen ist die Regel. Es gibt drei gute Gr\u00fcnde, es zu verschieben:

- Du willst Verlierer **am Tisch schnappen** und brauchst die Tr\u00fcmpfe dort noch.
- Du musst einen Verlierer **schnell abwerfen**, bevor die Gegner an den Stich kommen.
- Du brauchst die Tr\u00fcmpfe des Tisches, um **hin\u00fcberzukommen**.`;

  T['farb-kurz'] = `## Ein Stich aus dem Nichts
Deine f\u00fcnf Tr\u00fcmpfe in der Hand machen ihre Stiche sowieso. Stichst du aber mit einem Trumpf des **Tisches**, ist das ein Stich zus\u00e4tzlich.

@tisch \u2665 | N:4 | S:A 8 3 | Der Tisch hat nur ein Herz. Du spielst das Ass, dann die 8 und stichst sie am Tisch mit Trumpf. Die 3 danach genauso.
---
## Die Reihenfolge
1. Die kurze Farbe des Tisches leer spielen. Notfalls gibst du daf\u00fcr einen Stich ab.
2. Die Verlierer am Tisch schnappen.
3. Erst **danach** Trumpf ziehen.

Ziehst du zuerst Trumpf, sind die Tr\u00fcmpfe des Tisches weg, und der Schnapper ist verloren. Die Gegner wissen das auch und spielen deshalb gern selbst Trumpf aus.`;

  // ================= Techniken =================
  T['tech-schnitt'] = `## Die Idee
Dir fehlt der K\u00f6nig. Du hast Ass und Dame, aber nicht nebeneinander in der Rangfolge: Dazwischen ist eine L\u00fccke. So ein Paar hei\u00dft **Gabel**.

@tisch \u2665 | N:A D* 4 | S:7 5 2 | Spielst du einfach das Ass und dann die Dame, nimmt der K\u00f6nig die Dame. Ein Stich.

Mit einem **Schnitt** kannst du zwei Stiche machen. Du nutzt aus, dass ein Gegner **vor** der Gabel sitzt und zuerst spielen muss.
---
## So geht der Schnitt
Du spielst **von der anderen Hand klein zur Gabel hin**. West muss vor dem Tisch eine Karte legen.

@tisch \u2665 | N:A D* 4 | S:7 5 2* | W:K 9 3 | O:B 10 8 6 | Du spielst die 2. Legt West klein, nimmst du die Dame, und sie gewinnt. Legt West den K\u00f6nig, nimmst du das Ass.

So oder so: zwei Stiche. Dieser Schnitt zur Gabel hei\u00dft auch **Impass**.
---
## Wenn es schiefgeht
Sitzt der K\u00f6nig **hinter** der Gabel, verliert die Dame.

@tisch \u2665 | N:A D 4 | S:7 5 2 | W:9 3 | O:K* B 10 8 6 | Ost nimmt die Dame mit dem K\u00f6nig.

Du wei\u00dft vorher nicht, wo der K\u00f6nig sitzt. Die Chance ist 50 %. Das ist trotzdem besser, als es gar nicht zu versuchen: Ohne Schnitt machst du nie zwei Stiche.
---
## Eine Figur vorlegen
Manchmal spielst du die Figur selbst aus und l\u00e4sst sie laufen. Das geht nur, wenn du auch die Karten **darunter** hast.

@tisch \u2660 | N:A 6 3 | S:D B 10 | Du legst die Dame vor. Deckt West mit dem K\u00f6nig, nimmst du das Ass, und Bube und Zehn sind hoch.

Mit D x x gegen\u00fcber A x x w\u00e4re das falsch: Der K\u00f6nig deckt die Dame, das Ass nimmt, und du hast zwei Figuren f\u00fcr einen Stich verbraucht.`;

  T['tech-expass'] = `## Zu einer einzelnen Figur hin spielen
Du hast den K\u00f6nig, aber das Ass fehlt. Spielst du den K\u00f6nig aus, nimmt ihn das Ass. Besser: Du spielst **von der anderen Hand klein zum K\u00f6nig hin**.

@tisch \u2666 | N:K* 6 3 | S:7 5 2* | W:A D 9 | O:B 10 8 4 | West sitzt vor dem K\u00f6nig. Nimmt er das Ass, ist dein K\u00f6nig danach hoch. Bleibt er klein, gewinnt der K\u00f6nig sofort.

Das hei\u00dft **Expass**. Er gelingt, wenn das Ass **vor** deiner Figur sitzt, also in der H\u00e4lfte der F\u00e4lle.
---
## Dasselbe mit der Dame
@tisch \u2663 | N:D* 6 3 | S:A 5 2 | Der K\u00f6nig fehlt. Richtig ist: das Ass ziehen und dann klein zur Dame spielen.

Die Dame vorzulegen bringt nichts: Wer den K\u00f6nig hat, legt ihn drauf.

**Merkvers:** \u201eDame leer, leer das Ass, da bringt nur der Expass was.\u201c
---
## Zweimal hin
@tisch \u2665 | N:K D 4 | S:7 5 2 | Mit K\u00f6nig und Dame spielst du **zweimal** vom S\u00fcden zur Figur. Sitzt das Ass bei West, machst du beide.

Daf\u00fcr musst du zwischendurch in einer anderen Farbe wieder in die S\u00fcdhand kommen.`;

  T['tech-doppel'] = `## Zwei Figuren fehlen
Mit Ass, Dame und Zehn fehlen dir K\u00f6nig **und** Bube. Dann schneidest du zweimal, und zwar zuerst mit der kleineren Figur.

@tisch \u2660 | N:A D 10* | S:6 4 2* | W:K B 7 | O:9 8 5 3 | Erste Runde: klein zur Zehn. Sitzen K\u00f6nig und Bube beide bei West, gewinnt sie.
---
## Die zweite Runde
Du gehst in einer anderen Farbe zur\u00fcck in die Hand und spielst wieder klein, diesmal zur Dame.

- Beide Figuren bei West: drei Stiche.
- Eine bei West, eine bei Ost: zwei Stiche.
- Beide bei Ost: nur das Ass.

In drei von vier F\u00e4llen bekommst du also mindestens zwei Stiche.
---
## Dasselbe mit A B 10
@tisch \u2666 | N:A B 10 | S:6 4 2 | Erst klein zur Zehn, sp\u00e4ter klein zum Buben. Du machst zwei Stiche, au\u00dfer K\u00f6nig und Dame sitzen beide bei Ost.

F\u00fcr jeden Schnitt musst du in der S\u00fcdhand sein. Z\u00e4hl vorher, ob du oft genug hin\u00fcberkommst.`;

  T['tech-achtneun'] = `## Die Dame fehlt
Du hast Ass, K\u00f6nig und Bube. Sollst du auf die Dame schneiden oder Ass und K\u00f6nig spielen und hoffen, dass sie f\u00e4llt? Es kommt darauf an, wie viele Karten ihr zusammen habt.

@tisch \u2665 | N:A B 4 3 | S:K 7 6 2 | Acht Karten zusammen: Die Gegner haben f\u00fcnf. Die Dame ist meistens gut bewacht. **Schneiden.**

Spiel zuerst den K\u00f6nig (vielleicht ist die Dame blank), dann klein zum Buben.
---
## Mit neun Karten
@tisch \u2665 | N:A B 4 3 | S:K 7 6 5 2 | Neun Karten: Die Gegner haben nur vier. **Ass und K\u00f6nig spielen**, die Dame f\u00e4llt meistens.

Der englische Merkspruch dazu: \u201eEight ever, nine never\u201c. Mit acht immer schneiden, mit neun nie.
---
## Wissen geht vor
Die Regel gilt, wenn du sonst nichts wei\u00dft. Hat ein Gegner er\u00f6ffnet oder schon viele Punkte gezeigt, sitzt die fehlende Figur wahrscheinlich bei ihm. Dann richtest du dich danach.`;

  T['tech-uebergang'] = `## Was ist ein \u00dcbergang?
Du spielst f\u00fcr zwei Bl\u00e4tter: deine Hand und den Tisch. Ausspielen musst du aus der Hand, die den letzten Stich gewonnen hat. Ein **\u00dcbergang** ist eine Karte, mit der du in die andere Hand hin\u00fcberkommst.

@tisch N:\u2663K* \u2666D \u2666B \u266610 | S:\u26634* \u26663 | du:S | Die Karo am Tisch sind Stiche. Du erreichst sie nur \u00fcber den Treff-K\u00f6nig: Er ist dein \u00dcbergang.
---
## Entblockieren
Hat die kurze Hand eine hohe Karte, spielst du sie **zuerst**. Sonst gewinnt sie sp\u00e4ter einen Stich, und du sitzt in der falschen Hand fest.

@tisch \u2660 | N:A K 7 5 3 | S:D* 4 | Erst die Dame, dann die 4 zum Tisch. Andersherum hinge die Farbe fest.
---
## \u00dcberg\u00e4nge aufsparen
Den \u00dcbergang zur langen Farbe benutzt du erst, wenn die Farbe fertig entwickelt ist. Wer ihn zu fr\u00fch verbraucht, kommt sp\u00e4ter nicht mehr hin.

Ein Trick daf\u00fcr: Mit A x x x x am Tisch gegen\u00fcber x x gibst du die erste Runde ab. Dann ist das Ass sp\u00e4ter dein \u00dcbergang zu den kleinen Karten.`;

  // ================= Gegenspiel =================
  T['gs-ausspiel'] = `## Das Rennen gegen SA
Gegen einen SA-Kontrakt will jede Seite ihre lange Farbe als Erste fertig haben. Du darfst die erste Karte spielen und hast damit einen Schritt Vorsprung.

**Welche Farbe?** Hat dein Partner eine Farbe gereizt, spielst du sie. Sonst deine eigene l\u00e4ngste.
---
## Welche Karte? Mit Sequenz die oberste
Hast du drei Karten hintereinander (eine **Sequenz**), spielst du die h\u00f6chste. Partner wei\u00df dann, dass du die Karten darunter auch hast.

@karten \u2665K* \u2665D \u2665B \u26657 \u26653 | Ausspiel | Von K D B spielst du den K\u00f6nig.
---
## Ohne Sequenz: die Vierte von oben
@karten \u2660K \u266010 \u26608 \u26605* \u26602 | , , , Ausspiel | Du z\u00e4hlst von oben: K\u00f6nig, Zehn, Acht, **F\u00fcnf**.

Die kleine Karte sagt Partner: \u201eIch habe hier L\u00e4nge und eine Figur, spiel die Farbe zur\u00fcck.\u201c Deine hohen Karten beh\u00e4ltst du f\u00fcr sp\u00e4ter.`;

  T['gs-elfer'] = `## Rechnen mit Partners Ausspiel
Spielt Partner die vierth\u00f6chste Karte aus, kannst du ausrechnen, was der Alleinspieler in der Farbe hat. Zieh die ausgespielte Karte von 11 ab.

@formel 11 \u2212 7 = 4 | , Partners Karte, h\u00f6here Karten | So viele Karten \u00fcber der 7 liegen am Tisch, bei dir und beim Alleinspieler zusammen.
---
## Ein Beispiel
@tisch \u2660 | W:A B 8 7* | N:D 9 3 | O:K 10 2 | S:? ? ? | du:O | Partner (West) spielt die 7. Du sitzt Ost.

Vier Karten sind h\u00f6her als die 7. Am Tisch siehst du zwei (Dame, Neun), bei dir zwei (K\u00f6nig, Zehn). Das sind schon alle vier.

Der Alleinspieler hat also **keine** Karte \u00fcber der 7. Bleibt der Tisch klein, reicht deine Zehn.
---
## Wann die Regel gilt
Nur wenn Partner wirklich die Vierte von oben ausgespielt hat. Bei einer Sequenz (K\u00f6nig von K D B) gilt sie nicht.`;

  T['gs-dritte'] = `## Dritte Hand hoch
Partner spielt eine kleine Karte aus, der Tisch bleibt klein. Du bist als Dritter dran und spielst deine **h\u00f6chste** Karte. Entweder gewinnt sie, oder sie zwingt den Alleinspieler, eine noch h\u00f6here zu opfern.

@tisch \u2665 | W:4* | N:7 5 | O:K* 9 2 | S:? | du:O | Du (Ost) legst den K\u00f6nig. Sparst du ihn, gewinnt der Alleinspieler billig mit einer kleinen Figur.
---
## Zwei Ausnahmen
**Gleich hohe Karten:** Von K\u00f6nig und Dame nimmst du die Dame. Gewinnt sie, wei\u00df Partner, dass du auch den K\u00f6nig hast.

**Eine Figur am Tisch, die du \u00fcberwachst:** Liegt am Tisch die Dame und du hast K\u00f6nig und Bube, reicht der Bube, solange die Dame nicht gespielt wird.

@tisch \u2665 | W:4* | N:D 7 5 | O:K B* 2 | S:? | du:O | Der Bube reicht. Dein K\u00f6nig bleibt hinter der Dame sitzen.
---
## Danach: zur\u00fcckspielen
Kommst du an den Stich, spielst du Partners Farbe zur\u00fcck. Hattest du am Anfang drei Karten, die h\u00f6chste, die du noch hast. Hattest du vier, die kleinste.`;

  // ================= Markierungen =================
  T['mk-posneg'] = `## Reden mit Karten
Am Tisch darfst du deinem Partner nichts sagen. Aber mit der **H\u00f6he einer kleinen Karte** kannst du ihm etwas zeigen. Das hei\u00dft Markieren.

Spielt Partner eine Farbe aus, sagst du ihm: Mag ich diese Farbe oder nicht?
---
## Hoch hei\u00dft: weiter so
@tisch \u2665 | W:A* | N:7 5 3 | O:D 8* 2 | S:? | du:O | Partner spielt das Ass. Du hast die Dame und willst, dass er weiterspielt: Du legst die **8**.

@tisch \u2665 | W:A* | N:7 5 3 | O:9 6 2* | S:? | du:O | Hier hast du nichts. Du legst die **2**: \u201eBitte wechseln.\u201c

Im Club gilt: hohe Karte = positiv, kleine Karte = negativ.
---
## Wann bist du positiv?
- Du hast eine passende Figur: auf das Ass die Dame, auf den K\u00f6nig den Buben.
- Im Farbspiel hast du nur zwei Karten und willst die dritte Runde stechen.

Markiere so deutlich, wie es geht, aber nie mit einer Karte, die einen Stich machen k\u00f6nnte.`;

  T['mk-laenge'] = `## Wie viele hast du?
Spielt der **Alleinspieler** eine Farbe an, will Partner nicht wissen, ob du sie magst. Er will wissen, wie viele Karten du dort hast. Damit kann er ausrechnen, wie viele der Alleinspieler hat.
---
## Gerade oder ungerade
@karten \u26638* \u26633 | erst, dann | Zwei Karten (gerade): erst die hohe, dann die kleine.

@karten \u26638 \u26635 \u26632* | , , erst | Drei Karten (ungerade): erst die kleine.

Im Club: **hoch-niedrig = gerade** Anzahl, **niedrig-hoch = ungerade**.
---
## Wozu das gut ist
@tisch \u2663 | N:K D B 10 4 | O:A 7 3 | W:8* 2 | S:? | du:O | Der Tisch hat eine lange Treff-Farbe und sonst keinen \u00dcbergang. Partner (West) legt die 8: gerade, also zwei.

F\u00fcnf am Tisch, drei bei dir, zwei bei Partner: Der Alleinspieler hat drei. Du h\u00e4ltst dein Ass bis zur dritten Runde zur\u00fcck. Dann kommt er nie mehr zu den Treff des Tisches.`;

  T['mk-lavinthal'] = `## Welche Farbe willst du?
Manchmal ist klar, dass die gespielte Farbe erledigt ist. Dann zeigt deine Karte, **welche andere Farbe** Partner spielen soll. Das hei\u00dft Lavinthal oder Farbvorzug.

Trumpf und die gespielte Farbe scheiden aus. Es bleiben zwei Farben \u00fcbrig.

@formel hoch tief | die h\u00f6here der beiden Farben, die niedrigere der beiden Farben | Die Rangfolge der Farben: Pik, Herz, Karo, Treff.
---
## Ein Beispiel
Pik ist Trumpf. Partner will Karo stechen, und du spielst ihm ein Karo hin. \u00dcbrig bleiben Herz und Treff.

@karten \u26669* \u26662 | will Herz zur\u00fcck, will Treff zur\u00fcck | Mit der H\u00f6he deiner Karo-Karte sagst du, wie Partner wieder zu dir kommt.
---
## Wann Lavinthal gilt
- Wenn du Partner einen Stich zum Stechen gibst.
- Wenn du zum ersten Mal eine Farbe nicht bedienen kannst und abwirfst.
- Wenn am Tisch nur eine einzige Karte der ausgespielten Farbe liegt. Dann ist \u201eweiter oder wechseln\u201c sinnlos.`;

  var L = G.Learn;
  Object.keys(T).forEach(function (id) { if (L.map[id]) L.map[id].th = T[id]; });
  L.richIds = Object.keys(T);
})(window);
