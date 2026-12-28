/* Beispiele zur Wissensdatenbank, Teil 2: Reizung und Konventionen. Aufbau siehe wissen-bsp1.js */
(function (G) {
  'use strict';
  var W = G.WissenW, R = 'ueben/reizen';

  // ---------- Grunds\u00e4tze und Er\u00f6ffnungen ----------
  W('RZ-GRUND-01', 'In der Reizung kl\u00e4rt ihr zwei Fragen: Haben wir eine gemeinsame Farbe? Und wie stark sind wir zusammen?', {
    v: '@gebote Du:1\u2665 Partner:3\u2665 Du:4\u2665 | Farbe gefunden, St\u00e4rke gezeigt, Vollspiel angesagt.',
    q: ['Du hast f\u00fcnf Pik, Partner hat drei. Habt ihr einen Fit?', 'Ja', ['Nein'], '5 + 3 = 8. Ab acht gemeinsamen Karten ist eine Farbe als Trumpf gut.'] });
  W('RZ-GRUND-02', 'Bei jedem Gebot solltest du wissen: Darf mein Partner jetzt passen oder nicht?', {
    v: '@gebote Partner:1\u2666 Du:1\u2660 | Neue Farbe von dir: Partner muss weiterreizen.\n@gebote Partner:1\u2660 Du:2\u2660 | Hebung: Partner darf passen.',
    q: ['Du hast 1\u2663 er\u00f6ffnet, Partner antwortet 1\u2665. Darfst du passen?', 'Nein', ['Ja'], 'Eine neue Farbe des Antwortenden ist forcierend. Er kann sehr stark sein.'] });
  W('RZ-GRUND-03', 'Wer das Blatt des Partners schon genau kennt, entscheidet. Diesen Spieler nennt man Kapit\u00e4n.', {
    v: '@gebote Partner:1SA Du:3SA | Partner hat 15 bis 17 gezeigt. Du rechnest zusammen und entscheidest.',
    q: ['Du er\u00f6ffnest 1SA, Partner reizt 3SA. Du hast 17 Punkte. Was tust du?', 'Passe', ['4SA', '6SA'], 'Partner kennt deine St\u00e4rke schon und hat entschieden. Er ist der Kapit\u00e4n.'] });
  W('RZ-ER-01', 'Ab 12 Figurenpunkten er\u00f6ffnest du. Mit etwas weniger nur, wenn du eine sch\u00f6ne lange Farbe hast.', {
    v: '@blatt AD864.K73.D52.B4 | 12 Figurenpunkte: Du er\u00f6ffnest 1\u2660. | f', l: R,
    q: ['Du bist als Erster dran. Was tust du?', 'Passe', ['1\u2660', '1\u2666', '1SA'], 'Nur 9 Figurenpunkte und keine lange Farbe. Du wartest ab.', { h: 'K853.A74.D52.964' }] });
  W('RZ-ER-02', 'So findest du die Er\u00f6ffnung: Erst Punkte z\u00e4hlen, dann schauen, ob das Blatt ausgeglichen ist, dann die l\u00e4ngste Farbe suchen.', {
    v: '@gebote 15\u201317:1SA 5er-Coeur:1\u2665 5er-Pik:1\u2660 sonst:1\u2663 oder:1\u2666 | Die f\u00fcnf h\u00e4ufigsten Er\u00f6ffnungen', lab: 'eroeffnung', l: R });
  W('RZ-ER-03', 'F\u00fcnf Karten in Pik oder Coeur gehen vor. Hast du die nicht, nimmst du die l\u00e4ngere von Karo und Treff.', {
    v: '@blatt K874.AD63.95.AT4 | 13 Punkte, keine f\u00fcnf Karten in Pik oder Coeur, Treff ist l\u00e4nger als Karo: 1\u2663.', lab: 'eroeffnung', l: R,
    q: ['Was er\u00f6ffnest du?', '1\u2660', ['1\u2665', '1SA', '1\u2663'], 'Zwei F\u00fcnferfarben: Du beginnst mit der h\u00f6heren.', { h: 'AT765.KD943.8.K2' }] });
  W('RZ-ER-04', '1\u2663 und 1\u2666 er\u00f6ffnest du, wenn du keine f\u00fcnf Karten in Pik oder Coeur hast und 1SA nicht passt.', {
    v: '@blatt K85.AD4.B74.KB93 | 14 Punkte, ausgeglichen. Zu wenig f\u00fcr 1SA, also 1\u2663.', l: R,
    q: ['Was er\u00f6ffnest du?', '1\u2666', ['1\u2663', '1\u2665', '1SA'], 'Vier Karos und vier Treffs: Dann beginnst du mit 1\u2666.', { h: 'K7.D86.AK93.B854' }] });
  W('RZ-ER-05', '1\u2665 und 1\u2660 versprechen mindestens f\u00fcnf Karten in der Farbe.', {
    v: '@blatt A7.KDB84.K63.852 | 13 Punkte und f\u00fcnf Coeurs: 1\u2665.', l: R,
    q: ['Was er\u00f6ffnest du?', '1\u2663', ['1\u2660', '1\u2665', '1SA'], 'In Pik hast du nur vier Karten. F\u00fcr 1\u2660 brauchst du f\u00fcnf.', { h: 'AD84.K6.753.AB92' }] });
  W('RZ-ER-06', '1SA zeigt 15 bis 17 Punkte und ein ausgeglichenes Blatt. Das ist das genaueste Gebot im Bridge.', {
    v: '@blatt KD7.AB84.K93.AB5 | 18 Punkte: Das ist schon zu stark. | f\n@blatt KD7.AB84.K93.K65 | 16 Punkte: So sieht 1SA aus. | f', l: R,
    q: ['Er\u00f6ffnest du 1SA?', 'Nein, 1\u2666', ['Ja', 'Nein, Passe'], '15 Punkte w\u00e4ren richtig, aber das einzelne Pik passt nicht zu 1SA.', { h: '4.KD85.AKB73.D62' }] });
  W('RZ-ER-07', '2SA zeigt 20 bis 21 Punkte und ein ausgeglichenes Blatt.', {
    v: '@blatt AD7.KD84.AK3.KB5 | 22 Punkte: Das ist zu stark, daf\u00fcr gibt es 2\u2663 und danach 2SA. | f\n@blatt AD7.KD84.AK3.D85 | 20 Punkte: 2SA. | f', l: R,
    q: ['Partner er\u00f6ffnet 2SA, du hast 5 Punkte und ein flaches Blatt. Was reizt du?', '3SA', ['Passe', '4SA'], '20 + 5 = 25. Das reicht f\u00fcr das Vollspiel.'] });
  W('RZ-ER-11', 'Mit einer sehr langen Farbe und wenig Punkten springst du gleich hoch. So haben die Gegner kaum noch Platz zum Reizen.', {
    v: '@blatt 6.KDB9853.T84.72 | Sieben Coeurs und nur 6 Punkte: 3\u2665.', l: R,
    q: ['Was er\u00f6ffnest du?', '3\u2660', ['1\u2660', 'Passe', '4\u2660'], 'Sieben gute Piks und nur 7 Punkte. Du machst den Gegnern das Leben schwer.', { h: 'AD98642.75.B83.4' }] });
  W('RZ-ER-12', 'Als dritte Hand darfst du leichter er\u00f6ffnen, denn dein Partner hat schon gepasst. Als vierte Hand schaust du auf deine Pik-Karten.', {
    v: '@formel 12 + 2 = 14 | Punkte, Pik-Karten, zu wenig | Vierte Hand: Erst ab 15 er\u00f6ffnest du, sonst passt du.', l: R,
    q: ['Alle drei haben gepasst. Er\u00f6ffnest du?', 'Ja, 1\u2660', ['Nein, Passe'], '11 Punkte und f\u00fcnf Pik-Karten ergeben 16. Das ist mehr als 15.', { h: 'AD942.K75.D63.84' }] });

  // ---------- Antworten ----------
  W('RZ-ANT-01', 'Ab 6 Punkten antwortest du deinem Partner. Passt seine Farbe zu dir, zeigst du das sofort.', {
    v: '@gebote Partner:1\u2660 Du:2\u2660 | Drei Piks und 6 bis 10 Punkte: Du hebst.', l: R,
    q: ['Partner er\u00f6ffnet 1\u2665. Was antwortest du?', '1\u2660', ['Passe', '1SA', '2\u2660'], 'Acht Punkte und vier Pik-Karten. Auf der Einerstufe reicht das f\u00fcr eine neue Farbe.', { h: 'KB84.63.A752.965', a: 'Partner:1\u2665 Du:?' }] });
  W('RZ-ANT-UF-01', 'Partner hat 1\u2663 er\u00f6ffnet. Zuerst suchst du nach einer gemeinsamen Farbe in Pik oder Coeur.', {
    v: '@gebote Partner:1\u2663 Du:1\u2665 | Du hast vier Coeurs und mindestens 6 Punkte.', l: R,
    q: ['Was antwortest du?', '1\u2665', ['1\u2660', '1SA', '2\u2663'], 'Du hast vier Coeurs und vier Piks. Dann nennst du zuerst die billigere Farbe.', { h: 'KD75.A964.83.752', a: 'Partner:1\u2663 Du:?' }] });
  W('RZ-ANT-UF-02', 'Auf 1\u2666 antwortest du genauso: erst Pik und Coeur, dann Sans Atout oder Karo.', {
    v: '@gebote Partner:1\u2666 Du:2SA | 11 bis 12 Punkte, ausgeglichen, keine vier Karten in Pik oder Coeur.', l: R,
    q: ['Was antwortest du?', '1SA', ['Passe', '2\u2663', '2SA'], '9 Punkte und keine vier Karten in Pik oder Coeur. F\u00fcr 2\u2663 brauchst du 11.', { h: 'K75.D86.84.KB753', a: 'Partner:1\u2666 Du:?' }] });
  W('RZ-ANT-OF-01', 'Auf 1\u2665 reichen dir drei Coeurs, denn dein Partner hat schon f\u00fcnf. Je st\u00e4rker du bist, desto h\u00f6her hebst du.', {
    v: '@gebote 6\u201310:2\u2665 11\u201312:3\u2665 13\u201314:4\u2665 | So zeigst du deine St\u00e4rke mit Fit.', l: R,
    q: ['Was antwortest du?', '3\u2665', ['2\u2665', '4\u2665', '1SA'], '10 Figurenpunkte und 1 Punkt f\u00fcr das Double, mit drei Coeurs: Das l\u00e4dt zum Vollspiel ein.', { h: 'A8.KB4.D9642.952', a: 'Partner:1\u2665 Du:?' }] });
  W('RZ-ANT-OF-02', 'Auf 1\u2660 hebst du mit drei Piks. F\u00fcr 2\u2665 brauchst du f\u00fcnf Coeurs und mindestens 11 Punkte.', {
    v: '@gebote 6\u201310:2\u2660 11\u201312:3\u2660 13\u201314:4\u2660 | Mit Fit in Pik', l: R,
    q: ['Was antwortest du?', '2\u2660', ['Passe', '1SA', '3\u2660'], 'Drei Piks und 8 Punkte mit Verteilung. Du hebst einmal.', { h: 'D74.K8.B9653.B62', a: 'Partner:1\u2660 Du:?' }] });
  W('RZ-ANT-OF-03', 'Mit einem sehr starken Blatt springst du nicht gleich ins Vollspiel, sonst passt der Partner. Nimm einen Umweg.', {
    v: '@gebote Partner:1\u2660 Du:2\u2666 Partner:2\u2660 Du:4\u2660 | Erst eine neue Farbe, dann Pik: So klingt es st\u00e4rker als sofort 4\u2660.', l: R,
    q: ['Was antwortest du?', '2\u2666', ['4\u2660', '3\u2660', '2\u2660'], '18 Punkte und Fit. 4\u2660 w\u00fcrde nur 13 bis 14 zeigen. Also erst 2\u2666, das muss der Partner beantworten.', { h: 'KB4.A7.AKB85.D62', a: 'Partner:1\u2660 Du:?' }] });
  W('RZ-ANT-OF-04', 'Hast du schon gepasst, kann dein Partner sehr leicht er\u00f6ffnet haben. Drury fragt vorsichtig nach, ohne zu hoch zu kommen.', {
    v: '@gebote Du:Passe Partner:1\u2660 Du:2\u2663 Partner:2\u2666 | 2\u2663 hei\u00dft: \u201eIch habe Fit und fast eine Er\u00f6ffnung.\u201c 2\u2666 hei\u00dft: \u201eIch war leicht.\u201c',
    q: ['Partner hat nach Drury 2\u2666 geantwortet, also eine leichte Er\u00f6ffnung. Du hast 11 Punkte und Pik-Fit. Was nun?', '2\u2660', ['4\u2660', '3SA'], 'Mit einer leichten Er\u00f6ffnung reicht es nicht. Ihr bleibt niedrig.'] });
  W('RZ-ANT-04', 'Ein Sprung in Pik oder Coeur zeigt bei uns ein schwaches Blatt mit sechs Karten.', {
    v: '@blatt 74.KD9863.B5.842 | Partner er\u00f6ffnet 1\u2663: Du springst auf 2\u2665.', l: R,
    q: ['Was antwortest du?', '2\u2660', ['1\u2660', 'Passe', '3\u2660'], 'Sechs Piks und 6 Punkte: Mit dem Sprung sagst du alles auf einmal.', { h: 'KDT864.73.B52.94', a: 'Partner:1\u2666 Du:?' }] });
  W('RZ-ANT-05', '1SA als Antwort hei\u00dft: \u201eIch habe 6 bis 10 Punkte, aber nichts Besseres zu sagen.\u201c', {
    v: '@blatt 83.K74.D965.KB82 | Partner er\u00f6ffnet 1\u2660: F\u00fcr eine neue Farbe auf der Zweierstufe bist du zu schwach. Also 1SA.', l: R,
    q: ['Darf dein Partner auf 1SA passen?', 'Ja', ['Nein'], '1SA ist nach oben begrenzt, damit darf er zufrieden sein.', { a: 'Partner:1\u2660 Du:1SA Partner:?' }] });
  W('RZ-ANT-06', '2SA l\u00e4dt mit 11 bis 12 Punkten ein, 3SA zeigt 13 bis 15. Beides sagt: ausgeglichen, kein Fit.', {
    v: '@formel 11 + 14 = 25 | du mit 2SA, Partner, reicht f\u00fcr 3SA', l: R,
    q: ['Was antwortest du?', '3SA', ['2SA', '1SA', '2\u2666'], '14 Punkte und ausgeglichen, ohne vier Karten in Pik oder Coeur.', { h: 'KD5.A84.K963.D74', a: 'Partner:1\u2663 Du:?' }] });

  // ---------- Wiedergebot und Folgereizung ----------
  W('RZ-WG-01', 'Mit deinem zweiten Gebot erz\u00e4hlst du mehr: Bist du stark oder schwach? Hast du eine lange Farbe oder zwei?', {
    v: '@formel 12\u201315 16\u201318 19+ | schwach, mittel, stark | In diese drei Stufen teilst du dein Blatt ein.', l: R,
    q: ['Was reizt du jetzt?', '2\u2665', ['1SA', '2\u2663', '1\u2660'], 'Vier Coeurs f\u00fcr den Partner und wenig Extras. Den Fit zu zeigen geht vor.', { h: 'A6.KB85.742.A963', a: 'Du:1\u2663 Partner:1\u2665 Du:?' }] });
  W('RZ-WG-02', 'Mit einem ausgeglichenen Blatt reizt du als Zweites Sans Atout: ohne Sprung schwach, mit Sprung stark.', {
    v: '@gebote 12\u201314:1SA 15\u201317:\u2014 18\u201319:2SA | Mit 15 bis 17 h\u00e4ttest du schon 1SA er\u00f6ffnet.', l: R,
    q: ['Was reizt du jetzt?', '2SA', ['1SA', '3SA', '2\u2663'], '18 Punkte, ausgeglichen: Du springst in 2SA.', { h: 'AB4.KD5.K73.AB62', a: 'Du:1\u2663 Partner:1\u2660 Du:?' }] });
  W('RZ-WG-03', 'Reizt du deine Farbe noch einmal, hast du meist sechs Karten. Mit einem starken Blatt springst du dabei.', {
    v: '@gebote Du:1\u2665 Partner:1\u2660 Du:2\u2665 | 12 bis 15 Punkte, meist sechs Coeurs', l: R,
    q: ['Was reizt du jetzt?', '3\u2665', ['2\u2665', '4\u2665', '2SA'], '16 Punkte und sechs gute Coeurs: Mit dem Sprung l\u00e4dst du ein.', { h: 'K4.AKD974.A85.62', a: 'Du:1\u2665 Partner:1\u2660 Du:?' }] });
  W('RZ-WG-04', 'Hast du vier Karten in Partners Farbe, hebst du. Je st\u00e4rker dein Blatt, desto h\u00f6her.', {
    v: '@gebote 12\u201315:2\u2665 16\u201318:3\u2665 ab_19:4\u2665 | Du hast 1\u2663 er\u00f6ffnet, Partner hat 1\u2665 geantwortet.', l: R,
    q: ['Was reizt du jetzt?', '3\u2660', ['2\u2660', '4\u2660', '2\u2666'], '16 Figurenpunkte und 2 f\u00fcr das einzelne Coeur: 18. Das ist einladend.', { h: 'KD84.7.A85.AK963', a: 'Du:1\u2663 Partner:1\u2660 Du:?' }] });
  W('RZ-WG-05', 'Mit zwei langen Farben zeigst du die zweite. Zwingst du den Partner dabei auf die Dreierstufe, brauchst du ein starkes Blatt.', {
    v: '@gebote Du:1\u2665 Partner:1\u2660 Du:2\u2663 | billig, ab 12\n@gebote Du:1\u2666 Partner:1\u2660 Du:2\u2665 | Revers, ab 16: Will Partner zur\u00fcck zu Karo, muss er auf 3\u2666.', l: R,
    q: ['Reichen deine Karten f\u00fcr 2\u2665?', 'Nein, ich reize 2\u2666', ['Ja'], 'Nur 13 Punkte. F\u00fcr einen Revers brauchst du 16, also wiederholst du Karo.', { h: '5.KD84.AKB73.952', a: 'Du:1\u2666 Partner:1\u2660 Du:?' }] });
  W('RZ-WG-06', 'Hat dein Partner mit einem Revers St\u00e4rke gezeigt, darfst du nicht passen, auch wenn du schwach bist.', {
    v: '@gebote Partner:1\u2666 Du:1\u2660 Partner:2\u2665 Du:3\u2666 | \u201eKaro ist mir lieber.\u201c',
    q: ['Partner hat einen Revers gereizt. Du hast nur 6 Punkte. Was gilt?', 'Ich muss noch einmal reizen', ['Ich darf passen'], 'Der Revers ist f\u00fcr eine Runde forcierend.', { a: 'Partner:1\u2663 Du:1\u2660 Partner:2\u2666 Du:?' }] });
  W('RZ-FOLGE-01', 'Beim zweiten Gebot sagst du, wie viel du hast: wenig, genug f\u00fcr eine Einladung oder genug f\u00fcr ein Vollspiel.', {
    v: '@gebote 6\u201310:Passe 11\u201312:2SA ab_13:3SA | Partner hat 1\u2663 er\u00f6ffnet und danach 1SA gereizt.', l: R,
    q: ['Was reizt du jetzt?', '3SA', ['Passe', '2SA', '4\u2660'], '14 Punkte und Partner hat mindestens 12: Zusammen 26, das ist ein Vollspiel.', { h: 'KD84.A73.D82.K65', a: 'Partner:1\u2663 Du:1\u2660 Partner:1SA Du:?' }] });
  W('RZ-FOLGE-02', 'Sind schon drei Farben gereizt, ist die vierte Farbe eine Frage: \u201eErz\u00e4hl mir mehr, zum Beispiel ob du dort einen Stopper hast.\u201c', {
    v: '@gebote Partner:1\u2666 Du:1\u2660 Partner:2\u2663 Du:2\u2665 | 2\u2665 ist die vierte Farbe und fragt.', l: R,
    q: ['Du hast \u2665K B 7. Was antwortest du auf die vierte Farbe?', '2SA', ['Passe', '3\u2665'], 'Du hast einen Stopper in Coeur. Passen darfst du nicht.', { a: 'Du:1\u2666 Partner:1\u2660 Du:2\u2663 Partner:2\u2665 Du:?' }] });
  W('RZ-FOLGE-03', 'Nach 1SA des Er\u00f6ffners kannst du mit der anderen Unterfarbe nachfragen: \u201eHast du vielleicht drei Karten in meiner Farbe?\u201c', {
    v: '@gebote Partner:1\u2663 Du:1\u2660 Partner:1SA Du:2\u2666 | 2\u2666 sagt nichts \u00fcber Karo, es ist eine Frage.',
    q: ['Du hast \u2660K 7 4. Was antwortest du?', '2\u2660', ['Passe', '3\u2666'], 'Mit drei Piks sagst du dem Partner: Ja, Pik passt.', { a: 'Du:1\u2663 Partner:1\u2660 Du:1SA Partner:2\u2666 Du:?' }] });
  W('RZ-FOLGE-04', 'Reizt der Antwortende eine dritte Farbe, will er mehr wissen. Der Partner darf nicht passen.', {
    v: '@gebote Partner:1\u2666 Du:1\u2660 Partner:2\u2666 Du:2\u2665 | Karo, Pik und jetzt Coeur: Es geht weiter.',
    q: ['Partner antwortet mit einer neuen Farbe. Du hast ein schwaches Blatt. Darfst du passen?', 'Nein', ['Ja'], 'Eine neue Farbe des Antwortenden ist f\u00fcr eine Runde forcierend.', { a: 'Du:1\u2666 Partner:1\u2660 Du:2\u2666 Partner:2\u2665 Du:?' }] });
  W('RZ-FOLGE-05', 'XYZ ist ein Baukasten nach drei Geboten auf der Einerstufe: 2\u2663 f\u00fcr mittlere Bl\u00e4tter, 2\u2666 f\u00fcr starke.', {
    v: '@gebote Partner:1\u2666 Du:1\u2660 Partner:1SA Du:2\u2663 Partner:2\u2666 | 2\u2663 verlangt 2\u2666. Danach sagst du, wohin du willst.',
    q: ['Ihr spielt XYZ. Du hast 14 Punkte und willst ins Vollspiel. Was reizt du?', '2\u2666', ['2\u2663', 'Passe'], '2\u2666 ist k\u00fcnstlich und verlangt, dass ihr bis zum Vollspiel reizt.', { a: 'Partner:1\u2663 Du:1\u2665 Partner:1SA Du:?' }] });
  W('RZ-FOLGE-06', 'Diese Liste zeigt dir auf einen Blick, wann du nicht passen darfst.', {
    v: '@gebote Partner:1\u2665 Du:2\u2665 | Hebung: Partner darf passen.\n@gebote Partner:1\u2665 Du:2\u2663 | Neue Farbe: Partner muss reizen.',
    q: ['Welches Gebot darfst du auf keinen Fall passen?', 'Die vierte Farbe', ['Eine Hebung', 'Die 1SA-Antwort'], 'Die vierte Farbe ist k\u00fcnstlich. Passt du, spielt ihr in einer Farbe, die vielleicht keiner hat.'] });

  // ---------- 1SA und 2SA ----------
  W('RZ-1SA-01', 'Partner hat 1SA er\u00f6ffnet, du kennst sein Blatt also genau: 15 bis 17. Jetzt rechnest du und entscheidest.', {
    v: '@formel 15 + 10 = 25 | Partner mindestens, du, Vollspiel | Ab 10 Punkten gehst du immer ins Vollspiel.', l: R,
    q: ['Was antwortest du auf 1SA?', '3SA', ['2SA', '2\u2663', 'Passe'], '11 Punkte, keine vier Karten in Pik oder Coeur: direkt ins Vollspiel.', { h: 'K74.A83.D9652.D8', a: 'Partner:1SA Du:?' }] });
  W('RZ-1SA-02', 'Mit 2\u2663 fragst du nach 1SA: \u201eHast du vier Karten in Pik oder Coeur?\u201c Mit Treff hat das nichts zu tun.', {
    v: '@gebote Partner:1SA Du:2\u2663 Partner:2\u2665 Du:4\u2665 | Partner hat vier Coeurs, du auch: Fit gefunden.', l: R,
    q: ['Was antwortest du auf 1SA?', '2\u2663', ['3SA', '2\u2665', '2\u2666'], 'Vier Piks und 11 Punkte. Frag erst, ob der Partner auch vier Piks hat.', { h: 'KD74.A8.D965.832', a: 'Partner:1SA Du:?' }] });
  W('RZ-1SA-03', 'Mit f\u00fcnf Coeurs oder Piks reizt du die Farbe darunter. Der Partner nennt dann deine Farbe und wird Alleinspieler.', {
    v: '@gebote Partner:1SA Du:2\u2666 Partner:2\u2665 | 2\u2666 hei\u00dft: \u201eIch habe mindestens f\u00fcnf Coeurs.\u201c\n@gebote Partner:1SA Du:2\u2665 Partner:2\u2660 | 2\u2665 hei\u00dft: \u201eIch habe mindestens f\u00fcnf Piks.\u201c', l: R,
    q: ['Was antwortest du auf 1SA?', '2\u2665', ['2\u2660', 'Passe', '2\u2663'], 'F\u00fcnf Piks, also die Farbe darunter. Das geht auch mit null Punkten: 2\u2660 spielt sich besser als 1SA.', { h: 'B9753.84.D62.753', a: 'Partner:1SA Du:?' }] });
  W('RZ-1SA-04', 'Hast du f\u00fcnf Karten in der einen und vier in der anderen hohen Farbe, suchst du beide Fits.', {
    v: '@gebote Partner:1SA Du:2\u2663 Partner:2\u2666 Du:2\u2660 | Kein Vierer beim Partner. Jetzt zeigst du deine f\u00fcnf Piks.', l: R,
    q: ['Du hast f\u00fcnf Piks, vier Coeurs und 9 Punkte. Womit beginnst du?', '2\u2663', ['3SA', '2\u2660'], 'Stayman findet den Fit in Coeur oder Pik sofort. Sonst zeigst du danach deine F\u00fcnferfarbe.', { a: 'Partner:1SA Du:?' }] });
  W('RZ-1SA-05', 'Funken die Gegner nach 1SA dazwischen, solltet ihr wissen, was eure Gebote dann bedeuten.', {
    v: '@gebote Partner:1SA Gegner:X Du:2\u2666 | Nach Kontra gilt meist alles wie sonst: 2\u2666 zeigt Coeur.',
    q: ['Partner 1SA, Gegner kontriert. Du hast f\u00fcnf Coeurs. Ihr spielt \u201ealles wie ohne Kontra\u201c. Was reizt du?', '2\u2666', ['2\u2665', 'Passe'], 'Der Transfer gilt weiter.'] });
  W('RZ-1SA-06', 'Haben alle nach 1SA gepasst, hat auch dein Partner ein paar Punkte. Du darfst etwas mutiger reizen.', {
    v: '@formel 40 \u2212 16 \u2212 6 \u2212 9 = 9 | alle, Er\u00f6ffner, Tisch, du, dein Partner',
    q: ['1SA \u2013 Passe \u2013 Passe zu dir. Wie viele Punkte hat dein Partner ungef\u00e4hr, wenn du 9 hast?', 'Etwa 9', ['Etwa 2', 'Etwa 16'], 'Er\u00f6ffner etwa 16, der Tisch h\u00f6chstens 7. Der Rest sitzt beim Partner.'] });
  W('RZ-2SA-01', 'Auf 2SA brauchst du nur 5 Punkte f\u00fcr das Vollspiel. Fragen und Transfers gelten wie nach 1SA, nur eine Stufe h\u00f6her.', {
    v: '@gebote Partner:2SA Du:3\u2666 Partner:3\u2665 | Transfer: Du hast f\u00fcnf Coeurs.', l: R,
    q: ['Was antwortest du auf 2SA?', '3\u2665', ['3\u2660', '3SA', 'Passe'], 'F\u00fcnf Piks: Du reizt die Farbe darunter, der Partner sagt 3\u2660.', { h: 'K9752.84.D63.752', a: 'Partner:2SA Du:?' }] });
  W('RZ-2SA-02', 'Mit 22 und mehr Punkten geht es \u00fcber 2\u2663 oder 2\u2666. Danach antwortest du wie auf eine 2SA-Er\u00f6ffnung.', {
    v: '@gebote 20\u201321:2SA 22\u201323:2\u2663_dann_2SA 24\u201325:2\u2666_dann_2SA | Starke ausgeglichene Bl\u00e4tter', l: R,
    q: ['Partner hat 22 bis 23 gezeigt. Du hast f\u00fcnf Coeurs. Was reizt du?', '3\u2666', ['3\u2665', '3SA'], 'Transfer wie nach 2SA: 3\u2666 zeigt Coeur.', { a: 'Partner:2\u2663 Du:2\u2666 Partner:2SA Du:?' }] });

  // ---------- Benjamin, Weak Two, Sperren ----------
  W('RZ-2KR-01', '2\u2663 zeigt ein sehr starkes Blatt, das fast allein ein Vollspiel macht. Der Partner antwortet erst einmal immer 2\u2666.', {
    v: '@gebote Du:2\u2663 Partner:2\u2666 Du:2\u2660 | \u201eIch bin stark.\u201c \u201eErz\u00e4hl.\u201c \u201ePik.\u201c\n@blatt AKDB84.A7.KD5.83 | 19 Punkte und sechs starke Piks: 2\u2663, danach 2\u2660.', l: R,
    q: ['Partner er\u00f6ffnet 2\u2663. Du hast drei Punkte. Was reizt du?', '2\u2666', ['Passe', '2SA'], '2\u2666 ist die automatische Antwort und sagt nichts \u00fcber Karo.', { a: 'Partner:2\u2663 Du:?' }] });
  W('RZ-2KA-01', '2\u2666 ist die st\u00e4rkste Er\u00f6ffnung. Danach darf niemand passen, bevor ein Vollspiel erreicht ist.', {
    v: '@blatt AK5.AKDB74.AD.K8 | 26 Punkte und sechs starke Coeurs: 2\u2666.', l: R,
    q: ['Partner er\u00f6ffnet 2\u2666. Du hast null Punkte. Was reizt du?', '2\u2665', ['Passe', '3\u2666'], 'Du musst antworten. 2\u2665 ist die automatische Antwort.', { a: 'Partner:2\u2666 Du:?' }] });
  W('RZ-WT-01', '2\u2665 und 2\u2660 zeigen ein schwaches Blatt mit sechs guten Karten. Du st\u00f6rst damit die Gegner.', {
    v: '@blatt 83.AB9752.K64.85 | Sechs gute Coeurs und 8 Punkte: 2\u2665.', l: R,
    q: ['Was er\u00f6ffnest du?', 'Passe', ['2\u2660', '1\u2660', '3\u2660'], 'Sechs Piks, aber die Farbe ist zu schwach: Es fehlen A, K und B. So eine Farbe zeigst du lieber nicht.', { h: 'D86542.K4.K85.73' }] });
  W('RZ-WT-02', 'Hat der Gegner schwach auf der Zweierstufe er\u00f6ffnet, kontrierst du mit Er\u00f6ffnungsst\u00e4rke und K\u00fcrze in seiner Farbe.', {
    v: '@gebote Gegner:2\u2665 Du:X | \u201eIch habe Er\u00f6ffnung und wenig Coeur. Such du eine Farbe aus.\u201c', l: R,
    q: ['Der Gegner er\u00f6ffnet 2\u2665. Was reizt du?', 'X', ['Passe', '3\u2663', '2SA'], '13 Punkte, nur ein Coeur und alles andere dabei: Das ist ein Informationskontra.', { h: 'KD84.5.AB73.K962', a: 'Gegner:2\u2665 Du:?' }] });
  W('RZ-SP-01', 'Mit sieben Karten und wenig Punkten er\u00f6ffnest du auf der Dreierstufe. Das ist unbequem f\u00fcr die Gegner.', {
    v: '@blatt 85.4.KDB9762.T63 | Sieben Karos, 6 Punkte: 3\u2666.', l: R,
    q: ['Partner er\u00f6ffnet 3\u2666, der n\u00e4chste Gegner passt, niemand ist in Gefahr. Was tust du?', '5\u2666', ['Passe', '3SA'], 'Die Gegner haben ziemlich sicher 4\u2660. Mit vier Karos nimmst du ihnen auch noch den Rest Platz.', { h: '65.K43.AB42.D832', a: 'Partner:3\u2666 Gegner:Passe Du:?' }] });
  W('RZ-SP-02', 'Mit acht Karten in einer Farbe sperrst du gleich auf der Viererstufe.', {
    v: '@blatt 7.KDB98652.83.94 | Acht Coeurs und 6 Punkte: 4\u2665.', l: R,
    q: ['Was er\u00f6ffnest du?', '4\u2660', ['1\u2660', '2\u2660', 'Passe'], 'Acht Piks und kaum etwas daneben.', { h: 'KDT98753.6.B84.5' }] });
  W('RZ-SP-03', 'Gambling 3SA hei\u00dft: \u201eIch habe eine lange Unterfarbe, die komplett steht, und sonst nichts.\u201c', {
    v: '@blatt 84.73.AKDB962.85 | Sieben sichere Karostiche.',
    q: ['Partner er\u00f6ffnet Gambling 3SA. Du hast in Pik gar keinen Stopper. Was tust du?', '4\u2663', ['Passe', '4SA'], 'Die Gegner w\u00fcrden Pik durchspielen. Mit 4\u2663 fl\u00fcchtest du, mit Karo verbessert der Partner auf 4\u2666.'] });
  W('RZ-SP-04', 'Gegen eine Sperre brauchst du ein gutes Blatt. Kontra bittet den Partner um seine beste Farbe.', {
    v: '@gebote Gegner:3\u2663 Du:X Partner:3\u2660 | Kontra sagt: \u201eIch habe Punkte und wenig Treff.\u201c', l: R,
    q: ['Der Gegner er\u00f6ffnet 3\u2666. Was tust du?', 'Passe', ['X', '3\u2665', '3SA'], '13 Punkte, drei Karos, keine lange Farbe. Hier ist Ruhe die beste Idee.', { h: 'KB4.D84.853.AK62', a: 'Gegner:3\u2666 Du:?' }] });

  // ---------- Schlemm ----------
  W('RZ-SL-01', 'F\u00fcr einen Schlemm braucht ihr viel Kraft, und den Gegnern darf h\u00f6chstens ein Ass geh\u00f6ren.', {
    v: '@formel 33 37 | Kleinschlemm, Gro\u00dfschlemm | So viele Punkte braucht ihr zusammen ungef\u00e4hr ohne Trumpffarbe.', l: R,
    q: ['Partner er\u00f6ffnet 1SA mit 15 bis 17. Du hast 18 Punkte, ausgeglichen. Was reizt du?', '6SA', ['3SA', '7SA'], '15 + 18 = 33: Das reicht sicher f\u00fcr den Kleinschlemm.'] });
  W('RZ-SL-02', 'Steht die Trumpffarbe fest, zeigst du Farben, in denen der Gegner nicht gleich zwei Stiche machen kann.', {
    v: '@gebote Du:1\u2660 Partner:3\u2660 Du:4\u2663 Partner:4\u2665 | 4\u2663: Treff ist sicher. 4\u2665: Coeur ist sicher, Karo leider nicht.', l: R,
    q: ['Pik ist Trumpf, Partner \u00fcberspringt 4\u2666 und reizt 4\u2665. Was wei\u00dft du?', 'In Karo fehlt ihm etwas', ['Er hat viele Karos', 'Er will Coeur spielen'], 'Man geht von unten nach oben. Was man \u00fcberspringt, hat man nicht.', { a: 'Du:1\u2660 Partner:3\u2660 Du:4\u2663 Partner:4\u2665' }] });
  W('RZ-SL-03', 'Mit 4SA fragst du nach den f\u00fcnf wichtigsten Karten: den vier Assen und dem Trumpfk\u00f6nig.', {
    v: '@gebote 0_oder_3:5\u2663 1_oder_4:5\u2666 2_ohne_Dame:5\u2665 2_mit_Dame:5\u2660 | So antwortet der Club. Gemeint ist die Trumpfdame.', l: R,
    q: ['Pik ist Trumpf, Partner fragt 4SA. Was antwortest du?', '5\u2665', ['5\u2663', '5\u2666', '5\u2660'], '\u2660K und \u2666A sind zwei Schl\u00fcsselkarten, die Trumpfdame fehlt dir.', { h: 'K864.83.A95.D742' }] });
  W('RZ-SL-04', 'Wei\u00dft du noch nichts \u00fcber die Trumpfdame, fragst du mit dem n\u00e4chsth\u00f6heren Gebot nach ihr.', {
    v: '@gebote Du:4SA Partner:5\u2663 Du:5\u2666 | Pik ist Trumpf. 5\u2666 fragt: \u201eHast du die Pik-Dame?\u201c',
    q: ['Du hast die Trumpfdame nicht. Was antwortest du auf 5\u2666?', '5\u2660', ['6\u2666', '5SA'], 'Zur\u00fcck in die Trumpffarbe hei\u00dft: Die Dame habe ich nicht.', { a: 'Partner:4SA Du:5\u2663 Partner:5\u2666 Du:?' }] });
  W('RZ-SL-05', 'F\u00fcr den Gro\u00dfschlemm fragst du nach K\u00f6nigen. Der Partner nennt die Farbe seines niedrigsten K\u00f6nigs.', {
    v: '@gebote Du:4SA Partner:5\u2660 Du:5SA Partner:6\u2663 | Coeur ist Trumpf. 6\u2663 hei\u00dft: \u201eIch habe den Treff-K\u00f6nig.\u201c',
    q: ['Coeur ist Trumpf, Partner fragt mit 5SA nach K\u00f6nigen. Du hast \u2666K und \u2660K. Was antwortest du?', '6\u2666', ['6\u2660', '6\u2663', '6\u2665'], 'Du nennst den niedrigsten K\u00f6nig. Mit 6\u2666 sagst du auch: Treff-K\u00f6nig habe ich nicht.'] });
  W('RZ-SL-06', 'Nicht jedes 4SA fragt nach Assen. Ohne gemeinsame Farbe ist es eine Einladung zum Schlemm.', {
    v: '@gebote Partner:1SA Du:4SA | \u201eMit einem guten Blatt spiel bitte 6SA.\u201c', l: R,
    q: ['Du hast 1SA mit 17 Punkten er\u00f6ffnet, Partner reizt 4SA. Was tust du?', '6SA', ['Passe', '5\u2666'], '17 ist das Maximum. Mit 15 w\u00fcrdest du passen.', { a: 'Du:1SA Partner:4SA Du:?' }] });
  W('RZ-SL-07', 'Es gibt noch mehr Werkzeuge f\u00fcr den Schlemm. Das wichtigste ist der Splinter: ein Sprung, der eine K\u00fcrze zeigt.', {
    v: '@gebote Partner:1\u2660 Du:4\u2666 | Splinter: \u201eIch habe Pik und h\u00f6chstens ein Karo.\u201c',
    q: ['Partner zeigt mit einem Splinter K\u00fcrze in Karo. Welches Karo-Blatt ist dann gut f\u00fcr euch?', '\u26667 5 2', ['\u2666K D B'], 'Bei \u26667 5 2 geht kaum etwas verloren, der Partner trumpft. K D B w\u00e4ren dort verschwendet.'] });

  // ---------- Gegenreizung ----------
  W('RZ-GEG-01', 'Hat der Gegner er\u00f6ffnet, brauchst du einen guten Grund mitzureizen: eine lange Farbe, ein Kontra oder 1SA.', {
    v: '@gebote lange_Farbe:1\u2660 K\u00fcrze_beim_Gegner:X 16\u201318:1SA | Deine drei M\u00f6glichkeiten nach 1\u2665', l: R,
    q: ['Der Gegner er\u00f6ffnet 1\u2660. Was tust du?', 'Passe', ['X', '1SA', '2\u2663'], '14 Punkte, aber vier Piks und keine lange Farbe. Passen ist hier genau richtig.', { h: 'KB74.A85.D63.KB2', a: 'Gegner:1\u2660 Du:?' }] });
  W('RZ-GEG-02', 'Mit f\u00fcnf guten Karten nennst du deine Farbe. Auf der Einerstufe reichen 10 Punkte, auf der Zweierstufe brauchst du mehr.', {
    v: '@blatt AKB85.74.K93.852 | Der Gegner er\u00f6ffnet 1\u2666: Du reizt 1\u2660.', l: R,
    q: ['Der Gegner er\u00f6ffnet 1\u2663. Was reizt du?', '1\u2665', ['Passe', 'X', '2\u2665'], 'F\u00fcnf sch\u00f6ne Coeurs und 11 Punkte.', { h: '84.AKB73.K65.964', a: 'Gegner:1\u2663 Du:?' }] });
  W('RZ-GEG-03', 'Reizt du die Farbe des Gegners, meinst du sie nicht ernst. Du sagst: \u201ePartner, deine Farbe passt und ich bin stark.\u201c', {
    v: '@gebote Gegner:1\u2666 Partner:1\u2660 Gegner:Passe Du:2\u2666 | Fit in Pik und mindestens eine Einladung', l: R,
    q: ['Partner hat 1\u2660 eingemischt. Was reizt du?', '2\u2666', ['2\u2660', '4\u2660', 'Passe'], 'Drei Piks und 11 Punkte. 2\u2660 w\u00e4re schw\u00e4cher, also \u00fcberrufst du die Gegnerfarbe.', { h: 'K84.A75.93.KB864', a: 'Gegner:1\u2666 Partner:1\u2660 Gegner:Passe Du:?' }] });
  W('RZ-GEG-04', '1SA nach einer Gegner-Er\u00f6ffnung zeigt 16 bis 18 Punkte und einen Stopper in seiner Farbe.', {
    v: '@blatt KB5.AD4.KB83.K97 | Der Gegner er\u00f6ffnet 1\u2665: 17 Punkte und \u2665A D als Stopper, also 1SA.', l: R,
    q: ['Der Gegner er\u00f6ffnet 1\u2660. Du hast 17 Punkte, ausgeglichen, aber nur \u26607 5 2. Reizt du 1SA?', 'Nein', ['Ja'], 'Ohne Stopper w\u00fcrden die Gegner einfach ihre Piks abspielen.'] });
  W('RZ-GEG-05', 'Dieses Kontra ist keine Strafe. Es hei\u00dft: \u201eIch habe Er\u00f6ffnung und die anderen Farben. Partner, such dir eine aus!\u201c', {
    v: '@blatt KB84.6.AD73.K952 | Der Gegner er\u00f6ffnet 1\u2665: Du kontrierst.', l: R,
    q: ['Der Gegner er\u00f6ffnet 1\u2665. Was tust du?', 'X', ['Passe', '2\u2663', '1\u2660'], '12 Punkte, kurz in Coeur, vier Piks und die Unterfarben dabei. Genau daf\u00fcr ist das Kontra da.', { h: 'AD75.82.KB94.D83', a: 'Gegner:1\u2665 Du:?' }] });
  W('RZ-GEG-06', 'Kontriert dein Partner, musst du antworten, auch mit null Punkten. Nenne deine l\u00e4ngste Farbe.', {
    v: '@gebote Gegner:1\u2665 Partner:X Gegner:Passe Du:1\u2660 | 0 bis 8 Punkte\n@gebote Gegner:1\u2665 Partner:X Gegner:Passe Du:2\u2660 | 9 bis 11 Punkte', l: R,
    q: ['Was antwortest du auf das Kontra?', '1\u2660', ['Passe', '2\u2660', '1SA'], 'Drei Punkte sind egal, du musst reizen. Pik ist deine l\u00e4ngste Farbe.', { h: 'B7532.D84.965.73', a: 'Gegner:1\u2666 Partner:X Gegner:Passe Du:?' }] });
  W('RZ-GEG-07', 'Nach deinem Kontra und einer schwachen Antwort passt du mit normaler Er\u00f6ffnung. Nur starke Bl\u00e4tter reizen weiter.', {
    v: '@gebote Gegner:1\u2666 Du:X Partner:1\u2660 Du:2\u2660 | 15 bis 18 Punkte und vier Piks', l: R,
    q: ['Partner hat schwach mit 1\u2660 geantwortet. Was tust du?', 'Passe', ['2\u2660', '4\u2660', '1SA'], '13 Punkte sind genau das, was dein Kontra versprochen hat. Mehr hast du nicht zu sagen.', { h: 'KD84.AB73.6.K852', a: 'Gegner:1\u2666 Du:X Partner:1\u2660 Du:?' }] });
  W('RZ-GEG-08', 'Hast du zwei Farben mit je f\u00fcnf Karten, kannst du beide mit einem einzigen Gebot zeigen.', {
    v: '@gebote Gegner:1\u2665 Du:2SA | beide Unterfarben\n@gebote Gegner:1\u2666 Du:2\u2666 | beide Oberfarben',
    q: ['Der Gegner er\u00f6ffnet 1\u2660, ihr spielt Unusual 2SA. Welche Farben zeigt 2SA?', 'Karo und Treff', ['Coeur und Karo', 'Coeur und Treff'], 'Immer die beiden niedrigsten Farben, die noch keiner gereizt hat.'] });
  W('RZ-GEG-09', 'Gegen 1SA st\u00f6rt man am besten mit langen Farben. Welche Gebote was bedeuten, m\u00fcsst ihr absprechen.', {
    v: '@gebote beide_OF:2\u2663 eine_OF:2\u2666 Coeur_+_UF:2\u2665 Pik_+_UF:2\u2660 | Multi-Landy. OF sind Pik und Coeur, UF sind Karo und Treff.',
    q: ['Der Gegner er\u00f6ffnet 1SA, ihr spielt Multi-Landy. Was reizt du?', '2\u2663', ['2\u2660', '2\u2665', 'X'], 'F\u00fcnf Piks und f\u00fcnf Coeurs: 2\u2663 zeigt beide auf einmal.', { h: 'KB984.AD853.7.62', a: 'Gegner:1SA Du:?' }] });
  W('RZ-GEG-10', 'Ist der Gegner sehr stark, hat er am liebsten viel Platz. Nimm ihm den mit einer langen Farbe weg.', {
    v: '@gebote Gegner:2\u2663 Du:3\u2660 | Schwach und lang: Der Gegner verliert eine ganze Stufe.',
    q: ['Wozu mischst du dich gegen eine sehr starke Er\u00f6ffnung ein?', 'Um Bietraum zu nehmen', ['Um selbst einen Schlemm zu spielen'], 'Punkte habt ihr kaum. Aber ihr k\u00f6nnt den Weg zum richtigen Kontrakt schwer machen.'] });
  W('RZ-WB-01', 'Partner er\u00f6ffnet, der Gegner reizt dazwischen, und du kontrierst: \u201eIch habe die Farben, die noch fehlen.\u201c', {
    v: '@gebote Partner:1\u2666 Gegner:1\u2660 Du:X | Ab 6 Punkten mit vier Coeurs', l: R,
    q: ['Was reizt du?', 'X', ['Passe', '2\u2665', '1SA'], 'Vier Coeurs und 8 Punkte. F\u00fcr 2\u2665 br\u00e4uchtest du f\u00fcnf Karten und mehr St\u00e4rke.', { h: '74.KD85.D93.B642', a: 'Partner:1\u2663 Gegner:1\u2660 Du:?' }] });
  W('RZ-WB-02', 'Hast du viele Karten in der Farbe des Gegners, passt du und wartest. Dein Partner kontriert dann, und du l\u00e4sst es stehen.', {
    v: '@gebote Partner:1\u2665 Gegner:2\u2663 Du:Passe Gegner:Passe Partner:X Du:Passe | Jetzt ist es ein Strafkontra.',
    q: ['Du hast \u2663K B 10 8 4 und 9 Punkte. Was tust du?', 'Passe', ['X', '3\u2663'], 'Kontra w\u00e4re negativ und zeigt andere Farben. Passe und warte auf das Kontra des Partners.', { a: 'Partner:1\u2660 Gegner:2\u2663 Du:?' }] });
  W('RZ-WB-03', 'Partner kontriert, der Gegner hebt seine Farbe. Dein Kontra hei\u00dft nun: \u201eIch habe Punkte, such du aus.\u201c', {
    v: '@gebote Gegner:1\u2666 Partner:X Gegner:2\u2666 Du:X | Vier Piks und vier Coeurs',
    q: ['Was reizt du?', 'X', ['Passe', '2\u2660', '2\u2665'], 'Du hast beide Farben. Mit dem Kontra darf der Partner seine bessere w\u00e4hlen.', { h: 'KB84.D973.85.K62', a: 'Gegner:1\u2666 Partner:X Gegner:2\u2666 Du:?' }] });
  W('RZ-WB-04', 'Partner hat eine Farbe eingemischt, die Gegner haben ihre gehoben. Dein Kontra zeigt die beiden \u00fcbrigen Farben.', {
    v: '@gebote Gegner:1\u2665 Partner:1\u2660 Gegner:2\u2665 Du:X | Karo und Treff, ab 10 Punkten',
    q: ['Welche Farben zeigt das Kontra hier?', 'Coeur und Treff', ['Pik und Karo', 'Nur Treff'], 'Pik und Karo sind schon gereizt. \u00dcbrig bleiben Coeur und Treff.', { a: 'Gegner:1\u2666 Partner:1\u2660 Gegner:2\u2666 Du:X' }] });
  W('RZ-WB-05', 'Mit diesem Kontra sagt der Er\u00f6ffner: \u201eIch habe genau drei Karten in deiner Farbe.\u201c', {
    v: '@gebote Du:1\u2663 Partner:1\u2665 Gegner:1\u2660 Du:X | drei Coeurs\n@gebote Du:1\u2663 Partner:1\u2665 Gegner:1\u2660 Du:2\u2665 | vier Coeurs',
    q: ['Ihr spielt Supportkontra. Du hast vier Coeurs. Was reizt du?', '2\u2665', ['X', 'Passe'], 'Das Kontra zeigt genau drei. Mit vier hebst du richtig.', { a: 'Du:1\u2666 Partner:1\u2665 Gegner:1\u2660 Du:?' }] });
  W('RZ-WB-07', 'Z\u00e4hl eure gemeinsamen Tr\u00fcmpfe. So viele Stiche d\u00fcrft ihr im Streit um den Kontrakt etwa ansagen.', {
    v: '@formel 5 + 4 = 9 | du, Partner, Tr\u00fcmpfe: bis zur Dreierstufe',
    q: ['Ihr habt zusammen acht Piks, die Gegner reizen 3\u2665. Die Punkte sind gleich verteilt. Was tust du?', 'Passe', ['3\u2660'], 'Acht Tr\u00fcmpfe reichen f\u00fcr die Zweierstufe. F\u00fcr 3\u2660 br\u00e4uchtet ihr neun.'] });
  W('RZ-WB-08', 'Sind die Gegner fr\u00fch stehen geblieben, hat dein Partner noch Punkte. Darum darfst du als Letzter leichter reizen.', {
    v: '@gebote Gegner:1\u2665 Partner:Passe Gegner:Passe Du:1\u2660 | Hier reichen etwa 8 Punkte.', l: R,
    q: ['Was tust du?', '1\u2660', ['Passe', '2\u2660'], 'F\u00fcnf Piks und 8 Punkte. Der Partner hat wahrscheinlich etwas und konnte nur nicht reizen.', { h: 'KB975.84.A63.752', a: 'Gegner:1\u2665 Partner:Passe Gegner:Passe Du:?' }] });

  // ---------- Konventionen mit eigenem Eintrag ----------
  W('KV-PUPPET', 'Nach 2SA fragst du mit 3\u2663 nicht nur nach vier, sondern auch nach f\u00fcnf Karten in Pik oder Coeur.', {
    v: '@gebote Partner:2SA Du:3\u2663 Partner:3\u2660 | \u201eIch habe f\u00fcnf Piks.\u201c', q: ['Du hast vier Coeurs, aber keine F\u00fcnferfarbe. Was antwortest du?', '3\u2666', ['3\u2665', '3SA'], '3\u2666 sagt: mindestens eine Viererl\u00e4nge, keine f\u00fcnf.', { a: 'Du:2SA Partner:3\u2663 Du:?' }] });
  W('KV-UFTRANSFER', 'Auch f\u00fcr Treff und Karo gibt es Transfers. Der Club spielt sie nicht, dort sind 3\u2663 und 3\u2666 stark.', {
    v: '@gebote Partner:1SA Du:2\u2660 Partner:3\u2663 | Mit Unterfarb-Transfer: \u201eIch habe lange Treff.\u201c', q: ['Was hei\u00dft 3\u2663 nach 1SA in unserem Club?', 'Stark, sechs Treffs', ['Transfer auf Karo', 'Schwach, sechs Treffs'], 'Bei uns ab 13 Punkten mit Blick auf den Schlemm.', { a: 'Partner:1SA Du:3\u2663' }] });
  W('KV-TEXAS', 'Mit sechs Piks oder Coeurs gehst du direkt per Transfer ins Vollspiel.', {
    v: '@gebote Partner:1SA Du:4\u2666 Partner:4\u2665 | sechs Coeurs, Vollspiel', q: ['Ihr spielt Texas. Du hast sechs Piks und 10 Punkte. Was reizt du?', '4\u2665', ['4\u2660', '4\u2666'], 'Wie immer beim Transfer: die Farbe darunter.', { a: 'Partner:1SA Du:?' }] });
  W('KV-SMOLEN', 'Mit f\u00fcnf und vier Karten in den hohen Farben springst du in die k\u00fcrzere. So spielt der starke Partner.', {
    v: '@gebote Partner:1SA Du:2\u2663 Partner:2\u2666 Du:3\u2665 | vier Coeurs und f\u00fcnf Piks', q: ['Ihr spielt Smolen. Partner springt auf 3\u2660. Was hat er?', 'Vier Piks, f\u00fcnf Coeurs', ['F\u00fcnf Piks, vier Coeurs', 'Sechs Piks'], 'Er nennt die Viererfarbe, die F\u00fcnferfarbe ist die andere.', { a: 'Du:1SA Partner:2\u2663 Du:2\u2666 Partner:3\u2660' }] });
  W('KV-QUANT', '4SA direkt nach Partners Sans Atout fragt nicht nach Assen. Es hei\u00dft: \u201eMit einem guten Blatt spiel 6SA.\u201c', {
    v: '@formel 16 + 17 = 33 | du, Partner im besten Fall, Kleinschlemm', q: ['Du hast 1SA mit 15 Punkten er\u00f6ffnet. Was tust du?', 'Passe', ['6SA', '5\u2663'], '15 ist das Minimum, zusammen reicht es nicht.', { a: 'Du:1SA Partner:4SA Du:?' }] });
  W('KV-GARBAGE', 'Mit einem ganz schwachen Blatt und kurzem Treff fragst du trotzdem mit 2\u2663 und passt auf jede Antwort.', {
    v: '@blatt D843.B752.T9642. | Auf 1SA reizt du 2\u2663. Ob 2\u2666, 2\u2665 oder 2\u2660 kommt: Alles ist besser als 1SA.', q: ['Du hast dieses Blatt und Partner antwortet 2\u2666. Was tust du?', 'Passe', ['2SA', '3\u2666'], 'Du hast f\u00fcnf Karos. Mehr wolltest du nicht.', { h: 'D843.B752.T9642.', a: 'Partner:1SA Du:2\u2663 Partner:2\u2666 Du:?' }] });
  W('KV-INVMIN', 'Bei Inverted Minors ist es umgekehrt: Die niedrige Hebung ist stark, die hohe schwach. Der Club spielt das nicht.', {
    v: '@gebote Partner:1\u2666 Du:2\u2666 | mit Inverted Minors: ab 11 Punkten\n@gebote Partner:1\u2666 Du:2\u2666 | im Club: 6 bis 10 Punkte', q: ['Was hei\u00dft 1\u2663 \u2013 3\u2663 in unserem Club?', 'Einladend, 11 bis 12', ['Sehr schwach', 'Ab 13 Punkten'], 'Der Club hebt nat\u00fcrlich: h\u00f6her hei\u00dft st\u00e4rker.', { a: 'Partner:1\u2663 Du:3\u2663' }] });
  W('KV-BERGEN', 'Mit vier Tr\u00fcmpfen zeigst du bei Bergen \u00fcber 3\u2663 und 3\u2666 genau, wie stark du bist. Der Club spielt das nicht.', {
    v: '@gebote schwach:3\u2660 mittel:3\u2663 einladend:3\u2666 | Partner hat 1\u2660 er\u00f6ffnet, du hast vier Piks.', q: ['Ihr spielt Bergen. Partner hat 1\u2665 er\u00f6ffnet und du reizt 3\u2665. Was zeigst du?', 'Vier Coeurs und wenig Punkte', ['Eine Einladung', 'Ein starkes Blatt'], 'Der direkte Sprung ist hier eine Sperre.', { a: 'Partner:1\u2665 Du:3\u2665' }] });
  W('KV-JACOBY2SA', '2SA zeigt hier kein ausgeglichenes Blatt, sondern vier Tr\u00fcmpfe und ein starkes Blatt.', {
    v: '@gebote Partner:1\u2660 Du:2SA Partner:3\u2666 | \u201eStarker Fit.\u201c \u201eIch habe eine K\u00fcrze in Karo.\u201c', q: ['Was hei\u00dft 1\u2665 \u2013 2SA in unserem Club?', '11 bis 12, ausgeglichen', ['Starker Coeur-Fit'], 'Bei uns ist 2SA nat\u00fcrlich. Jacoby 2SA m\u00fcsstest du erst absprechen.', { a: 'Partner:1\u2665 Du:2SA' }] });
  W('KV-SPLINTER', 'Ein Doppelsprung in eine neue Farbe sagt: \u201eUnsere Trumpffarbe steht, und hier habe ich h\u00f6chstens eine Karte.\u201c', {
    v: '@blatt KB84.A73.6.KD952 | Partner er\u00f6ffnet 1\u2660: 13 Punkte, vier Piks und nur ein Karo. Das ist 4\u2666.', q: ['Partner zeigt mit 4\u2666 K\u00fcrze in Karo. Welches Blatt ist besser f\u00fcr einen Schlemm?', '\u26668 6 4 und Asse daneben', ['\u2666K D 9 und kein Ass'], 'K und D gegen\u00fcber einer K\u00fcrze bringen fast nichts.', { a: 'Du:1\u2660 Partner:4\u2666 Du:?' }] });
  W('KV-DRURY', 'Du hast gepasst, Partner er\u00f6ffnet danach. Mit 2\u2663 fragst du, ob er wirklich eine volle Er\u00f6ffnung hat.', {
    v: '@gebote Du:Passe Partner:1\u2665 Du:2\u2663 Partner:2\u2666 Du:2\u2665 | \u201eHast du volle St\u00e4rke?\u201c \u201eNein.\u201c \u201eDann bleiben wir unten.\u201c', q: ['Was sagt 2\u2663 \u00fcber Treff?', 'Gar nichts', ['Mindestens f\u00fcnf Treffs'], '2\u2663 ist k\u00fcnstlich und zeigt Fit in Partners Farbe.', { a: 'Du:Passe Partner:1\u2660 Du:2\u2663' }] });
  W('KV-WJS', 'Der schwache Sprung zeigt sechs Karten und 6 bis 10 Punkte. Der Partner darf passen.', {
    v: '@blatt KB9864.73.D85.42 | Auf 1\u2663 springst du in 2\u2660.', q: ['Du hast 1\u2666 mit 13 Punkten er\u00f6ffnet, Partner springt auf 2\u2665. Du hast zwei Coeurs. Was tust du?', 'Passe', ['3\u2666', '2SA'], '13 + h\u00f6chstens 10 reicht nicht f\u00fcrs Vollspiel, und sechs Tr\u00fcmpfe hat der Partner schon.', { a: 'Du:1\u2666 Partner:2\u2665 Du:?' }] });
  W('KV-FITJUMP', 'Mit einem Sprung zeigst du zwei Dinge auf einmal: eine gute eigene Farbe und Fit f\u00fcr den Partner.', {
    v: '@gebote Partner:1\u2660 Gegner:2\u2665 Du:4\u2663 | gute Treffs und Fit in Pik', q: ['Wozu ist das gut?', 'Partner kann besser entscheiden, ob er weiterreizt', ['Man spielt dann Treff'], 'Passen die Nebenfarben zusammen, macht ihr viel mehr Stiche.'] });
  W('KV-OGUST', 'Partner er\u00f6ffnet schwach, du fragst mit 2SA: Wie stark bist du, und wie gut ist deine Farbe?', {
    v: '@gebote schwach_&_m\u00e4\u00dfig:3\u2663 stark_&_m\u00e4\u00dfig:3\u2666 schwach_&_gut:3\u2665 stark_&_gut:3\u2660 | Erst Punkte, dann Farbe. So steht es im Club-Skript, dort aber durchgestrichen.', q: ['Du hast 2\u2665 mit 6 Punkten und K D 10 9 8 4 er\u00f6ffnet. Was antwortest du nach dieser Tabelle?', '3\u2665', ['3\u2663', '3\u2666', '3\u2660'], 'Wenig Punkte, aber eine gute Farbe.', { a: 'Du:2\u2665 Partner:2SA Du:?' }] });
  W('KV-FEATURE', 'Partner fragt mit 2SA nach. Mit einem guten Blatt zeigst du ein Ass oder einen K\u00f6nig daneben.', {
    v: '@blatt KDB853.74.A62.85 | Du hast 2\u2660 er\u00f6ffnet, Partner fragt 2SA: Mit 10 Punkten zeigst du 3\u2666 wegen \u2666A.', q: ['Du hast 2\u2660 mit nur 6 Punkten er\u00f6ffnet. Was antwortest du auf 2SA?', '3\u2660', ['3\u2663', '4\u2660'], 'Mit Minimum gehst du einfach zur\u00fcck in deine Farbe.', { a: 'Du:2\u2660 Partner:2SA Du:?' }] });
  W('KV-MULTI', 'Bei Multi zeigt 2\u2666 sechs Karten in Pik oder Coeur, verr\u00e4t aber noch nicht, in welcher Farbe.', {
    v: '@gebote Partner:2\u2666 Du:2\u2665 Partner:2\u2660 | 2\u2665 hei\u00dft: \u201ePasse mit Coeur, sonst verbessere.\u201c', q: ['Was bedeutet 2\u2666 in unserem Club?', 'Sehr stark (Benjamin)', ['Schwach mit einer hohen Farbe'], 'Vorsicht bei fremden Gegnern: Schau auf ihre Konventionskarte.'] });
  W('KV-MUIDERBERG', '2\u2665 oder 2\u2660 zeigt bei Muiderberg f\u00fcnf Karten in der Farbe und dazu vier in Karo oder Treff.', {
    v: '@blatt KB853.74.KB62.85 | 8 Punkte, f\u00fcnf Piks, vier Karos: ein typisches Muiderberg-2\u2660.', q: ['Wie viele Piks zeigt 2\u2660 dagegen in unserem Club?', 'Sechs', ['F\u00fcnf', 'Sieben'], 'Bei uns ist es ein Weak Two mit sechs Karten.'] });
  W('KV-NAMYATS', 'Mit 4\u2663 und 4\u2666 zeigst du bei Namyats ein starkes 4\u2665 oder 4\u2660. Direkt 4\u2665 und 4\u2660 sind dann schwach.', {
    v: '@gebote Du:4\u2663 Partner:4\u2665 | starkes Coeur-Blatt mit acht Karten', q: ['Ihr spielt Namyats. Partner er\u00f6ffnet 4\u2666. Welche Farbe hat er?', 'Pik', ['Karo', 'Coeur'], '4\u2663 steht f\u00fcr Coeur, 4\u2666 f\u00fcr Pik.'] });
  W('KV-UNUSUAL2SA', 'Ein Sprung auf 2SA nach der Gegner-Er\u00f6ffnung zeigt f\u00fcnf und f\u00fcnf in den beiden niedrigsten freien Farben.', {
    v: '@blatt 5.83.KDB74.AB962 | Der Gegner er\u00f6ffnet 1\u2660: 2SA zeigt Karo und Treff.', q: ['Der Gegner er\u00f6ffnet 1\u2663. Welche Farben zeigt 2SA?', 'Karo und Coeur', ['Karo und Treff', 'Pik und Coeur'], 'Treff geh\u00f6rt dem Gegner. Die niedrigsten freien Farben sind dann Karo und Coeur.', { a: 'Gegner:1\u2663 Du:2SA' }] });
  W('KV-LANDY', 'Gegen 1SA zeigst du mit 2\u2663 Pik und Coeur zusammen.', {
    v: '@blatt KB875.AD94.63.82 | Der Gegner er\u00f6ffnet 1SA: Mit Landy reizt du 2\u2663.', q: ['Partner reizt Landy 2\u2663. Du hast drei Piks und zwei Coeurs. Was antwortest du?', '2\u2660', ['2\u2665', 'Passe'], 'Du w\u00e4hlst die Farbe, in der ihr mehr Karten habt.', { a: 'Gegner:1SA Partner:2\u2663 Du:?' }] });
  W('KV-DONT', 'DONT st\u00f6rt 1SA mit m\u00f6glichst niedrigen Geboten. Kontra hei\u00dft hier: \u201eIch habe eine lange Farbe.\u201c', {
    v: '@gebote eine_Farbe:X Treff_+_h\u00f6her:2\u2663 Karo_+_h\u00f6her:2\u2666 Coeur_+_Pik:2\u2665 | DONT auf einen Blick', q: ['Ihr spielt DONT. Du hast f\u00fcnf Piks und f\u00fcnf Coeurs. Was reizt du gegen 1SA?', '2\u2665', ['X', '2\u2663'], '2\u2665 zeigt beide hohen Farben.'] });
  W('KV-CAPPELLETTI', 'Hier bleibt Kontra eine Strafe. Eine einzelne lange Farbe zeigst du mit 2\u2663.', {
    v: '@gebote eine_Farbe:2\u2663 Pik_+_Coeur:2\u2666 Coeur_+_UF:2\u2665 Pik_+_UF:2\u2660 | Cappelletti auf einen Blick', q: ['Ihr spielt Cappelletti. Du hast f\u00fcnf Piks und f\u00fcnf Coeurs. Was reizt du?', '2\u2666', ['2\u2663', '2\u2660'], '2\u2666 zeigt beide hohen Farben.'] });
  W('KV-HEADBANGER', 'Springst du nach der Gegner-Er\u00f6ffnung in eine neue Farbe, hast du sechs Karten und wenig Punkte.', {
    v: '@blatt KDB964.73.B85.42 | Der Gegner er\u00f6ffnet 1\u2666: Du springst auf 2\u2660.', q: ['Der Gegner er\u00f6ffnet 1\u2663. Was reizt du?', '2\u2665', ['1\u2665', 'X', 'Passe'], 'Sechs Coeurs und 7 Punkte: Mit dem Sprung nimmst du dem Gegner Platz weg.', { h: '84.KDB975.B63.92', a: 'Gegner:1\u2663 Du:?' }] });
  W('KV-LIGHTNER', 'Kontriert dein Partner einen Schlemm, will er ein \u00fcberraschendes Ausspiel. Oft kann er eine Farbe trumpfen.', {
    v: '@gebote Gegner:6\u2660 Partner:X Du:Passe | \u201eSpiel nicht das, was du sonst spielen w\u00fcrdest.\u201c', q: ['Der Tisch hat zuerst Karo gereizt, Partner kontriert 6\u2660. Was spielst du meist aus?', 'Karo', ['Trumpf', 'Partners gereizte Farbe'], 'Die erste Farbe des Tisches. Partner hat dort oft keine Karte und sticht.'] });
  W('KV-LEBENSOHL', 'Mit 2SA sagst du bei Lebensohl: \u201eReiz bitte 3\u2663.\u201c So unterscheidest du schwache von starken Bl\u00e4ttern.', {
    v: '@gebote Partner:1SA Gegner:2\u2660 Du:2SA Partner:3\u2663 Du:3\u2666 | schwach mit langem Karo', q: ['Ihr spielt Lebensohl. Du reizt nach 1SA (2\u2660) direkt 3\u2665. Was zeigst du?', 'Ein starkes Blatt', ['Ein schwaches Blatt'], 'Direkt ist stark, der Umweg \u00fcber 2SA ist schwach.', { a: 'Partner:1SA Gegner:2\u2660 Du:3\u2665' }] });
  W('KV-ROSENKRANZ', 'Mit diesem Kontra sagst du dem Partner: \u201eIch habe Fit und dazu Ass, K\u00f6nig oder Dame in deiner Farbe.\u201c', {
    v: '@gebote Gegner:1\u2666 Partner:1\u2660 Gegner:2\u2666 Du:X | \u2660K 7 4 zum Beispiel', q: ['Was hat dein Partner davon?', 'Er kann seine Farbe sicher ausspielen', ['Er wei\u00df, dass er passen muss'], 'Sitzt bei dir eine Topfigur, verschenkt er mit dem Ausspiel nichts.'] });
  W('KV-1430', 'Es gibt zwei Reihenfolgen f\u00fcr die Antworten auf 4SA. Ihr m\u00fcsst beide dieselbe benutzen.', {
    v: '@gebote 0_oder_3:5\u2663 1_oder_4:5\u2666 | 0314, so steht es in der Club-Datei\n@gebote 1_oder_4:5\u2663 0_oder_3:5\u2666 | 1430', q: ['Ihr spielt 0314. Du hast genau eine Schl\u00fcsselkarte. Was antwortest du auf 4SA?', '5\u2666', ['5\u2663', '5\u2665'], '5\u2666 zeigt 1 oder 4.'] });
  W('KV-MINORWOOD', 'Ist Karo oder Treff Trumpf, fragst du mit vier in dieser Farbe nach den Assen. So bleibt genug Platz.', {
    v: '@gebote Du:1\u2666 Partner:3\u2666 Du:4\u2666 | \u201eWie viele Schl\u00fcsselkarten hast du?\u201c', q: ['Warum nicht einfach 4SA?', 'Die Antwort k\u00f6nnte schon zu hoch sein', ['4SA ist verboten'], 'Antwortet der Partner 5\u2660, kommst du nicht mehr in 5\u2666 zur\u00fcck.'] });
  W('KV-GERBER', 'Nach einer Sans-Atout-Er\u00f6ffnung fragst du mit 4\u2663 nach den Assen.', {
    v: '@gebote Partner:1SA Du:4\u2663 Partner:4\u2665 | \u201eWie viele?\u201c \u201eEins oder vier.\u201c', q: ['Wann ist 4\u2663 eine Assfrage nach Gerber?', 'Direkt nach Partners Sans Atout', ['Immer'], 'Mit Trumpffarbe fragst du anders, zum Beispiel mit 4SA.'] });
  W('KV-EXCLUSION', 'Du hast in einer Farbe gar keine Karte und willst nur die Asse wissen, die dir wirklich helfen.', {
    v: '@blatt AKD864.KD7..KD53 | Pik ist Trumpf. 5\u2666 fragt nach Schl\u00fcsselkarten, \u2666A z\u00e4hlt nicht mit.', q: ['Partner fragt mit 5\u2666 (Exclusion), Pik ist Trumpf. Du hast \u2666A und \u2665A. Wie viele z\u00e4hlst du?', 'Eine', ['Zwei', 'Keine'], '\u2666A n\u00fctzt nichts, weil der Partner Karo ohnehin trumpft.'] });
  W('KV-JOSEPHINE', '5SA ohne vorherige Assfrage bedeutet: \u201eMit zwei der drei h\u00f6chsten Tr\u00fcmpfe spiel 7.\u201c', {
    v: '@gebote Partner:5SA Du:7\u2660 | Pik ist Trumpf, du hast \u2660A und \u2660D.', q: ['Pik ist Trumpf, Partner fragt 5SA. Du hast \u2660K 8 5 3. Was antwortest du?', '6\u2660', ['7\u2660', 'Passe'], 'Du hast nur eine der drei Topfiguren.'] });
  W('KV-DOPI', 'Funken die Gegner in die Assfrage hinein, zeigst du Asse mit Kontra und Passe.', {
    v: '@gebote kein_Ass:X ein_Ass:Passe | Partner fragte 4SA, der Gegner reizt 5\u2666.', q: ['Ihr spielt DOPI. Du hast eine Schl\u00fcsselkarte. Was tust du?', 'Passe', ['X', '5\u2665'], 'Kontra hei\u00dft keine, Passe hei\u00dft eine.', { a: 'Partner:4SA Gegner:5\u2666 Du:?' }] });
  W('KV-LASTTRAIN', 'Das letzte Gebot vor dem Vollspiel hei\u00dft nur noch: \u201eIch h\u00e4tte Lust auf mehr. Du auch?\u201c', {
    v: '@gebote Du:1\u2660 Partner:3\u2660 Du:4\u2663 Partner:4\u2666 Du:4\u2665 | 4\u2665 ist der letzte Halt vor 4\u2660.', q: ['Pik ist Trumpf. Was sagt 4\u2665 bei Last Train \u00fcber deine Coeurs?', 'Nichts Bestimmtes', ['Ich habe \u2665A', 'Ich habe viele Coeurs'], 'Es zeigt nur Interesse am Schlemm.'] });
})(window);
