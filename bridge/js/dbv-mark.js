/* DBV-Pfad 2: Markieren im Gegenspiel (8 Lektionen). Eigene Zusammenfassung nach dem Unterrichtsmaterial des DBV. */
(function (G) {
  'use strict';
  G.DBV.add({
    id: 'dbv-mark', kurs: 'mark', icon: '\u2660', t: 'Markieren im Gegenspiel',
    d: 'Acht Lektionen: Ausspiel gegen SA, 11er-Regel, Positiv-Negativ, Lavinthal, L\u00e4ngenmarkierung und Smith Peter.',
    L: [
      { id: 'm01', t: 'Ausspiel gegen SA: die Sequenz',
        merk: 'Gegen SA die l\u00e4ngste Farbe. Mit Sequenz die h\u00f6chste Karte der Sequenz, sonst die vierth\u00f6chste.',
        th: `## Ein Wettlauf
Gegen SA gibt es keinen Trumpf. Wer seine lange Farbe zuerst hochgespielt hat, macht mit den kleinen Karten Stiche. Deshalb greifst du mit deiner **l\u00e4ngsten Farbe** an, am besten mit f\u00fcnf Karten.

Ausnahmen:
- Partner hat eine Farbe gereizt. Dann spielst du seine Farbe.
- Die Gegner haben deine Farbe gereizt. Dann suchst du eine andere.
---
## Welche Karte?
Hast du in der Farbe eine **Sequenz**, also drei Figuren in Folge, spielst du die **h\u00f6chste** davon. Sie treibt eine hohe Karte heraus, und Partner wei\u00df, was du darunter hast.

@karten \u2660D* \u2660B \u266010 \u26607 \u26603 | Sequenz | Dame, Bube, Zehn in Folge: Du spielst die Dame.

@karten \u2660K* \u2660D \u266010 \u26608 | fast eine Sequenz | Zwei in Folge, dann eine L\u00fccke: Auch hier die h\u00f6chste, der K\u00f6nig.

@karten \u2660K \u2660B* \u266010 \u26608 \u26604 | innere Sequenz | Die Sequenz beginnt erst unter dem K\u00f6nig: Du spielst den Buben.
---
## Ohne Sequenz
Dann spielst du die **vierth\u00f6chste** Karte, von oben gez\u00e4hlt. So beh\u00e4ltst du deine Figuren hinter dem Alleinspieler.

@karten \u2660K \u2660B \u26609 \u26603* \u26602 | | K\u00f6nig, Bube, Neun, Drei: Die Drei ist die vierte von oben.

Aus vier oder f\u00fcnf kleinen Karten ohne Figur spielst du eine hohe. Dann wei\u00df Partner: Hier ist nichts zu holen.
---
## Das Kontra gegen 3SA
Kontriert Partner den Endkontrakt 3SA, w\u00fcnscht er ein bestimmtes Ausspiel:

- Hat er eine Farbe gereizt: diese Farbe.
- Hast nur du eine Farbe gereizt: deine Farbe.
- Hat keiner gereizt: Er hat eine lange, gute Farbe. Du spielst deine k\u00fcrzeste Oberfarbe.`,
        tasks: ['ausspielSA', { embed: 'lead' }],
        quiz: [
          { h: 'KB932.B95.74.D82', q: 'Die Gegner spielen 3SA. Was spielst du aus?', r: '\u26603', w: ['\u2660K', '\u2660B', '\u26655'], y: 'Deine l\u00e4ngste Farbe ist Pik, eine Sequenz hast du nicht: die vierth\u00f6chste Karte, die 3.', o: 1 },
          { h: 'D94.AT864.765.K2', q: 'Die Gegner spielen 3SA. Was spielst du aus?', r: '\u26656', w: ['\u2665A', '\u26654', '\u26604'], y: 'F\u00fcnf Herz ohne Sequenz: die vierth\u00f6chste, also die 6. Das Ass beh\u00e4ltst du als Eingang.', o: 1 },
          { h: 'DBT73.K4.962.A85', q: 'Die Gegner spielen 3SA. Was spielst du aus?', r: '\u2660D', w: ['\u26607', '\u26603', '\u2665K'], y: 'Dame, Bube, Zehn sind eine Sequenz. Du spielst die h\u00f6chste Karte der Sequenz.' },
          { h: 'KBT84.73.A62.954', q: 'Die Gegner spielen 3SA. Was spielst du aus?', r: '\u2660B', w: ['\u2660K', '\u26608', '\u26604'], y: 'Bube und Zehn bilden unter dem K\u00f6nig eine innere Sequenz. Du spielst ihre h\u00f6chste Karte, den Buben.' }
        ] },

      { id: 'm02', t: 'Vierth\u00f6chste und 11er-Regel',
        merk: '11 minus die ausgespielte Karte: So viele h\u00f6here Karten haben Tisch, du und der Alleinspieler zusammen.',
        club: 'Die 11er-Regel gilt f\u00fcr das Ausspiel der Vierth\u00f6chsten, also gegen SA. Gegen Farbkontrakte spielt der Club die dritt- oder f\u00fcnfth\u00f6chste Karte aus.',
        th: `## Was die Vierth\u00f6chste verr\u00e4t
Partner spielt gegen SA eine kleine Karte aus. Ist es seine vierth\u00f6chste, wei\u00dft du zweierlei:

- Er hat **drei h\u00f6here** Karten in der Farbe.
- Spielt er die 2 aus, hat er genau vier Karten. Fehlt nach einer 3 die 2 und taucht sie sp\u00e4ter bei ihm auf, hat er f\u00fcnf.
---
## Die Rechnung
@formel 11 \u2212 7 = 4 | , die ausgespielte Karte, h\u00f6here Karten bei den anderen drei | Partner spielt die 7 aus. Vier Karten \u00fcber der 7 liegen bei Tisch, dir und Alleinspieler.

Die h\u00f6heren Karten am Tisch und in deiner Hand siehst du. Der Rest geh\u00f6rt dem Alleinspieler.
---
## Ein Beispiel
@tisch \u2665 | N:D 6 | W:7* | O:A 10 2 | S:? | du:O | Partner (West) spielt die 7 aus. Am Tisch liegt eine h\u00f6here Karte, die Dame. Du hast zwei, Ass und Zehn. Also hat der Alleinspieler genau eine.

Bleibt der Tisch klein, legst du die **Zehn**. Der Alleinspieler hat nur eine einzige Karte \u00fcber der 7. Die Zehn gewinnt den Stich oder treibt diese Karte heraus, und dein Ass bleibt hinter der Dame stehen.
---
## Wann die Regel nicht gilt
- Partner hat eine Figur aus einer Sequenz ausgespielt.
- Partner hat eine hohe Karte aus einer schwachen Farbe ausgespielt. Eine 9 ist nie die Vierth\u00f6chste.

Die Regel funktioniert auch f\u00fcr den Alleinspieler: Er rechnet genauso.`,
        tasks: ['elfer', 'dritteHand'],
        quiz: [
          { q: 'Partner spielt gegen 3SA die 6 aus, seine vierth\u00f6chste. Wie viele h\u00f6here Karten haben Tisch, du und Alleinspieler zusammen?', r: '5', w: ['4', '6', '3'], y: '11 minus 6 ist 5.' },
          { v: '@tisch \u2660 | N:K 5 | W:6* | O:A B 9 | S:? | du:O', q: 'Partner spielt die \u26606 aus. Wie viele Karten \u00fcber der 6 hat der Alleinspieler?', r: 'Eine', w: ['Keine', 'Zwei', 'Drei'], y: '11 minus 6 ist 5. Am Tisch liegt eine (K\u00f6nig), du hast drei (Ass, Bube, 9). Bleibt eine f\u00fcr den Alleinspieler.' },
          { q: 'Partner spielt gegen 3SA die \u26652 aus. Wie viele Herz hat er?', r: 'Genau vier', w: ['Genau f\u00fcnf', 'Mindestens sechs', 'Zwei oder drei'], y: 'Die 2 ist die kleinste Karte. Ist sie die vierth\u00f6chste, gibt es keine f\u00fcnfte darunter.' },
          { q: 'Partner spielt gegen 3SA die \u26639 aus. Was wei\u00dft du?', r: 'Das ist keine Vierth\u00f6chste, er hat in Treff keine Figur', w: ['Er hat drei h\u00f6here Treff', 'Er hat genau vier Treff', 'Er hat ein Single'], y: '\u00dcber der 9 gibt es nur A, K, D, B und 10. Mit drei davon h\u00e4tte er eine Sequenz und w\u00fcrde eine Figur ausspielen.' }
        ] },

      { id: 'm03', t: 'Positiv und Negativ',
        merk: 'Auf Partners Ausspiel: hohe Karte hei\u00dft \u201eweiter so\u201c, niedrige Karte hei\u00dft \u201ebitte wechseln\u201c.',
        th: `## Sprechen mit Karten
Im Gegenspiel darfst du nicht reden. Aber welche Karte du zugibst, darfst du dir aussuchen. Damit gibst du Partner ein Zeichen. Das hei\u00dft **markieren**.

Die wichtigste Marke gilt, wenn **Partner eine Farbe ausspielt** und du den Stich nicht gewinnen musst:

@formel hoch niedrig | Ich mag diese Farbe. Spiel weiter!, Ich habe hier nichts. Wechsle! | Positiv und Negativ, auch Zumarke und Abmarke genannt.
---
## Wann positiv?
Partner spielt gegen einen Farbkontrakt das Ass aus, er hat auch den K\u00f6nig.

@karten \u26659* \u26653 | zuerst, danach | Du hast nur zwei Herz. Du legst die 9: In der dritten Runde kannst du stechen.

@karten \u2665D \u26658* \u26652 | | Du hast die Dame. Du legst die 8: Die dritte Runde gewinnt deine Dame.

Nimm eine so hohe Karte, wie du dir leisten kannst. Eine 6 erkennt Partner schlechter als eine 9.
---
## Wann negativ?
@karten \u26659 \u26655 \u26653* | | Drei kleine Karten ohne Figur. Du legst die 3: \u201eHier habe ich nichts.\u201c

Partner sieht deine kleine Karte und wechselt die Farbe, statt dem Alleinspieler einen Stich zu schenken.
---
## Mit einer Sequenz
Hast du selbst eine Figurenfolge, legst du ihre h\u00f6chste Karte.

@karten \u2665D* \u2665B \u26655 \u26654 | | Die Dame unter Partners Ass sagt: \u201eIch habe auch den Buben.\u201c Partner kann jetzt klein zu dir weiterspielen.`,
        tasks: ['attitude', { embed: 'signal' }],
        quiz: [
          { v: '@karten \u26659 \u26653', vl: 'Deine Herz', q: 'Gegen 4\u2660 spielt Partner das \u2665A aus. Welche Karte gibst du zu?', r: '\u26659', w: ['\u26653'], y: 'Du hast ein Double und willst die dritte Runde stechen. Die hohe Karte sagt: weiter!' },
          { v: '@karten \u26659 \u26655 \u26653', vl: 'Deine Herz', q: 'Gegen 4\u2660 spielt Partner das \u2665A aus. Welche Karte gibst du zu?', r: '\u26653', w: ['\u26659', '\u26655'], y: 'Drei kleine Karten, keine Dame, kein Schnapper: Du markierst negativ mit der kleinsten.', o: 1 },
          { v: '@karten \u2665D \u26658 \u26652', vl: 'Deine Herz', q: 'Gegen 4\u2660 spielt Partner das \u2665A aus. Welche Karte gibst du zu?', r: '\u26658', w: ['\u26652', '\u2665D'], y: 'Mit der Dame willst du, dass Partner weiterspielt. Die 8 ist die h\u00f6chste Karte, die du dir leisten kannst.' },
          { q: 'Partner spielt ein Ass aus, du legst eine niedrige Karte. Was soll Partner tun?', r: 'Die Farbe wechseln', w: ['Die Farbe weiterspielen', 'Trumpf spielen', 'Das h\u00e4ngt nur vom Tisch ab'], y: 'Niedrig hei\u00dft: kein Interesse an dieser Farbe.' }
        ] },

      { id: 'm04', t: 'Lavinthal: Abwurf und Single am Tisch',
        merk: 'Hoch zeigt die h\u00f6here der \u00fcbrigen Farben, niedrig die niedrigere. Die abgeworfene Farbe willst du nicht.',
        th: `## Ein Zeichen f\u00fcr eine andere Farbe
Manchmal ist die gespielte Farbe erledigt. Dann nutzt du deine Karte, um eine **andere Farbe** zu zeigen. Das hei\u00dft **Lavinthal** oder Farbvorzug.

Zwei Farben scheiden immer aus: die Farbe, in der du gerade eine Karte legst, und meist die Trumpffarbe. Zwischen den beiden \u00fcbrigen w\u00e4hlst du:

@formel hoch niedrig | die h\u00f6here der beiden Farben, die niedrigere der beiden Farben | Rangfolge der Farben von oben: Pik, Herz, Karo, Treff.
---
## Beim ersten Abwurf
Du kannst eine Farbe nicht mehr bedienen und wirfst ab. Die abgeworfene Farbe interessiert dich nicht, sonst w\u00fcrdest du sie behalten.

@karten \u26632* | zeigt Karo | Pik ist Trumpf, du wirfst ein kleines Treff ab. \u00dcbrig bleiben Herz und Karo. Niedrig hei\u00dft: die niedrigere, also Karo.

@karten \u26639* | zeigt Herz | Dieselbe Lage, aber ein hohes Treff: die h\u00f6here Farbe, also Herz.

Der Vorteil: Du musst keine wertvolle Karte der Farbe opfern, die du haben willst.
---
## Single am Tisch
Partner spielt ein Ass aus, und am Tisch liegt in dieser Farbe nur **eine** Karte. Weiterspielen ist sinnlos, der Tisch sticht. Positiv oder Negativ hilft also nicht. Jetzt gilt Lavinthal.

@blatt KB9.DB72.643.753 | Die Gegner spielen 5\u2666. Partner spielt das \u2665A aus, am Tisch liegt ein Single. Du legst die **\u2665D**: hoch, also die h\u00f6here Restfarbe. Partner wechselt auf Pik.`,
        tasks: ['lavinthal'],
        quiz: [
          { h: 'KB9.DB72.643.753', q: 'Die Gegner spielen 5\u2666. Partner spielt das \u2665A aus, am Tisch liegt nur ein Herz. Welche Karte legst du?', r: '\u2665D', w: ['\u26652', '\u26657'], y: 'Bei Single am Tisch gilt Lavinthal. Du willst Pik, die h\u00f6here der Restfarben Pik und Treff. Also eine hohe Karte.', o: 1 },
          { q: 'Pik ist Trumpf. Du kannst Trumpf nicht bedienen und wirfst die \u26632 ab. Welche Farbe w\u00fcnschst du dir?', r: 'Karo', w: ['Herz', 'Treff', 'Pik'], y: 'Treff und Trumpf scheiden aus. Von Herz und Karo zeigt die niedrige Karte die niedrigere: Karo.' },
          { q: 'Herz ist Trumpf. Du wirfst die \u26669 ab. Welche Farbe w\u00fcnschst du dir?', r: 'Pik', w: ['Treff', 'Karo', 'Herz'], y: 'Karo und Trumpf scheiden aus. Von Pik und Treff zeigt die hohe Karte die h\u00f6here: Pik.' },
          { q: 'Partner spielt ein Ass aus, am Tisch liegt in der Farbe ein Single. Welche Marke gilt?', r: 'Lavinthal', w: ['Positiv-Negativ', 'L\u00e4ngenmarke', 'Gar keine'], y: 'Der Tisch sticht die n\u00e4chste Runde. Ob du die Farbe magst, ist unwichtig. Wichtig ist, wohin Partner wechseln soll.' }
        ] },

      { id: 'm05', t: 'Lavinthal beim Schnapper',
        merk: 'Gibst du Partner einen Schnapper, zeigt die H\u00f6he deiner Karte, wie er wieder zu dir kommt.',
        th: `## Der Schnapper und der R\u00fcckweg
Partner hat ein Single ausgespielt. Du gewinnst mit dem Ass und spielst die Farbe zur\u00fcck, damit er stechen kann. Danach ist er am Spiel und muss raten: Wo ist dein n\u00e4chster Eingang?

Du sagst es ihm mit der Karte, die du zum Stechen hinlegst.
---
## Hoch oder niedrig
Pik ist Trumpf, Partner sticht Treff. \u00dcbrig bleiben Herz und Karo.

@blatt B9.AB85.85.A8765 | Dein Eingang ist das \u2665A. Du spielst die **\u26638** zur\u00fcck: hoch, also Herz. Partner sticht, spielt Herz zu deinem Ass und bekommt einen zweiten Schnapper.

@blatt B9.B85.A85.A8765 | Jetzt ist dein Eingang das \u2666A. Du spielst die **\u26635** zur\u00fcck: niedrig, also Karo.

Der einzige Unterschied ist die H\u00f6he deiner Treff-Karte.
---
## F\u00fcr den, der sticht
- Schau genau hin, welche Karte Partner dir zum Stechen hinlegt.
- Ist sie die h\u00f6chste, die er haben kann: die h\u00f6here Farbe zur\u00fcck.
- Ist sie die niedrigste: die niedrigere Farbe zur\u00fcck.
- Liegt sie in der Mitte, hat Partner keinen Wunsch. Dann spielst du sicher.`,
        tasks: ['lavinthal'],
        quiz: [
          { h: 'B9.AB85.85.A8765', q: 'Die Gegner spielen 4\u2660. Partner spielt die \u26632 aus, ein Single. Du gewinnst mit dem Ass. Welches Treff spielst du zum Schnappen zur\u00fcck?', r: '\u26638', w: ['\u26635', '\u26636'], y: 'Dein Eingang ist das Herz-Ass. Herz ist die h\u00f6here der Restfarben, also die hohe Karte.', o: 1 },
          { h: 'B9.B85.A85.A8765', q: 'Die Gegner spielen 4\u2660. Partner spielt die \u26632 aus, ein Single. Du gewinnst mit dem Ass. Welches Treff spielst du zum Schnappen zur\u00fcck?', r: '\u26635', w: ['\u26638', '\u26637'], y: 'Dein Eingang ist das Karo-Ass. Karo ist die niedrigere der Restfarben, also die niedrigste Karte.', o: 1 },
          { q: 'Herz ist Trumpf. Partner gibt dir einen Pik-Schnapper und legt dazu seine niedrigste Pik-Karte. Was spielst du zur\u00fcck?', r: 'Treff', w: ['Karo', 'Trumpf', 'Pik'], y: 'Pik und Trumpf scheiden aus. Von Karo und Treff zeigt die niedrige Karte die niedrigere: Treff.' },
          { q: 'Warum ist die Marke beim Schnapper so wertvoll?', r: 'Partner findet deinen Eingang und kann ein zweites Mal stechen', w: ['Der Alleinspieler wird get\u00e4uscht', 'Du sparst eine hohe Karte', 'Sie zeigt deine L\u00e4nge'], y: 'Ohne die Marke m\u00fcsste Partner raten. Mit ihr kommt ihr oft zu zwei Schnappern.' }
        ] },

      { id: 'm06', t: 'Lavinthal im SA-Kontrakt',
        merk: 'Wenn du deine lange Farbe freispielst, zeigt die H\u00f6he deiner Karte, wo dein Eingang ist.',
        th: `## Die lange Farbe und der Eingang
Gegen SA spielst du deine lange Farbe. Der Alleinspieler h\u00e4lt sein Ass zur\u00fcck, damit dein Partner sp\u00e4ter keine Karte der Farbe mehr hat. Dann kommt es darauf an, dass Partner **deinen Eingang** findet.

Wie oft der Alleinspieler ducken muss, sagt ihm die **7er-Regel**: 7 minus die Karten der Farbe in seiner Hand und am Tisch.
---
## Die Karte, die das Ass heraustreibt
Sobald klar ist, dass deine Farbe steht, darfst du dir aussuchen, mit welcher Karte du weiterspielst. Diese Karte zeigt deinen Eingang.

@blatt KDBT2.AT.765.T92 | Die Gegner spielen 3SA. Dein \u2660K h\u00e4lt den Stich. Du spielst die \u2660D nach, dann den **\u2660B**: lauter hohe Karten. Das zeigt die h\u00f6here Nebenfarbe, dein \u2665A.

H\u00e4ttest du deinen Eingang in Treff, w\u00fcrdest du in der dritten Runde die **\u26602** spielen.
---
## Welche Farben stehen zur Wahl?
Im SA gibt es keinen Trumpf, also bleiben drei andere Farben. Eine davon scheidet meist aus, weil der Tisch dort stark ist. Zwischen den beiden \u00fcbrigen gilt: hoch f\u00fcr die h\u00f6here, niedrig f\u00fcr die niedrigere.

Auch dein Partner kann so markieren, wenn er deine Farbe zur\u00fcckspielt oder nicht mehr bedienen kann.`,
        tasks: ['lavinthal', 'siebener'],
        quiz: [
          { h: 'KDBT2.AT.765.T92', q: 'Gegen 3SA haben dein \u2660K und deine \u2660D gehalten, am Tisch liegen starke Karo. Mit welcher Karte treibst du das Ass heraus?', r: '\u2660B', w: ['\u26602', '\u266010'], y: 'Dein Eingang ist das Herz-Ass. Herz ist die h\u00f6here der Farben Herz und Treff, also deine h\u00f6chste Karte.', o: 1 },
          { h: 'KDBT2.95.765.A92', q: 'Gegen 3SA haben dein \u2660K und deine \u2660D gehalten, am Tisch liegen starke Karo. Mit welcher Karte treibst du das Ass heraus?', r: '\u26602', w: ['\u2660B', '\u266010'], y: 'Dein Eingang ist das Treff-Ass. Treff ist die niedrigere der Farben Herz und Treff, also deine niedrigste Karte.' },
          { q: 'Der Alleinspieler hat in deiner Ausspielfarbe zwei Karten in der Hand und drei am Tisch. Wie oft sollte er nach der 7er-Regel ducken?', r: 'Zweimal', w: ['Einmal', 'Gar nicht', 'Dreimal'], y: '7 minus 5 ist 2. Nach zwei Runden hat dein Partner bei einer 5-3-Verteilung noch eine Karte, nach der dritten keine mehr.' }
        ] },

      { id: 'm07', t: 'L\u00e4ngenmarkierung',
        merk: 'Hoch dann niedrig: gerade Anzahl. Niedrig dann hoch: ungerade Anzahl.',
        th: `## Wie viele Karten hast du?
Spielt der **Alleinspieler** eine Farbe an, interessiert Partner nicht, ob du sie magst. Er will wissen, **wie viele** Karten du hast. Dann kann er ausrechnen, wie viele der Alleinspieler hat.

@karten \u26669* \u26664 | zuerst, danach | Hoch, dann niedrig: eine **gerade** Anzahl, also zwei oder vier.

@karten \u26662* \u26667 \u26669 | zuerst, danach | Niedrig, dann hoch: eine **ungerade** Anzahl, also drei oder f\u00fcnf.
---
## Wozu das gut ist
Am Tisch liegt eine lange Farbe, und der Tisch hat sonst keinen Eingang. H\u00e4ltst du dein Ass genau so lange zur\u00fcck, bis der Alleinspieler keine Karte der Farbe mehr hat, sind die restlichen Karten des Tisches wertlos.

@tisch \u2663 | N:K D B 10 4 | O:A 7 3 | W:8* 2 | S:? | du:O | Der Alleinspieler spielt Treff. Partner (West) legt die 8: gerade, also zwei.

F\u00fcnf am Tisch, drei bei dir, zwei bei Partner: Der Alleinspieler hat drei. Du nimmst dein Ass erst in der **dritten** Runde.
---
## Und wenn Partner niedrig legt?
@tisch \u2663 | N:K D B 10 4 | O:A 7 3 | W:2* | S:? | du:O | Partner legt die 2: ungerade, also drei. Dann hat der Alleinspieler nur zwei.

Jetzt nimmst du das Ass schon in der **zweiten** Runde. L\u00e4nger zu warten w\u00fcrde einen Stich verschenken.`,
        tasks: ['laenge'],
        quiz: [
          { v: '@karten \u26669 \u26664', vl: 'Deine Karo', q: 'Der Alleinspieler spielt Karo an. Welche Karte legst du zuerst?', r: '\u26669', w: ['\u26664'], y: 'Zwei Karten sind eine gerade Anzahl: erst hoch, dann niedrig.' },
          { v: '@karten \u26669 \u26667 \u26662', vl: 'Deine Karo', q: 'Der Alleinspieler spielt Karo an. Welche Karte legst du zuerst?', r: '\u26662', w: ['\u26669', '\u26667'], y: 'Drei Karten sind eine ungerade Anzahl: erst niedrig, dann hoch.' },
          { v: '@tisch \u2663 | N:K D B 10 4 | O:A 7 3 | W:2* | S:? | du:O', q: 'Der Tisch hat keinen Eingang au\u00dfer in Treff. Partner legt die 2. In welcher Runde nimmst du dein Ass?', r: 'In der zweiten', w: ['In der ersten', 'In der dritten'], y: 'Die 2 zeigt eine ungerade Anzahl, also drei. Dann hat der Alleinspieler zwei Treff. Nach der zweiten Runde ist er abgeschnitten.' },
          { v: '@tisch \u2663 | N:K D B 10 4 | O:A 7 3 | W:8* | S:? | du:O', q: 'Der Tisch hat keinen Eingang au\u00dfer in Treff. Partner legt die 8. In welcher Runde nimmst du dein Ass?', r: 'In der dritten', w: ['In der ersten', 'In der zweiten'], y: 'Die 8 zeigt eine gerade Anzahl, also zwei. Dann hat der Alleinspieler drei Treff. Du wartest bis zur dritten Runde.' }
        ] },

      { id: 'm08', t: 'Smith Peter',
        merk: 'Gegen SA im zweiten Stich: hoch hei\u00dft \u201eunsere Ausspielfarbe ist gut\u201c, niedrig hei\u00dft \u201esuch etwas anderes\u201c.',
        club: 'Smith Peter steht nicht in den Club-Absprachen. Spiel es nur, wenn du es mit deinem Partner vereinbart hast.',
        th: `## Das Problem im ersten Stich
Partner spielt gegen SA eine kleine Karte aus. Du musst als dritte Hand deine h\u00f6chste Karte einsetzen, und der Alleinspieler gewinnt den Stich. Markieren konntest du nicht. Partner wei\u00df also nicht, ob du in seiner Farbe noch etwas hast.
---
## Die L\u00f6sung: der zweite Stich
Der Alleinspieler spielt jetzt seine eigene Farbe. Mit der Karte, die du dort zugibst, holst du die Marke nach. Das ist das **Smith-Peter-Signal**:

@formel hoch niedrig | Ich mag die Ausspielfarbe. Spiel sie weiter!, Ich habe dort nichts mehr. Wechsle! | Gilt nur gegen SA, in der ersten Farbe, die der Alleinspieler anfasst.

Auch der Ausspieler selbst kann so zeigen, ob seine Farbe gut ist.
---
## Zwei Lagen, ein Unterschied
@tisch W:\u2660A \u266010 \u26606 \u26605* \u26604 | N:\u26608 \u26607 | O:\u2660D \u2660B \u26602 | S:\u2660K \u26609 \u26603 | West spielt die 5 aus, Ost legt den Buben, S\u00fcd gewinnt mit dem K\u00f6nig. Ost hat noch die Dame. Im n\u00e4chsten Stich legt Ost eine **hohe** Karte: \u201eSpiel Pik weiter!\u201c

@tisch W:\u2660A \u266010 \u26606 \u26605* \u26604 | N:\u26608 \u26607 | O:\u2660B \u26609 \u26603 | S:\u2660K \u2660D \u26602 | Hier hat S\u00fcd K\u00f6nig und Dame. Ost legt im n\u00e4chsten Stich eine **niedrige** Karte. West spielt nicht selbst Pik, sondern wartet, bis Ost durch die Dame spielt.`,
        tasks: ['smith'],
        quiz: [
          { q: 'Du hast gegen 3SA die \u26605 ausgespielt, Partners Bube verlor an den K\u00f6nig. Der Alleinspieler spielt Treff, Partner gibt die \u26638 zu. Was hei\u00dft das?', r: 'Partner mag Pik: weiterspielen, sobald du am Stich bist', w: ['Partner will Treff', 'Partner hat eine gerade Anzahl Treff', 'Partner will einen Farbwechsel'], y: 'Smith Peter: Eine hohe Karte im zweiten Stich zeigt Interesse an der Ausspielfarbe.', o: 1 },
          { q: 'Dieselbe Lage, aber Partner gibt die \u26632 zu. Was tust du, wenn du am Stich bist?', r: 'Eine andere Farbe spielen', w: ['Pik-Ass und Pik nachspielen', 'Klein Pik spielen', 'Treff spielen'], y: 'Niedrig hei\u00dft: kein Interesse an Pik. Der Alleinspieler hat dort noch einen Stopper.', o: 1 },
          { q: 'Wann gilt das Smith-Peter-Signal?', r: 'Gegen SA, wenn der Alleinspieler zum ersten Mal eine eigene Farbe spielt', w: ['Gegen jeden Kontrakt im ersten Stich', 'Nur beim Abwerfen', 'Immer wenn Partner ausspielt'], y: 'Es holt die Marke nach, die im ersten Stich nicht m\u00f6glich war.' }
        ] }
    ]
  });
})(window);
