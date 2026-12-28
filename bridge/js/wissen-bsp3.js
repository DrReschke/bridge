/* Beispiele zur Wissensdatenbank, Teil 3: Alleinspiel und Gegenspiel. Aufbau siehe wissen-bsp1.js */
(function (G) {
  'use strict';
  var W = G.WissenW, F = 'ueben/frei';

  // ---------- Spielplan und Farben ----------
  W('AS-PLAN-01', 'Bevor du die erste Karte vom Tisch spielst, machst du einen Plan. Die wichtigste Frage: Wie viele Stiche fehlen mir?', {
    v: '@formel 9 \u2212 7 = 2 | brauche ich in 3SA, habe ich sicher, muss ich noch finden', l: F,
    q: ['Du spielst 3SA. Was machst du als Allererstes?', 'Sichere Stiche z\u00e4hlen', ['Schnell das Ass nehmen', 'Die l\u00e4ngste Farbe spielen'], 'Erst wenn du wei\u00dft, was fehlt, kannst du entscheiden, welche Farbe hilft.'] });
  W('AS-PLAN-02', 'Ohne Trumpf z\u00e4hlst du die Stiche, die du sofort machen kannst, ohne den Gegner ans Spiel zu lassen.', {
    v: '@tisch \u2665 | N:K D 5 | S:A 6 3 | Drei sichere Stiche: Ass, K\u00f6nig und Dame.',
    q: ['Wie viele Sofortstiche habt ihr zusammen?', '8', ['7', '9', '10'], 'Zwei in Pik, drei in Coeur, zwei in Karo und einer in Treff.', { t: 'A74.KD5.A832.642', h: 'K52.A63.KB4.A953' }], l: F });
  W('AS-PLAN-03', 'Mit Trumpf z\u00e4hlst du andersherum: Welche Karten in deiner Hand verlieren einen Stich?', {
    v: '@tisch \u2665 | N:A 7 | S:K 8 3* | Die ersten beiden sind hoch, die 3 ist ein Verlierer. Am Tisch kannst du sie stechen.',
    q: ['Pik ist Trumpf. Wie viele Verlierer hat deine Hand?', '4', ['2', '3', '6'], 'Ein Coeur, ein Karo und zwei Treffs. In 4\u2660 darfst du drei verlieren, einen musst du also loswerden.', { t: 'KT62.A7.9832.A84', h: 'ADB75.K83.A4.752' }], l: F });
  W('AS-PLAN-04', 'Die Hand mit den meisten Tr\u00fcmpfen ist das Hauptblatt. Extrastiche bringt das Trumpfen in der anderen, k\u00fcrzeren Hand.', {
    v: '@tisch \u2660 | N:D 7 4* | S:A K B 10 6 | Deine f\u00fcnf Tr\u00fcmpfe machst du sowieso. Sticht der Tisch einmal, ist das ein Stich mehr.',
    q: ['Du hast f\u00fcnf Tr\u00fcmpfe, der Tisch drei. Wo willst du stechen?', 'Am Tisch', ['In der Hand', 'Egal'], 'Die kurze Trumpfhand bringt den zus\u00e4tzlichen Stich.'], mini: 'schnapp' });
  W('AS-PLAN-05', 'Wer gereizt oder gepasst hat, verr\u00e4t dir, wo die fehlenden Karten sitzen.', {
    v: '@formel 10 + 3 = 13 | hat Ost schon gezeigt, der K\u00f6nig w\u00e4re, dann h\u00e4tte er er\u00f6ffnet',
    q: ['Ost hat als Teiler gepasst und schon \u2660A K und \u2665K gezeigt. Wer hat \u2666K?', 'West', ['Ost', 'Kann man nicht sagen'], '4 + 3 + 3 sind 10 Punkte. Mit \u2666K h\u00e4tte Ost 13 und h\u00e4tte er\u00f6ffnet.'] });
  W('AS-FARB-01', 'Beim Schnitt hoffst du, dass eine hohe Karte des Gegners g\u00fcnstig sitzt. Du spielst auf deine Gabel zu, zum Beispiel Ass und Dame.', {
    f: { h: 'AD...|98...|75...|K6...', e: 'Dir fehlt der K\u00f6nig. Sitzt er bei West, machst du trotzdem zwei Stiche.', z: ['S \u26605 \u26606 \u2660D \u26608 | West bleibt klein, du legst die Dame. Ost hat den K\u00f6nig nicht: Sie gewinnt!', 'N \u2660A \u26609 \u26607 \u2660K | Jetzt f\u00e4llt der K\u00f6nig unter dein Ass. Zwei Stiche.'] }, mini: 'schnitt',
    q: ['Am Tisch liegen \u2665A D, du hast zwei kleine. Wie spielst du?', 'Klein zur Dame', ['Ass, dann Dame', 'Dame vom Tisch vorlegen'], 'Nur so gewinnt die Dame, wenn der K\u00f6nig vor dem Tisch sitzt.'] });
  W('AS-FARB-02', 'Beim Expass spielst du auf eine einzelne hohe Karte zu. Sitzt das Ass davor, macht dein K\u00f6nig einen Stich.', {
    f: { h: 'K4...|DB...|73...|A9...', e: 'Du willst einen Stich mit dem K\u00f6nig am Tisch. Das Ass sitzt bei West.', z: ['S \u26603 \u2660A \u26604 \u2660B | West nimmt das Ass. Du legst am Tisch klein und beh\u00e4ltst den K\u00f6nig.', 'W \u26609 \u2660K \u2660D \u26607 | Jetzt ist der K\u00f6nig hoch. Bleibt West vorher klein, legst du gleich den K\u00f6nig.'] },
    q: ['Am Tisch liegt \u2666K 5, du hast \u26668 3. Von wo spielst du an?', 'Aus der Hand zum K\u00f6nig', ['Vom Tisch den K\u00f6nig'], 'Der Gegner vor dem K\u00f6nig muss sich entscheiden, bevor du legst.'] });
  W('AS-FARB-03', 'Eine Dame legst du nur vor, wenn du auch die Karten direkt darunter hast. Sonst verschenkst du sie.', {
    f: { h: 'A63...|975...|DBT...|K84...', e: 'Du hast Dame, Bube und Zehn. Da lohnt sich das Vorlegen.', z: ['S \u2660D \u2660K \u2660A \u26605 | West deckt mit dem K\u00f6nig, das Ass gewinnt.', 'N \u26603 \u26607 \u2660B \u26604 | Dein Bube ist jetzt hoch.', 'S \u266010 \u26608 \u26606 \u26609 | Und die Zehn auch: drei Stiche.'] },
    q: ['Du hast \u2663D 7 3, am Tisch liegt \u2663A 5 2. Legst du die Dame vor?', 'Nein', ['Ja'], 'Der Gegner deckt mit dem K\u00f6nig. Dann machst du nur das Ass.'] });
  W('AS-FARB-04', 'Fehlen dir zwei hohe Karten, schneidest du zweimal. In drei von vier F\u00e4llen sitzt mindestens eine g\u00fcnstig.', {
    f: { h: 'ADT...|983...|762...|KB5...', e: 'Es fehlen K\u00f6nig und Bube. Heute sitzen beide bei West.', z: ['S \u26602 \u26605 \u266010 \u26608 | Zuerst zur Zehn. Sie h\u00e4lt, also sitzt der Bube bei West.', '~S \u26606 \u2660B \u2660D \u26603 | Zur\u00fcck in die Hand \u00fcber eine andere Farbe und noch einmal schneiden.', 'N \u2660A \u26609 \u26607 \u2660K | Drei Stiche mit A D 10.'] }, mini: 'doppel',
    q: ['Am Tisch liegen \u2665A D 10. Welche Karte legst du zuerst ein?', 'Die 10', ['Die Dame', 'Das Ass'], 'Erst der tiefe Schnitt. So beh\u00e4ltst du beide Chancen.'] });
  W('AS-FARB-05', 'Fehlt dir die Dame: Mit acht gemeinsamen Karten schneidest du, mit neun spielst du Ass und K\u00f6nig.', {
    f: { h: 'AK84...|T6...|B9732...|D5...', e: 'Ihr habt neun Karten, es fehlen vier, darunter die Dame.', z: ['S \u26602 \u26605 \u2660A \u26606 | Erst das Ass. Alle bedienen.', 'N \u2660K \u266010 \u26603 \u2660D | Die Dame f\u00e4llt. Mit neun Karten passiert das oft genug.'] },
    q: ['Ihr habt zusammen acht Coeurs, die Dame fehlt. Was tust du?', 'Schneiden', ['Ass und K\u00f6nig abziehen'], 'Bei acht Karten f\u00e4llt die Dame zu selten in zwei Runden.'] });
  W('AS-FARB-06', 'F\u00e4llt bei einem Gegner sofort Dame oder Bube, ist das meist seine einzige Karte. Dann schneidest du gegen den anderen.', {
    f: { h: 'AKT53...|D.32..|8642...|B97...', e: 'Es fehlen Dame, Bube, 9 und 7.', z: ['S \u26602 \u26607 \u2660A \u2660D | Bei Ost f\u00e4llt die Dame. Hatte er nur diese, oder Dame und Bube?', '~S \u26604 \u26609 \u266010 \u26652 | Der Schnitt ist doppelt so oft richtig. Ost hat kein Pik mehr.', 'N \u2660K \u26653 \u26606 \u2660B | Der Bube f\u00e4llt, du verlierst keinen Stich.'] },
    q: ['Unter dein Ass f\u00e4llt rechts der Bube. Links kommt klein. Wo sitzt die Dame eher?', 'Links', ['Rechts'], 'Mit Dame und Bube h\u00e4tte der rechte Gegner auch die Dame legen k\u00f6nnen. Darum ist das Single wahrscheinlicher.'] });
  W('AS-FARB-07', 'Hast du K\u00f6nig und Dame ohne das Ass, spielst du zweimal auf sie zu. So muss das Ass vor ihnen erscheinen.', {
    f: { h: 'KD42...|BT8...|765.2..|A93...', e: 'Das Ass sitzt bei West, also vor K\u00f6nig und Dame.', z: ['S \u26605 \u26603 \u2660D \u26608 | West bleibt klein, die Dame gewinnt.', '~S \u26606 \u2660A \u26602 \u266010 | Noch einmal aus der Hand. West nimmt das Ass, du legst klein.', '~S \u26607 \u26609 \u2660K \u2660B | Der K\u00f6nig macht den zweiten Stich, und die 4 ist jetzt auch hoch.'] },
    q: ['Am Tisch liegen \u2666K D 5. Wo sollte das Ass sitzen, damit du zwei Stiche machst?', 'Vor dem Tisch', ['Hinter dem Tisch'], 'Sitzt es davor, muss der Gegner es legen, bevor du deine Figur einsetzt.'] });
  W('AS-FARB-08', 'Spiel die hohen Karten zuerst aus der k\u00fcrzeren Hand. Sonst bleibst du dort h\u00e4ngen.', {
    f: { h: 'AD6...|B97...|K3.2..|T84...', e: 'Drei Stiche liegen bereit. Mit welcher Karte f\u00e4ngst du an?', z: ['S \u2660K \u26604 \u26606 \u26607 | Erst der K\u00f6nig aus der kurzen Hand.', 'S \u26603 \u26608 \u2660A \u26609 | Dann mit der 3 hin\u00fcber zum Ass.', 'N \u2660D \u2660B \u26652 \u266010 | Und die Dame. Alle drei Stiche sind da.'] }, mini: 'kurz',
    q: ['Du hast \u2665A 4, am Tisch liegt \u2665K D B 3. Was spielst du zuerst?', '\u2665A', ['\u26654 zum K\u00f6nig'], 'Danach kommst du mit der 4 zum Tisch und kannst alles abspielen.'] });
  W('AS-FARB-09', 'Hohe Karten am Tisch n\u00fctzen nur, wenn du auch dorthin kommst. Heb dir einen Weg auf.', {
    f: { h: '..KDB.A|..T86.9|..A.532|..972.K', e: 'Am Tisch warten K\u00f6nig, Dame und Bube in Karo. Der einzige Weg dorthin ist das Treff-Ass.', z: ['S \u2666A \u26662 \u2666B \u26666 | Erst das Ass aus der Hand, damit nichts blockiert.', 'S \u26632 \u2663K \u2663A \u26639 | Jetzt \u00fcber das Treff-Ass zum Tisch.', 'N \u2666K \u26668 \u26633 \u26667 | Die Karos sind frei.', 'N \u2666D \u266610 \u26635 \u26669 | H\u00e4ttest du \u2663A zu fr\u00fch gespielt, w\u00e4rst du nie hierher gekommen.'] },
    q: ['Am Tisch ist eine lange hohe Farbe, dazu \u2665A als einziger \u00dcbergang. Wann spielst du \u2665A?', 'Wenn die lange Farbe bereit ist', ['Gleich am Anfang'], 'Vorher brauchst du den Weg noch.'] });
  W('AS-FARB-10', 'Beim Sicherheitsspiel verzichtest du auf eine kleine Chance und bist daf\u00fcr gegen eine b\u00f6se Verteilung gesch\u00fctzt.', {
    f: { h: 'AKT53...|.432..|8642...|DB97...', e: 'Ihr habt neun Karten. Du darfst einen Stich verlieren, aber nicht zwei.', z: ['S \u26602 \u26607 \u2660A \u26652 | Nur einmal hoch spielen und schauen. Ost hat keins, alle vier sitzen bei West.', '~S \u26604 \u26609 \u266010 \u26653 | Weil du den K\u00f6nig noch hast, kannst du jetzt schneiden.', 'N \u2660K \u26654 \u26606 \u2660B | Nur die Dame macht noch einen Stich.'] },
    q: ['In welchem Turnier ist das Sicherheitsspiel besonders wichtig?', 'Im Team (IMPs)', ['Im Paarturnier'], 'Im Team z\u00e4hlt der erf\u00fcllte Kontrakt. Im Paarturnier ist auch der \u00dcberstich viel wert.'] });
  W('AS-FARB-11', 'Hast du zwei Chancen, probiere zuerst die, bei der du nichts verlierst. Klappt sie nicht, hast du noch die zweite.', {
    v: '@formel 36% + 32% = 68% | Farbe steht 3-3, sonst klappt der Schnitt, zusammen',
    q: ['Du brauchst einen Stich: Karo k\u00f6nnte 3-3 stehen, in Treff kannst du schneiden. Was zuerst?', 'Ass und K\u00f6nig in Karo', ['Den Treff-Schnitt'], 'Verlierst du den Schnitt zuerst, ist es zu sp\u00e4t. Karo zu testen kostet nichts.'] });

  // ---------- Techniken im Sans Atout ----------
  W('AS-SA-01', 'Ohne Trumpf ist es ein Wettrennen: Wer bekommt zuerst seine lange Farbe hoch?', {
    mini: 'hoch', q: ['Du brauchst noch drei Stiche und musst daf\u00fcr ein Ass heraustreiben. Wann machst du das?', 'Sofort, solange meine Stopper noch da sind', ['Ganz am Ende'], 'Ziehst du erst deine Asse ab, sind beim Verlieren alle T\u00fcren offen.'] });
  W('AS-SA-02', 'Such dir die Farbe, die am meisten neue Stiche bringt. Meist ist das eure l\u00e4ngste gemeinsame.', {
    q: ['Ihr spielt 3SA und habt 6 sichere Stiche. Welche Farbe entwickelst du?', 'Karo', ['Pik', 'Coeur', 'Treff'], 'K D B 10 bringen drei Stiche, sobald das Ass weg ist. 6 + 3 = 9.', { t: 'A64.75.KDBT.8652', h: 'K52.AK6.983.AK74' }], mini: 'hoch' });
  W('AS-SA-03', 'Nimm dein Ass nicht gleich. Wartest du ein oder zwei Runden, kann ein Gegner die Farbe nicht mehr zur\u00fcckspielen.', {
    v: '@formel 7 \u2212 6 = 1 | Siebenerregel, eure Karten in der Farbe, so oft ducken', mini: 'ducken',
    q: ['Die Gegner spielen Pik. Du hast \u2660A 6 3, am Tisch liegen \u26607 4. Wie oft wartest du?', 'Zweimal', ['Gar nicht', 'Einmal'], 'Ihr habt f\u00fcnf Karten: 7 \u2212 5 = 2.'] });
  W('AS-SA-04', 'Der Gegner spielt den K\u00f6nig aus, du hast Ass und Bube. Lass ihm den Stich, dann l\u00e4uft er dir in die Falle.', {
    f: { h: '642...|873...|AB5...|KDT9...', e: 'West spielt den K\u00f6nig aus.', z: ['W \u2660K \u26602 \u26603 \u26605 | Du gibst klein zu, obwohl du das Ass hast.', 'W \u2660D \u26604 \u26607 \u2660A | Spielt West weiter, nimmst du die Dame mit dem Ass. Dein Bube wird hoch.', 'S \u2660B \u266010 \u26606 \u26608 | Zwei Stiche statt einem.'] },
    q: ['West spielt \u2665K aus, du hast \u2665A B 4. Was legst du?', '\u26654', ['\u2665A', '\u2665B'], 'Danach kann West die Farbe nicht weiterspielen, ohne dir einen Stich zu schenken.'] });
  W('AS-SA-05', 'Musst du einen Stich abgeben, dann an den Gegner, der dir nicht schaden kann.', {
    f: { h: '..ABT4.2|.4.D9.|.A.K53.|.6.8762.', e: 'West hat hohe Piks und ist gef\u00e4hrlich. Ost hat keine mehr. Also darf nur Ost ans Spiel kommen.', z: ['S \u2666K \u26662 \u26664 \u26669 | Erst der K\u00f6nig.', 'S \u26663 \u26666 \u2666B \u2666D | Der Schnitt misslingt, aber Ost gewinnt. Er hat kein Pik mehr.', 'O \u26654 \u2665A \u26656 \u26632 | Du bist wieder dran, und die \u00fcbrigen Karos sind hoch.'] },
    q: ['West ist gef\u00e4hrlich. In welche Richtung schneidest du?', 'So, dass Ost gewinnt, wenn es schiefgeht', ['So, dass West gewinnt, wenn es schiefgeht'], 'Dann ist ein verlorener Schnitt nicht schlimm.'] });
  W('AS-SA-06', 'Hat der Tisch eine lange Farbe und sonst nichts, gibst du die erste Runde ab. Dann kommst du sp\u00e4ter noch hin\u00fcber.', {
    f: { h: 'AK542...|B93.87..|76.432..|DT8.65..', e: 'Am Tisch gibt es keinen anderen Eingang als Pik.', z: ['S \u26606 \u26608 \u26602 \u26609 | Du legst am Tisch klein und verlierst absichtlich.', '~S \u26607 \u266010 \u2660K \u26603 | Sp\u00e4ter gehst du mit der zweiten Karte hin\u00fcber.', 'N \u2660A \u2660B \u26652 \u2660D | Alle hohen Piks der Gegner sind weg.', 'N \u26605 \u26657 \u26653 \u26655 | Die kleinen sind jetzt hoch.', 'N \u26604 \u26658 \u26654 \u26656 | Vier Stiche statt nur zwei.'] }, mini: 'laenge',
    q: ['Am Tisch liegt \u2663A K 7 5 3, sonst nichts Hohes. Du hast \u26638 2. Was tust du in der ersten Runde?', 'Am Tisch klein legen', ['Ass und K\u00f6nig abspielen'], 'Sonst hast du nach zwei Runden kein Treff mehr und kommst nie zu den L\u00e4ngenstichen.'] });
  W('AS-SA-07', 'Manchmal steht dir deine eigene hohe Karte im Weg. Dann wirf sie weg.', {
    v: '@tisch \u2666 | N:K D B 10 9 | S:A* | Das einzelne Ass blockiert. Wirf es auf einen anderen Stich ab, dann laufen am Tisch f\u00fcnf Karos.', mini: 'kurz',
    q: ['Du hast \u2666A allein, am Tisch K D B 10 9, und dort nur noch einen Eingang. Wohin mit dem Ass?', 'Auf einen hohen Pik abwerfen oder zuerst spielen', ['So lange wie m\u00f6glich behalten'], 'Hauptsache, es ist weg, bevor du an den Tisch gehst.'] });

  // ---------- Techniken mit Trumpf ----------
  W('AS-FS-01', 'Meist ziehst du zuerst die Tr\u00fcmpfe der Gegner. Warte nur, wenn du deine eigenen Tr\u00fcmpfe vorher noch brauchst.', {
    mini: 'trumpf', q: ['Du willst am Tisch noch ein Coeur stechen, dort liegen nur zwei Tr\u00fcmpfe. Ziehst du zuerst alle Tr\u00fcmpfe?', 'Nein, erst stechen', ['Ja, immer zuerst'], 'Nach zwei Trumpfrunden w\u00e4re der Tisch leer.'], l: F });
  W('AS-FS-02', 'Trumpfst du in der Hand mit weniger Tr\u00fcmpfen, gewinnst du einen Stich dazu.', {
    mini: 'schnapp', v: '@tisch \u2665 | N:6 | S:A 8 3* | Spiel das Ass, dann stich die 3 am Tisch.', q: ['Am Tisch liegen \u26667 4, du hast \u2666A 6 2. Wie kannst du ein Karo am Tisch stechen?', 'Ass spielen, eins abgeben, das dritte stechen', ['Sofort die 2 stechen'], 'Erst muss der Tisch leer in Karo sein.'], l: F });
  W('AS-FS-03', 'Auf hohe Karten am Tisch kannst du deine Verlierer abwerfen. Manchmal muss das ganz schnell gehen.', {
    mini: 'abwurf', q: ['Die Gegner k\u00f6nnen gleich \u2663A abziehen. Am Tisch liegen \u2666A K. Dein Treff ist ein Verlierer. Was tust du?', 'Sofort Karo spielen und Treff abwerfen', ['Erst Tr\u00fcmpfe ziehen'], 'Verlierst du beim Trumpfziehen einen Stich, holen sie ihr \u2663A.'] });
  W('AS-FS-04', 'Eine lange Farbe am Tisch wird hoch, wenn du sie oft genug in der Hand stichst.', {
    v: '@tisch \u2666 | N:A 8 6 5 3 | S:4 | W:K B 7 | O:D 10 9 2 | Erst das Ass, dann dreimal in der Hand stechen. Danach hat kein Gegner mehr Karo, und die letzte Karte am Tisch ist hoch.',
    q: ['Was brauchst du daf\u00fcr vor allem?', 'Genug Wege zur\u00fcck zum Tisch', ['Viele Punkte', 'Lange Karos in der Hand'], 'Nach jedem Stechen musst du wieder an den Tisch kommen.'] });
  W('AS-FS-05', 'Sind beide H\u00e4nde in verschiedenen Farben kurz, stichst du hin und her. So macht jeder Trumpf einen eigenen Stich.', {
    f: { h: 'KB..65.|.87.K9.|AD.65..|.K9.A8.', tr: '\u2660', e: 'Pik ist Trumpf. Der Tisch hat kein Coeur, du hast kein Karo.', z: ['S \u26655 \u26659 \u2660B \u26657 | Am Tisch gestochen.', 'N \u26665 \u26669 \u2660D \u26668 | In der Hand gestochen.', 'S \u26656 \u2665K \u2660K \u26658 | Wieder am Tisch.', 'N \u26666 \u2666K \u2660A \u2666A | Vier Tr\u00fcmpfe, vier Stiche.'] },
    q: ['Was machst du vor dem Hin-und-her-Stechen?', 'Hohe Karten in den Nebenfarben abziehen', ['Tr\u00fcmpfe ziehen'], 'Sonst werfen die Gegner diese Farben ab und stechen sp\u00e4ter deine Asse.'] });
  W('AS-FS-06', 'Hier ist es umgekehrt: Du stichst oft in deiner langen Trumpfhand, und der Tisch zieht am Ende die Tr\u00fcmpfe.', {
    v: '@tisch \u2660 | N:D B 9* | S:A K 8 6 3 | Stichst du dreimal in der Hand, bleiben dir zwei Tr\u00fcmpfe. Der Tisch hat dann mehr und zieht den Rest.',
    q: ['Du hast f\u00fcnf Tr\u00fcmpfe, der Tisch drei. Du stichst dreimal in der Hand. Wie viele Trumpfstiche machst du h\u00f6chstens?', '6', ['5', '8'], 'Dreimal gestochen und danach drei Runden mit den Tr\u00fcmpfen des Tisches.'] });
  W('AS-FS-07', 'Pass auf, dass dir die Tr\u00fcmpfe nicht ausgehen. Zwingen dich die Gegner zum Stechen, wirf lieber einmal einen Verlierer ab.', {
    v: '@tisch \u2660 | N:D 7 3 | S:A K 6 4 | W:B 10 9 8* | O:5 2 | West hat genauso viele Tr\u00fcmpfe wie du. Stichst du einmal, hat er mehr.',
    q: ['Du hast vier Tr\u00fcmpfe, ein Gegner auch. Er spielt eine Farbe, die du nicht hast. Du hast noch einen sicheren Verlierer. Was tust du?', 'Den Verlierer abwerfen', ['Stechen'], 'Den Stich verlierst du sowieso, und deine Tr\u00fcmpfe bleiben dir.'] });
  W('AS-FS-08', 'Das ist ein Schnitt mit Trumpf: Du legst die Dame vom Tisch vor. Deckt der Gegner mit dem K\u00f6nig, stichst du.', {
    f: { h: '..ADBT.|..K83.4|K5...72|..976.A', tr: '\u2660', e: 'Pik ist Trumpf, du hast kein Karo. Der K\u00f6nig sitzt bei Ost, hinter dem Tisch.', z: ['N \u2666D \u2666K \u26605 \u26666 | Ost deckt, du stichst. H\u00e4tte Ost nicht gedeckt, h\u00e4ttest du ein Treff abgeworfen.', '~N \u2666A \u26663 \u26632 \u26667 | Zur\u00fcck am Tisch: Auf das Ass wirfst du ein Treff ab.', 'N \u2666B \u26668 \u26637 \u26669 | Und auf den Buben das zweite.'] },
    q: ['Du legst \u2666D vor und Ost bleibt klein. Was tust du?', 'Einen Verlierer abwerfen', ['Stechen'], 'Hat Ost den K\u00f6nig, gewinnt die Dame sogar den Stich.'] });
  W('AS-FS-09', 'Statt zu stechen wirfst du eine Karte ab, die sowieso verliert. Zwei Verlierer kosten dann nur einen Stich.', {
    f: { h: 'B5.3.A3.|94.76.5.|AKD..4.2|83.AK.K.', tr: '\u2660', e: 'Pik ist Trumpf. West spielt \u2665A, du hast kein Coeur, aber einen Verlierer in Karo.', z: ['W \u2665A \u26653 \u26656 \u26664 | Du stichst nicht, sondern wirfst \u26664 ab.', 'W \u2665K \u26605 \u26657 \u26632 | Spielt West weiter, sticht jetzt der Tisch, und du wirfst noch eine Karte ab.'] },
    q: ['Welche Karte wirfst du ab?', 'Eine, die sowieso einen Stich verliert', ['Eine hohe Karte', 'Einen Trumpf'], 'Nur dann kostet dich das Abwerfen nichts.'] });

  // ---------- F\u00fcr Fortgeschrittene ----------
  W('AS-FORT-01', 'Beim Endspiel gibst du dem Gegner einen Stich, damit er etwas spielen muss, das dir hilft.', {
    mini: 'einwurf', q: ['Der Gegner ist am Stich und hat nur noch Karo. Am Tisch liegt \u2666A D. Was passiert?', 'Er muss in die Gabel spielen', ['Er macht den letzten Stich'], 'Du bekommst den Schnitt geschenkt und brauchst kein Gl\u00fcck mehr.'] });
  W('AS-FORT-02', 'Ein Gegner bewacht zwei Farben allein. Spielst du deine letzten hohen Karten, muss er eine davon aufgeben.', {
    f: { h: 'AB.5..|...432|4.K.A.|KD.A..', e: 'Drei Karten sind \u00fcbrig, du willst alle Stiche. West muss auf Pik und auf Coeur aufpassen.', z: ['S \u2666A \u2660D \u26655 \u26632 | West steckt fest: Wirft er \u2665A ab, ist dein K\u00f6nig hoch. Er trennt sich von \u2660D, und du wirfst am Tisch \u26655 ab.', 'S \u26604 \u2660K \u2660A \u26633 | Der K\u00f6nig steht jetzt allein und f\u00e4llt.', 'N \u2660B \u26634 \u2665K \u2665A | Der Bube ist hoch. Alle drei Stiche!'] },
    q: ['Welche Farbe muss der Tisch hier abwerfen?', 'Die, die West beh\u00e4lt', ['Immer Pik', 'Immer Coeur'], 'Du wartest ab, was West wegwirft, und beh\u00e4ltst genau diese Farbe.'] });
  W('AS-FORT-03', 'Du kannst Trumpf nicht mehr vom Tisch spielen, willst aber schneiden. Dann spielst du eine andere Farbe, und der Gegner muss vor dir stechen.', {
    f: { h: '..A3.|KB...|AD...|..K2.', tr: '\u2660', e: 'Der Tisch hat keinen Trumpf mehr. Ost hat K\u00f6nig und Bube, du hast Ass und Dame.', z: ['N \u2666A \u2660B \u2660D \u26662 | Ost muss stechen, du stichst h\u00f6her.', 'S \u2660A \u2666K \u26663 \u2660K | Und das Ass f\u00e4ngt den K\u00f6nig.'] },
    q: ['Was muss vorher passieren, wenn du zu viele Tr\u00fcmpfe hast?', 'Ich muss mich durch Stechen verk\u00fcrzen', ['Ich muss Tr\u00fcmpfe ziehen'], 'Am Ende brauchst du genauso viele Tr\u00fcmpfe wie der Gegner.'] });
  W('AS-FORT-04', 'Du zerschneidest die Verbindung zwischen den Gegnern. Dann kommt der eine nicht mehr zum anderen und bekommt keinen Schnapper.', {
    q: ['West will ein Karo stechen und braucht daf\u00fcr Ost am Stich. Ost kommt nur \u00fcber Coeur ins Spiel. Was tust du?', 'Die Coeur-Verbindung kappen', ['Schnell Karo spielen'], 'Kommt Ost nie ans Spiel, bekommt West seinen Schnapper nicht.'] });
  W('AS-FORT-05', 'Der Gegner hat das Ass und kann es nur falsch machen: Nimmt er es, sind deine Figuren hoch. Nimmt er es nicht, wirfst du deinen Verlierer ab.', {
    v: '@tisch \u2666 | N:K D 5 | W:A* 8 3 | S:4 | Du spielst die 4. Nimmt West das Ass, sind K und D hoch. Duckt er, hast du deinen einzigen Karo-Verlierer schon los.',
    q: ['West duckt, dein K\u00f6nig gewinnt. Wie viele Karo-Verlierer hast du noch?', 'Keinen', ['Einen'], 'Du hattest nur ein Karo in der Hand.'] });
  W('AS-FORT-06', 'Auch der Alleinspieler darf die Gegner t\u00e4uschen. Nimm zum Beispiel mit der Karte, die weniger verr\u00e4t.', {
    v: '@tisch \u2660 | O:B | S:K* D 4 | W:? | West spielt klein aus, Ost legt den Buben. Nimm mit dem K\u00f6nig.',
    q: ['Warum nimmst du mit dem K\u00f6nig und nicht mit der Dame?', 'West denkt, Ost k\u00f6nnte die Dame haben', ['Der K\u00f6nig ist st\u00e4rker'], 'Nimmst du die Dame, wei\u00df West sofort, dass du auch den K\u00f6nig hast. Ost h\u00e4tte ihn sonst gelegt.'] });
  W('AS-FORT-07', 'Auch mit Trumpf gilt: Gib den unvermeidlichen Stich an den Gegner ab, der dir nicht wehtun kann.', {
    q: ['Du musst einen Trumpfstich abgeben. West k\u00f6nnte danach einen Schnapper geben, Ost nicht. Wer soll gewinnen?', 'Ost', ['West'], 'Richte den Schnitt so aus, dass bei Pech Ost ans Spiel kommt.'] });
  W('AS-FORT-08', 'Jeder Gegner hatte 13 Karten. Z\u00e4hlst du mit, wei\u00dft du bald, was er noch auf der Hand hat.', {
    v: '@formel 13 \u2212 5 \u2212 3 = 5 | alle Karten, Pik gereizt, Coeur gezeigt, Karo und Treff',
    q: ['Ein Gegner hat gezeigt: 6 Piks, 2 Coeurs, 2 Karos. Wie viele Treffs hatte er?', '3', ['2', '4'], '13 \u2212 6 \u2212 2 \u2212 2 = 3.'] });

  // ---------- Gegenspiel ----------
  W('GS-ALLG-01', 'Im Gegenspiel arbeitest du mit deinem Partner zusammen. Fragt euch: Wie viele Stiche brauchen wir, damit der Kontrakt f\u00e4llt?', {
    v: '@formel 13 \u2212 10 = 3 | alle Stiche, braucht der Gegner f\u00fcr 4\u2660, darf er abgeben | Ihr braucht also vier.', l: 'ueben/ausspiel',
    q: ['Der Gegner spielt 3SA. Wie viele Stiche braucht ihr, um ihn zu schlagen?', '5', ['4', '3', '9'], 'Er braucht 9, ihr braucht 13 \u2212 9 + 1 = 5.'] });
  W('GS-POS-01', 'Bist du als Zweiter dran und es kommt eine kleine Karte, legst du auch klein. Dein Partner sitzt ja noch dahinter.', {
    f: { h: 'D85...|AT6...|B943...|K72...', du: 'W', e: 'Der Alleinspieler spielt klein. Du bist West mit K\u00f6nig, 7 und 2.', z: ['S \u26604 \u26602 \u2660D \u2660A | Du bleibst klein. Dein Partner nimmt die Dame mit dem Ass, und dein K\u00f6nig bleibt stark.'] },
    q: ['Der Alleinspieler spielt \u26663, du hast \u2666K 8 4. Was legst du?', '\u26664', ['\u2666K', '\u26668'], 'Legst du den K\u00f6nig, schl\u00e4gst du nur kleine Karten, und die Dame des Gegners wird hoch.'] });
  W('GS-POS-02', 'Legt der Gegner eine Figur vor, deckst du sie, wenn dadurch eine Karte bei euch hoch werden kann.', {
    f: { h: 'D42...|K73...|A965...|BT8...', du: 'O', e: 'Vom Tisch kommt die Dame. Du bist Ost und hast den K\u00f6nig.', z: ['N \u2660D \u2660K \u2660A \u26608 | Du deckst. Der Gegner braucht sein Ass, zwei Figuren sind weg.', 'S \u26605 \u266010 \u26602 \u26603 | Jetzt sind Zehn und Bube deines Partners hoch.', '~S \u26606 \u2660B \u26604 \u26607 | Zwei Stiche f\u00fcr euch.'] },
    q: ['Am Tisch liegen \u2665D B 4. Der Gegner legt die Dame vor, du hast \u2665K 6 2. Deckst du?', 'Erst die zweite Figur', ['Ja, sofort'], '\u201eVon zwei Figuren deck die zweite, sonst erlebst du manche Pleite.\u201c'] });
  W('GS-POS-03', 'Bist du als Dritter dran, legst du hoch, damit der Gegner nicht billig gewinnt. Von gleich starken Karten nimmst du die niedrigste.', {
    f: { h: '852...|KD6...|AT...|B9743...', du: 'O', e: 'Dein Partner West spielt klein aus. Du hast K\u00f6nig, Dame und 6.', z: ['W \u26604 \u26602 \u2660D \u2660A | Du legst die Dame, nicht den K\u00f6nig. Der Gegner braucht sein Ass.', '~O \u2660K \u266010 \u26603 \u26605 | Sp\u00e4ter ist dein K\u00f6nig hoch, und die Farbe geh\u00f6rt euch.'] },
    q: ['Partner spielt klein aus, du hast als Dritter \u2663D B 10. Der Tisch hat nur kleine. Was legst du?', '\u266310', ['\u2663D', '\u2663B'], 'Alle drei sind gleich stark. Mit der niedrigsten verr\u00e4tst du dem Partner am meisten.'] });
  W('GS-POS-04', 'Bist du als Letzter dran, siehst du alles. Gewinne so billig wie m\u00f6glich.', {
    q: ['Der Gegner liegt mit der 9 vorne. Welche Karte legst du als Letzter?', '10', [], 'Die Zehn reicht. K\u00f6nig und Dame beh\u00e4ltst du.', { tap: '\u2660 K D 10 3' }] });
  W('GS-ZAEHL-01', 'Spielt dein Partner die vierte Karte von oben aus, rechnest du 11 minus diese Karte. So viele h\u00f6here Karten haben die anderen drei.', {
    lab: 'elfer', q: ['Partner spielt die 7 aus. Am Tisch siehst du zwei h\u00f6here Karten, du selbst hast auch zwei. Wie viele hat der Alleinspieler?', 'Keine', ['Eine', 'Zwei'], '11 \u2212 7 = 4. Zwei am Tisch, zwei bei dir: F\u00fcr den Gegner bleibt nichts.'] });
  W('GS-ZAEHL-02', 'Es gibt genau 40 Punkte. Ziehst du ab, was du siehst und was gereizt wurde, wei\u00dft du, was dein Partner hat.', {
    v: '@formel 40 \u2212 16 \u2212 10 \u2212 8 = 6 | alle, 1SA beim Gegner, Tisch, du, dein Partner',
    q: ['Der Gegner hat 15 bis 17 Punkte gezeigt, am Tisch liegen 11, du hast 10. Kann dein Partner ein Ass haben?', 'Ja, h\u00f6chstens eins', ['Nein', 'Ja, zwei'], '40 \u2212 15 \u2212 11 \u2212 10 = 4. Mehr als ein Ass passt nicht hinein.'] });
  W('GS-ZAEHL-03', 'Z\u00e4hl die Karten einer Farbe mit. Oft reicht schon eine Farbe, um richtig abzuwerfen.', {
    v: '@formel 13 \u2212 4 \u2212 3 \u2212 2 = 4 | alle Karos, bei dir, am Tisch, beim Partner, beim Alleinspieler', l: 'ueben/markieren',
    q: ['Du hast 3 Coeurs, der Tisch 4. Partner zeigt eine gerade Anzahl, du vermutest 2. Wie viele hat der Alleinspieler?', '4', ['3', '5'], '13 \u2212 3 \u2212 4 \u2212 2 = 4.'] });
  W('GS-ZAEHL-04', 'Hat der Gegner genug sichere Stiche, m\u00fcsst ihr schnell sein. Fehlen ihm welche, wartet ihr ruhig ab.', {
    q: ['Am Tisch liegt \u2666A K D B 10, und der Gegner hat keine Trumpfverlierer. Was macht ihr?', 'Eure Stiche sofort abziehen', ['Abwarten und nichts aufbrechen'], 'Auf die Karos verschwinden sonst seine Verlierer.'] });
  W('GS-ALLG-02', 'Meist spielst du die Farbe zur\u00fcck, die dein Partner ausgespielt hat. Deine Karte verr\u00e4t ihm, wie viele du noch hast.', {
    q: ['Partner spielte Coeur aus, du hast mit \u2665K gewonnen. Welche Karte spielst du zur\u00fcck?', '8', [], 'Hast du noch zwei Karten, spielst du die h\u00f6here zur\u00fcck.', { tap: '\u2665 8 3' }] });
  W('GS-SA-01', 'Gegen Sans Atout macht ihr mit eurer langen Farbe Stiche. Fangt fr\u00fch damit an.', {
    q: ['Der Gegner spielt 3SA. Welche Farbe spielst du aus?', 'Karo', ['Pik', 'Coeur', 'Treff'], 'Karo ist deine l\u00e4ngste Farbe, und \u2663A bringt dich sp\u00e4ter wieder ans Spiel.', { h: '84.K72.D9653.A42' }], l: 'ueben/ausspiel' });
  W('GS-SA-02', 'Eine hohe lange Farbe n\u00fctzt nur, wenn du noch einmal ans Spiel kommst. Heb dir daf\u00fcr ein Ass auf.', {
    q: ['Deine Piks sind fast hoch, dazu hast du \u2666A. Wann nimmst du \u2666A?', 'Wenn die Piks hoch sind', ['Sofort'], '\u2666A ist dein Eingang. Ohne ihn siehst du deine Piks nie wieder.'] });
  W('GS-SA-03', 'Hast du nur zwei Karten in der Farbe deines Partners, gib die hohe schnell her. Sonst steht sie ihm im Weg.', {
    f: { h: '83.2..|K5.3..|A97...|DBT62...', du: 'O', e: 'Partner West spielt \u2660D aus. Du hast \u2660K und \u26605.', z: ['W \u2660D \u26603 \u2660K \u2660A | Du legst den K\u00f6nig auf die Dame deines Partners.', '~W \u2660B \u26608 \u26605 \u26607 | Der Weg ist frei.', 'W \u266010 \u26652 \u26653 \u26609 | Und die n\u00e4chsten Piks sind auch hoch.'] },
    q: ['Partner spielt \u2665D aus, du hast \u2665K 4. Der Alleinspieler ist noch dran. Was legst du?', '\u2665K', ['\u26654'], 'Bleibt dein K\u00f6nig liegen, blockiert er sp\u00e4ter die Farbe.'] });
  W('GS-SA-04', 'Hat der Tisch eine lange Farbe und keinen anderen Weg dorthin, warte mit deinem Ass, bis der Alleinspieler keine Karte mehr hat.', {
    f: { h: 'KDB93...|A72...|54...|T86...', du: 'O', e: 'Am Tisch gibt es keinen Eingang au\u00dfer Pik. Du bist Ost mit dem Ass.', z: ['S \u26604 \u26606 \u2660K \u26602 | Du wartest. Partner beginnt klein: Er hat drei Karten, also hat der Gegner nur zwei.', '~S \u26605 \u26608 \u2660D \u2660A | Jetzt nimmst du. Der Alleinspieler hat kein Pik mehr, der Tisch ist abgeschnitten.'] },
    q: ['Wer hilft dir beim Z\u00e4hlen, wie lange du warten musst?', 'Mein Partner mit der L\u00e4ngenmarke', ['Der Dummy'], 'Erst hoch, dann niedrig hei\u00dft gerade, umgekehrt ungerade.'] });
  W('GS-SA-05', 'Bringt eure erste Farbe nichts mehr, wechselt ihr. Dein Partner zeigt oft, welche Farbe er m\u00f6chte.', {
    q: ['Partner hat auf Treff \u26669 abgeworfen (Lavinthal). Welche Farbe spielst du?', 'Pik', ['Coeur', 'Karo'], '\u00dcbrig sind Pik und Coeur. Die hohe Karte ruft nach der h\u00f6heren Farbe.'] });
  W('GS-SA-06', 'Beim Abwerfen gilt: Behalte genauso viele Karten wie der Tisch in der Farbe, auf die du aufpasst.', {
    v: '@tisch \u2666 | du:O | N:D 10 7 3 | O:B 9 8 2* | Vier Karten am Tisch, also beh\u00e4ltst du auch vier. Wirfst du die 2 ab, wird dort am Ende eine kleine Karte hoch.',
    q: ['Am Tisch liegen vier Treffs, du hast \u2663K 9 8 5 und \u26657 4 2. Was wirfst du ab?', 'Coeur', ['Treff'], 'Kein Treff hergeben, solange der Tisch vier hat.'] });
  W('GS-FB-01', 'Gegen einen Farbkontrakt spielst du meist vorsichtig. Nur wenn der Tisch eine starke lange Farbe hat, musst du angreifen.', {
    q: ['Am Tisch liegt keine lange Farbe, nur ein paar verstreute Figuren. Wie spielst du?', 'Vorsichtig, nichts verschenken', ['Mutig, Asse abziehen'], 'Der Gegner muss seine Stiche selbst finden. Hilf ihm nicht dabei.'] });
  W('GS-FB-02', 'Hast du nur eine Karte in einer Farbe, spiel sie aus. Vielleicht kannst du in der n\u00e4chsten Runde trumpfen.', {
    f: { h: '..D4.|..A92.|..K3.6|2..7.5', tr: '\u2660', du: 'W', e: 'Pik ist Trumpf. Du bist West und spielst dein einziges Karo aus.', z: ['W \u26667 \u26664 \u2666A \u26663 | Dein Partner nimmt das Ass.', 'O \u26669 \u2666K \u26602 \u2666D | Er spielt Karo zur\u00fcck, und du stichst den K\u00f6nig.'] },
    q: ['Wann lohnt sich das besonders?', 'Mit wenigen, kleinen Tr\u00fcmpfen', ['Mit vier starken Tr\u00fcmpfen'], 'Mit vielen Tr\u00fcmpfen ist es besser, den Alleinspieler zum Stechen zu zwingen.'] });
  W('GS-FB-03', 'Will der Tisch viel stechen, spielst du Trumpf. Jede Runde nimmt ihm einen Trumpf weg.', {
    q: ['Der Tisch hat nur ein Coeur und drei kleine Tr\u00fcmpfe, der Alleinspieler hat Coeur gereizt. Was spielst du?', 'Trumpf', ['Coeur'], 'Der Alleinspieler will seine Coeurs am Tisch stechen. Verk\u00fcrze den Tisch.'] });
  W('GS-FB-04', 'Hast du viele Tr\u00fcmpfe, spiel immer wieder deine lange Farbe. Irgendwann hat der Alleinspieler weniger Tr\u00fcmpfe als du.', {
    v: '@formel 5 \u2212 2 = 3 | Tr\u00fcmpfe beim Gegner, muss er stechen, bleiben \u00fcbrig | Hast du vier Tr\u00fcmpfe, bist du jetzt im Vorteil.',
    q: ['Du hast vier Tr\u00fcmpfe und eine lange Coeur-Farbe. Was spielst du aus?', 'Coeur', ['Ein Single in Karo', 'Trumpf'], 'Du willst nicht selbst stechen, sondern den Alleinspieler zum Stechen zwingen.'] });
  W('GS-FB-05', 'Stich mit deinem h\u00f6chsten Trumpf, auch wenn der Gegner dr\u00fcber sticht. Daf\u00fcr wird vielleicht ein Trumpf deines Partners hoch.', {
    f: { h: '83.5..|D...42|AKT95...|B7.A..', tr: '\u2660', du: 'O', e: 'Pik ist Trumpf. Partner West spielt \u2665A. Du bist Ost, hast kein Coeur und nur die Pik-Dame.', z: ['W \u2665A \u26655 \u2660D \u2660K | Du stichst das Ass deines Partners mit der Dame! Der Alleinspieler muss den K\u00f6nig opfern.', 'S \u2660A \u26607 \u26603 \u26632 | Er zieht sein Ass.', 'S \u266010 \u2660B \u26608 \u26634 | Jetzt macht der Bube deines Partners einen Stich. Ohne dein Stechen w\u00e4re er gefallen.'] },
    q: ['Du kannst stechen, der Alleinspieler sticht danach dr\u00fcber. Welchen Trumpf nimmst du?', 'Den h\u00f6chsten', ['Den kleinsten'], 'Nur ein hoher Trumpf zwingt ihn, eine Figur auszugeben.'] });
  W('GS-FB-06', 'Spiel keine Farbe, die weder der Tisch noch der Alleinspieler hat. Er sticht auf der einen Seite und wirft auf der anderen einen Verlierer ab.', {
    f: { h: '4..6.|.9.K.|K..5.|.8.D.', tr: '\u2660', du: 'O', e: 'Pik ist Trumpf. Niemand au\u00dfer euch hat noch Coeur. Achte auf den Karo-Verlierer von S\u00fcd.', z: ['O \u26659 \u26665 \u26658 \u26604 | Der Tisch sticht, und S\u00fcd wirft seinen Karo-Verlierer ab. Ein Geschenk.', 'N \u26666 \u2666K \u2660K \u2666D | Jetzt sticht er auch noch dein Karo. Mit Karo im ersten Stich h\u00e4ttet ihr einen Stich gemacht.'] },
    q: ['Tisch und Alleinspieler haben beide kein Treff mehr, aber noch Tr\u00fcmpfe. Spielst du Treff?', 'Nein', ['Ja'], 'Du w\u00fcrdest ihm einen Stich schenken.'] });
  W('GS-FB-07', 'Kann der Gegner gleich seine Verlierer abwerfen, holt ihr eure Asse jetzt.', {
    q: ['Der Gegner spielt 4\u2660, die Tr\u00fcmpfe sind weg, am Tisch laufen gleich f\u00fcnf Karos. Du hast \u2665A. Was tust du?', '\u2665A sofort spielen', ['Warten, das Ass l\u00e4uft nicht weg'], 'Doch, es l\u00e4uft weg: Auf die Karos wirft er seine Coeurs ab.'] });
  W('GS-FORT-01', 'Mit einer ungew\u00f6hnlichen Karte kannst du den Alleinspieler verwirren. Achte nur darauf, dass du deinen Partner nicht mit t\u00e4uschst.', {
    v: '@tisch \u2660 | du:O | N:A K 10 5 | O:D B* | Fallen beide irgendwann ohnehin, zeig nur eine. Der Gegner glaubt vielleicht, sie sei deine letzte, und schneidet falsch.',
    q: ['Dein Partner muss gerade wissen, wie viele Karten du hast. Spielst du falsch?', 'Nein', ['Ja'], 'T\u00e4usche nur, wenn es den Partner nichts kostet.'] });
  W('GS-FORT-02', 'Braucht der Gegner einen Weg zum Tisch, nimm dein Ass erst, wenn ihm dieser Weg nichts mehr n\u00fctzt.', {
    v: '@tisch \u2666 | du:W | N:K D B 10 | W:A* 7 3 | S:8 4 | Nimmst du erst die zweite Runde, hat der Alleinspieler kein Karo mehr. Die Karos am Tisch sind verloren.',
    q: ['Der Alleinspieler hat noch zwei Karos, du hast das Ass. In welcher Runde nimmst du?', 'In der zweiten', ['In der ersten', 'Nie'], 'Danach hat er keine Karte mehr, um an den Tisch zu kommen.'] });
  W('GS-FORT-03', 'F\u00fcr einen Squeeze muss der Gegner alle Stiche bis auf einen haben. St\u00f6r diese Rechnung, solange es geht.', {
    q: ['Du ahnst einen Squeeze. Der Gegner braucht den Tisch als Eingang. Was hilft?', 'Diesen Eingang fr\u00fch angreifen', ['Alle Asse abziehen'], 'Ohne \u00dcbergang zu seiner Drohkarte funktioniert der Squeeze nicht. Ziehst du die Asse ab, hilfst du ihm sogar.'] });
  W('GS-FORT-04', 'Behalte eine kleine Karte, mit der du den Stich wieder loswirst. Sonst musst du am Ende dem Gegner helfen.', {
    v: '@karten \u2663K \u26634* | Vorsicht, dein Ausweg | Wirst du mit dem K\u00f6nig eingespielt, kommst du nicht heraus. Die kleine Karte rettet dich.',
    q: ['Du hast \u2665A und \u26653. Der Gegner will dich ans Spiel zwingen. Was kannst du tun?', 'Das Ass rechtzeitig loswerden', ['Das Ass festhalten'], 'Dann gewinnt vielleicht dein Partner den Stich, und du musst nichts verschenken.'] });
  W('GS-FORT-05', 'Du opferst einen K\u00f6nig, damit der Tisch sein Ass zu fr\u00fch hergeben muss. Danach kommt der Gegner nicht mehr dorthin.', {
    v: '@tisch \u2665 | du:O | N:A 5 | O:K* 9 4 | S:7 3 | Am Tisch warten hohe Karos, \u2665A ist der einzige Weg. Du spielst \u2665K: Das Ass muss heraus, solange die Karos noch nicht bereit sind.',
    q: ['Wann lohnt sich so ein Opfer?', 'Wenn dadurch eine ganze lange Farbe stirbt', ['Immer, wenn ich einen K\u00f6nig habe'], 'Du gibst einen Stich und sparst mehrere.'] });
})(window);
