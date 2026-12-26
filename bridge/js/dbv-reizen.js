/* DBV-Pfad 3: Alles \u00fcber Reizen (12 Lektionen). Eigene Zusammenfassung nach dem Unterrichtsmaterial des DBV. */
(function (G) {
  'use strict';
  G.DBV.add({
    id: 'dbv-reizen', kurs: 'reizen', icon: '\u2666', t: 'Alles \u00fcber Reizen',
    d: 'Zw\u00f6lf Lektionen f\u00fcr Fortgeschrittene: k\u00fcnstliche Fragen, \u00dcberrufe, Transfers in Unterfarbe, Schlemmreizung und Sperren. Einige Konventionen spielt der Club nicht; das steht jeweils dabei.',
    L: [
      { id: 'r01', t: 'Neue Unterfarbe forcing',
        merk: 'Nach Partners 1SA-Wiedergebot fragt die andere Unterfarbe: \u201eHast du drei Karten in meiner Oberfarbe?\u201c',
        club: 'Diese Konvention ist in den Club-Absprachen nicht hinterlegt. Bitte erst mit dem Partner vereinbaren.',
        th: `## Das Problem
Partner er\u00f6ffnet 1\u2663, du antwortest 1\u2660 mit f\u00fcnf Pik, Partner bietet 1SA. Er hat 12\u201314 und ein ausgeglichenes Blatt. Hat er **drei Pik**, w\u00e4re 4\u2660 besser als 3SA. Aber wie findest du das heraus?

@gebote Partner:1\u2663 Du:1\u2660 Partner:1SA Du:? | Du hast f\u00fcnf Pik und Einladungsst\u00e4rke oder mehr.
---
## Die L\u00f6sung
Du reizt die **andere Unterfarbe**, hier 2\u2666. Das Gebot ist k\u00fcnstlich: Es sagt nichts \u00fcber Karo. Es zeigt ab 11 FL und fragt Partner nach seinem Blatt. Er darf nicht passen.

@blatt AD854.K3.B72.K94 | 13 F und f\u00fcnf Pik. Nach 1\u2663 \u2013 1\u2660 \u2013 1SA reizt du **2\u2666**: \u201eErz\u00e4hl mir mehr.\u201c | f

Weil das Gebot k\u00fcnstlich ist, muss dein Partner es den Gegnern mit einem **Alert** anzeigen.
---
## Die Antworten des Er\u00f6ffners
In dieser Reihenfolge:

1. Eine noch nicht genannte Vierer-Oberfarbe zeigen.
2. Mit **drei Karten** in deiner Oberfarbe diese heben.
3. Sonst 2SA oder die eigene Unterfarbe.

Mit Maximum (14) springt er.
---
## Schwache und starke H\u00e4nde ohne Frage
| Dein zweites Gebot | Bedeutung |
|---|---|
| 2 in deiner Oberfarbe | 6\u201310, F\u00fcnferfarbe, Schluss |
| 3 in deiner Oberfarbe | 11\u201313, Sechserfarbe, l\u00e4dt ein |
| 4 in deiner Oberfarbe | Sechserfarbe, Vollspiel |`,
        quiz: [
          { h: '65.AB987.763.K54', a: 'Partner:1\u2663 Du:1\u2665 Partner:1SA Du:?', q: 'Was reizt du jetzt?', r: '2\u2665', w: ['2\u2666', 'Passe', '2SA'], y: '8 F und f\u00fcnf Herz: 2\u2665 ist ein schwaches Abschlussgebot. F\u00fcr die Frage 2\u2666 br\u00e4uchtest du ab 11.', o: 1 },
          { h: 'A83.AKD752.832.8', a: 'Partner:1\u2663 Du:1\u2665 Partner:1SA Du:?', q: 'Was reizt du jetzt?', r: '4\u2665', w: ['2\u2665', '3\u2665', '3SA'], y: 'Sechs sehr gute Herz und Vollspielst\u00e4rke. Partner hat mindestens zwei Herz: direkt 4\u2665.', o: 1 },
          { h: 'AD854.K3.B72.K94', a: 'Partner:1\u2663 Du:1\u2660 Partner:1SA Du:?', q: 'Was reizt du jetzt?', r: '2\u2666', w: ['2\u2660', '3SA', '2\u2663'], y: 'Vollspielst\u00e4rke und f\u00fcnf Pik: Mit der anderen Unterfarbe fragst du, ob Partner drei Pik hat.' },
          { h: 'K93.D74.A5.KB852', a: 'Du:1\u2663 Partner:1\u2660 Du:1SA Partner:2\u2666 Du:?', q: 'Partner fragt mit der neuen Unterfarbe. Was antwortest du?', r: '2\u2660', w: ['2SA', '3\u2663', 'Passe'], y: 'Du hast drei Pik und keine vier Herz: Du zeigst den Dreier-Anschluss mit 2\u2660.' }
        ] },

      { id: 'r02', t: 'Vierte Farbe forcing',
        merk: 'Sind drei Farben gereizt, ist die vierte keine Farbe mehr, sondern eine Frage.',
        th: `## Drei Farben und kein Fit
Ihr habt schon drei Farben genannt und noch keinen Fit gefunden. Du bist stark genug f\u00fcr ein Vollspiel, wei\u00dft aber nicht, welches.

@gebote Partner:1\u2666 Du:1\u2660 Partner:2\u2663 Du:? | Passt 3SA? Daf\u00fcr braucht jemand einen Stopper in Herz.

Dass ihr ausgerechnet in der vierten Farbe einen Fit habt, ist sehr unwahrscheinlich. Deshalb bekommt sie eine neue Bedeutung.
---
## Die vierte Farbe fragt
Reizt du die **vierte Farbe**, hei\u00dft das: \u201ePartner, ich bin stark. Beschreib dein Blatt weiter.\u201c Das Gebot ist k\u00fcnstlich und forcierend. \u00dcber die Farbe selbst sagt es nichts.

@blatt AD954.83.K4.AB72 | 14 F, kein Stopper in Herz. Nach 1\u2666 \u2013 1\u2660 \u2013 2\u2663 reizt du **2\u2665**. | f
---
## Die Antworten
| Partner hat | Er bietet |
|---|---|
| einen Stopper in der vierten Farbe | SA |
| drei Karten in deiner ersten Farbe | deine Farbe |
| nichts davon | seine eigene Farbe noch einmal |

@blatt 7.KD5.AB864.KT93 | Partner hat Herz gestoppt: Er antwortet **2SA**, und du bietest 3SA. | f
---
## Auf der Einerstufe
Nach 1\u2663 \u2013 1\u2666 \u2013 1\u2665 ist **1\u2660** meist noch nat\u00fcrlich und zeigt vier Pik. Erst ab der Zweierstufe ist die vierte Farbe die k\u00fcnstliche Frage.`,
        quiz: [
          { h: 'AD954.83.K4.AB72', a: 'Partner:1\u2666 Du:1\u2660 Partner:2\u2663 Du:?', q: 'Was reizt du jetzt?', r: '2\u2665', w: ['3SA', '2\u2660', '3\u2663'], y: 'Vollspielst\u00e4rke, aber kein Herz-Stopper f\u00fcr 3SA. Die vierte Farbe fragt Partner.' },
          { h: '7.KD5.AB864.KT93', a: 'Du:1\u2666 Partner:1\u2660 Du:2\u2663 Partner:2\u2665 Du:?', q: 'Partner reizt die vierte Farbe. Was antwortest du?', r: '2SA', w: ['Passe', '3\u2665', '2\u2660'], y: 'Du hast Herz mit K\u00f6nig und Dame gestoppt. Das zeigst du mit SA.' },
          { h: 'K72.5.AD864.KB93', a: 'Du:1\u2666 Partner:1\u2660 Du:2\u2663 Partner:2\u2665 Du:?', q: 'Partner reizt die vierte Farbe. Was antwortest du?', r: '2\u2660', w: ['2SA', 'Passe', '3\u2665'], y: 'Kein Herz-Stopper, aber drei Pik: Du zeigst den Anschluss an Partners erste Farbe.' },
          { q: 'Partner reizt die vierte Farbe. Darfst du passen?', r: 'Nein, das Gebot ist forcierend', w: ['Ja, mit Minimum', 'Ja, mit L\u00e4nge in der Farbe', 'Nur in Gefahr'], y: 'Die vierte Farbe ist k\u00fcnstlich. Partner hat dort vielleicht nur zwei kleine Karten.' }
        ] },

      { id: 'r03', t: '\u00dcberruf nach Farbgegenreizung',
        merk: 'Direkte Hebungen st\u00f6ren. Mit einer starken Hebung reizt du die Farbe des Gegners.',
        club: 'Ob der Club Michaels spielt, ist noch offen. Auf dieser Seite l\u00e4sst es sich in den Einstellungen w\u00e4hlen.',
        th: `## Partner hat gegengereizt
Der Gegner er\u00f6ffnet, Partner nennt eine Oberfarbe. Du hast einen Fit. Jetzt gibt es zwei ganz verschiedene Bl\u00e4tter:

- **Schwach mit vielen Tr\u00fcmpfen:** Du willst den Gegnern den Platz nehmen.
- **Stark mit Fit:** Du willst ein Vollspiel untersuchen.

Beide d\u00fcrfen nicht dasselbe Gebot benutzen.
---
## Schwach: direkt heben
Du hebst nach der Zahl deiner Tr\u00fcmpfe. Je mehr Tr\u00fcmpfe, desto h\u00f6her.

@blatt D842.73.95.KB862 | Links 1\u2666, Partner 1\u2660. Vier Tr\u00fcmpfe und wenig Punkte: Sprung auf **3\u2660**. Die Gegner m\u00fcssen jetzt auf der Viererstufe weitersuchen.
---
## Stark: der \u00dcberruf
Mit **ab 11 FV** und mindestens drei Tr\u00fcmpfen reizt du die **Farbe des Gegners**. Spielen willst du dort nat\u00fcrlich nicht. Das Gebot hei\u00dft \u00dcberruf und sagt: \u201ePartner, ich habe eine gute Hebung.\u201c

@gebote Gegner:1\u2666 Partner:1\u2660 Gegner:Passe Du:2\u2666 | Der \u00dcberruf: stark, mit Pik-Fit, k\u00fcnstlich.

@blatt K84.A952.73.KD62 | 12 F und drei Pik: Du reizt **2\u2666**. | f

Partner antwortet mit Minimum in seiner Farbe so billig wie m\u00f6glich. Mit einer guten Gegenreizung bietet er das Vollspiel.
---
## Nicht verwechseln
\u00dcberruft jemand **direkt** die Er\u00f6ffnung, zum Beispiel 1\u2665 \u2013 2\u2665, ist das etwas anderes: Das zeigt in vielen Partnerschaften einen Zweif\u00e4rber (Michaels).`,
        tasks: [{ bid: 'gegen' }],
        quiz: [
          { h: 'K84.A952.73.KD62', a: 'Gegner:1\u2666 Partner:1\u2660 Gegner:Passe Du:?', q: 'Was reizt du?', r: '2\u2666', w: ['2\u2660', '3\u2660', '1SA'], y: '12 F und drei Pik: zu stark f\u00fcr die einfache Hebung. Der \u00dcberruf der Gegnerfarbe zeigt die gute Hebung.' },
          { h: 'D842.73.95.KB862', a: 'Gegner:1\u2666 Partner:1\u2660 Gegner:Passe Du:?', q: 'Was reizt du?', r: '3\u2660', w: ['2\u2666', '2\u2660', 'Passe'], y: 'Vier Tr\u00fcmpfe, unausgeglichen, wenig Punkte: der sperrende Sprung auf die Dreierstufe.' },
          { h: 'B73.K85.9642.D83', a: 'Gegner:1\u2666 Partner:1\u2660 Gegner:Passe Du:?', q: 'Was reizt du?', r: '2\u2660', w: ['2\u2666', '3\u2660', 'Passe'], y: 'Drei Tr\u00fcmpfe und 6 F: die einfache Hebung.' },
          { h: 'AB965.84.K72.953', a: 'Gegner:1\u2666 Du:1\u2660 Gegner:Passe Partner:2\u2666 Gegner:Passe Du:?', q: 'Partner \u00fcberruft die Gegnerfarbe. Was antwortest du?', r: '2\u2660', w: ['Passe', '4\u2660', '3\u2666'], y: 'Du hast eine minimale Gegenreizung. Das zeigst du, indem du deine Farbe so billig wie m\u00f6glich wiederholst.' }
        ] },

      { id: 'r04', t: '\u00dcberruf nach Informationskontra',
        merk: 'Schwach: billigste Farbe. Mittel: Sprung. Stark: Vollspiel oder \u00dcberruf.',
        th: `## Drei St\u00e4rken
Partner hat die Er\u00f6ffnung des Gegners kontriert. Du musst antworten und zeigst dabei gleich, wie stark du bist.

| Deine Punkte | Dein Gebot |
|---|---|
| 0\u20137 | l\u00e4ngste Farbe, so billig wie m\u00f6glich |
| 8\u201310 | Sprung in deine Farbe |
| ab 11 | Vollspiel oder \u00dcberruf |

Oberfarben gehen vor. Mit Stopper in der Gegnerfarbe und ohne Oberfarbe: 1SA mit 7\u201310, 2SA mit 11\u201312, 3SA ab 13.

@blatt 83.D82.T732.B653 | Links 1\u2665, Partner Kontra. 3 F: die billigste Farbe, **2\u2663**. Das verspricht nichts.
---
## Der \u00dcberruf
Hast du **beide Oberfarben zu viert** und 8\u201310 Punkte, wei\u00dft du nicht, welche Partner hat. Dann reizt du die Farbe des Gegners: \u201eSuch du aus.\u201c

@blatt KD74.AB62.83.952 | Links 1\u2666, Partner Kontra. 10 F, vier Pik und vier Herz: **2\u2666**. | f

Mit einem starken Blatt (ab 11) benutzt du den \u00dcberruf ebenfalls, um erst einmal Zeit zu gewinnen.
---
## Wenn du kontriert hast
Partner kann null Punkte haben. Reize deshalb nur weiter, wenn du **deutlich mehr** als ein Minimum hast:

- Partners Farbe heben: ab 17 FV.
- Eine eigene Farbe nennen: ab 19 FL mit F\u00fcnferfarbe.
- 1SA: 19\u201320 mit Stopper.

Passen darf der Partner des Kontrierenden nur mit einer langen, starken Farbe des Gegners. Dann wird aus dem Kontra ein Strafkontra.`,
        tasks: [{ bid: 'infoX' }],
        quiz: [
          { h: '83.D82.T732.B653', a: 'Gegner:1\u2665 Partner:X Gegner:Passe Du:?', q: 'Was reizt du?', r: '2\u2663', w: ['Passe', '1SA', '2\u2666'], y: 'Mit 0\u20137 die l\u00e4ngste Farbe so billig wie m\u00f6glich. Passen w\u00e4re ein Strafkontra.', o: 1 },
          { h: '93.K93.DT74.A965', a: 'Gegner:1\u2663 Partner:X Gegner:Passe Du:?', q: 'Was reizt du?', r: '1SA', w: ['1\u2666', '2\u2666', 'Passe'], y: '9 F, Treff mit dem Ass gestoppt, keine Vierer-Oberfarbe: 1SA.', o: 1 },
          { h: 'KD74.AB62.83.952', a: 'Gegner:1\u2666 Partner:X Gegner:Passe Du:?', q: 'Was reizt du?', r: '2\u2666', w: ['1\u2665', '1\u2660', '1SA'], y: 'Beide Oberfarben zu viert und 10 F: Der \u00dcberruf l\u00e4sst Partner die Oberfarbe w\u00e4hlen.' },
          { h: 'AD963.84.K72.K53', a: 'Gegner:1\u2666 Partner:X Gegner:Passe Du:?', q: 'Was reizt du?', r: '4\u2660', w: ['1\u2660', '2\u2660', '1SA'], y: '12 F und f\u00fcnf Pik gegen\u00fcber einem Kontra: direkt ins Vollspiel.' }
        ] },

      { id: 'r05', t: 'Unterfarbtransfer nach 1SA',
        merk: 'Mit einer langen Unterfarbe und schwachem Blatt spielt 3 in Unterfarbe besser als 1SA.',
        club: 'Der Club spielt keine Unterfarbtransfers. Im Club zeigen 3\u2663 und 3\u2666 auf 1SA eine Sechserfarbe ab 13 FL. Diese Lektion ist nur zum Kennenlernen.',
        th: `## Wozu?
Partner er\u00f6ffnet 1SA. Du hast sechs oder sieben Karten in einer Unterfarbe und kaum Punkte. In SA ist dein Blatt wertlos, weil Partner nie zu deiner langen Farbe kommt. Mit der Unterfarbe als Trumpf macht es mehrere Stiche.

@blatt 73.84.92.DB97642 | 3 F und sieben Treff. In 3\u2663 sind das vier oder f\u00fcnf Stiche, in 1SA keiner.
---
## Die beiden Transfers
| Dein Gebot | Zeigt | Partner bietet |
|---|---|---|
| 2\u2660 | Treff | 3\u2663 |
| 3\u2663 | Karo | 3\u2666 |

Wie beim Oberfarbtransfer muss Partner ausf\u00fchren. Mit einem schwachen Blatt passt du danach.

Nach 2\u2660 darf der Er\u00f6ffner stattdessen **2SA** bieten, wenn er Maximum und eine hohe Treff-Figur zu dritt hat. Das hilft dir bei der Entscheidung f\u00fcr 3SA.
---
## Mit starkem Blatt
Auch mit einer starken Hand ohne Vierer-Oberfarbe beginnst du mit dem Transfer. Danach beschreibst du weiter:

- Eine neue Farbe zeigt dort ein **Single**. So kann Partner zwischen 3SA und der Unterfarbe w\u00e4hlen.
- **4\u2663 oder 4\u2666** in deiner Farbe fragt nach Schl\u00fcsselkarten f\u00fcr einen Schlemm.`,
        quiz: [
          { h: '73.84.92.DB97642', a: 'Partner:1SA Du:?', q: 'Was reizt du nach der DBV-Lektion?', r: '2\u2660', w: ['Passe', '3\u2663', '2\u2663'], y: '2\u2660 ist der Transfer auf Treff. Partner bietet 3\u2663, und du passt.' },
          { h: '85.9.KB98743.T62', a: 'Partner:1SA Du:?', q: 'Was reizt du nach der DBV-Lektion?', r: '3\u2663', w: ['3\u2666', '2\u2660', 'Passe'], y: '3\u2663 ist der Transfer auf Karo. Partner bietet 3\u2666, und du passt.' },
          { h: 'AD6.KB94.KD8.853', a: 'Du:1SA Partner:3\u2663 Du:?', q: 'Ihr spielt Unterfarbtransfer. Partner reizt 3\u2663. Was tust du?', r: '3\u2666', w: ['Passe', '3SA', '4\u2663'], y: '3\u2663 zeigt Karo. Du f\u00fchrst den Transfer aus.' },
          { q: 'Warum beginnt auch die schwache Hand mit dem Transfer?', r: 'Die Unterfarbe als Trumpf macht aus der langen Farbe Stiche', w: ['Um den Gegner zu t\u00e4uschen', 'Weil 1SA immer f\u00e4llt', 'Um Punkte zu zeigen'], y: 'Ohne Eingang ist die lange Farbe in SA nichts wert. Als Trumpffarbe gewinnt sie mehrere Stiche.' }
        ] },

      { id: 'r06', t: 'Unterfarbtransfer nach 2SA',
        merk: 'Nach 2SA lohnt die Unterfarbe nur mit Schlemminteresse. Sonst spielst du 3SA.',
        club: 'Der Club spielt keine Unterfarbtransfers. Diese Lektion ist nur zum Kennenlernen.',
        th: `## Nach 2SA ist alles anders
Partner er\u00f6ffnet 2SA mit 20\u201321. Schon mit 5 Punkten reicht es f\u00fcr 3SA. Ein Teilkontrakt in Unterfarbe kommt nicht mehr in Frage.

Hast du eine lange Unterfarbe, gibt es deshalb nur zwei sinnvolle Ziele: **3SA** oder ein **Schlemm**.

@blatt 84.95.873.KB8642 | 4 F und sechs Treff: einfach **3SA**. Die Treff bringen dort Stiche.
---
## Die Transfers
| Dein Gebot | Zeigt |
|---|---|
| 3\u2660 | Treff, mit Schlemminteresse |
| 4\u2663 | Karo, mit Schlemminteresse |

@blatt 84.K5.D73.KDT862 | 10 F und sechs gute Treff gegen\u00fcber 20\u201321: Das kann f\u00fcr 6\u2663 reichen. Du reizt **3\u2660**. | f
---
## Die Antwort des Er\u00f6ffners
- **Transfer ausf\u00fchren** (4\u2663 nach 3\u2660): \u201eMeine Karten passen, der Schlemm ist m\u00f6glich.\u201c
- **Das n\u00e4chste SA-Gebot** (3SA nach 3\u2660): \u201eMeine Karten passen schlecht.\u201c Das ist die Bremse.

@blatt AKD.ADBT.KB53.98 | Partner zeigt mit 3\u2660 lange Treff. Mit nur zwei kleinen Treff bremst du: **3SA**. | f

Danach fragt 4\u2663 oder 4\u2666 nach Schl\u00fcsselkarten, nicht 4SA.`,
        quiz: [
          { h: 'AKD4.AK3.DT9.D84', a: 'Du:2SA Partner:3\u2660 Du:?', q: 'Partner zeigt lange Treff mit Schlemminteresse. Was tust du?', r: '4\u2663', w: ['3SA', 'Passe', '4SA'], y: 'Mit Dame zu dritt in Treff und vielen Assen und K\u00f6nigen passen deine Karten: Du f\u00fchrst den Transfer aus.', o: 1 },
          { h: 'AKD.ADBT.KB53.98', a: 'Du:2SA Partner:3\u2660 Du:?', q: 'Partner zeigt lange Treff mit Schlemminteresse. Was tust du?', r: '3SA', w: ['4\u2663', '6\u2663', 'Passe'], y: 'Zwei kleine Treff und kein Treff-Ass: Deine Karten passen schlecht. 3SA bremst.', o: 1 },
          { h: '84.95.873.KB8642', a: 'Partner:2SA Du:?', q: 'Was reizt du?', r: '3SA', w: ['3\u2660', 'Passe', '3\u2663'], y: 'Kein Schlemminteresse. Die langen Treff bringen in 3SA Stiche.' },
          { h: '84.K5.D73.KDT862', a: 'Partner:2SA Du:?', q: 'Ihr spielt Unterfarbtransfer. Was reizt du?', r: '3\u2660', w: ['3SA', '4\u2663', '3\u2663'], y: '10 F gegen\u00fcber 20\u201321 und eine gute Sechserfarbe: Schlemminteresse. 3\u2660 zeigt Treff.' }
        ] },

      { id: 'r07', t: 'Puppet Stayman',
        merk: '3\u2663 nach 2SA fragt nach Vierer- und F\u00fcnfer-Oberfarben. 3\u2665 und 3\u2660 zeigen f\u00fcnf Karten.',
        club: 'Der Club spielt kein Puppet Stayman. Im Club ist 3\u2663 nach 2SA normales Stayman. Diese Lektion ist nur zum Kennenlernen.',
        th: `## Warum eine neue Frage?
Viele Paare er\u00f6ffnen 2SA auch mit einer **F\u00fcnfer-Oberfarbe**. Normales Stayman findet aber nur Viererfarben. Den 5-3-Fit w\u00fcrde man verpassen. Puppet Stayman findet beides.

@blatt AD3.AK872.K8.A83 | 20 F, ausgeglichen, mit f\u00fcnf Herz: Er\u00f6ffnung 2SA. | f
---
## Die Frage und die Antworten
@gebote Partner:2SA Du:3\u2663 | 3\u2663 fragt: \u201eHast du eine Oberfarbe mit vier oder f\u00fcnf Karten?\u201c

| Antwort | Bedeutung |
|---|---|
| 3\u2666 | mindestens eine Vierer-Oberfarbe |
| 3\u2665 | f\u00fcnf Herz |
| 3\u2660 | f\u00fcnf Pik |
| 3SA | keine Oberfarbe |
---
## Nach 3\u2666: die andere Oberfarbe nennen
Jetzt kommt der Trick. Du nennst die Oberfarbe, die du **nicht** hast. So wird die starke Hand Alleinspieler, wenn ihr einen Fit habt.

| Dein Gebot | Bedeutung |
|---|---|
| 3\u2665 | ich habe vier Pik |
| 3\u2660 | ich habe vier Herz |
| 4\u2666 | ich habe beide Oberfarben zu viert |
| 3SA | ich habe keine, ich habe nach F\u00fcnferfarben gefragt |

@blatt K85.D942.73.8652 | Du hast vier Herz. Nach 2SA \u2013 3\u2663 \u2013 3\u2666 bietest du **3\u2660**. Hat Partner vier Herz, bietet er 4\u2665 und spielt selbst. | f`,
        quiz: [
          { h: 'AKB.DBT7.AB6.KB7', a: 'Du:2SA Partner:3\u2663 Du:?', q: 'Ihr spielt Puppet Stayman. Was antwortest du?', r: '3\u2666', w: ['3\u2665', '3SA', '3\u2660'], y: 'Du hast eine Vierer-Oberfarbe, aber keine F\u00fcnferfarbe: 3\u2666.', o: 1 },
          { h: 'AD3.AK872.K8.A83', a: 'Du:2SA Partner:3\u2663 Du:?', q: 'Ihr spielt Puppet Stayman. Was antwortest du?', r: '3\u2665', w: ['3\u2666', '3SA', '4\u2665'], y: 'F\u00fcnf Herz zeigst du direkt mit 3\u2665.', o: 1 },
          { h: 'K85.D942.73.8652', a: 'Partner:2SA Du:3\u2663 Partner:3\u2666 Du:?', q: 'Partner hat mindestens eine Vierer-Oberfarbe. Was reizt du?', r: '3\u2660', w: ['3\u2665', '3SA', '4\u2665'], y: 'Du nennst die Oberfarbe, die du nicht hast. 3\u2660 zeigt vier Herz.' },
          { h: 'AKB.DBT7.AB6.KB7', a: 'Du:2SA Partner:3\u2663 Du:3\u2666 Partner:3\u2660 Du:?', q: 'Partner zeigt mit 3\u2660 vier Herz. Was reizt du?', r: '4\u2665', w: ['3SA', '4\u2660', 'Passe'], y: 'Ihr habt den 4-4-Fit in Herz gefunden, und du als starke Hand spielst.', o: 1 }
        ] },

      { id: 'r08', t: 'Schlemmreizung in Unterfarbe',
        merk: 'Ist eine Unterfarbe Trumpf, fragt 4\u2663 oder 4\u2666 nach den Schl\u00fcsselkarten, nicht 4SA.',
        club: 'Im Club gilt die Staffel 0314: Die erste Stufe zeigt 0 oder 3, die zweite 1 oder 4. Die DBV-Lektion dreht diese beiden Stufen um. Die Reizaufgaben folgen dem Club.',
        th: `## Warum 4SA zu hoch ist
Vor einem Schlemm fragt man nach den **Schl\u00fcsselkarten**. Das sind die vier Asse und der Trumpfk\u00f6nig, zusammen f\u00fcnf.

Ist Herz oder Pik Trumpf, fragt 4SA. Ist aber **Treff** Trumpf, kann die Antwort auf 4SA schon \u00fcber 5\u2663 liegen. Fehlen dann zwei Asse, seid ihr zu hoch.
---
## Die Frage in der Trumpffarbe
Steht eine Unterfarbe als Trumpf fest, fragt deshalb **4 in dieser Farbe**: 4\u2663 bei Treff, 4\u2666 bei Karo.

Geantwortet wird in Stufen. Die DBV-Lektion zeigt diese Staffel:

| Stufe \u00fcber der Frage | Schl\u00fcsselkarten |
|---|---|
| erste | 1 oder 4 |
| zweite | 0 oder 3 |
| dritte | 2, ohne Trumpfdame |
| vierte | 2, mit Trumpfdame |

@gebote Du:4\u2663 Partner:4\u2665 | Treff ist Trumpf. 4\u2665 ist die zweite Stufe: 0 oder 3 Schl\u00fcsselkarten.
---
## Danach
- Der Frager entscheidet. 5 oder 6 in der Trumpffarbe sind Schlussgebote.
- Fehlt eine Schl\u00fcsselkarte, reicht es oft noch f\u00fcr den Kleinschlemm. Fehlen zwei, bleibt ihr auf der F\u00fcnferstufe.
- Nicht jedes 4\u2663 ist die Frage. Solange kein Fit feststeht, ist es eine nat\u00fcrliche Reizung.`,
        tasks: [{ bid: 'kc' }],
        quiz: [
          { q: 'Wie viele Schl\u00fcsselkarten gibt es?', r: 'F\u00fcnf', w: ['Vier', 'Sechs', 'Acht'], y: 'Die vier Asse und der K\u00f6nig der Trumpffarbe.' },
          { q: 'Treff ist Trumpf, Partner fragt mit 4\u2663. Du hast ein Ass. Was antwortest du nach der Staffel der DBV-Lektion?', r: '4\u2666', w: ['4\u2665', '4\u2660', '4SA'], y: 'Die erste Stufe \u00fcber der Frage zeigt in dieser Staffel 1 oder 4 Schl\u00fcsselkarten.' },
          { q: 'Treff ist Trumpf, Partner fragt mit 4\u2663. Du hast zwei Asse und die Treff-Dame. Was antwortest du nach der Staffel der DBV-Lektion?', r: '4SA', w: ['4\u2666', '4\u2665', '4\u2660'], y: 'Die vierte Stufe zeigt 2 Schl\u00fcsselkarten mit Trumpfdame.' },
          { q: 'Warum fragt man mit Treff als Trumpf nicht mit 4SA?', r: 'Die Antwort kann schon \u00fcber 5\u2663 liegen', w: ['4SA ist dann nat\u00fcrlich', 'Es gibt weniger Schl\u00fcsselkarten', 'Das ist verboten'], y: 'Antwortet Partner auf 4SA zum Beispiel 5\u2666 und es fehlen zwei Asse, k\u00f6nnt ihr nicht mehr in 5\u2663 anhalten.' }
        ] },

      { id: 'r09', t: 'Inverted Minor',
        merk: 'Umgekehrt: Die einfache Hebung der Unterfarbe ist stark, die Sprunghebung schwach.',
        club: 'Der Club spielt kein Inverted Minor. Im Club ist 1\u2663 \u2013 2\u2663 und 1\u2666 \u2013 2\u2666 nat\u00fcrlich und schwach (6\u201310 FV). Diese Lektion ist nur zum Kennenlernen.',
        th: `## Normal und umgekehrt
Normalerweise zeigt die einfache Hebung ein schwaches Blatt. Bei einer Unterfarbe ist das unpraktisch: Mit einem starken Blatt und Unterfarb-Fit braucht man Platz, um zu kl\u00e4ren, ob 3SA geht.

**Inverted Minor** dreht die Bedeutungen um (inverted hei\u00dft umgekehrt):

| Gebot | Bedeutung |
|---|---|
| 1\u2663 \u2013 2\u2663, 1\u2666 \u2013 2\u2666 | ab 10 F, f\u00fcnf Karten, forcierend |
| 1\u2663 \u2013 3\u2663, 1\u2666 \u2013 3\u2666 | 6\u20139 F, f\u00fcnf Karten, sperrend |

Beide Gebote verneinen eine Vierer-Oberfarbe. Die zeigst du immer zuerst.
---
## Stark und niedrig
@blatt 96.87.K873.AKT85 | Partner er\u00f6ffnet 1\u2663. 10 F, f\u00fcnf gute Treff, keine Oberfarbe: **2\u2663**. Partner muss weiterreizen. | f

Danach zeigt ihr euch gegenseitig eure **Stopper**: Farben, in denen ihr eine hohe Karte habt. Sind alle Farben gestoppt, spielt ihr 3SA.
---
## Schwach und hoch
@blatt 84.73.D95.KB8642 | Partner er\u00f6ffnet 1\u2663. 6 F und sechs Treff: **3\u2663**. Das nimmt den Gegnern zwei Reizstufen. | f

Weil die Gebote etwas anderes bedeuten, als man erwartet, m\u00fcssen sie mit einem **Alert** angezeigt werden.`,
        quiz: [
          { h: '96.87.K873.AKT85', a: 'Partner:1\u2663 Du:?', q: 'Ihr spielt Inverted Minor. Was antwortest du?', r: '2\u2663', w: ['3\u2663', '1\u2666', '1SA'], y: '10 F und f\u00fcnf Treff ohne Vierer-Oberfarbe: die starke, einfache Hebung.', o: 1 },
          { h: 'KB.T843.A8742.T4', a: 'Partner:1\u2666 Du:?', q: 'Ihr spielt Inverted Minor. Was antwortest du?', r: '1\u2665', w: ['2\u2666', '3\u2666', '1SA'], y: 'Die Vierer-Oberfarbe geht immer vor der Hebung der Unterfarbe.', o: 1 },
          { h: '84.73.D95.KB8642', a: 'Partner:1\u2663 Du:?', q: 'Ihr spielt Inverted Minor. Was antwortest du?', r: '3\u2663', w: ['2\u2663', 'Passe', '1SA'], y: '6 F und sechs Treff: die schwache Sprunghebung.' },
          { q: 'Was verneint eine Hebung der Unterfarbe bei Inverted Minor?', r: 'Eine Vierer-Oberfarbe', w: ['Ein Ass', 'Eine F\u00fcnfer-Unterfarbe', 'Er\u00f6ffnungsst\u00e4rke'], y: 'Mit einer Vierer-Oberfarbe h\u00e4ttest du zuerst diese genannt.' }
        ] },

      { id: 'r10', t: 'Stopper fragen und zeigen',
        merk: 'Wer SA bietet, hat die Gegnerfarbe gestoppt. Wer die Gegnerfarbe bietet, fragt nach dem Stopper.',
        th: `## Was 3SA braucht
F\u00fcr 3SA reichen die Punkte allein nicht. Ihr braucht in **jeder Farbe einen Stopper**: eine Karte, die verhindert, dass die Gegner dort f\u00fcnf Stiche abziehen.

@karten \u2665A \u26655 | Stopper | Das Ass h\u00e4lt die Farbe sicher auf.

@karten \u2665D \u26657 | Halbstopper | Die Dame zu zweit reicht allein nicht. Zusammen mit Partners Bube zu dritt h\u00e4lt sie.
---
## Zeigen
- Habt ihr einen **Unterfarb-Fit** gefunden, zeigt jede neue Farbe: \u201eHier habe ich einen Stopper.\u201c Bleibt eine Farbe offen, wei\u00df Partner, wo das Loch ist.
- Hat der **Gegner** eine Farbe gereizt, zeigt jedes SA-Gebot einen Stopper in seiner Farbe.
---
## Fragen
Hast du selbst keinen Stopper, bist aber stark genug f\u00fcr 3SA, **reizt du die Farbe des Gegners**. Das fragt: \u201ePartner, hast du dort einen Stopper?\u201c

@gebote Du:1\u2663 Gegner:1\u2660 Partner:2\u2665 Du:3\u2663 Partner:3\u2660 | Partner reizt die Gegnerfarbe: die Frage nach dem Pik-Stopper.

@blatt A82.D.6542.ADT87 | Du hast das Pik-Ass. Du antwortest **3SA**. | f

Ohne Stopper bietest du kein SA, sondern deine Farbe.

Auch die **vierte Farbe** fragt meist nach einem Stopper. Das kennst du aus der Lektion \u201eVierte Farbe forcing\u201c.`,
        quiz: [
          { h: 'A82.D.6542.ADT87', a: 'Du:1\u2663 Gegner:1\u2660 Partner:2\u2665 Du:3\u2663 Partner:3\u2660 Du:?', q: 'Partner reizt die Farbe des Gegners. Was antwortest du?', r: '3SA', w: ['4\u2663', '4\u2665', 'Passe'], y: 'Partner fragt nach einem Pik-Stopper. Du hast das Ass.', o: 1 },
          { h: 'D5.D2.T.AKBT8754', a: 'Gegner:1\u2660 Du:2\u2663 Partner:2\u2660 Du:?', q: 'Partner reizt die Farbe des Gegners. Was antwortest du?', r: '3\u2663', w: ['2SA', '3SA', 'Passe'], y: 'Die Dame zu zweit ist kein sicherer Stopper. Du verneinst mit deiner Farbe.', o: 1 },
          { q: 'Welche Haltung ist nur ein Halbstopper?', r: 'D 7', w: ['A 5', 'K D 4', 'A B 2'], y: 'Die Dame zu zweit h\u00e4lt die Farbe nur, wenn Partner etwas dazu hat, zum Beispiel den Buben zu dritt.' },
          { q: 'Der Gegner hat 1\u2665 gereizt. Partner bietet 1SA. Was verspricht er?', r: 'Einen Stopper in Herz', w: ['Vier Herz', 'Keine Herz-Karten', 'Eine lange Unterfarbe'], y: 'Nach einer Gegenreizung zeigt jedes SA-Gebot einen Stopper in der Gegnerfarbe.' }
        ] },

      { id: 'r11', t: 'Weak Two',
        merk: 'Sechserfarbe, wenig Punkte, hoch er\u00f6ffnen. Partner hebt nach der Zahl seiner Tr\u00fcmpfe.',
        club: 'Im Club zeigt Weak Two 6\u201310 F. Die Frage 2SA stellt man im Club ab 15/16 F; wie darauf geantwortet wird, ist im Club noch offen. Die Reizaufgaben folgen dem Club.',
        th: `## Die schwache Zweier-Er\u00f6ffnung
Mit **2\u2665 oder 2\u2660** er\u00f6ffnest du ein Blatt, das f\u00fcr die Einerstufe zu schwach ist, aber eine gute Sechserfarbe hat.

- 5\u201310 F
- sechs Karten mit zwei der drei h\u00f6chsten Figuren oder drei Figuren insgesamt
- keine Viererfarbe in der anderen Oberfarbe

@blatt KBT987.T7.K3.B97 | 8 F und sechs ordentliche Pik: Er\u00f6ffnung **2\u2660**. | f

Das Gebot beschreibt dein Blatt genau und nimmt den Gegnern die ganze Einerstufe.
---
## Partner antwortet
Die meisten Antworten sollen die Sperre **verl\u00e4ngern**, nicht ein Vollspiel suchen:

| Antwort | Blatt |
|---|---|
| Passe | h\u00f6chstens zwei Tr\u00fcmpfe, keine Vollspielchance |
| Hebung auf 3 | drei Tr\u00fcmpfe |
| Hebung auf 4 | vier Tr\u00fcmpfe, oder genug f\u00fcr das Vollspiel |
| neue Farbe | stark, ab 16, forcierend |

@blatt ABT7.5.K643.KT32 | Partner er\u00f6ffnet 2\u2665. 11 F, aber nur ein Herz: **Passe**. | f
---
## Die Frage 2SA
Mit einem starken Blatt (in der DBV-Lektion ab 15 FV) fragt 2SA: \u201eWie gut ist deine Er\u00f6ffnung?\u201c

| Antwort | Bedeutung |
|---|---|
| 3 in der eigenen Farbe | Minimum |
| 3 in neuer Farbe | kein Minimum, dort Ass oder K\u00f6nig |
| 3SA | kein Minimum, sehr solide Farbe |`,
        tasks: [{ bid: 'weak' }],
        quiz: [
          { h: 'KBT987.T7.K3.B97', q: 'Du bist Teiler. Was er\u00f6ffnest du?', r: '2\u2660', w: ['1\u2660', 'Passe', '3\u2660'], y: '8 F und eine gute Sechserfarbe in Pik: genau ein Weak Two.', o: 1 },
          { h: 'ABT7.5.K643.KT32', a: 'Partner:2\u2665 Du:?', q: 'Was antwortest du?', r: 'Passe', w: ['2\u2660', '2SA', '3\u2665'], y: 'Nur ein Herz und zu wenig f\u00fcr ein Vollspiel gegen\u00fcber 5\u201310 F.', o: 1 },
          { h: 'K73.A842.95.D762', a: 'Partner:2\u2660 Du:?', q: 'Was antwortest du?', r: '3\u2660', w: ['Passe', '2SA', '4\u2660'], y: 'Drei Tr\u00fcmpfe: Du verl\u00e4ngerst die Sperre um eine Stufe.' },
          { h: 'D6.KDT843.T52.94', a: 'Du:2\u2665 Partner:2SA Du:?', q: 'Partner fragt mit 2SA. Was antwortest du nach der DBV-Lektion?', r: '3\u2665', w: ['3\u2660', '3SA', 'Passe'], y: 'Mit 7 F hast du ein Minimum. Das zeigst du mit der eigenen Farbe.' }
        ] },

      { id: 'r12', t: 'H\u00f6here Sperransagen',
        merk: 'Je l\u00e4nger die Farbe, desto h\u00f6her die Sperre. Auf die Gefahrenlage achten.',
        club: 'Die Er\u00f6ffnung 3SA mit einer stehenden Siebener-Unterfarbe ist in den Club-Absprachen nicht hinterlegt.',
        th: `## Hoch er\u00f6ffnen, um zu st\u00f6ren
Jede Er\u00f6ffnung ab der Dreierstufe ist eine **Sperre**. Dein Blatt macht viele Stiche, wenn deine Farbe Trumpf ist, und fast keine im Gegenspiel.

| Er\u00f6ffnung | Blatt |
|---|---|
| 3 in Farbe | 5\u201310 F, gute Siebenerfarbe |
| 4\u2663, 4\u2666 | 4\u20138 F, gute Achterfarbe |
| 4\u2665, 4\u2660 | 5\u201310 F, gute Achterfarbe |
| 5\u2663, 5\u2666 | 5\u201310 F, mindestens Achterfarbe |

Au\u00dferhalb der Farbe hast du h\u00f6chstens einen Stich f\u00fcr das Gegenspiel. Mit einer Vierer-Oberfarbe daneben sperrst du nicht.

@blatt 7.KDB9853.T4.962 | Sieben gute Herz, 6 F: Er\u00f6ffnung **3\u2665**. | f
---
## Die Gefahrenlage
F\u00e4llst du, kostet das in Gefahr deutlich mehr. Bist du in Gefahr und die Gegner nicht, sperrst du nur mit sehr guter Farbe. Sind die Gegner in Gefahr und du nicht, darfst du mehr riskieren.
---
## 3SA als Sperre
In der DBV-Lektion zeigt die Er\u00f6ffnung 3SA eine **stehende Siebener-Unterfarbe** (Ass, K\u00f6nig, Dame an der Spitze) ohne Ass oder K\u00f6nig daneben.

@blatt 84.95.AKDB762.T3 | Sieben Karo von oben, sonst nichts: Er\u00f6ffnung **3SA**.
---
## Partner antwortet
- Meist **Passe**. Die Sperre hat ihre Arbeit getan.
- **Heben** mit Fit, um die Sperre zu verl\u00e4ngern.
- **3SA** nur mit Anschluss an Partners Farbe und Stoppern in den anderen.
- Eine **neue Farbe** ist forcierend.

@blatt DB4.A974.K7.A984 | Partner er\u00f6ffnet 3\u2666. Mit K\u00f6nig zu zweit laufen seine Karo, die anderen Farben sind gestoppt: **3SA**. | f`,
        tasks: [{ bid: 'sperr' }],
        quiz: [
          { h: 'AB5.AT87.T972.94', a: 'Partner:3\u2660 Du:?', q: 'Was antwortest du?', r: 'Passe', w: ['4\u2660', '3SA', '4\u2665'], y: '9 F reichen gegen\u00fcber einer Sperre nicht f\u00fcr das Vollspiel.', o: 1 },
          { h: 'DB4.A974.K7.A984', a: 'Partner:3\u2666 Du:?', q: 'Was antwortest du?', r: '3SA', w: ['Passe', '4\u2666', '5\u2666'], y: 'Dein K\u00f6nig f\u00fcllt Partners Karo-Farbe auf, und du stoppst alle anderen Farben. Neun Stiche sind leichter als elf.', o: 1 },
          { h: '7.KDB9853.T4.962', q: 'Du bist Teiler, keiner in Gefahr. Was er\u00f6ffnest du?', r: '3\u2665', w: ['1\u2665', '2\u2665', '4\u2665'], y: 'Eine gute Siebenerfarbe und 6 F: die Sperre auf der Dreierstufe.' },
          { q: 'Du bist in Gefahr, die Gegner nicht. Wie sperrst du?', r: 'Vorsichtiger, nur mit sehr guter Farbe', w: ['Mutiger als sonst', 'Gar nicht', 'Immer eine Stufe h\u00f6her'], y: 'In Gefahr kostet jeder Faller mehr. Die Gegner verlieren dagegen wenig, wenn sie ihr Vollspiel nicht bekommen.' }
        ] }
    ]
  });
})(window);
