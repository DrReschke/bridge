/* DBV-Pfad 4: Spielplan 360 Grad (12 Lektionen). Eigene Zusammenfassung nach dem Unterrichtsmaterial des DBV. */
(function (G) {
  'use strict';
  G.DBV.add({
    id: 'dbv-spiel', kurs: 'spiel', icon: '\u2663', t: 'Spielplan 360 Grad',
    d: 'Zw\u00f6lf Lektionen zum Alleinspiel: Trumpf ziehen oder nicht, Ducken, Abwerfen, Farben hochspielen, Endspiel, Chancen kombinieren und Z\u00e4hlen.',
    L: [
      { id: 's01', t: 'Trumpf ziehen oder nicht?',
        merk: 'Brauchst du Schnapper in der kurzen Trumpfhand, bleiben die Tr\u00fcmpfe erst einmal liegen.',
        th: `## Hauptblatt und Nebenblatt
Im Farbspiel nennt man die Hand mit den **mehr Tr\u00fcmpfen** das Hauptblatt, die andere das Nebenblatt. Meist ist deine Hand das Hauptblatt und der Tisch das Nebenblatt.

Du planst so: Z\u00e4hl die **Verlierer im Hauptblatt**. Dann \u00fcberleg, wie du sie loswirst.
---
## Welche Schnapper z\u00e4hlen
@formel +1 0 | Schnapper im Nebenblatt, Schnapper im Hauptblatt | Nur der Schnapper in der kurzen Trumpfhand bringt einen zus\u00e4tzlichen Stich.

Die langen Tr\u00fcmpfe im Hauptblatt machen ihre Stiche sowieso. Stichst du dort, gewinnst du nichts dazu. Stichst du mit den kurzen Tr\u00fcmpfen des Tisches, ist das ein Stich mehr.
---
## Die Folge f\u00fcr das Trumpfziehen
Ziehst du sofort alle Tr\u00fcmpfe, sind auch die Tr\u00fcmpfe des Tisches weg. Dann gibt es dort nichts mehr zu schnappen.

Also diese Reihenfolge, wenn du Schnapper am Tisch brauchst:

1. Tr\u00fcmpfe liegen lassen oder nur zum Teil ziehen.
2. Die kurze Farbe des Tisches leer spielen. Daf\u00fcr gibst du notfalls einen Stich ab.
3. Schnappen.
4. Zur\u00fcck in die Hand und danach die Tr\u00fcmpfe ziehen.

Stich m\u00f6glichst hoch, damit der Gegner nicht \u00fcberstechen kann.
---
## Umgekehrt: Dummy Reversal
Manchmal ist es besser, in der **langen** Hand zu stechen und mit den Tr\u00fcmpfen des Tisches die Gegner zu entwaffnen. Das hei\u00dft Dummy Reversal.

@blatt DB9.8542.AB.A854 | Der Tisch. Seine drei Tr\u00fcmpfe sind hoch genug, um die Tr\u00fcmpfe der Gegner zu ziehen.

@blatt AKT72.A73.KD65.3 | Deine Hand, Kontrakt 6\u2660. Du stichst dreimal Treff in der Hand. Danach zieht der Tisch mit Dame, Bube und Neun die Tr\u00fcmpfe. So werden aus f\u00fcnf Trumpfstichen sechs.
---
## Als Gegenspieler
Siehst du am Tisch eine kurze Farbe und wenige Tr\u00fcmpfe, spiel **Trumpf** aus und spiel bei jeder Gelegenheit Trumpf nach. Jede Runde nimmt dem Tisch einen Schnapper.`,
        tasks: ['trumpfwann', 'kurzehand', { deal: 'kurz' }],
        quiz: [
          { q: 'In welcher Hand bringt ein Schnapper einen zus\u00e4tzlichen Stich?', r: 'In der Hand mit den weniger Tr\u00fcmpfen', w: ['In der Hand mit den mehr Tr\u00fcmpfen', 'In beiden gleich', 'In keiner'], y: 'Die langen Tr\u00fcmpfe machen ihre Stiche ohnehin. Nur der Schnapper im Nebenblatt kommt dazu.' },
          { q: 'Du brauchst zwei Schnapper am Tisch, der Tisch hat drei Tr\u00fcmpfe. Was tust du zuerst?', r: 'Die kurze Farbe des Tisches leer spielen und schnappen', w: ['Alle Tr\u00fcmpfe ziehen', 'Die l\u00e4ngste Nebenfarbe spielen', 'Hohe Karten abziehen'], y: 'Ziehst du erst die Tr\u00fcmpfe, hat der Tisch keine mehr zum Schnappen.' },
          { t: 'DB9.8542.AB.A854', h: 'AKT72.A73.KD65.3', q: 'Du spielst 6\u2660. Wo holst du den zw\u00f6lften Stich?', r: 'Dreimal Treff in der Hand stechen, der Tisch zieht die Tr\u00fcmpfe', w: ['Herz am Tisch stechen', 'Auf 3-3 in Herz hoffen', 'Karo am Tisch stechen'], y: 'Dummy Reversal: Drei Schnapper in der Hand und drei hohe Tr\u00fcmpfe am Tisch ergeben sechs Trumpfstiche statt f\u00fcnf.', o: 1 },
          { q: 'Du verteidigst. Am Tisch liegen ein Single und drei kleine Tr\u00fcmpfe. Was spielst du gern aus?', r: 'Trumpf', w: ['Die Single-Farbe des Tisches', 'Ein Ass', 'Deine l\u00e4ngste Farbe'], y: 'Jede Trumpfrunde nimmt dem Tisch einen Schnapper weg.' }
        ] },

      { id: 's02', t: 'Ducken im Farbspiel',
        merk: 'Duck, wenn dadurch der ungef\u00e4hrliche Gegner am Stich bleibt und der gef\u00e4hrliche nicht ans Spiel kommt.',
        th: `## Ducken geht auch mit Trumpf
**Ducken** hei\u00dft: einen Stich absichtlich nicht nehmen, obwohl du k\u00f6nntest. Das kennt man aus SA. Aber auch im Farbspiel kann es den Kontrakt retten, weil es die Verbindung der Gegner st\u00f6rt.
---
## Wer ist gef\u00e4hrlich?
@tisch \u2666 | N:5 4 3 | S:K 7 6 | W:? | O:? | Dein K\u00f6nig macht nur dann sicher einen Stich, wenn **West** die Farbe anspielt.

Spielt Ost Karo durch deinen K\u00f6nig und West hat das Ass, verlierst du drei Stiche. **Ost ist der gef\u00e4hrliche Gegner.** Er darf nicht ans Spiel kommen.
---
## Ein Beispiel
@blatt K43.A7.543.KT765 | Der Tisch.

@blatt ADB962.5.K76.A98 | Deine Hand, Kontrakt 4\u2660. West spielt den \u2665K aus.

Nimmst du sofort das Ass, musst du sp\u00e4ter einen Treff-Stich abgeben. Gewinnt ihn Ost, spielt er Karo durch deinen K\u00f6nig.

Besser: Du **duckst** den \u2665K. West bleibt am Stich und kann dir nichts tun. Sp\u00e4ter wirfst du auf das \u2665A ein Treff ab. Dann spielst du Treff-Ass, Treff-K\u00f6nig und stichst ein Treff. Die Treff des Tisches sind hoch, und Ost war nie am Stich.
---
## Vorsicht
Duck nicht, wenn der Gegner die Farbe danach **schnappen** kann. Ein ausgespieltes Single erkennst du oft an der Reizung oder an der Karte.`,
        tasks: ['gefahr', { deal: 'trumpf' }],
        quiz: [
          { t: 'K43.A7.543.KT765', h: 'ADB962.5.K76.A98', q: 'Du spielst 4\u2660. West spielt den \u2665K aus. Was tust du am Tisch?', r: 'Klein bleiben', w: ['Mit dem Ass nehmen und Trumpf ziehen', 'Mit dem Ass nehmen und Karo spielen'], y: 'West darf den Stich behalten, er kann deinem Karo-K\u00f6nig nicht schaden. Auf das Herz-Ass wirfst du sp\u00e4ter ein Treff ab und spielst die Treff hoch, ohne Ost ans Spiel zu lassen.', o: 1 },
          { v: '@tisch \u2666 | N:5 4 3 | S:K 7 6 | W:? | O:?', q: 'Welcher Gegner ist f\u00fcr diese Farbe gef\u00e4hrlich?', r: 'Ost, er spielt durch deinen K\u00f6nig', w: ['West, er sitzt hinter dem K\u00f6nig', 'Beide gleich', 'Keiner'], y: 'Spielt West die Farbe an, macht dein K\u00f6nig als letzte Hand einen Stich. Spielt Ost sie an, sitzt das Ass vielleicht hinter dir.' },
          { q: 'Wann ist Ducken im Farbspiel riskant?', r: 'Wenn der Gegner die Farbe danach schnappen kann', w: ['Wenn du viele Tr\u00fcmpfe hast', 'Wenn der Tisch stark ist', 'Immer'], y: 'Ist das Ausspiel ein Single, verlierst du durch das Ducken dein Ass an einen Schnapper.' }
        ] },

      { id: 's03', t: 'Spielplan im 4-4-Fit',
        merk: 'Im 4-4-Fit w\u00e4hlst du selbst, welche Hand das Hauptblatt ist. Tr\u00fcmpfe nicht sofort ziehen.',
        th: `## Zwei gleich lange Trumpfh\u00e4nde
Haben beide H\u00e4nde vier Tr\u00fcmpfe, gibt es kein nat\u00fcrliches Hauptblatt. Du **w\u00e4hlst** es: Nimm die Hand, in der du die Verlierer leichter loswirst. Die andere Hand liefert dann die Schnapper.

Der 4-4-Fit ist deshalb so wertvoll: Die Schnapper der einen Hand kommen zu den vier Trumpfstichen der anderen dazu.
---
## Nicht sofort Trumpf ziehen
Ziehst du drei Runden Trumpf, hat jede Hand nur noch einen. Dann gibt es h\u00f6chstens einen Schnapper. Meist ziehst du deshalb nur **zwei** Runden und f\u00e4ngst dann an zu schnappen.
---
## Ein Beispiel
@blatt K763.K42.K2.A754 | Der Tisch.

@blatt A542.A9.A987.863 | Deine Hand, Kontrakt 4\u2660. West spielt den \u2666B aus.

Deine Hand ist das Hauptblatt: Ihre kleinen Karo kannst du am Tisch stechen.

1. Karo-K\u00f6nig am Tisch.
2. Ass und K\u00f6nig in Trumpf. Stehen die Tr\u00fcmpfe 3-2, hat nur noch ein Gegner einen.
3. Karo-Ass, dann Karo am Tisch stechen.
4. Mit dem Herz-Ass zur\u00fcck in die Hand und das letzte Karo stechen.

Sieben hohe Karten, zwei Schnapper am Tisch und ein Herz-Schnapper in der Hand: zehn Stiche.
---
## Zwei Regeln
- Stich nicht freiwillig mit dem Hauptblatt, au\u00dfer du brauchst den \u00dcbergang.
- \u00dcbersticht der Gegner mit seinem h\u00f6chsten Trumpf, ist das nicht schlimm. Diesen Stich h\u00e4tte er ohnehin gemacht.`,
        tasks: ['verlierer', { deal: 'trumpf' }],
        quiz: [
          { t: 'K763.K42.K2.A754', h: 'A542.A9.A987.863', q: 'Du spielst 4\u2660 und hast den Karo-K\u00f6nig am Tisch gewonnen. Wie viele Runden Trumpf ziehst du jetzt?', r: 'Zwei', w: ['Keine', 'Drei', 'Vier'], y: 'Nach Ass und K\u00f6nig hat bei 3-2 nur noch ein Gegner einen Trumpf. Der Tisch beh\u00e4lt zwei Tr\u00fcmpfe f\u00fcr die beiden Karo-Schnapper.', o: 1 },
          { q: 'Welche Hand machst du im 4-4-Fit zum Hauptblatt?', r: 'Die Hand, deren Verlierer sich leichter vermeiden lassen', w: ['Immer die eigene Hand', 'Immer die Hand mit mehr Punkten', 'Die Hand mit den kleineren Tr\u00fcmpfen'], y: 'Die andere Hand liefert die Schnapper. Das muss nicht die schw\u00e4chere Hand sein.' },
          { q: 'Ein Gegner \u00fcbersticht deinen Schnapper mit seinem letzten, h\u00f6chsten Trumpf. Wie schlimm ist das?', r: 'Nicht schlimm, diesen Stich h\u00e4tte er sowieso gemacht', w: ['Sehr schlimm, das kostet einen Stich', 'Das kostet zwei Stiche', 'Dann ist der Kontrakt gefallen'], y: 'Sein h\u00f6chster Trumpf macht immer einen Stich. Ob er ihn beim \u00dcberstechen einsetzt oder sp\u00e4ter, ist gleich.' }
        ] },

      { id: 's04', t: 'Abwerfen von Verlierern',
        merk: 'Kann der Gegner deinen Verlierer sofort kassieren, wirf ihn ab, bevor du Trumpf spielst.',
        th: `## Zwei Arten von Verlierern
@tisch \u2666 | N:7 6 5 | S:A 4 2 | Ein **gesch\u00fctzter** Verlierer. Solange du das Ass hast, k\u00f6nnen die Gegner hier nichts abziehen.

@tisch \u2666 | N:7 6 2 | S:8 3 | **Ungesch\u00fctzte** Verlierer. Kommen die Gegner ans Spiel, sind diese Stiche sofort weg.
---
## Erst Trumpf oder erst abwerfen?
Normalerweise ziehst du erst die Tr\u00fcmpfe und wirfst dann in Ruhe ab. Sonst schnappt ein Gegner deine hohen Karten.

Die Ausnahme: Du musst beim Trumpfziehen **einen Stich abgeben**, zum Beispiel an das Trumpf-Ass, und hast einen ungesch\u00fctzten Verlierer. Dann wirfst du **zuerst** ab.
---
## Ein Beispiel
@blatt KB5.T843.A87.KB8 | Der Tisch.

@blatt AD.KDB75.T43.D52 | Deine Hand, Kontrakt 4\u2665. West spielt den \u2666K aus.

Du nimmst das Karo-Ass. Jetzt sind deine Karo ungesch\u00fctzt. Spielst du Trumpf, nehmen die Gegner das Ass und kassieren zwei Karo, sp\u00e4ter noch das Treff-Ass: ein Faller.

Richtig: Sofort **Pik**. Ass, dann die Dame mit dem K\u00f6nig \u00fcbernehmen, und auf den Pik-Buben ein Karo abwerfen. Erst danach Trumpf.
---
## Zwei Tipps
- Hat der Tisch nur einen \u00dcbergang, entblockst du die Abwurffarbe vorher: erst die hohen Karten der kurzen Hand.
- Ist der Trumpf dein einziger \u00dcbergang zum Tisch, darfst du die Tr\u00fcmpfe noch nicht ziehen.`,
        tasks: ['trumpfwann', { deal: 'trumpf' }],
        quiz: [
          { t: 'KB5.T843.A87.KB8', h: 'AD.KDB75.T43.D52', q: 'Du spielst 4\u2665. Auf das Ausspiel \u2666K nimmst du das Ass. Wie geht es weiter?', r: 'Drei Runden Pik, auf die dritte ein Karo abwerfen', w: ['Trumpf spielen', 'Treff spielen', 'Karo zur\u00fcckspielen'], y: 'Nach dem Karo-Ass sind zwei Karo ungesch\u00fctzt. Du wirfst eines auf den Pik-Buben ab, bevor die Gegner mit dem Trumpf-Ass ans Spiel kommen.', o: 1 },
          { v: '@tisch \u2666 | N:7 6 2 | S:8 3', q: 'Was f\u00fcr Verlierer sind das?', r: 'Ungesch\u00fctzte: Die Gegner k\u00f6nnen sie sofort kassieren', w: ['Gesch\u00fctzte: Du hast noch einen Stopper', 'Gar keine Verlierer', 'Langsame Verlierer'], y: 'Ohne Ass oder K\u00f6nig in der Farbe ziehen die Gegner ihre Stiche ab, sobald sie am Spiel sind.' },
          { q: 'Wann wirfst du Verlierer ab, bevor du Trumpf ziehst?', r: 'Wenn du beim Trumpfziehen den Stich abgeben musst und einen ungesch\u00fctzten Verlierer hast', w: ['Immer', 'Nie', 'Nur im Schlemm'], y: 'Kannst du die Tr\u00fcmpfe ziehen, ohne den Stich abzugeben, ziehst du sie zuerst.' }
        ] },

      { id: 's05', t: 'Verlierer auf Verlierer',
        merk: 'Statt zu stechen, wirfst du einen Verlierer ab, den du sowieso abgeben musst. So beh\u00e4ltst du deine Tr\u00fcmpfe.',
        th: `## Die Idee
Der Gegner spielt eine Farbe, die du stechen k\u00f6nntest. Trotzdem stichst du nicht. Du wirfst eine Karte ab, die du **ohnehin verlieren** w\u00fcrdest. Du gibst also einen Stich ab, den du auch so abgegeben h\u00e4ttest, und beh\u00e4ltst daf\u00fcr einen Trumpf.
---
## Wozu? Die Trumpfkontrolle
Besonders wichtig ist das, wenn du wenige Tr\u00fcmpfe hast. Mit vier Tr\u00fcmpfen in der Hand und einem Gegner, der ebenfalls vier hat, darfst du dich nicht k\u00fcrzen lassen. Sonst hat er am Ende mehr Tr\u00fcmpfe als du.

@blatt 742.KT8.AKDT3.B6 | Der Tisch.

@blatt 63.ADB5.B97.A542 | Deine Hand, Kontrakt 4\u2665 mit nur sieben Tr\u00fcmpfen. Die Gegner spielen dreimal Pik.

Stichst du die dritte Pik-Runde in der Hand, hast du nur noch drei Tr\u00fcmpfe. Stehen die Tr\u00fcmpfe 4-2, verlierst du die Kontrolle.

Richtig: Du wirfst auf die dritte Pik-Runde ein **Treff** ab. Das ist ein Verlierer, den du sonst sp\u00e4ter abgegeben h\u00e4ttest. Eine vierte Pik-Runde sticht dann der Tisch. Danach ziehst du die Tr\u00fcmpfe und spielst die Karo ab.
---
## Weitere F\u00e4lle
- **\u00dcberstechen vermeiden:** Droht der Gegner hinter dir zu \u00fcberstechen, wirfst du lieber einen Verlierer ab.
- **Den Stich lenken:** Durch den Abwurf bleibt der ungef\u00e4hrliche Gegner am Stich.`,
        tasks: ['verlierer'],
        quiz: [
          { t: '742.KT8.AKDT3.B6', h: '63.ADB5.B97.A542', q: 'Du spielst 4\u2665. Die Gegner spielen die dritte Pik-Runde. Was tust du?', r: 'Ein Treff abwerfen', w: ['In der Hand stechen', 'Ein Karo abwerfen', 'Mit dem Ass stechen'], y: 'Mit nur vier Tr\u00fcmpfen in der Hand darfst du dich nicht k\u00fcrzen lassen. Das Treff h\u00e4ttest du sonst sp\u00e4ter verloren.', o: 1 },
          { q: 'Was kostet \u201eVerlierer auf Verlierer\u201c an Stichen?', r: 'Nichts: Du tauschst einen Verlierer gegen einen anderen', w: ['Immer einen Stich', 'Zwei Stiche', 'Einen Trumpfstich'], y: 'Die abgeworfene Karte h\u00e4ttest du ohnehin verloren. Daf\u00fcr bleibt dir ein Trumpf.' },
          { q: 'Du hast vier Tr\u00fcmpfe in der Hand, ein Gegner auch. Was droht, wenn du zweimal stichst?', r: 'Der Gegner hat mehr Tr\u00fcmpfe als du und \u00fcbernimmt das Spiel', w: ['Gar nichts', 'Der Tisch hat keine Tr\u00fcmpfe mehr', 'Du darfst nicht mehr abwerfen'], y: 'Das nennt man die Trumpfkontrolle verlieren. Danach macht der Gegner seine lange Farbe.' },
          { q: 'Hinter dir sitzt ein Gegner, der die Farbe auch nicht mehr hat und \u00fcberstechen kann. Was ist oft besser als niedrig zu stechen?', r: 'Einen Verlierer abwerfen', w: ['Den Stich aufgeben und eine hohe Karte abwerfen', 'Trotzdem niedrig stechen', 'Trumpf vorspielen'], y: 'Stichst du niedrig und wirst \u00fcberstochen, ist der Trumpf weg und der Verlierer noch da.' }
        ] },

      { id: 's06', t: 'Hochspielen von Nebenfarben',
        merk: 'Eine lange Nebenfarbe am Tisch wird durch Stechen hoch. Z\u00e4hl vorher die \u00dcberg\u00e4nge.',
        th: `## Aus kleinen Karten werden Stiche
Der Tisch hat eine lange Nebenfarbe aus lauter kleinen Karten. Stichst du sie in der Hand so oft, bis die Gegner keine Karten mehr davon haben, sind die \u00fcbrigen Karten des Tisches **hoch**. Darauf wirfst du Verlierer ab.
---
## Die Pr\u00fcfliste
1. **\u00dcberg\u00e4nge:** F\u00fcr jeden Schnapper brauchst du einen Weg zum Tisch, und am Ende noch einen, um die hohe Karte zu holen.
2. **Hoch stechen:** damit kein Gegner \u00fcbersticht.
3. **Tr\u00fcmpfe:** Wenn du die hohe Karte spielst, darf kein Gegner mehr einen Trumpf haben.
4. **\u00dcberg\u00e4nge schonen:** Die Tr\u00fcmpfe des Tisches sind oft die besten \u00dcberg\u00e4nge. Zieh sie nicht zu fr\u00fch.
---
## Ein Beispiel
@blatt AK7.D8.A54.65432 | Der Tisch mit f\u00fcnf kleinen Treff.

@blatt 854.AKBT92.B63.7 | Deine Hand, Kontrakt 4\u2665. West spielt Trumpf aus.

Du hast vier Verlierer: ein Pik, zwei Karo, ein Treff. Einer muss weg.

Gib sofort den **Treff-Stich** ab. Danach gehst du dreimal zum Tisch und stichst jedes Mal ein Treff hoch. Stehen die Treff bei den Gegnern 4-3, ist das f\u00fcnfte Treff des Tisches hoch. Darauf verschwindet ein Verlierer.

Der Tisch hat f\u00fcnf \u00dcberg\u00e4nge: Herz-Dame, Herz-8, Pik-Ass, Pik-K\u00f6nig, Karo-Ass. Du brauchst vier.
---
## Erst abgeben, dann hochspielen
Den Stich, den du in der langen Farbe verlierst, gibst du **fr\u00fch** ab. Dann hast du noch alle \u00dcberg\u00e4nge und Stopper.`,
        tasks: [{ deal: 'trumpf' }],
        quiz: [
          { t: 'AK7.D8.A54.65432', h: '854.AKBT92.B63.7', q: 'Du spielst 4\u2665. Die Treff der Gegner stehen 4-3. Wie oft musst du Treff stechen, bis das f\u00fcnfte Treff hoch ist?', r: 'Dreimal', w: ['Einmal', 'Zweimal', 'Viermal'], y: 'Die erste Runde gibst du ab, dann stichst du die zweite, dritte und vierte Runde. Danach hat kein Gegner mehr ein Treff.', o: 1 },
          { q: 'Sieben Karten einer Farbe fehlen dir. Wie oft stehen sie 4-3?', r: 'In etwa 62 von 100 F\u00e4llen', w: ['In etwa 36 von 100 F\u00e4llen', 'In etwa 85 von 100 F\u00e4llen', 'Fast nie'], y: 'Die 4-3-Verteilung ist bei sieben fehlenden Karten die h\u00e4ufigste.' },
          { q: 'Wie viele \u00dcberg\u00e4nge zum Tisch brauchst du f\u00fcr drei Schnapper und das Abholen der hohen Karte?', r: 'Vier', w: ['Zwei', 'Drei', 'F\u00fcnf'], y: 'Einen f\u00fcr jeden Schnapper und einen, um am Ende die hohe Karte zu erreichen.' },
          { q: 'Wann gibst du den Stich in der langen Farbe ab?', r: 'Fr\u00fch, solange alle \u00dcberg\u00e4nge und Stopper noch da sind', w: ['Ganz am Schluss', 'Nach dem Trumpfziehen', 'Gar nicht'], y: 'Sp\u00e4ter fehlen dir die \u00dcberg\u00e4nge, oder die Gegner kassieren ihre Stiche.' }
        ] },

      { id: 's07', t: 'Farbkombinationen',
        merk: 'Zur Figur hin spielen. Mit acht Karten ohne Dame schneiden, mit neun von oben spielen.',
        th: `## Zur Figur hin spielen
@tisch \u2665 | N:D 6 3 | S:A 5 2 | Wie machst du hier zwei Stiche?

Legst du die Dame vor, deckt der K\u00f6nig, und sie ist verloren. Spiel stattdessen **klein zur Dame hin**. Sitzt der K\u00f6nig bei West, macht die Dame einen Stich. Das ist ein **Expass**.

@tisch \u2665 | N:D 6 3 2 | S:K 5 4 | Auch hier: klein zu den Figuren hin, erst zur einen, dann zur anderen.
---
## Acht immer, neun nie
Dir fehlt die Dame. Schneiden oder Ass und K\u00f6nig abziehen?

@tisch \u2660 | N:K B 5 4 | S:A 7 3 2 | **Acht Karten:** Ass abziehen, dann klein zum Buben schneiden.

@tisch \u2660 | N:K B 5 4 2 | S:A 7 6 3 | **Neun Karten:** Ass und K\u00f6nig von oben. Die Dame f\u00e4llt oft.

Die englische Eselsbr\u00fccke dazu hei\u00dft \u201eeight ever, nine never\u201c.
---
## Wenn der K\u00f6nig fehlt
F\u00fcr den K\u00f6nig liegt die Grenze h\u00f6her:

| Gemeinsame Karten | Spielweise |
|---|---|
| bis 10 | zur Dame hin schneiden |
| 11 | das Ass schlagen |
---
## Eingeschr\u00e4nkte Wahl
@tisch \u2663 | N:A 10 5 4 2 | S:K 7 6 3 | Dir fehlen Dame, Bube und zwei kleine. Du spielst den K\u00f6nig, und bei Ost f\u00e4llt die Dame.

Jetzt **schneiden**: klein zur Zehn. Mit Dame und Bube h\u00e4tte Ost auch den Buben legen k\u00f6nnen. Dass er die Dame legen musste, ist wahrscheinlicher. Das nennt man Restricted Choice.`,
        tasks: ['achtneun', 'schnitt', 'expass', 'doppelschnitt', 'kd'],
        quiz: [
          { v: '@tisch \u2665 | N:D 6 3 | S:A 5 2', q: 'Wie spielst du f\u00fcr zwei Stiche in dieser Farbe?', r: 'Klein von der Hand zur Dame', w: ['Die Dame vom Tisch vorlegen', 'Ass abziehen und aufgeben'], y: 'Der Expass: Sitzt der K\u00f6nig bei West, macht die Dame einen Stich. Eine vorgelegte Dame wird gedeckt.' },
          { v: '@tisch \u2660 | N:K B 5 4 | S:A 7 3 2', q: 'Dir fehlt die Dame. Wie spielst du?', r: 'Ass, dann zum Buben schneiden', w: ['Ass und K\u00f6nig von oben', 'Den Buben vorlegen'], y: 'Acht gemeinsame Karten: schneiden.' },
          { v: '@tisch \u2660 | N:K B 5 4 2 | S:A 7 6 3', q: 'Dir fehlt die Dame. Wie spielst du?', r: 'Ass und K\u00f6nig von oben', w: ['Ass, dann zum Buben schneiden', 'Den Buben vorlegen'], y: 'Neun gemeinsame Karten: von oben. Die vier fehlenden Karten stehen oft 2-2.' }
        ] },

      { id: 's08', t: 'Eliminieren und Endspiel',
        merk: 'Tr\u00fcmpfe ziehen, Nebenfarben leer spielen, dann den Gegner ans Spiel bringen. Er muss dir helfen.',
        th: `## Den Gegner arbeiten lassen
Manche Farben spielst du besser nicht selbst an. Spielt aber der **Gegner** sie an, bekommst du einen Stich geschenkt.

@tisch \u2663 | N:A D | S:6 4 | W:? | O:? | Spielt West Treff, machst du Ass und Dame, egal wo der K\u00f6nig sitzt.

Das **Endspiel** zwingt ihn dazu: Du bringst einen Gegner ans Spiel, wenn er nur noch Karten hat, die dir helfen.
---
## Die drei Schritte
1. **Tr\u00fcmpfe ziehen.** Behalte aber in beiden H\u00e4nden mindestens einen Trumpf.
2. **Eliminieren:** Spiel die Nebenfarben leer, in denen der Gegner sicher aussteigen k\u00f6nnte. Am Ende hat weder deine Hand noch der Tisch dort eine Karte.
3. **Aussteigen:** Gib den Stich ab, den du ohnehin verlierst.
---
## Was der Gegner dann tun muss
Er hat nur zwei schlechte M\u00f6glichkeiten:

- Er spielt in deine **Gabel**, wie oben in Treff.
- Er spielt eine Farbe, die weder du noch der Tisch hat. Dann stichst du in der einen Hand und wirfst in der anderen einen Verlierer ab.
---
## Die Ausstiegskarte
Heb dir die kleine Karte auf, mit der du den Gegner ans Spiel bringst. Sie ist in diesem Moment wertvoller als ein schneller Stich. Auch in SA funktioniert das: Erst deine sicheren Stiche abziehen, dann aussteigen.`,
        tasks: ['endspiel'],
        quiz: [
          { q: 'In welcher Reihenfolge l\u00e4uft ein Endspiel?', r: 'Tr\u00fcmpfe ziehen, Nebenfarben eliminieren, aussteigen', w: ['Aussteigen, Tr\u00fcmpfe ziehen, eliminieren', 'Eliminieren, aussteigen, Tr\u00fcmpfe ziehen', 'Schneiden, Tr\u00fcmpfe ziehen, aussteigen'], y: 'Erst wenn die Gegner keine Tr\u00fcmpfe und keine sicheren Ausstiegskarten mehr haben, gibst du den Stich ab.' },
          { v: '@tisch \u2663 | N:A D | S:6 4 | W:? | O:?', q: 'West ist am Stich und muss Treff spielen. Wie viele Treff-Stiche machst du?', r: 'Zwei, egal wo der K\u00f6nig sitzt', w: ['Einen', 'Zwei, aber nur wenn West den K\u00f6nig hat', 'Keinen'], y: 'Der Tisch spielt als letzte Hand. Kommt der K\u00f6nig, nimmt das Ass. Kommt er nicht, gewinnt die Dame.' },
          { q: 'Der Gegner spielt eine Farbe, die weder du noch der Tisch hat. Was tust du?', r: 'In einer Hand stechen, in der anderen einen Verlierer abwerfen', w: ['In beiden H\u00e4nden stechen', 'In beiden H\u00e4nden abwerfen', 'Den Stich aufgeben'], y: 'Das hei\u00dft Schnitt und Abwurf. Daf\u00fcr muss in beiden H\u00e4nden noch ein Trumpf sein.' }
        ] },

      { id: 's09', t: 'Ducken oder nicht im SA-Kontrakt',
        merk: '7 minus deine Karten in der Farbe: So oft duckst du. Aber nur, wenn kein anderer Angriff gef\u00e4hrlicher ist.',
        th: `## Der gef\u00e4hrliche Gegner
Gegen deinen SA-Kontrakt spielt West seine lange Farbe aus. Sobald sie hoch ist, wartet er nur darauf, wieder ans Spiel zu kommen. **West ist gef\u00e4hrlich.**

Sein Partner Ost ist nur so lange gef\u00e4hrlich, wie er noch eine Karte dieser Farbe hat. Dein Ziel: Ost soll keine mehr haben, wenn er ans Spiel kommt. Daf\u00fcr h\u00e4ltst du dein Ass zur\u00fcck.
---
## Die 7er-Regel
@formel 7 \u2212 5 = 2 | , deine Karten in der Farbe (Hand und Tisch), so oft duckst du | Mit f\u00fcnf Karten duckst du zweimal und nimmst die dritte Runde.

Mit sechs Karten duckst du einmal, mit sieben gar nicht.
---
## Der Bath Coup
@tisch \u2660 | N:A 5 4 | S:B 7 6 | W:K* | O:? | West spielt den K\u00f6nig aus, er hat auch die Dame.

Du **duckst**. Spielt West die Farbe weiter, machst du Ass **und** Bube. Wechselt er, hast du Zeit gewonnen. Nimmst du sofort das Ass, ist dein Bube wertlos.
---
## Wann du nicht duckst
- Wenn die Gegner sonst auf eine Farbe wechseln, die noch gef\u00e4hrlicher ist.
- Wenn du genug Stiche hast, um sofort zu erf\u00fcllen.
- Wenn du einen zweiten sicheren Stopper hast und das Tempo brauchst.

Danach entwickelst du deine Stiche so, dass nur der **ungef\u00e4hrliche** Gegner ans Spiel kommen kann.`,
        tasks: ['siebener', 'gefahr', { deal: 'ducken' }],
        quiz: [
          { t: 'A54.983.K542.A72', h: 'B76.KDBT.AD6.K65', q: 'Du spielst 3SA. West spielt den \u2660K aus. Was tust du?', r: 'Ducken', w: ['Mit dem Ass nehmen', 'Den Buben legen und das Ass nehmen'], y: 'Der Bath Coup: Spielt West Pik weiter, machst du Ass und Bube. Du brauchst die Zeit, um das Herz-Ass herauszutreiben.', o: 1 },
          { q: 'West spielt gegen dein 3SA eine Farbe aus, in der du zwei Karten in der Hand und drei am Tisch hast, darunter das Ass. Wie oft duckst du?', r: 'Zweimal', w: ['Gar nicht', 'Einmal', 'Dreimal'], y: '7 minus 5 ist 2. In der dritten Runde hat Ost bei einer 5-3-Verteilung seine letzte Karte gespielt.' },
          { q: 'Du hast neun sichere Stiche in 3SA. Der Gegner spielt seine lange Farbe aus. Duckst du?', r: 'Nein, du nimmst und ziehst deine Stiche ab', w: ['Ja, nach der 7er-Regel', 'Ja, immer einmal', 'Nur in Gefahr'], y: 'Ducken soll Zeit gewinnen. Wer schon genug Stiche hat, braucht keine Zeit und geht kein Risiko ein.' }
        ] },

      { id: 's10', t: 'Wettlauf im SA-Kontrakt',
        merk: 'Sofortstiche z\u00e4hlen, fehlende Stiche entwickeln, und zwar so, dass der gef\u00e4hrliche Gegner nicht ans Spiel kommt.',
        th: `## Erst z\u00e4hlen
Bevor du die erste Karte vom Tisch spielst, z\u00e4hlst du deine **Sofortstiche**: Stiche, die du abziehen kannst, ohne den Stich abzugeben. Ein Ass z\u00e4hlt, dazu jede Figur, die l\u00fcckenlos anschlie\u00dft.

@tisch \u2660 | N:K D 6 5 | S:A 3 | Drei Sofortstiche: Ass, K\u00f6nig, Dame.

Dann rechnest du: Wie viele Stiche fehlen zum Kontrakt?
---
## Woher kommen die fehlenden Stiche?
- **L\u00e4nge:** Die kleinen Karten einer langen Farbe werden hoch.
- **Figuren vertreiben:** Mit K\u00f6nig, Dame, Bube treibst du das Ass heraus.
- **Schnitt:** Du spielst zu einer Gabel hin.

Fang mit der Farbe an, in der du einen Stich abgeben musst, solange du in den anderen Farben noch Stopper hast.
---
## Der Wettlauf
Die Gegner entwickeln gleichzeitig ihre Farbe. Wer zuerst fertig ist, gewinnt. Zwei Mittel helfen dir:

- **Ducken**, damit ein Gegner keine Karte der Ausspielfarbe mehr hat.
- **In die richtige Richtung schneiden**, damit nur dieser ungef\u00e4hrliche Gegner den Stich gewinnen kann.

@blatt KD65.83.K7.ABT94 | Der Tisch.

@blatt A3.K42.A8652.K83 | Deine Hand, Kontrakt 3SA. West spielt die \u26659 aus, Ost legt den Buben.

Du duckst. Ost spielt Herz weiter, dein K\u00f6nig gewinnt. West hat jetzt kein Herz mehr. Du gehst mit dem Karo-K\u00f6nig zum Tisch und l\u00e4sst den **Treff-Buben** laufen. Verliert der Schnitt, gewinnt West, und der kann kein Herz spielen.`,
        tasks: ['gewinner', 'luecke', { deal: 'sa' }],
        quiz: [
          { t: 'KD65.83.K7.ABT94', h: 'A3.K42.A8652.K83', q: 'Du spielst 3SA. Nach zwei Herz-Runden hat West kein Herz mehr. Wie spielst du die Treff?', r: 'Den Buben vom Tisch laufen lassen', w: ['K\u00f6nig, dann zum Buben schneiden', 'Ass und K\u00f6nig von oben'], y: 'Verliert dieser Schnitt, gewinnt West, und der hat kein Herz mehr. Schneidest du andersherum, kann Ost gewinnen und seine Herz abziehen.', o: 1 },
          { v: '@tisch \u2660 | N:K D 6 5 | S:A 3', q: 'Wie viele Sofortstiche hast du in dieser Farbe?', r: 'Drei', w: ['Zwei', 'Vier', 'Einen'], y: 'Ass, K\u00f6nig und Dame. Ein vierter Stich entsteht nur, wenn die Farbe bei den Gegnern g\u00fcnstig steht.' },
          { q: 'Du musst in einer Farbe einen Stich abgeben, um sie hochzuspielen. Wann tust du das?', r: 'Fr\u00fch, solange du die anderen Farben noch stoppst', w: ['Am Ende, wenn alles andere gespielt ist', 'Nie', 'Erst nach deinen Sofortstichen'], y: 'Ziehst du erst deine hohen Karten ab, haben die Gegner freie Bahn, wenn sie ans Spiel kommen.' }
        ] },

      { id: 's11', t: 'Chancen kombinieren',
        merk: 'Probier zuerst die Chance, bei der du nicht vom Spiel kommst. Den Schnitt hebst du dir bis zuletzt auf.',
        th: `## Mehr als eine Chance
Dir fehlt ein Stich, und es gibt zwei Wege: Eine Farbe k\u00f6nnte g\u00fcnstig stehen, oder ein Schnitt k\u00f6nnte sitzen. Wer sich sofort f\u00fcr einen entscheidet, verschenkt den anderen. Besser: **beide nacheinander probieren.**
---
## Die Reihenfolge
Verliert ein Schnitt, sind die Gegner am Stich. Dann ist es f\u00fcr die zweite Chance oft zu sp\u00e4t. Deshalb kommt zuerst, was dich **nicht vom Spiel bringt**.

Die DBV-Lektion merkt sich das mit **EVI**:

@formel E V I | Expass: zu einer einzelnen Figur hin spielen, Verteilung: f\u00e4llt eine Farbe g\u00fcnstig?, Impass: der Schnitt zur Gabel | In dieser Reihenfolge, das Riskanteste zuletzt.
---
## Ein Beispiel
@tisch \u2666 | N:A K D 4 | S:6 5 2 | Sechs Karten fehlen. Stehen sie 3-3, ist die vierte Karo-Karte hoch.

@tisch \u2663 | N:A D | S:7 3 | Der Schnitt zur Dame sitzt in der H\u00e4lfte der F\u00e4lle.

Zieh zuerst Ass, K\u00f6nig, Dame in Karo ab. F\u00e4llt die Farbe 3-3, hast du deinen Stich. Wenn nicht, bist du noch am Spiel und versuchst den Treff-Schnitt.
---
## Die Zahlen dazu
| Lage | Wie oft |
|---|---|
| ein Schnitt sitzt | 50 von 100 |
| einer von zwei Schnitten sitzt | 75 von 100 |
| f\u00fcnf fehlende Karten stehen 3-2 | 68 von 100 |
| sechs fehlende Karten stehen 3-3 | 36 von 100 |
| sechs fehlende Karten stehen 4-2 | 48 von 100 |

Erst Karo testen und dann schneiden gewinnt in 68 von 100 F\u00e4llen, der Schnitt allein nur in 50.`,
        tasks: ['expass', 'schnitt'],
        quiz: [
          { q: 'Sechs Karten einer Farbe fehlen dir. Wie oft stehen sie 3-3?', r: 'In etwa 36 von 100 F\u00e4llen', w: ['In etwa 50 von 100 F\u00e4llen', 'In etwa 68 von 100 F\u00e4llen', 'In etwa 20 von 100 F\u00e4llen'], y: 'H\u00e4ufiger ist 4-2 mit etwa 48 von 100. Eine gerade Zahl fehlender Karten steht meist ungleich.' },
          { q: 'F\u00fcnf Karten einer Farbe fehlen dir. Wie oft stehen sie 3-2?', r: 'In etwa 68 von 100 F\u00e4llen', w: ['In etwa 36 von 100 F\u00e4llen', 'In etwa 50 von 100 F\u00e4llen', 'In etwa 90 von 100 F\u00e4llen'], y: 'Eine ungerade Zahl fehlender Karten steht meist so gleichm\u00e4\u00dfig wie m\u00f6glich.' },
          { q: 'Du hast zwei Schnitte und brauchst nur einen. Wie gro\u00df ist die Chance, dass mindestens einer sitzt?', r: '75 von 100', w: ['50 von 100', '25 von 100', '100 von 100'], y: 'Nur wenn beide Figuren falsch sitzen, verlierst du beide Schnitte. Das passiert in 25 von 100 F\u00e4llen.' },
          { q: 'Dir fehlt ein Stich. Er kann aus einer 3-3-Verteilung kommen oder aus einem Schnitt. Was probierst du zuerst?', r: 'Die Verteilung: die Farbe von oben abziehen', w: ['Den Schnitt', 'Das ist gleich', 'Keines von beiden'], y: 'Beim Abziehen bleibst du am Spiel. F\u00e4llt die Farbe nicht, hast du noch den Schnitt.' }
        ] },

      { id: 's12', t: 'Z\u00e4hlen',
        merk: 'Jede Farbe hat 13 Karten, jede Hand auch. Schieb die schwere Entscheidung auf, bis du genug wei\u00dft.',
        th: `## Die Verteilung z\u00e4hlen
Jede Farbe hat 13 Karten, jeder Spieler hat 13 Karten. Mehr brauchst du nicht.

- Kann ein Gegner eine Farbe **nicht mehr bedienen**, kennst du diese Farbe bei beiden Gegnern genau.
- Kennst du bei einem Gegner drei Farben, ergibt sich die vierte von selbst.

@formel 6 + 3 + 3 + 1 = 13 | Treff, Pik, Karo, Herz | West hat sechs Treff, drei Pik und drei Karo gezeigt. Dann bleibt ihm genau ein Herz.
---
## Die Punkte z\u00e4hlen
Im Spiel sind 40 Figurenpunkte. Du siehst deine und die des Tisches. Der Rest verteilt sich auf die Gegner, und die **Reizung** sagt dir, wie:

- Wer er\u00f6ffnet hat, hat etwa 12 oder mehr.
- Wer als Teiler gepasst hat, hat weniger als 12.

Hat ein Gegner, der gepasst hat, schon 10 Punkte gezeigt, kann das fehlende Ass nicht bei ihm sein.
---
## Die Entscheidung aufschieben
Musst du raten, wo eine Dame sitzt, dann rate **zuletzt**. Spiel vorher die anderen Farben und beobachte, wer was bedient und abwirft.

@blatt ADB.KT5.DBT5.KD4 | Der Tisch.

@blatt K83.AB2.A982.A63 | Deine Hand, Kontrakt 6SA. Die Herz-Dame fehlt, und du kannst nach beiden Seiten schneiden.

Du spielst erst Treff, Pik und Karo. Dabei zeigt West sechs Treff, drei Pik und drei Karo. Er hat also nur **ein** Herz. Du spielst den Herz-K\u00f6nig. F\u00e4llt die Dame nicht, sitzt sie bei Ost, und du schneidest zum Buben.`,
        tasks: ['lesenPunkte', 'lesenLaenge'],
        quiz: [
          { q: 'West hat sechs Treff, drei Pik und drei Karo gezeigt. Wie viele Herz hat er?', r: 'Eins', w: ['Keins', 'Zwei', 'Drei'], y: '6 + 3 + 3 sind 12. Jede Hand hat 13 Karten, also bleibt eine.', o: 1 },
          { q: 'Ost war Teiler und hat gepasst. Im Spiel hat er schon ein Ass, einen K\u00f6nig und eine Dame gezeigt. Kann er noch ein weiteres Ass haben?', r: 'Nein, mit 13 Punkten h\u00e4tte er er\u00f6ffnet', w: ['Ja, das ist gut m\u00f6glich', 'Das l\u00e4sst sich nicht sagen', 'Nur in Gefahr'], y: 'Ass, K\u00f6nig, Dame sind 9 Punkte. Mit einem zweiten Ass h\u00e4tte er 13 und h\u00e4tte er\u00f6ffnet.' },
          { q: 'Du und der Tisch haben zusammen 26 Figurenpunkte. Wie viele haben die Gegner zusammen?', r: '14', w: ['12', '16', '24'], y: 'Im Spiel sind 40 Figurenpunkte.' },
          { q: 'Du musst raten, wo eine Dame sitzt. Wann triffst du die Entscheidung?', r: 'M\u00f6glichst sp\u00e4t, nachdem du die anderen Farben gespielt hast', w: ['Sofort im zweiten Stich', 'Bevor du Trumpf ziehst', 'Das ist egal'], y: 'Jede gespielte Farbe verr\u00e4t dir etwas \u00fcber die Verteilung der Gegner.' }
        ] }
    ]
  });
})(window);
