/* Beispiele zur Wissensdatenbank, Teil 1: Grundlagen, Ausspiel und Markierung, Turnierregeln, Begriffe.
   W(ID, einfacher Satz, { v: Kartenbild (wie in cards.js), f: Stiche zum Durchklicken, q: Frage, lab: Rechner oder Endlos\u00fcbung, mini: Karten\u00fcbung, l: Weiter \u00fcben })
   f = { h: 'Nord|Ost|S\u00fcd|West' je Pik.Coeur.Karo.Treff, tr: Trumpf, du: 'S' (Alleinspieler) oder 'O'/'W', e: Einleitung, z: ['S \u26602 \u26605 \u2660D \u26607 | Text'] };
       erster Buchstabe = wer ausspielt, dann im Uhrzeigersinn; ~ davor = dazwischen wechselt das Spiel \u00fcber eine andere Farbe.
   q = [Frage, richtig, [falsch], Begr\u00fcndung, { h: Blatt, t: Tisch, a: Reizung, v: Bild, tap: 'Farbe Karten' }] */
(function (G) {
  'use strict';
  var D = G.WissenBsp = {};
  var W = G.WissenW = function (id, k, x) { x = x || {}; x.k = k; D[id] = x; };

  // ---------- Grundlagen ----------
  W('GR-SPIEL-01', 'Bridge spielt man zwei gegen zwei. Dein Partner sitzt dir gegen\u00fcber, und zusammen holt ihr Stiche.', {
    v: '@karten \u2660A \u2660K \u2660D \u2660B \u266010 \u26609 | h\u00f6chste, , , , , | So geht es weiter bis zur 2. Bei gleicher Farbe gewinnt immer die h\u00f6here Karte.',
    q: ['Alle vier legen ein Herz. Welche Karte gewinnt den Stich?', '\u2665K', ['\u2665B', '\u26659', '\u26654'], 'Der K\u00f6nig ist die h\u00f6chste der vier Karten. Dar\u00fcber steht nur das Ass.', { v: '@karten \u26659 \u2665K \u26654 \u2665B | Nord, Ost, S\u00fcd, West' }] });
  W('GR-SPIEL-02', 'Eine Runde Bridge hei\u00dft Board. Erst wird gereizt, dann gespielt, am Ende wird aufgeschrieben.', {
    v: '@formel 1 + 2 + 3 + 4 | Karten nehmen, Reizen, 13 Stiche spielen, Ergebnis aufschreiben',
    q: ['S\u00fcd ist Alleinspieler. Wer spielt die erste Karte aus?', 'West', ['Nord', 'Ost', 'S\u00fcd'], 'Es beginnt immer der linke Gegner des Alleinspielers. Links von S\u00fcd sitzt West.'] });
  W('GR-SPIEL-03', 'In der Reizung versteigert ihr, wer spielt und wie viele Stiche versprochen werden. Rechne immer: Zahl im Gebot plus 6.', {
    v: '@gebote Nord:1\u2665 Ost:1\u2660 S\u00fcd:2\u2665 West:Passe Nord:4\u2665 Ost:Passe S\u00fcd:Passe West:Passe | Nach drei Passe ist Schluss. Der Kontrakt hei\u00dft 4\u2665, das sind 10 Stiche. Nord hat Coeur zuerst genannt und ist Alleinspieler.',
    lab: 'gebote', q: ['Dein Gegner hat 1\u2660 gereizt. Welches Gebot ist jetzt erlaubt?', '2\u2663', ['1\u2665', '1\u2666', '1\u2663'], '\u2663, \u2666 und \u2665 stehen unter \u2660. Um sie zu nennen, musst du eine Stufe h\u00f6her gehen.'] });
  W('GR-SPIEL-04', 'Du musst die ausgespielte Farbe bedienen, wenn du kannst. Hast du keine, darfst du trumpfen oder etwas abwerfen.', {
    f: { h: '4..72.|.96.5.|A.4.3.|.AK2..', tr: '\u2660', offen: 1, e: 'Pik ist Trumpf. Jeder hat noch drei Karten, West spielt aus.', z: ['W \u2665A \u26604 \u26656 \u26654 | Nord hat kein Coeur und sticht mit der kleinen Pik 4. Trumpf schl\u00e4gt sogar das Ass.', 'N \u26667 \u26665 \u26663 \u26652 | West hat kein Karo und keinen Trumpf. West wirft ein Coeur ab, das z\u00e4hlt nichts.', 'N \u26662 \u26659 \u2660A \u2665K | S\u00fcd hat kein Karo mehr und sticht.'] },
    q: ['Karo ist ausgespielt, du hast \u26663 und \u2660A. Pik ist Trumpf. Was darfst du legen?', 'Nur \u26663', ['Nur \u2660A', 'Beides'], 'Solange du ein Karo hast, musst du Karo bedienen.'] });
  W('GR-GEF-01', 'Auf jedem Board steht, wer \u201ein Gefahr\u201c ist. Dann z\u00e4hlt Gewinnen mehr, aber Verlieren kostet auch mehr.', {
    lab: 'board', q: ['Du bist nicht in Gefahr, die Gegner sind es. Wie darfst du mit schwacher, langer Farbe sperren?', 'Mutiger als sonst', ['Vorsichtiger als sonst', 'Gar nicht'], 'Deine Faller kosten wenig, das Vollspiel der Gegner bringt ihnen viel.'] });
  W('GR-ABR-01', 'F\u00fcr jeden versprochenen Stich ab dem siebten gibt es Punkte: Treff und Karo 20, Coeur und Pik 30, Sans Atout erst 40, dann 30.', {
    v: '@formel 30 + 30 + 30 + 30 = 120 | , , , , 4\u2665 | Ab 100 Punkten ist es ein Vollspiel.', lab: 'score',
    q: ['Wie viele Stichpunkte bringt 3SA?', '100', ['90', '120', '110'], '40 f\u00fcr den ersten, dann 30 und 30. Das sind genau 100, also ein Vollspiel.'] });
  W('GR-ABR-02', 'Wer seinen Kontrakt erf\u00fcllt, bekommt eine Pr\u00e4mie. Ab 100 Stichpunkten ist sie richtig gro\u00df, deshalb lohnt sich ein Vollspiel.', {
    v: '@formel 120 + 300 = 420 | Stichpunkte, Pr\u00e4mie, 4\u2660 erf\u00fcllt | Nicht in Gefahr. In Gefahr ist die Pr\u00e4mie 500, das macht 620.', lab: 'score',
    q: ['Welcher Kontrakt ist ein Vollspiel?', '4\u2665', ['3\u2665', '4\u2663', '2SA'], '4 mal 30 ist 120. 3\u2665 bringt 90, 4\u2663 nur 80 und 2SA 70.'] });
  W('GR-ABR-03', 'Machst du mehr Stiche als versprochen, hei\u00dfen sie \u00dcberstiche und bringen ein paar Punkte extra.', {
    v: '@formel 420 + 30 = 450 | 4\u2660 erf\u00fcllt, 1 \u00dcberstich, Ergebnis', lab: 'score',
    q: ['Du spielst 2\u2665 und machst 9 Stiche. Wie viele \u00dcberstiche sind das?', '1', ['3', '2', '0'], '2\u2665 verspricht 8 Stiche. Einer mehr ist ein \u00dcberstich.'] });
  W('GR-ABR-04', 'Machst du weniger Stiche als versprochen, bist du gefallen und die Gegner schreiben Punkte.', {
    v: '@formel 10 \u2212 8 = 2 | versprochen in 4\u2660, gemacht, Faller | Zwei Faller kosten nicht in Gefahr 100, in Gefahr 200.', lab: 'score',
    q: ['Du bist in Gefahr und f\u00e4llst unkontriert einmal. Was kostet das?', '100', ['50', '200', '300'], 'In Gefahr kostet jeder unkontrierte Faller 100, sonst 50.'] });
  W('GR-ABR-05', 'Ein paar Ergebnisse kommen st\u00e4ndig vor. Wenn du sie auswendig kennst, merkst du sofort, ob sich ein Gebot lohnt.', {
    v: '@formel 620 \u2212 500 = 120 | ihr 4\u2660, dein 5\u2666 X mit 3 Fallern, gespart | Die Gegner sind in Gefahr, du nicht. Verlieren kann sich also lohnen.', lab: 'score',
    q: ['Was bringt 3SA genau erf\u00fcllt, nicht in Gefahr?', '400', ['420', '600', '300'], '100 Stichpunkte plus 300 Pr\u00e4mie. In Gefahr sind es 600.'] });
  W('GR-TURN-01', 'Im Turnier spielen alle dieselben Karten. Gute Karten helfen dir also nicht, es z\u00e4hlt nur, ob du mehr daraus machst als die anderen.', {
    v: '@formel 430 > 420 > 400 | 3SA plus 1, 4\u2665, 5\u2663 | Im Paarturnier reichen schon 10 Punkte Vorsprung, um den anderen Tisch zu schlagen.',
    q: ['Du spielst im Team (IMPs). Was ist wichtiger?', 'Den Kontrakt sicher erf\u00fcllen', ['Jeden \u00dcberstich mitnehmen', 'Immer Sans Atout spielen'], 'Ein \u00dcberstich bringt im Team fast nichts, ein gefallenes Vollspiel kostet viel. Im Paarturnier ist es andersherum.'] });
  W('GR-TURN-02', 'Im Team wird der Unterschied zwischen beiden Tischen in IMPs umgerechnet. Gro\u00dfe Unterschiede z\u00e4hlen dabei nicht unendlich viel mehr.', {
    v: '@formel 620 \u2212 170 = 450 | dein Team 4\u2660, die anderen 2\u2660 plus 2, 10 IMP', lab: 'imp',
    q: ['Dein Team macht 420, die Gegner am anderen Tisch 450 mit denselben Karten. Wie viele IMP verliert ihr?', '1', ['3', '0', '9'], 'Der Unterschied ist 30. Von 20 bis 40 gibt es 1 IMP.'] });
  W('GR-BEW-01', 'Mit Figurenpunkten misst du, wie stark dein Blatt ist: Ass 4, K\u00f6nig 3, Dame 2, Bube 1.', {
    v: '@blatt AD85.KB7.K92.D64 | So z\u00e4hlst du: 6 in Pik, 4 in Coeur, 3 in Karo, 2 in Treff. | f', lab: 'punkte' });
  W('GR-BEW-02', 'Lange Farben bringen Extrastiche. Deshalb gibt es ab der f\u00fcnften Karte je einen Punkt dazu.', {
    v: '@blatt AKB852.D7.964.83 | 10 Figurenpunkte und 2 L\u00e4ngenpunkte f\u00fcr die f\u00fcnfte und sechste Pik-Karte: 12 FL. | fl', lab: 'fl' });
  W('GR-BEW-03', 'Hast du mit dem Partner eine Trumpffarbe gefunden, sind kurze Nebenfarben etwas wert. Dort kannst du trumpfen.', {
    v: '@blatt KB7.A863.7.T9532 | Partner er\u00f6ffnet 1\u2660. Du hast 8 Figurenpunkte und 2 Punkte f\u00fcr das einzelne Karo: 10 FV. | f',
    q: ['Partner er\u00f6ffnet 1\u2665. Wie viele Verteilungspunkte hat dein Blatt?', '3', ['1', '2', '5'], 'Eine Chicane, also keine Karte in einer Farbe, z\u00e4hlt 3.', { h: 'KB852.D97.B8743.' }] });
  W('GR-BEW-04', 'Statt Punkte kannst du auch z\u00e4hlen, wie viele Stiche dein Blatt verliert. Schau nur auf die ersten drei Karten jeder Farbe.', {
    v: '@blatt AK753.K84.6.D972 | 1 Verlierer in Pik, 2 in Coeur, 1 in Karo, 2 in Treff: zusammen 6.', lab: 'ltc' });
  W('GR-BEW-05', 'Bei sehr langen Farben z\u00e4hlst du besser die Stiche, die dein Blatt ganz allein macht.', {
    v: '@blatt AKDB75.AK4.83.42 | 6 Stiche in Pik und 2 in Coeur: 8 Spielstiche.',
    q: ['Wie viele Spielstiche hat dieses Blatt mit Coeur als Trumpf?', '9', ['7', '8', '10'], 'Sieben Coeur-Stiche, dazu \u2660A und \u2666A. Damit er\u00f6ffnest du 2\u2666.', { h: 'A4.AKDB983.A6.75' }] });
  W('GR-BEW-06', 'Ausgeglichen hei\u00dft: Die Karten sind gleichm\u00e4\u00dfig auf alle Farben verteilt. Solche Bl\u00e4tter spielen gut ohne Trumpf.', {
    v: '@blatt KD7.A864.KB5.T93 | 3-4-3-3: ausgeglichen. | \n@blatt KD754.A8643.B.93 | 5-5-1-2: nicht ausgeglichen, denn Karo ist nur einmal da. |', lab: 'aus' });
  W('GR-BEW-07', 'Z\u00e4hl die Punkte beider Bl\u00e4tter zusammen. Daran siehst du, wie hoch ihr spielen k\u00f6nnt: Ab 25 reicht es meist zum Vollspiel.', {
    v: '@formel 14 + 11 = 25 | du, Partner, Vollspiel',
    q: ['Du hast 13 Punkte, Partner zeigt 6 bis 9. Fit gibt es keinen. Wo h\u00f6rt ihr auf?', 'In einem Teilkontrakt', ['Im Vollspiel', 'Im Schlemm'], 'Zusammen sind es h\u00f6chstens 22 Punkte. F\u00fcr ein Vollspiel fehlen mindestens drei.'] });
  W('GR-WAHR-01', 'Die Gegner haben ihre Karten selten genau gleich verteilt. Wer die h\u00e4ufigsten Verteilungen kennt, plant besser.', {
    lab: 'verteilung', q: ['Euch fehlen f\u00fcnf Tr\u00fcmpfe. Wie liegen sie am h\u00e4ufigsten?', '3-2', ['4-1', '5-0'], 'In 68 von 100 F\u00e4llen liegen sie 3-2. Eine ungerade Zahl teilt sich meist gleichm\u00e4\u00dfig.'] });
  W('GR-WAHR-02', 'Ein Schnitt klappt in der H\u00e4lfte der F\u00e4lle. Hast du zwei Chancen nacheinander, wird es viel besser.', {
    v: '@formel 50% + 25% = 75% | erster Schnitt sitzt, erster nicht aber zweiter, einer von beiden sitzt',
    q: ['Du brauchst nur einen von zwei Schnitten. Wie gut stehen die Chancen?', '75 %', ['50 %', '25 %', '100 %'], 'Schief geht es nur, wenn beide falsch sitzen: 50 % mal 50 % sind 25 %.'] });
  W('GR-WAHR-03', 'Fast jedes zweite Blatt ist ausgeglichen. Am h\u00e4ufigsten kommt 4-4-3-2 vor.', {
    v: '@blatt A853.KD74.B62.94 | 4-4-3-2, das h\u00e4ufigste Blatt \u00fcberhaupt. Etwa jedes f\u00fcnfte sieht so aus.',
    q: ['Was kommt \u00f6fter vor?', '4-4-3-2', ['4-3-3-3', '4-4-4-1'], '4-4-3-2 kommt in 21,6 % vor, das ganz gleichm\u00e4\u00dfige 4-3-3-3 nur in 10,5 %.'] });

  // ---------- Turnierregeln ----------
  W('TR-ALERT-01', 'Bedeutet ein Gebot etwas anderes, als man erwartet, warnt der Partner die Gegner mit der Alert-Karte.', {
    v: '@gebote Partner:2\u2666 Du:Alert | 2\u2666 ist bei Benjamin sehr stark und sagt nichts \u00fcber Karo. Also alertierst du, nicht dein Partner.',
    q: ['Du reizt ein k\u00fcnstliches Gebot. Wer alertiert?', 'Mein Partner', ['Ich selbst', 'Der Gegner links'], 'Der Partner alertiert, damit du an seiner Reaktion nichts ablesen musst. Erkl\u00e4rt wird die Absprache, nicht das Blatt.'] });
  W('TR-STOP-01', '\u00dcberspringst du eine Stufe, legst du die Stop-Karte. Der n\u00e4chste Gegner wartet dann etwa zehn Sekunden.', {
    v: '@gebote Du:Stop Du:3\u2665 Gegner:warten | Durch die Pause verr\u00e4t ein Z\u00f6gern nichts.',
    q: ['Nach 1\u2663 \u2013 Passe reizt du. Wof\u00fcr brauchst du die Stop-Karte?', '2\u2665', ['1\u2665', '2\u2663', '1SA'], '1\u2665 w\u00e4re m\u00f6glich gewesen, 2\u2665 ist also ein Sprung.'] });
  W('TR-UI-01', 'Z\u00f6gert dein Partner lange, darfst du das nicht ausnutzen. Du reizt so, als h\u00e4ttest du nichts gemerkt.', {
    q: ['Dein Partner denkt lange nach und passt dann. Dein Blatt ist grenzwertig, Passen w\u00e4re ganz normal. Was tust du?', 'Passen', ['Weiterreizen, er hat ja etwas', 'Ihn fragen, was er hat'], 'Das Z\u00f6gern hat verraten, dass er Werte hat. Diese Information darfst du nicht nutzen.'] });
  W('TR-UNG-01', 'Ist dein Gebot niedriger als das vorige, ist es ungen\u00fcgend. Dann ruft man die Turnierleitung, und meist wird es berichtigt.', {
    v: '@gebote West:1\u2660 Nord:1\u2665 | 1\u2665 liegt unter 1\u2660 und ist ungen\u00fcgend.',
    q: ['Dein rechter Gegner reizt 1\u2665 auf dein 1\u2660. Was darfst du?', 'Es annehmen oder die Turnierleitung rufen', ['Es selbst auf 2\u2665 \u00e4ndern', 'Ihn eine Runde aussetzen lassen'], 'Der N\u00e4chste am Zug darf das zu niedrige Gebot annehmen. Sonst entscheidet die Turnierleitung.'] });
  W('TR-UNG-02', 'Reizt jemand, bevor er dran ist, regelt das die Turnierleitung. Der n\u00e4chste Gegner darf das Gebot aber auch gelten lassen.', {
    q: ['Dein rechter Gegner reizt, obwohl er nicht dran ist. Was machst du zuerst?', 'Die Turnierleitung rufen', ['Einfach weiterreizen', 'Ihm die Karte zur\u00fcckgeben'], 'Reizt du einfach weiter, hast du das Gebot damit angenommen. Lass dir vorher deine M\u00f6glichkeiten erkl\u00e4ren.'] });
  W('TR-AUS-01', 'Spielt der falsche Gegner aus, darf der Alleinspieler aussuchen, wie es weitergeht.', {
    q: ['S\u00fcd ist Alleinspieler. Ost legt eine Karte offen hin. War Ost dran?', 'Nein, West spielt aus', ['Ja', 'Beide d\u00fcrfen'], 'Der linke Gegner des Alleinspielers spielt aus. S\u00fcd kann die Karte annehmen oder ablehnen.'] });
  W('TR-REV-01', 'Ein Revoke ist, wenn du eine Farbe nicht bedienst, obwohl du sie noch hast. Das kostet meist einen oder zwei Stiche.', {
    f: { h: '.2.3.|..A5.|.5.K.|.A.7.', tr: '\u2660', offen: 1, falsch: 1, e: 'Karo wird gespielt. Achte auf S\u00fcd.', z: ['N \u26663 \u2666A \u26655 \u26667 | S\u00fcd wirft \u26655 ab, obwohl noch \u2666K in der Hand ist. Das ist ein Revoke.'] },
    q: ['Du merkst deinen Revoke sofort, noch niemand hat weitergespielt. Was gilt?', 'Ich darf ihn berichtigen', ['Der Stich ist verloren', 'Das Board wird neu gegeben'], 'Bis deine Seite zum n\u00e4chsten Stich spielt, kannst du es berichtigen. Bei einem Gegenspieler kann die falsche Karte Strafkarte werden.'] });
  W('TR-STRAF-01', 'Zeigt ein Gegenspieler aus Versehen eine Karte, bleibt sie offen liegen und muss bei der ersten Gelegenheit gespielt werden.', {
    v: '@karten \u2665D | liegt offen | Sobald Coeur gespielt wird, muss die Dame fallen.',
    q: ['Dem Alleinspieler f\u00e4llt eine Karte aus der Hand. Wird sie Strafkarte?', 'Nein', ['Ja'], 'Strafkarten gibt es nur f\u00fcr Gegenspieler. Der Alleinspieler schadet sich ja nur selbst.'] });
  W('TR-DUMMY-01', 'Der Dummy legt seine Karten hin und spielt nicht mit. Er darf seinem Partner nur helfen, Regelfehler zu vermeiden.', {
    q: ['Was darf der Dummy sagen?', '\u201eKein Karo mehr, Partner?\u201c', ['\u201eSpiel jetzt Trumpf!\u201c', '\u201eDa ist noch ein Schnitt drin.\u201c'], 'Vor einem Revoke darf er warnen. Tipps zum Spiel sind verboten.'] });
  W('TR-CLAIM-01', 'Ist alles klar, musst du nicht jeden Stich ausspielen. Du zeigst deine Karten und sagst, wie du den Rest machst.', {
    v: '@blatt AK..A.A | \u201eIch ziehe die Tr\u00fcmpfe, der Rest ist hoch.\u201c',
    q: ['Was geh\u00f6rt zu einem Claim immer dazu?', 'Ein klarer Spielplan', ['Die Zustimmung des Dummys', 'Mindestens zehn Stiche'], 'Sagst du nichts zu einem fehlenden Trumpf, entscheidet die Turnierleitung im Zweifel gegen dich.'] });
  W('TR-KOKA-01', 'Auf der Konventionskarte steht, was ihr spielt. So k\u00f6nnen die Gegner nachsehen, ohne zu fragen.', {
    v: '@gebote 1SA:15\u201317 2\u2663:Benjamin 2\u2665:schwach | Drei Dinge, die Gegner fast immer wissen wollen.',
    q: ['F\u00fcr wen liegt die Konventionskarte am Tisch?', 'F\u00fcr die Gegner', ['F\u00fcr mich zum Nachsehen', 'F\u00fcr die Zuschauer'], 'Deine eigene Karte darfst du w\u00e4hrend der Reizung nicht als Ged\u00e4chtnishilfe benutzen.'] });

  // ---------- Ausspiel ----------
  W('AM-WAHL-01', 'Gegen Sans Atout willst du deine lange Farbe hochspielen. Fang mit deiner l\u00e4ngsten und besten Farbe an.', {
    q: ['Der Gegner spielt 3SA. Welche Farbe greifst du an?', 'Coeur', ['Pik', 'Karo', 'Treff'], 'F\u00fcnf Karten mit K D B. Ist das Ass weg, hast du vier Stiche. \u2666A bringt dich wieder ans Spiel.', { h: '73.KDB64.A82.954' }], l: 'ueben/ausspiel' });
  W('AM-WAHL-02', 'Gegen einen Farbkontrakt willst du vor allem nichts verschenken. Am besten ist eine Folge hoher Karten.', {
    q: ['Der Gegner spielt 4\u2660. Was spielst du aus?', '\u2665K', ['\u2666A', '\u26632', '\u26602'], 'K D 10 ist stark und sicher. Ein Ass ohne K\u00f6nig verschenkt oft einen Stich, und unter der Treff-Dame auszuspielen ist gef\u00e4hrlich.', { h: '852.KDT4.A73.D62' }], l: 'ueben/ausspiel' });
  W('AM-WAHL-03', 'Die Reizung verr\u00e4t dir oft das beste Ausspiel. H\u00f6r zu, was die Gegner erz\u00e4hlen.', {
    q: ['Der Alleinspieler hat Coeur und Karo gezeigt, der Tisch hat sich lustlos f\u00fcr Coeur entschieden. Was spielst du aus?', 'Trumpf', ['Ein leeres Ass', 'Karo'], 'Der Tisch ist kurz in Karo und will dort trumpfen. Jede Trumpfrunde nimmt ihm eine Gelegenheit.', { a: 'S\u00fcd:1\u2665 Nord:1SA S\u00fcd:2\u2666 Nord:2\u2665' }], l: 'ueben/ausspiel' });
  W('AM-AUS-01', 'Hast du mehrere hohe Karten hintereinander, spielst du die h\u00f6chste davon aus.', {
    v: '@karten \u2665K* \u2665D \u2665B \u26655 | ausspielen, , , | K, D und B sind gleich stark. F\u00e4llt das Ass, sind Dame und Bube hoch.',
    q: ['Tippe die Karte an, die du ausspielst.', 'D', [], 'D B 10 ist eine geschlossene Folge. Du spielst die h\u00f6chste.', { tap: '\u2666 D B 10 4' }] });
  W('AM-AUS-02', 'Ohne Folge hoher Karten spielst du gegen Sans Atout die vierte Karte von oben. Daraus kann dein Partner viel ablesen.', {
    v: '@karten \u2660K \u266010 \u26607 \u26605* \u26603 | 1, 2, 3, 4, 5 | Von oben gez\u00e4hlt ist die 5 die vierte Karte.', lab: 'vierte' });
  W('AM-AUS-03', 'Mit kleinen Karten kannst du dem Partner entweder deine L\u00e4nge oder eine Figur zeigen. Einigt euch auf eines von beidem.', {
    v: '@karten \u2663K \u26637 \u26633* | , , klein | Figurenanzeige: Klein hei\u00dft \u201eIch habe eine Figur\u201c.',
    q: ['Ihr spielt Figurenanzeige. Partner spielt \u26669 aus. Was hei\u00dft das?', 'Keine Figur in Karo', ['Eine Figur in Karo', 'Genau zwei Karos'], 'Hoch bedeutet hier: Da ist nichts, such lieber woanders.'] });
  W('AM-AUS-04', 'Hat dein Partner eine Farbe gereizt, spielst du sie meist aus. Von zwei Karten nimmst du die h\u00f6here.', {
    q: ['Partner hat Karo gereizt. Tippe deine Ausspielkarte an.', '9', [], 'Von zwei Karten zuerst die h\u00f6here, danach die kleinere. So wei\u00df der Partner, dass du nur zwei hattest.', { tap: '\u2666 9 4' }] });
  W('AM-AUS-05', 'Gegen Farbkontrakte zeigst du mit der dritten oder f\u00fcnften Karte von oben, wie lang deine Farbe ist.', {
    v: '@karten \u26658 \u26655 \u26653* \u26652 | 1, 2, 3, 4 | Von vier Karten ist es die dritte.', lab: 'dritte' });
  W('AM-AUS-06', 'Manche Paare machen es andersherum und spielen die zweite oder vierte Karte aus.', {
    q: ['Du spielst Zweite/Vierte und hast nur zwei Treff. Welche Karte?', '2', [], 'Von zwei Karten ist die zweite die kleinere. Bei Dritte/F\u00fcnfte w\u00e4re es die 9.', { tap: '\u2663 9 2' }] });
  W('AM-AUS-07', 'Von Ass und K\u00f6nig spielst du bei uns das Ass aus. Partner darf dann mit dem K\u00f6nig rechnen.', {
    q: ['Tippe deine Ausspielkarte an.', 'A', [], 'Die h\u00f6chste der Folge. Manche Paare nehmen den K\u00f6nig, das m\u00fcsst ihr absprechen.', { tap: '\u2660 A K 6' }] });
  W('AM-AUS-08', 'Bei Rusinow spielt man nicht die h\u00f6chste, sondern die zweith\u00f6chste Karte einer Folge aus. Im Club macht das niemand.', {
    q: ['Welche Karte w\u00e4re es bei Rusinow?', 'D', [], 'Aus K D spielt man bei Rusinow die Dame, im Club dagegen den K\u00f6nig.', { tap: '\u2660 K D 7' }] });
  W('AM-AUS-09', 'Hast du nur kleine Karten, gibt es zwei Gewohnheiten: die mittlere zuerst oder die h\u00f6chste zuerst.', {
    q: ['Ihr spielt MUD, also die mittlere zuerst. Tippe sie an.', '6', [], 'Erst die 6, dann die 8. Partner sieht: Es sind drei kleine Karten.', { tap: '\u2663 8 6 3' }] });

  // ---------- Markierung ----------
  W('AM-MARK-01', 'Mit deinen kleinen Karten kannst du dem Partner etwas erz\u00e4hlen. Stiche gehen aber immer vor.', {
    v: '@karten \u26606 \u26604 \u26603 \u26602 | hoch, , , niedrig | Hoch und niedrig sind relativ. Hier ist die 6 deine hohe Karte.',
    q: ['Partner spielt klein aus, du bist als Dritter dran und hast \u2665K 8 2. Der Tisch hat nur kleine Karten. Was legst du?', '\u2665K', ['\u26658 als positive Marke', '\u26652 als L\u00e4ngenmarke'], 'Hier geht es um den Stich, nicht um eine Marke. Die dritte Hand spielt hoch.'], l: 'ueben/markieren' });
  W('AM-MARK-02', 'Partner spielt eine Figur, und du sagst mit deiner Karte: hoch hei\u00dft \u201eweiter so\u201c, niedrig hei\u00dft \u201elieber nicht\u201c.', {
    v: '@tisch \u2660 | du:O | N:7 5 2 | W:A* | O:D 6* 3 | S:? ? | Partner legt das Ass, du gibst die 6: Bitte weiterspielen.',
    q: ['Partner spielt \u2663A aus, am Tisch liegen \u26638 6 5. Was gibst du?', '3', [], 'Ohne Figur gibst du deine kleinste Karte. Partner soll wechseln.', { tap: '\u2663 9 7 3' }], l: 'ueben/markieren' });
  W('AM-MARK-03', 'Spielt der Gegner eine lange Farbe, zeigst du deine L\u00e4nge: erst hoch, dann niedrig hei\u00dft gerade Anzahl.', {
    v: '@karten \u26668* \u26662 | zuerst, danach | Zwei Karten, also gerade: hoch, dann niedrig.\n@karten \u26668 \u26665 \u26663* | , danach, zuerst | Drei Karten, also ungerade: niedrig, dann h\u00f6her.', lab: 'laenge' });
  W('AM-MARK-04', 'Mit Lavinthal zeigst du, welche von zwei Farben du magst: hohe Karte f\u00fcr die h\u00f6here Farbe, niedrige f\u00fcr die niedrigere.', {
    v: '@karten \u26669* \u26663 | ich will Pik, ich will Treff | Coeur ist Trumpf, Partner sticht gleich dein Karo. \u00dcbrig bleiben Pik und Treff.',
    q: ['\u2665 ist Trumpf. Du gibst dem Partner einen Karo-Schnapper und hast \u2663A. Welches Karo spielst du?', '3', [], '\u00dcbrig sind Pik und Treff. Treff ist die niedrigere Farbe, also die niedrigste Karte.', { tap: '\u2666 10 8 3' }], l: 'ueben/markieren' });
  W('AM-MARK-05', 'Beim ersten Abwurf zeigt man, welche Farbe man haben m\u00f6chte. Daf\u00fcr gibt es mehrere Systeme, im Club gilt Lavinthal.', {
    v: '@karten \u26662 | erster Abwurf | Gespielt wird Coeur, du hast keins. Lavinthal: \u00dcbrig sind Pik und Treff, die kleine Karte hei\u00dft \u201eTreff bitte\u201c.',
    q: ['Es wird Treff gespielt, du hast keins mehr und wirfst \u26669 ab. Was willst du bei Lavinthal?', 'Pik', ['Coeur', 'Karo'], '\u00dcbrig sind Pik und Coeur. Die hohe Karte meint die h\u00f6here Farbe.'] });
  W('AM-MARK-06', 'Es gibt noch ein paar Spezialmarken. Benutze sie nur, wenn du sie mit dem Partner besprochen hast.', {
    v: '@karten \u26607* \u26603 \u26602 | zuerst, danach, | Trumpfecho: Erst die 7, dann eine kleinere. Das zeigt genau drei Tr\u00fcmpfe.',
    q: ['Ihr habt das Trumpfecho abgesprochen. Partner gibt im Trumpf erst \u26658, dann \u26654. Was hei\u00dft das?', 'Er hat drei Tr\u00fcmpfe', ['Er hat nur zwei Tr\u00fcmpfe', 'Er hat die Dame'], 'Oft hei\u00dft es zus\u00e4tzlich: Ich kann noch etwas schnappen.'] });
  W('AM-MARK-07', 'Spielt der Alleinspieler selbst eine Farbe, sagst du deinem Partner, wie viele Karten du darin hast.', {
    q: ['Der Alleinspieler spielt Treff. Welche Karte gibst du zuerst?', '7', [], 'Zwei Karten sind eine gerade Anzahl, also erst hoch, dann niedrig.', { tap: '\u2663 7 4' }], l: 'ueben/markieren' });
  W('AM-MARK-08', 'Das ist der Spickzettel: So spielen und markieren wir im Club.', {
    v: '@karten \u2665K* \u2665D \u26654 | Folge: die h\u00f6chste\n@karten \u2660D \u26609 \u26606 \u26604* \u26602 | gegen SA: , , , die vierte,\n@karten \u26639* \u26633 | gerade: erst hoch, dann niedrig',
    q: ['Partner spielt \u2660A aus und du gibst die 2. Was sagst du damit?', 'Bitte wechseln', ['Bitte weiterspielen', 'Ich habe zwei Karten'], 'Niedrig ist negativ. Hoch w\u00e4re \u201eweiter so\u201c.'], l: 'ueben/markieren' });

  // ---------- Begriffe ohne eigenen Haupteintrag ----------
  W('GL-CHICANE', 'Du hast in einer Farbe gar keine Karte.', { v: '@blatt KD842.A763.T985. | Keine einzige Treff-Karte.' });
  W('GL-DOUBLE', 'Du hast in einer Farbe genau zwei Karten.', { v: '@karten \u26658 \u26653 | , | Mehr Coeur hast du nicht.' });
  W('GL-SINGLE', 'Du hast in einer Farbe genau eine Karte.', { v: '@karten \u26666 | | Dein einziges Karo. Danach kannst du trumpfen.' });
  W('GL-FIT', 'Du und dein Partner habt zusammen mindestens acht Karten in einer Farbe.', { v: '@tisch \u2660 | N:D 8 4 | S:A K 9 6 2 | 5 + 3 = 8 Karten. Pik passt als Trumpf.' });
  W('GL-GABEL', 'Zwei hohe Karten mit einer L\u00fccke dazwischen. Der Gegner sollte nicht hineinspielen m\u00fcssen.', { v: '@karten \u2663A \u2663D | , | Der K\u00f6nig fehlt. Wird dir Treff zugespielt, machst du beide Stiche.' });
  W('GL-STOPPER', 'Eine Karte, die verhindert, dass die Gegner eine Farbe einfach durchspielen.', { v: '@karten \u2660K \u26605 | , | Der K\u00f6nig h\u00e4lt sp\u00e4testens in der zweiten Runde, wenn der Gegner in ihn hineinspielt.' });
  W('GL-TEILER', 'Wer Teiler ist, reizt zuerst. Er steht auf dem Board.', { v: '@gebote Nord:zuerst Ost:dann S\u00fcd:dann West:zuletzt | Auf Board 1 ist immer Nord Teiler.' });
})(window);
// Eigener einfacher Satz f\u00fcr Begriffe, deren Haupteintrag etwas Gr\u00f6\u00dferes erkl\u00e4rt; das Beispiel kommt trotzdem von dort
(function (G) {
  G.WissenKurz = {
    'GL-ALLEINSPIELER': 'Der Alleinspieler spielt zwei H\u00e4nde: seine eigene und die offene am Tisch. Er hat die Farbe des Kontrakts zuerst genannt.',
    'GL-KONTRAKT': 'Der Kontrakt ist das letzte Gebot. 4\u2665 hei\u00dft zum Beispiel: zehn Stiche mit Coeur als Trumpf.',
    'GL-BENJAMIN': 'Benjamin ist unsere Absprache f\u00fcr starke Bl\u00e4tter: 2\u2663 ist sehr stark, 2\u2666 noch st\u00e4rker.',
    'GL-BLOCKADE': 'Eine Farbe ist blockiert, wenn die hohen Karten in der falschen Hand liegen und du an die kleinen nicht mehr herankommst.',
    'GL-BOARD': 'Ein Board ist die Mappe mit den vier H\u00e4nden. Darauf steht auch, wer zuerst reizt und wer in Gefahr ist.',
    'GL-CUEBID': 'Du reizt die Farbe der Gegner. Das ist nie ernst gemeint, sondern sagt: \u201ePartner, ich bin stark.\u201c Vor einem Schlemm zeigt ein Cue-Bid eine Kontrolle.',
    'GL-DUCKEN': 'Ducken hei\u00dft: Du gibst mit Absicht einen Stich ab, weil es dir sp\u00e4ter mehr bringt.',
    'GL-FL': 'FL sind Figurenpunkte plus Punkte f\u00fcr lange Farben. FV sind Figurenpunkte plus Punkte f\u00fcr kurze Farben, sobald ihr eine Trumpffarbe habt.',
    'GL-FALLER': 'Jeder Stich, der dir zum Kontrakt fehlt, ist ein Faller. Daf\u00fcr bekommen die Gegner Punkte.',
    'GL-FORCIEREND': 'Forcierend hei\u00dft: Dein Partner darf jetzt nicht passen.',
    'GL-KEYCARD': 'F\u00fcnf Karten z\u00e4hlen als Key Cards: die vier Asse und der K\u00f6nig der Trumpffarbe.',
    'GL-KONTROLLE': 'Mit einer Kontrolle verlierst du in einer Farbe nicht gleich zwei Stiche. Das kann ein Ass oder ein K\u00f6nig sein, oder du hast dort h\u00f6chstens eine Karte.',
    'GL-OPFER': 'Du reizt mit Absicht zu hoch. Die Punkte f\u00fcr die Faller sind dann weniger, als die Gegner f\u00fcr ihren Kontrakt bekommen h\u00e4tten.',
    'GL-PARTIE': 'Ein Vollspiel ist ein Kontrakt mit mindestens 100 Stichpunkten: 3SA, 4\u2665, 4\u2660, 5\u2663 oder 5\u2666.',
    'GL-RELAIS': 'Ein Relais sagt nichts \u00fcber deine Karten. Es hei\u00dft nur: \u201ePartner, erz\u00e4hl weiter.\u201c',
    'GL-REVERS': 'Du nennst als Er\u00f6ffner eine zweite Farbe, die h\u00f6her ist als deine erste, und das auf der Zweierstufe. Das verspricht mindestens 16 Punkte.',
    'GL-RUFFSLUFF': 'Der Gegner spielt eine Farbe, die weder du noch der Tisch hat. Du stichst in einer Hand und wirfst in der anderen einen Verlierer ab.',
    'GL-SCHNAPPER': 'Du kannst nicht bedienen und nimmst den Stich mit einem Trumpf. Das ist ein Schnapper.',
    'GL-SEMIFORCING': 'Semiforcing hei\u00dft: Dieses Blatt macht fast allein ein Vollspiel. Der Partner soll darum antworten, auch wenn er schwach ist.',
    'GL-SEQUENZ': 'Eine Sequenz sind hohe Karten direkt hintereinander, zum Beispiel K\u00f6nig, Dame, Bube.',
    'GL-VERLIERER': 'Ein Verlierer ist eine Karte, mit der du einen Stich abgeben musst, wenn dir nichts einf\u00e4llt.',
    'GL-UEBERGANG': 'Ein \u00dcbergang ist eine Karte, mit der du von deiner Hand an den Tisch kommst oder zur\u00fcck.'
  };
})(window);
