/* DBV-Pfad 1: Basiskurs Reizung (12 Lektionen). Eigene Zusammenfassung nach dem Unterrichtsmaterial des DBV. */
(function (G) {
  'use strict';
  G.DBV.add({
    id: 'dbv-basis', kurs: 'basis', icon: '\u2665', t: 'Basiskurs Reizung',
    d: 'Zw\u00f6lf Lektionen f\u00fcr Einsteiger: Blattbewertung, Er\u00f6ffnungen, Antworten, Gegenreizung und das zweite Gebot des Er\u00f6ffners.',
    L: [
      { id: 'b01', t: 'Grundlagen der Reizung',
        merk: 'Erst Punkte z\u00e4hlen, dann Farbe und H\u00f6he suchen. Ab etwa 25 gemeinsamen Punkten lohnt das Vollspiel.',
        club: 'Der Lernpfad dieser Seite z\u00e4hlt K\u00fcrzen mit Fit etwas h\u00f6her (Single 3, Chicane 5). Beide Z\u00e4hlweisen f\u00fchren fast immer zum selben Gebot.',
        th: `## Zwei Fragen an jede Reizung
Beim Reizen kl\u00e4rt ihr als Paar zwei Dinge: **Welche Farbe** soll Trumpf sein (oder keine, dann hei\u00dft es SA)? Und **wie hoch** k\u00f6nnt ihr gehen?

Hoch zu reizen lohnt sich, weil es f\u00fcr das **Vollspiel** eine Pr\u00e4mie gibt:

| Vollspiel | Stiche | Punkte zusammen |
|---|---|---|
| 3SA | 9 | etwa 25 |
| 4\u2665 oder 4\u2660 | 10 | etwa 25 |
| 5\u2663 oder 5\u2666 | 11 | etwa 28 |

F\u00fcr den Kleinschlemm (12 Stiche) braucht ihr etwa 33 Punkte.
---
## Figurenpunkte: F
Nur vier Karten bringen Punkte.

@karten \u2660A \u2660K \u2660D \u2660B | 4 Punkte, 3 Punkte, 2 Punkte, 1 Punkt | Figurenpunkte, abgek\u00fcrzt **F**. Im ganzen Spiel gibt es 40.

@blatt KD763.A6.T432.K3 | K\u00f6nig 3 + Dame 2, Ass 4, K\u00f6nig 3. | f
---
## L\u00e4ngenpunkte: FL
Lange Farben machen zus\u00e4tzliche Stiche. Deshalb z\u00e4hlt die **f\u00fcnfte Karte** einer brauchbaren Farbe einen Punkt extra, die sechste noch einen.

Figurenpunkte plus L\u00e4ngenpunkte hei\u00dfen **FL**. Mit FL er\u00f6ffnest und antwortest du, solange kein Fit feststeht.

@blatt KD763.A6.T432.K3 | 12 F plus 1 f\u00fcr die f\u00fcnfte Pik-Karte: **13 FL**. | fl
---
## Verteilungspunkte: FV
Steht fest, dass ihr zusammen mindestens acht Tr\u00fcmpfe habt (ein **Fit**), werden kurze Nebenfarben wertvoll: Dort kannst du stechen.

@formel 3 2 1 | Chicane (keine Karte), Single (eine Karte), Double (zwei Karten) | Diese Punkte kommen erst dazu, wenn der Fit feststeht. Zusammen mit den Figurenpunkten hei\u00dfen sie **FV**.

F\u00fcr den neunten gemeinsamen Trumpf gibt es zwei Punkte dazu, f\u00fcr jeden weiteren einen.
---
## Er\u00f6ffnen auf der Einerstufe
Ab 12 F wird er\u00f6ffnet.

| Er\u00f6ffnung | Bedeutung |
|---|---|
| 1\u2665, 1\u2660 | 12\u201322 FL, mindestens f\u00fcnf Karten |
| 1\u2663, 1\u2666 | 12\u201322 FL, mindestens drei Karten |
| 1SA | 15\u201317, ausgeglichen |

**Ausgeglichen** hei\u00dft: keine Farbe k\u00fcrzer als zwei Karten und h\u00f6chstens ein Double (4-3-3-3, 4-4-3-2 oder 5-3-3-2).`,
        tasks: ['hcp', 'fl', 'fit'],
        quiz: [
          { h: 'AD976.AT3.B5.A42', q: 'Du bist Teiler. Was er\u00f6ffnest du?', r: '1\u2660', w: ['1SA', '1\u2663', 'Passe'], y: '15 F und f\u00fcnf Pik. Die F\u00fcnfer-Oberfarbe geht vor: 1\u2660. Die Er\u00f6ffnung 1SA verspricht keine F\u00fcnfer-Oberfarbe.', o: 1 },
          { h: 'KD763.A6.T432.K3', q: 'Wie viele FL (Figuren- und L\u00e4ngenpunkte) hat dieses Blatt?', r: '13', w: ['12', '14', '11'], y: '12 Figurenpunkte plus 1 L\u00e4ngenpunkt f\u00fcr die f\u00fcnfte Pik-Karte.' },
          { q: 'Ihr habt einen Herz-Fit. Wie viele Verteilungspunkte z\u00e4hlt ein Single in einer Nebenfarbe?', r: '2', w: ['1', '3', '0'], y: 'Chicane 3, Single 2, Double 1. Diese Punkte z\u00e4hlen erst, wenn der Fit feststeht.' },
          { q: 'Ihr habt zusammen 26 Punkte und acht Pik. Welchen Kontrakt strebt ihr an?', r: '4\u2660', w: ['2\u2660', '5\u2660', '6\u2660'], y: 'Mit etwa 25 gemeinsamen Punkten und Oberfarb-Fit spielt man das Vollspiel in der Oberfarbe: 4\u2660 verlangt zehn Stiche.' }
        ] },

      { id: 'b02', t: 'Die Er\u00f6ffnungen',
        merk: 'L\u00e4ngste Farbe zuerst, bei gleicher L\u00e4nge die h\u00f6here. 1SA nur ausgeglichen mit 15 bis 17.',
        club: 'Im Club gilt Benjamin: 2\u2663 zeigt etwa acht bis neun Spielstiche oder 22\u201323 ausgeglichen, 2\u2666 ist partieforcierend. Weak Two spielt der Club mit 6\u201310 F. Die Reizaufgaben folgen dem Club.',
        th: `## Die Einerstufe
Fast alle Bl\u00e4tter ab 12 Punkten beginnen auf der Einerstufe.

- **1\u2665 oder 1\u2660:** mindestens f\u00fcnf Karten. Mit zwei F\u00fcnferfarben die h\u00f6here zuerst.
- **1SA:** 15 bis 17, ausgeglichen.
- **1\u2663 oder 1\u2666:** alles andere. Du nennst die l\u00e4ngere Unterfarbe. Bei 3-3 er\u00f6ffnest du 1\u2663, bei 4-4 er\u00f6ffnest du 1\u2666.

@blatt KB6.AD6.AD7.DB42 | 19 F, ausgeglichen. Zu stark f\u00fcr 1SA, zu schwach f\u00fcr 2SA: Du er\u00f6ffnest **1\u2663** und springst sp\u00e4ter in SA. | f
---
## Die starken Er\u00f6ffnungen
| Er\u00f6ffnung | Bedeutung nach DBV |
|---|---|
| 2SA | 20\u201321, ausgeglichen |
| 2\u2663 | 20\u201323 FL, fast forcierend |
| 2\u2666 | ab 24 FL, forcierend bis zum Vollspiel |

**Forcierend** hei\u00dft: Partner darf nicht passen.

@blatt AKD.AT65.KDB2.D3 | 21 F, ausgeglichen: Er\u00f6ffnung **2SA**. | f
---
## Die Sperren
Mit wenig Punkten und einer langen, guten Farbe er\u00f6ffnest du hoch. Das nimmt den Gegnern den Platz zum Reizen.

| Er\u00f6ffnung | Blatt |
|---|---|
| 2\u2665, 2\u2660 | 5\u201310 F, gute Sechserfarbe |
| 3 in Farbe | 5\u201310 F, gute Siebenerfarbe |
| 4\u2665, 4\u2660 | 5\u201310 F, Achterfarbe |

@blatt 8.KDBT932.T7.D85 | Sieben gute Herz, nur 8 F: Er\u00f6ffnung **3\u2665**.

Achte auf die **Gefahrenlage**: In Gefahr kosten Faller mehr, also sperrst du vorsichtiger.`,
        tasks: [{ bid: 'eroeff' }, { bid: 'sperr' }],
        quiz: [
          { h: 'KB6.AD6.AD7.DB42', q: 'Was er\u00f6ffnest du?', r: '1\u2663', w: ['1SA', '2SA', '1\u2666'], y: '19 F ausgeglichen: zu stark f\u00fcr 1SA (15\u201317), zu schwach f\u00fcr 2SA (20\u201321). Also die l\u00e4ngere Unterfarbe, 1\u2663.', o: 1 },
          { h: 'AKD.AT65.KDB2.D3', q: 'Was er\u00f6ffnest du?', r: '2SA', w: ['1SA', '1\u2666', '2\u2663'], y: '21 F und ausgeglichen (4-4-3-2): genau die Er\u00f6ffnung 2SA.', o: 1 },
          { h: 'A5.AK5.KT74.T652', q: 'Was er\u00f6ffnest du?', r: '1\u2666', w: ['1\u2663', '1SA', 'Passe'], y: '14 F, keine F\u00fcnfer-Oberfarbe, zu schwach f\u00fcr 1SA. Bei 4-4 in den Unterfarben er\u00f6ffnet man 1\u2666.' },
          { h: '8.KDBT932.T7.D85', q: 'Du bist Teiler, keiner in Gefahr. Was er\u00f6ffnest du?', r: '3\u2665', w: ['1\u2665', '2\u2665', 'Passe'], y: 'Eine gute Siebenerfarbe und wenig Punkte: Sperre auf der Dreierstufe.' }
        ] },

      { id: 'b03', t: 'Antworten auf 1\u2665 und 1\u2660',
        merk: 'Mit Fit zuerst heben. Die H\u00f6he der Hebung zeigt die St\u00e4rke.',
        th: `## Erst der Fit
Partner er\u00f6ffnet 1\u2665 oder 1\u2660 und zeigt f\u00fcnf Karten. Hast du **drei oder mehr** in seiner Farbe, habt ihr einen Fit. Dann hebst du, und zwar umso h\u00f6her, je st\u00e4rker du bist.

| Dein Gebot | St\u00e4rke |
|---|---|
| 2 in Partners Farbe | 6\u201310 FV |
| 3 in Partners Farbe | 11\u201312 FV |
| 4 in Partners Farbe | 13\u201314 FV |

Mit noch mehr reizt du erst eine neue Farbe und hebst danach.

@blatt T942.AB5.K652.98 | Partner er\u00f6ffnet 1\u2665. 8 F plus 1 f\u00fcr das Double: 9 FV. Du hebst auf **2\u2665**, auch wenn du vier Pik hast. | f
---
## Ohne Fit: neue Farbe oder 1SA
- **1\u2660 \u00fcber 1\u2665:** ab 6 FL mit vier Pik. Partner muss weiterreizen.
- **1SA:** 6\u201310 FL ohne Fit. Das Gebot sagt nur: \u201eIch habe ein bisschen etwas.\u201c
- **Neue Farbe auf der Zweierstufe:** ab 11 FL. Das hei\u00dft **2 \u00fcber 1** und zwingt Partner zum Weiterreizen. 2\u2665 \u00fcber 1\u2660 verspricht f\u00fcnf Herz.

@gebote Partner:1\u2665 Du:1\u2660 | Vier Pik und ab 6 FL: Die Oberfarbe auf der Einerstufe geht vor 1SA.
---
## Ausgeglichen mit zwei Karten in Partners Farbe
| Dein Gebot | St\u00e4rke |
|---|---|
| 2SA | 11\u201312 FL |
| 3SA | 13\u201314 FL |

@blatt K2.A54.AD62.BT64 | Partner er\u00f6ffnet 1\u2660. 14 F, ausgeglichen, genau zwei Pik: **3SA**. | f`,
        tasks: [{ bid: 'antwort' }],
        quiz: [
          { h: 'T942.AB5.K652.98', a: 'Partner:1\u2665 Du:?', q: 'Was antwortest du?', r: '2\u2665', w: ['1\u2660', '1SA', '3\u2665'], y: '8 F plus 1 f\u00fcr das Double sind 9 FV, dazu drei Herz: einfache Hebung. Der Fit geht vor der Vierer-Pik.', o: 1 },
          { h: 'A97.DT97.B4.D654', a: 'Partner:1\u2665 Du:?', q: 'Was antwortest du?', r: '3\u2665', w: ['2\u2665', '4\u2665', '1SA'], y: '9 F, 1 f\u00fcr das Double und 2 f\u00fcr den neunten Trumpf: 12 FV. Das ist die einladende Hebung auf die Dreierstufe.', o: 1 },
          { h: '9872.A5.D652.AB4', a: 'Partner:1\u2660 Du:?', q: 'Was antwortest du?', r: '4\u2660', w: ['2\u2660', '3\u2660', '2\u2666'], y: '11 F, 1 f\u00fcr das Double und 2 f\u00fcr den neunten Trumpf: 14 FV. Das reicht f\u00fcr das Vollspiel.', o: 1 },
          { h: 'K2.A54.AD62.BT64', a: 'Partner:1\u2660 Du:?', q: 'Was antwortest du?', r: '3SA', w: ['2SA', '2\u2666', '2\u2660'], y: '14 F, ausgeglichen und genau zwei Pik: 3SA zeigt 13\u201314.', o: 1 }
        ] },

      { id: 'b04', t: 'Antworten auf 1\u2663 und 1\u2666',
        merk: 'Erst die Oberfarbe zeigen, dann SA, zuletzt die Unterfarbe heben.',
        th: `## Die Reihenfolge
Partners 1\u2663 oder 1\u2666 kann eine Dreierfarbe sein. Ein Vollspiel in der Unterfarbe braucht elf Stiche. Deshalb sucht ihr zuerst etwas Besseres.

1. **Oberfarbe zeigen:** ab 6 FL mit vier Karten. Partner muss weiterreizen.
2. **SA bieten:** ohne Vierer-Oberfarbe.
3. **Unterfarbe:** heben oder die andere Unterfarbe nennen.
---
## Welche Oberfarbe zuerst?
- Mit zwei Viererfarben die untere: **1\u2665**. So findet ihr jeden 4-4-Fit.
- Mit zwei F\u00fcnferfarben die h\u00f6here: **1\u2660**.
- Sonst die l\u00e4ngere.

@blatt T9542.ADB74.52.2 | Partner er\u00f6ffnet 1\u2666. F\u00fcnf Pik und f\u00fcnf Herz: zuerst **1\u2660**, die h\u00f6here.
---
## Ohne Oberfarbe
| Dein Gebot | St\u00e4rke |
|---|---|
| 1SA | 6\u201310 FL |
| 2SA | 11\u201312 FL |
| 3SA | 13\u201314 FL |

Mit f\u00fcnf Karten in Partners Unterfarbe und ohne Oberfarbe hebst du: 2\u2663 oder 2\u2666 mit 6\u201310 FV, auf die Dreierstufe mit 11\u201312 FV.

@blatt 93.K4.DB752.K863 | Partner er\u00f6ffnet 1\u2666. 9 F, keine Oberfarbe, f\u00fcnf Karo: **2\u2666**. | f`,
        tasks: [{ bid: 'antwort' }],
        quiz: [
          { h: 'T9542.ADB74.52.2', a: 'Partner:1\u2666 Du:?', q: 'Was antwortest du?', r: '1\u2660', w: ['1\u2665', '1SA', 'Passe'], y: 'Mit zwei F\u00fcnferfarben nennst du zuerst die h\u00f6here. Die Herz kommen im n\u00e4chsten Gebot.', o: 1 },
          { h: 'T942.AK543.8.D42', a: 'Partner:1\u2663 Du:?', q: 'Was antwortest du?', r: '1\u2665', w: ['1\u2660', '2\u2663', '1SA'], y: 'F\u00fcnf Herz und vier Pik: Die l\u00e4ngere Oberfarbe kommt zuerst.', o: 1 },
          { h: 'K84.D73.B62.KT53', a: 'Partner:1\u2666 Du:?', q: 'Was antwortest du?', r: '1SA', w: ['2\u2663', '2\u2666', 'Passe'], y: '9 F, keine Vierer-Oberfarbe, nur drei Karo: 1SA zeigt 6\u201310. F\u00fcr 2\u2663 br\u00e4uchtest du 11.' },
          { h: '93.K4.DB752.K863', a: 'Partner:1\u2666 Du:?', q: 'Was antwortest du?', r: '2\u2666', w: ['1SA', '3\u2666', '2\u2663'], y: 'F\u00fcnf Karo, keine Oberfarbe, 9 F: die einfache Hebung mit 6\u201310 FV.' }
        ] },

      { id: 'b05', t: 'Antworten auf 1SA: Stayman',
        merk: '2\u2663 fragt nach einer Vierer-Oberfarbe. Ohne Vierer-Oberfarbe reizt du direkt SA.',
        club: 'Im Club l\u00e4dt 2SA mit genau 9 FL ein, das Vollspiel 3SA beginnt bei 10.',
        th: `## Du bist der Kapit\u00e4n
Partner er\u00f6ffnet 1SA. Du kennst seine St\u00e4rke (15\u201317) und seine Verteilung (ausgeglichen) fast genau. Also entscheidest du.

Ohne Vierer- oder F\u00fcnfer-Oberfarbe rechnest du nur:

| Deine Punkte | Dein Gebot |
|---|---|
| 0\u20137 | Passe |
| 8 | 2SA, l\u00e4dt ein |
| 9\u201314 | 3SA |
---
## Stayman: die Frage 2\u2663
Mit einer **Vierer-Oberfarbe** und ab 8 Punkten fragst du mit 2\u2663: \u201ePartner, hast du eine Vierer-Oberfarbe?\u201c Das Gebot hat mit Treff nichts zu tun.

@gebote Partner:1SA Du:2\u2663 | Stayman. Partner antwortet in drei Stufen.

| Antwort | Bedeutung |
|---|---|
| 2\u2666 | keine Vierer-Oberfarbe |
| 2\u2665 | vier Herz, vielleicht auch vier Pik |
| 2\u2660 | vier Pik, keine vier Herz |
---
## Nach der Antwort
- **Fit gefunden:** Du hebst. Mit 8 auf die Dreierstufe, ab 9 ins Vollspiel.
- **Kein Fit:** Du gehst zur\u00fcck in SA. 2SA l\u00e4dt ein, 3SA ist das Vollspiel.

@blatt AK96.KB53.432.54 | Partner zeigt mit 2\u2665 vier Herz. Du hast 11 F und auch vier Herz: **4\u2665**. | f

Mit einem ganz flachen Blatt (4-3-3-3) kannst du auf Stayman verzichten und direkt SA reizen: Du hast nichts zum Stechen.`,
        tasks: [{ bid: 'sa' }, { bid: 'saEr' }],
        quiz: [
          { h: 'AK96.KB53.432.54', a: 'Partner:1SA Du:2\u2663 Partner:2\u2665 Du:?', q: 'Wie geht es weiter?', r: '4\u2665', w: ['3\u2665', '3SA', '2\u2660'], y: 'Der 4-4-Fit in Herz ist gefunden. 11 F plus mindestens 15 bei Partner: Vollspiel.', o: 1 },
          { h: 'K753.98.A64.DT94', a: 'Partner:1SA Du:2\u2663 Partner:2\u2665 Du:?', q: 'Wie geht es weiter?', r: '3SA', w: ['4\u2665', '2\u2660', 'Passe'], y: 'Kein Herz-Fit. Mit 9 F reicht es f\u00fcr das Vollspiel in SA. Hat Partner auch vier Pik, bietet er jetzt 4\u2660.', o: 1 },
          { h: 'D64.AB63.KB2.KD5', a: 'Du:1SA Partner:2\u2663 Du:?', q: 'Partner fragt mit Stayman. Was antwortest du?', r: '2\u2665', w: ['2\u2666', '2\u2660', '2SA'], y: 'Du hast vier Herz: 2\u2665. 2\u2666 w\u00fcrde jede Vierer-Oberfarbe verneinen.' },
          { h: 'K86.B72.A53.DT94', a: 'Partner:1SA Du:?', q: 'Was antwortest du?', r: '3SA', w: ['2\u2663', '2SA', 'Passe'], y: '10 F und keine Vierer-Oberfarbe: direkt 3SA. Stayman brauchst du nur mit Vierer-Oberfarbe.' }
        ] },

      { id: 'b06', t: 'Antworten auf 1SA: Transfer',
        merk: 'Mit f\u00fcnf Karten in einer Oberfarbe reizt du die Farbe darunter. Partner muss den Transfer ausf\u00fchren.',
        th: `## Die Farbe darunter
Mit **f\u00fcnf oder mehr** Karten in Herz oder Pik reizt du nicht deine Farbe, sondern die Farbe direkt darunter. Partner bietet dann deine Farbe.

@gebote Partner:1SA Du:2\u2666 Partner:2\u2665 | 2\u2666 zeigt Herz. Partner muss 2\u2665 bieten.

@gebote Partner:1SA Du:2\u2665 Partner:2\u2660 | 2\u2665 zeigt Pik. Partner muss 2\u2660 bieten.

Das geht schon **ab null Punkten**. Mit einem schwachen Blatt passt du danach einfach.
---
## Wozu der Umweg?
- Die starke Hand spielt. Ihre Karten bleiben verdeckt.
- Das Ausspiel l\u00e4uft zur starken Hand hin, nicht durch sie hindurch.
- Du hast ein Gebot mehr, um deine St\u00e4rke zu zeigen.

@blatt K7532.98.64.T942 | 3 F und f\u00fcnf Pik. Du reizt 2\u2665, Partner bietet 2\u2660, du passt. In 2\u2660 machst du mehr Stiche als Partner in 1SA.
---
## Nach dem Transfer
| Deine Punkte | Mit genau f\u00fcnf Karten | Mit sechs Karten |
|---|---|---|
| 0\u20137 | Passe | Passe |
| 8 | 2SA, l\u00e4dt ein | 3 in der Farbe, l\u00e4dt ein |
| 9\u201314 | 3SA, Partner w\u00e4hlt | 4 in der Farbe |

Nach 3SA w\u00e4hlt Partner: Mit drei oder mehr Karten in deiner Farbe bietet er 4\u2665 oder 4\u2660, mit nur zwei passt er.`,
        tasks: [{ bid: 'sa' }, { bid: 'saEr' }],
        quiz: [
          { h: 'K7532.98.64.T942', a: 'Partner:1SA Du:?', q: 'Was antwortest du?', r: '2\u2665', w: ['2\u2660', 'Passe', '2\u2663'], y: 'F\u00fcnf Pik: Transfer mit 2\u2665. Nach Partners 2\u2660 passt du.', o: 1 },
          { h: '72.986543.83.952', a: 'Partner:1SA Du:?', q: 'Du hast null Punkte. Was antwortest du?', r: '2\u2666', w: ['Passe', '2\u2665', '2\u2663'], y: 'Sechs Herz: Transfer mit 2\u2666, danach Passe. Mit Herz als Trumpf ist dein Blatt etwas wert, in SA nichts.', o: 1 },
          { h: 'AD6.K4.KB82.A953', a: 'Du:1SA Partner:2\u2666 Du:?', q: 'Partner reizt 2\u2666. Was tust du?', r: '2\u2665', w: ['Passe', '2SA', '3\u2666'], y: '2\u2666 ist ein Transfer und zeigt Herz. Du musst 2\u2665 bieten, auch mit nur zwei Herz.' },
          { h: 'AB854.K3.D72.964', a: 'Partner:1SA Du:2\u2665 Partner:2\u2660 Du:?', q: 'Wie geht es weiter?', r: '3SA', w: ['Passe', '4\u2660', '2SA'], y: '10 F und genau f\u00fcnf Pik: 3SA. Partner w\u00e4hlt zwischen 3SA und 4\u2660.' }
        ] },

      { id: 'b07', t: 'Die Gegenreizung',
        merk: 'Farbe nennen braucht eine F\u00fcnferfarbe. Das Kontra zeigt Er\u00f6ffnungsst\u00e4rke und K\u00fcrze in der Gegnerfarbe.',
        club: 'Im Club: Farbgegenreizung auf der Einerstufe ab 10 F, 1SA als Gegenreizung zeigt 16\u201318. Die Reizaufgaben folgen dem Club.',
        th: `## Warum mitreizen?
Der Gegner hat er\u00f6ffnet. Trotzdem lohnt es sich oft, selbst zu reizen: Du zeigst Partner ein Ausspiel, st\u00f6rst die Gegner oder findest einen eigenen Kontrakt.

**Farbe auf der Einerstufe:** eine F\u00fcnferfarbe und 9\u201318 FL. Mit wenig Punkten muss die Farbe gut sein.

@blatt KD763.A6.T432.K3 | Rechts wird 1\u2663 er\u00f6ffnet. F\u00fcnf gute Pik, 13 FL: **1\u2660**. | f

**Farbe auf der Zweierstufe:** 11\u201318 FL und in der Regel eine gute Sechserfarbe.
---
## 1SA und die Spr\u00fcnge
- **1SA:** 15\u201318, ausgeglichen, mit **Stopper** in der Gegnerfarbe. Ein Stopper ist eine Karte, die diese Farbe aufh\u00e4lt, zum Beispiel das Ass oder K\u00f6nig zu zweit.
- **Sprung in eine Farbe:** schwach, wie eine Sperrer\u00f6ffnung. Zweierstufe mit guter Sechserfarbe, Dreierstufe mit guter Siebenerfarbe, jeweils 5\u201310.

@blatt 8.KDBT932.T7.D85 | Rechts wird 1\u2663 er\u00f6ffnet. Sieben gute Herz, wenig Punkte: Sprung auf **3\u2665**.
---
## Das Informationskontra
Du hast Er\u00f6ffnungsst\u00e4rke, aber keine F\u00fcnferfarbe. Dann sagst du **Kontra**. Es hei\u00dft: \u201ePartner, nenne deine l\u00e4ngste Farbe.\u201c

- ab 12 FL
- kurz in der Farbe des Er\u00f6ffners
- spielbereit in den anderen drei Farben, vor allem in den Oberfarben

@blatt AK92.3.AK54.KT87 | Rechts wird 1\u2665 er\u00f6ffnet. 17 F, Single in Herz, die anderen Farben zu viert: **Kontra**. | f

Ab 19 FL kontrierst du immer zuerst, egal mit welcher Verteilung.`,
        tasks: [{ bid: 'gegen' }],
        quiz: [
          { h: 'KD763.A6.T432.K3', a: 'Gegner:1\u2663 Du:?', q: 'Rechts von dir wird 1\u2663 er\u00f6ffnet. Was reizt du?', r: '1\u2660', w: ['Kontra', 'Passe', '1SA'], y: 'F\u00fcnf gute Pik und 13 FL: die Farbe auf der Einerstufe nennen.', o: 1 },
          { h: 'AK92.3.AK54.KT87', a: 'Gegner:1\u2665 Du:?', q: 'Rechts von dir wird 1\u2665 er\u00f6ffnet. Was reizt du?', r: 'Kontra', w: ['1\u2660', '1SA', '2\u2666'], y: 'Er\u00f6ffnungsst\u00e4rke, kurz in Herz, alle anderen Farben spielbar: Informationskontra.', o: 1 },
          { h: 'T9.42.A53.AKBT42', a: 'Gegner:1\u2665 Du:?', q: 'Rechts von dir wird 1\u2665 er\u00f6ffnet. Was reizt du?', r: '2\u2663', w: ['Kontra', '3\u2663', 'Passe'], y: '12 F und sechs gute Treff: die Farbe auf der Zweierstufe ohne Sprung. Der Sprung 3\u2663 w\u00e4re schwach.', o: 1 },
          { h: '8.KDBT932.T7.D85', a: 'Gegner:1\u2663 Du:?', q: 'Rechts von dir wird 1\u2663 er\u00f6ffnet. Was reizt du?', r: '3\u2665', w: ['1\u2665', '2\u2665', 'Kontra'], y: 'Sieben gute Herz und nur 8 F: Sprung auf die Dreierstufe als Sperre.', o: 1 }
        ] },

      { id: 'b08', t: 'Antworten auf die Gegenreizung',
        merk: 'Hat Partner eine Oberfarbe gegengereizt, reichen drei Karten zum Heben. Auf das Kontra musst du immer antworten.',
        th: `## Partner hat eine Oberfarbe genannt
Seine Gegenreizung zeigt f\u00fcnf Karten. Mit drei Karten habt ihr einen Fit. Jetzt hebst du nach der **Zahl deiner Tr\u00fcmpfe**:

| Dein Gebot | Dein Blatt |
|---|---|
| Zweierstufe | drei Tr\u00fcmpfe, 6\u201310 FV |
| Dreierstufe | vier Tr\u00fcmpfe, unausgeglichen |
| Viererstufe | f\u00fcnf Tr\u00fcmpfe, unausgeglichen |

Diese Hebungen sollen vor allem st\u00f6ren. Mit einem **starken** Blatt (ab 11 FV und Fit) reizt du stattdessen die Farbe des Gegners. Das hei\u00dft \u00dcberruf und kommt im Kurs \u201eAlles \u00fcber Reizen\u201c.
---
## Ohne Fit
- **SA:** nur mit Stopper in der Gegnerfarbe. 1SA mit 8\u201312, 2SA mit 13\u201314, 3SA ab 15.
- **Neue Farbe:** ab 8 FL.
- **Passe:** mit 0\u20137.

@blatt 92.ABT3.K54.KT87 | Links 1\u2665, Partner 1\u2660. Kein Pik-Fit, 11 F, Herz doppelt gestoppt: **1SA**. | f
---
## Partner hat kontriert
Sein Informationskontra bittet dich, deine l\u00e4ngste Farbe zu nennen. **Du darfst nicht passen**, auch nicht mit null Punkten.

| Deine Punkte | Dein Gebot |
|---|---|
| 0\u20137 | l\u00e4ngste Farbe, so billig wie m\u00f6glich |
| 8\u201311 | l\u00e4ngste Farbe im Sprung |
| ab 12 | Vollspiel |

Oberfarben gehen vor. Mit Stopper in der Gegnerfarbe und ohne Oberfarbe geht auch SA: 1SA mit 8\u201310.

@blatt KT95.B4.T952.972 | Links 1\u2663, Partner Kontra. 4 F: die Vierer-Oberfarbe so billig wie m\u00f6glich, **1\u2660**.`,
        tasks: [{ bid: 'infoX' }, { bid: 'gegen' }],
        quiz: [
          { h: '92.ABT3.K54.KT87', a: 'Gegner:1\u2665 Partner:1\u2660 Gegner:Passe Du:?', q: 'Was reizt du?', r: '1SA', w: ['2\u2660', 'Passe', '2\u2663'], y: 'Kein Pik-Fit, 11 F und ein sicherer Herz-Stopper: 1SA zeigt 8\u201312.', o: 1 },
          { h: 'KT95.B4.T952.972', a: 'Gegner:1\u2663 Partner:X Gegner:Passe Du:?', q: 'Partner kontriert. Was reizt du?', r: '1\u2660', w: ['Passe', '1\u2666', '2\u2660'], y: 'Auf das Informationskontra musst du antworten. Mit 0\u20137 nennst du die l\u00e4ngste Farbe ohne Sprung, die Oberfarbe geht vor.', o: 1 },
          { h: 'AB9.B92.T542.KT7', a: 'Gegner:1\u2665 Partner:2\u2663 Gegner:Passe Du:?', q: 'Was reizt du?', r: '3\u2663', w: ['Passe', '2SA', '2\u2666'], y: 'Drei Treff und 9 F: die einfache Hebung von Partners Unterfarbe.', o: 1 },
          { h: 'A8.KDBT9.K72.T85', a: 'Gegner:1\u2663 Partner:X Gegner:Passe Du:?', q: 'Partner kontriert. Was reizt du?', r: '4\u2665', w: ['1\u2665', '2\u2665', '3\u2665'], y: '13 F und f\u00fcnf gute Herz gegen\u00fcber einem Kontra: direkt ins Vollspiel.', o: 1 }
        ] },

      { id: 'b09', t: 'Wiedergebot nach 1 \u00fcber 1: ausgeglichene Bl\u00e4tter',
        merk: 'Erst Partners Oberfarbe heben, dann die eigene Oberfarbe zeigen, sonst SA oder die eigene Farbe wiederholen.',
        th: `## Partner hat auf der Einerstufe geantwortet
Zum Beispiel 1\u2663 von dir, 1\u2665 von Partner. Das hei\u00dft **1 \u00fcber 1**. Partner hat mindestens 6 Punkte und kann viel mehr haben. Deshalb musst du noch einmal reizen.

Du gehst in dieser Reihenfolge vor:

1. Partners Oberfarbe mit **vier Karten** heben.
2. Eine eigene Vierer-Oberfarbe auf der Einerstufe zeigen.
3. Verteilung und St\u00e4rke beschreiben.
---
## Heben
| Dein Gebot | St\u00e4rke |
|---|---|
| Zweierstufe | 12\u201316 FV |
| Dreierstufe | 17\u201319 FV |
| Viererstufe | ab 20 FV |

@blatt KBT9.DBT7.K3.A97 | Du 1\u2663, Partner 1\u2665. Vier Herz, 14 F: **2\u2665**. | f
---
## Ausgeglichen ohne Fit
| Dein Gebot | St\u00e4rke |
|---|---|
| 1SA | 12\u201314 |
| 2SA im Sprung | 18\u201319 |

Mit 15\u201317 h\u00e4ttest du 1SA er\u00f6ffnet. Darum gibt es daf\u00fcr hier kein Gebot.

@blatt A5.AK5.KT74.T652 | Du 1\u2666, Partner 1\u2665. Nur drei Herz, 14 F, ausgeglichen: **1SA**. | f
---
## Eine lange Farbe
Wiederholst du deine Farbe, zeigst du **sechs Karten**: auf der Zweierstufe mit 12\u201316, im Sprung auf die Dreierstufe mit 17\u201319.`,
        tasks: [{ bid: 'reb' }],
        quiz: [
          { h: 'KBT9.DBT7.K3.A97', a: 'Du:1\u2663 Partner:1\u2665 Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2665', w: ['1\u2660', '1SA', '3\u2665'], y: 'Vier Herz und 14 F: Die Hebung geht vor. 2\u2665 zeigt 12\u201316.', o: 1 },
          { h: 'KD98.74.932.AKD2', a: 'Du:1\u2663 Partner:1\u2660 Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2660', w: ['1SA', '2\u2663', '3\u2660'], y: 'Vier Pik, 14 F: einfache Hebung.', o: 1 },
          { h: 'A5.AK5.KT74.T652', a: 'Du:1\u2666 Partner:1\u2665 Du:?', q: 'Was ist dein zweites Gebot?', r: '1SA', w: ['2\u2665', '2\u2663', '2\u2666'], y: 'Keine vier Herz, keine vier Pik, ausgeglichen mit 14 F: 1SA zeigt 12\u201314.', o: 1 },
          { h: 'AD4.K7.AKB5.D962', a: 'Du:1\u2666 Partner:1\u2660 Du:?', q: 'Was ist dein zweites Gebot?', r: '2SA', w: ['1SA', '3SA', '2\u2663'], y: '19 F und ausgeglichen: der Sprung in 2SA zeigt 18\u201319.' }
        ] },

      { id: 'b10', t: 'Wiedergebot nach 1 \u00fcber 1: Zweif\u00e4rber',
        merk: 'Die zweite Farbe \u00fcber der Wiederholung der ersten ist teuer und braucht ab 17 Punkte.',
        th: `## Zwei Farben zeigen
Ein **Zweif\u00e4rber** hat eine Farbe mit mindestens f\u00fcnf Karten und eine zweite mit mindestens vier. Du er\u00f6ffnest die l\u00e4ngere und nennst danach die zweite.

Entscheidend ist, **wie hoch** Partner gehen muss, wenn er zu deiner ersten Farbe zur\u00fcck will.
---
## Billig
Liegt die zweite Farbe **unter** der Wiederholung der ersten, kann Partner auf der Zweierstufe w\u00e4hlen. Das ist billig und geht schon mit Minimum.

@gebote Du:1\u2665 Partner:1\u2660 Du:2\u2663 | Billig: Partner kann auf 2\u2665 zur\u00fcck. 12\u201319 FL.

Mit sehr starkem Blatt (ab 20) nennst du die zweite Farbe im Sprung.
---
## Teuer
Liegt die zweite Farbe **\u00fcber** der Wiederholung der ersten, muss Partner auf die Dreierstufe, um zur ersten zur\u00fcckzukommen. Das ist teuer und verlangt **ab 17 FL**.

@gebote Du:1\u2663 Partner:1\u2660 Du:2\u2665 | Teuer: Zur\u00fcck zu Treff geht nur mit 3\u2663.

@blatt AB2.AD87.2.KDBT6 | 17 F, f\u00fcnf Treff und vier Herz: Nach 1\u2663 und Partners 1\u2660 darfst du **2\u2665** bieten. | f
---
## Das Notgebot
Bist du f\u00fcr den teuren Zweif\u00e4rber zu schwach, verschweigst du die zweite Farbe. Du wiederholst die erste oder bietest 1SA.

@blatt 54.62.AB85.ADBT5 | Du 1\u2663, Partner 1\u2665. F\u00fcr 2\u2666 fehlen die Punkte. Du wiederholst die guten Treff: **2\u2663**. | f`,
        tasks: [{ bid: 'reb' }],
        quiz: [
          { h: '54.62.AB85.ADBT5', a: 'Du:1\u2663 Partner:1\u2665 Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2663', w: ['2\u2666', '1SA', 'Passe'], y: '2\u2666 w\u00e4re ein teurer Zweif\u00e4rber und verspricht ab 17. Mit 12 F wiederholst du die Treff.', o: 1 },
          { h: 'AB2.AD87.2.KDBT6', a: 'Du:1\u2663 Partner:1\u2660 Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2665', w: ['2\u2663', '2\u2660', '1SA'], y: '17 F mit f\u00fcnf Treff und vier Herz: Du bist stark genug f\u00fcr den teuren Zweif\u00e4rber.', o: 1 },
          { h: 'KB7.8.AKD64.AK32', a: 'Du:1\u2666 Partner:1\u2665 Du:?', q: 'Was ist dein zweites Gebot?', r: '3\u2663', w: ['2\u2663', '2\u2666', '2SA'], y: '20 F: Du nennst die zweite Farbe im Sprung.', o: 1 },
          { h: 'AK965.4.KD83.B72', a: 'Du:1\u2660 Partner:1SA Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2666', w: ['2\u2660', 'Passe', '2SA'], y: 'F\u00fcnf Pik und vier Karo: 2\u2666 liegt unter 2\u2660, ist also billig und geht mit Minimum.' }
        ] },

      { id: 'b11', t: 'Wiedergebot nach SA-Antworten und Hebungen',
        merk: 'Partners Gebot ist eng begrenzt. Rechne zusammen: Reicht es sicher nicht, passe. Reicht es vielleicht, lade ein. Reicht es sicher, sag das Vollspiel an.',
        th: `## Jetzt bist du der Kapit\u00e4n
Hat Partner gehoben oder SA geantwortet, kennst du seine St\u00e4rke auf wenige Punkte genau. Du z\u00e4hlst zusammen und entscheidest.
---
## Partner hat deine Oberfarbe gehoben
Nach 1\u2665 \u2013 2\u2665 oder 1\u2660 \u2013 2\u2660 (6\u201310 FV):

| Deine St\u00e4rke | Dein Gebot |
|---|---|
| 12\u201316 FV | Passe |
| 17\u201319 FV | Dreierstufe, l\u00e4dt ein |
| ab 20 FV | Vollspiel |

Nach 1\u2665 \u2013 3\u2665 oder 1\u2660 \u2013 3\u2660 (11\u201312 FV) passt du mit 12\u201314 und bietest ab 15 das Vollspiel.

@blatt ADB83.T.AK53.843 | Du 1\u2660, Partner 3\u2660. 14 F plus 2 f\u00fcr das Single: 16 FV. Du bietest **4\u2660**. | f
---
## Partner hat 1SA geantwortet
1SA zeigt 6\u201310.

| Dein Blatt | Dein Gebot |
|---|---|
| ausgeglichen, 12\u201315 | Passe |
| ausgeglichen, 16\u201318 | 2SA, l\u00e4dt ein |
| ab 19 | 3SA |
| Sechserfarbe, Minimum | Farbe wiederholen |
| zweite Farbe | billig nennen |

@blatt AD98752.74.AB3.2 | Du 1\u2660, Partner 1SA. Mit sieben Pik spielst du in Pik: **2\u2660**.
---
## Partner hat 2SA geantwortet
2SA zeigt 11\u201312. Mit 12\u201313 passt du, ab 14 bietest du 3SA.`,
        tasks: [{ bid: 'reb' }],
        quiz: [
          { h: 'AB3.AKDT5.8.A987', a: 'Du:1\u2665 Partner:2\u2665 Du:?', q: 'Was ist dein zweites Gebot?', r: '4\u2665', w: ['Passe', '3\u2665', '2SA'], y: '18 F plus 2 f\u00fcr das Single: 20 FV. Gegen\u00fcber 6\u201310 reicht das f\u00fcr das Vollspiel.', o: 1 },
          { h: 'A9872.832.DBT.AB', a: 'Du:1\u2660 Partner:3\u2660 Du:?', q: 'Was ist dein zweites Gebot?', r: 'Passe', w: ['4\u2660', '3SA', '4\u2663'], y: '12 F und flach: Minimum. Gegen\u00fcber 11\u201312 reicht das nicht f\u00fcr 4\u2660.', o: 1 },
          { h: 'ADB83.T.AK53.843', a: 'Du:1\u2660 Partner:3\u2660 Du:?', q: 'Was ist dein zweites Gebot?', r: '4\u2660', w: ['Passe', '3SA', '4\u2666'], y: '14 F plus 2 f\u00fcr das Single: 16 FV. Ab 15 nimmst du die Einladung an.', o: 1 },
          { h: 'AD98752.74.AB3.2', a: 'Du:1\u2660 Partner:1SA Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2660', w: ['Passe', '2SA', '3SA'], y: 'Eine Siebenerfarbe spielt als Trumpf viel besser als in SA. Mit 11 F bleibst du niedrig.', o: 1 }
        ] },

      { id: 'b12', t: 'Wiedergebot nach 2 \u00fcber 1',
        merk: 'Nach 2 \u00fcber 1 darfst du nicht passen. Ihr habt zusammen mindestens 23 Punkte.',
        th: `## Partner ist stark
Reizt Partner eine neue Farbe auf der **Zweierstufe**, zum Beispiel 1\u2665 \u2013 2\u2666, zeigt er ab 11 FL. Das hei\u00dft **2 \u00fcber 1**. Du musst weiterreizen, und er verspricht, selbst noch einmal zu reizen.
---
## Mit Minimum
| Dein Blatt | Dein Gebot |
|---|---|
| Sechserfarbe | Farbe wiederholen |
| ausgeglichen, 12\u201314 | 2SA |
| zweite Farbe, billig | zweite Farbe nennen |

@blatt 9.ABT983.AK3.B42 | Du 1\u2665, Partner 2\u2666. Sechs Herz, 13 F: **2\u2665**. | f
---
## Partners Farbe heben
Passt seine Farbe zu dir, zeigst du den Fit. Hat er 2\u2665 \u00fcber dein 1\u2660 gereizt, hat er f\u00fcnf Herz. Dann reichen dir drei.

@blatt AK876.872.K2.DB3 | Du 1\u2660, Partner 2\u2665. Drei Herz zu Partners f\u00fcnf: **3\u2665**. | f
---
## Mit Zusatzst\u00e4rke
- Sechserfarbe und 17\u201319: im Sprung wiederholen.
- Teurer Zweif\u00e4rber: ab 17, wie nach 1 \u00fcber 1.
- Ab 14 FL bei dir steht fest: Ihr habt zusammen 25. Dann darf die Reizung vor dem Vollspiel nicht enden.`,
        tasks: [{ bid: 'reb' }],
        quiz: [
          { h: '9.ABT983.AK3.B42', a: 'Du:1\u2665 Partner:2\u2666 Du:?', q: 'Was ist dein zweites Gebot?', r: '2\u2665', w: ['Passe', '3\u2666', '2SA'], y: 'Sechs Herz und Minimum: die Farbe wiederholen. Passen ist nach 2 \u00fcber 1 nicht erlaubt.', o: 1 },
          { h: 'AD98.B974.AB3.52', a: 'Du:1\u2666 Partner:2\u2663 Du:?', q: 'Was ist dein zweites Gebot?', r: '2SA', w: ['2\u2666', 'Passe', '3\u2663'], y: 'Ausgeglichen mit 12 F: 2SA zeigt 12\u201314.', o: 1 },
          { h: 'AK876.872.K2.DB3', a: 'Du:1\u2660 Partner:2\u2665 Du:?', q: 'Was ist dein zweites Gebot?', r: '3\u2665', w: ['2\u2660', '2SA', 'Passe'], y: '2\u2665 \u00fcber 1\u2660 zeigt f\u00fcnf Herz. Mit drei Herz habt ihr einen Fit, den du sofort zeigst.', o: 1 },
          { q: 'Partner antwortet auf dein 1\u2660 mit 2\u2663. Wie viele Punkte verspricht er mindestens?', r: '11', w: ['6', '8', '13'], y: 'Eine neue Farbe auf der Zweierstufe zeigt ab 11 FL und zwingt dich zum Weiterreizen.' }
        ] }
    ]
  });
})(window);
