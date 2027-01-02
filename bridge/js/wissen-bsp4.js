/* Beispiele zur Wissensdatenbank, Teil 4: Eintr\u00e4ge vom 1.1.2027 (Turnier, online, Fehler, Merken) und Filme zu Eintr\u00e4gen.
   Aufbau wie in wissen-bsp1.js. */
(function (G) {
  'use strict';
  var W = G.WissenW;

  W('GR-BEW-08', 'Eine genauere Verliererz\u00e4hlung: Ein fehlendes Ass wiegt schwerer als eine fehlende Dame.', {
    v: '@formel 1,5 + 1 + 0,5 = 3 | Ass, K\u00f6nig, Dame, | So viel z\u00e4hlt jede fehlende Figur.',
    q: ['Du hast in einer Farbe K 8 4. Wie viele Verlierer sind das nach der neuen Z\u00e4hlung?', '2', ['1', '3'], 'Das Ass fehlt (1,5) und die Dame fehlt (0,5).'] });
  W('GR-MERK-01', 'Du musst dir nicht alle Karten merken. Es reichen wenige Zahlen, und die kann man \u00fcben.', {
    v: '@blatt AD753.K84.6.K972 | Merk dir 5-3-1-4 und 12 Punkte. Mehr brauchst du vom eigenen Blatt nicht.', l: 'ueben/zaehlen',
    q: ['Du und der Tisch habt zusammen acht Tr\u00fcmpfe. Zweimal Trumpf gespielt, beide Gegner haben beide Male bedient. Wie viele Tr\u00fcmpfe haben sie noch?', '1', ['0', '2', '3'], 'Es fehlten f\u00fcnf, vier sind gefallen.'] });
  W('GR-TURN-03', 'Im Paarturnier gewinnt, wer \u00f6fter ein bisschen besser ist als die anderen Tische. Wie hoch der Vorsprung ist, spielt keine Rolle.', {
    v: '@formel 450 > 420 | 4\u2660 plus 1, 4\u2660 genau | Ein \u00dcberstich mehr, und du schl\u00e4gst jeden Tisch mit 420.', lab: 'prozent',
    q: ['Paarturnier, ihr seid in Gefahr. Ihr k\u00f6nntet 2\u2660 erf\u00fcllen (110), die Gegner reizen 3\u2665. Welches Ergebnis ist f\u00fcr euch das schlechteste?', '3\u2660 kontriert, ein Faller', ['3\u2665 erf\u00fcllt', '3\u2660 ohne Kontra, ein Faller'], 'Kontriert kostet ein Faller in Gefahr 200. Das ist mehr als die 140 f\u00fcr 3\u2665 und die 100 ohne Kontra.'] });
  W('GR-TURN-04', 'Zu Hause spielt man oft Rubber: Wer zuerst zwei Partien gewinnt, hat gewonnen.', {
    v: '@formel 60 + 40 = 100 | 2\u2665, 2\u2663, eine Partie | Beim Rubber z\u00e4hlen Teilkontrakte zusammen.',
    q: ['Rubberbridge: Ihr habt schon 60 Punkte unter dem Strich und erf\u00fcllt jetzt 2\u2665. Was passiert?', 'Die Partie ist gewonnen', ['Nichts Besonderes'], '60 und 60 sind 120, also mehr als die 100 f\u00fcr eine Partie.'] });
  W('GR-TURN-05', 'Nach jeder Runde wird gewechselt. Meist bleibt Nord-S\u00fcd sitzen, und Ost-West geht einen Tisch weiter.', {
    v: '@formel 3 + 1 = 4 | dein Tisch, weiter, neuer Tisch | Ost-West geht zum h\u00f6heren Tisch, die Boards wandern zum niedrigeren.',
    q: ['Mitchell-Turnier: Du sitzt Ost an Tisch 3. Wohin gehst du nach der Runde?', 'An Tisch 4', ['An Tisch 2', 'Ich bleibe sitzen'], 'Ost-West geht immer zum n\u00e4chsth\u00f6heren Tisch.'] });
  W('GR-TURN-06', 'F\u00fcr gute Pl\u00e4tze im Turnier gibt es Clubpunkte. Hundert davon sind ein Masterpunkt.', {
    v: '@formel 100 = 1 | Clubpunkte, Masterpunkt | Mit 5 Masterpunkten bist du Club-Master.',
    q: ['Wie viele Clubpunkte ergeben einen Masterpunkt?', '100', ['10', '50', '1000'], 'Und ab 5 Masterpunkten gibt es den ersten Titel.'] });
  W('GR-ONLINE-01', 'Online kannst du jederzeit spielen: mit Menschen, mit dem Computer oder mit deinem Club.', {
    v: '@gebote Du:2\u2666 Du:\u201eTransfer\u201c | Online erkl\u00e4rst du dein eigenes Gebot selbst. Dein Partner sieht die Erkl\u00e4rung nicht.',
    q: ['Du reizt online ein k\u00fcnstliches Gebot. Wer alertiert es?', 'Ich selbst', ['Mein Partner'], 'Anders als am Tisch: Die Gegner lesen deine Erkl\u00e4rung, dein Partner nicht.'] });
  W('GR-ONLINE-02', 'Online wird viel Englisch abgek\u00fcrzt. Mit einer Handvoll W\u00f6rter kommst du \u00fcberall zurecht.', {
    v: '@karten \u2660D \u2665B \u266610 | Q wie Queen, J wie Jack, T wie Ten | So stehen die Karten in englischen Programmen.',
    q: ['Am Online-Tisch schreibt jemand \u201eRHO\u201c. Wen meint er?', 'Den Gegner rechts von sich', ['Seinen Partner', 'Den Gegner links von sich'], 'RHO hei\u00dft right hand opponent, LHO ist der linke.'] });
  W('RZ-GRUND-04', 'Lern wenige Konventionen, und die sicher. Am Anfang reichen Stayman und Transfer.', {
    v: '@gebote Partner:1SA Du:2\u2663 | Stayman ist die erste Konvention, die sich lohnt.',
    q: ['Du f\u00e4ngst gerade an. Welche Konvention lernst du zuerst?', 'Stayman', ['Splinter', 'Lebensohl'], 'Stayman kommt oft vor und ist leicht. Die anderen beiden sind selten und f\u00fcr sp\u00e4ter.'] });
  W('RZ-GRUND-05', 'Ein Gebot beschreibt dein Blatt. Die meisten Fehler passieren, wenn man stattdessen reizt, was man sich w\u00fcnscht.', {
    v: '@gebote Partner:1\u2665 Du:1\u2660 Partner:? | Deine neue Farbe zwingt den Partner, noch einmal zu reizen.',
    q: ['Du antwortest auf 1\u2665 mit 1\u2660. Darf dein Partner jetzt passen?', 'Nein', ['Ja'], 'Eine neue Farbe des Antwortenden ist f\u00fcr eine Runde forcierend.'] });
  W('RZ-SYS-01', 'Online mit Fremden gilt meist Standard American. Ein paar Gebote bedeuten dort etwas anderes als bei uns.', {
    v: '@gebote Club:2\u2666_stark Online:2\u2666_schwach | Dasselbe Gebot, zwei Bedeutungen. Vorher fragen!',
    q: ['Dein fremder Partner er\u00f6ffnet online nach Standard American 2\u2666. Was hat er?', 'Eine schwache Hand mit sechs Karos', ['Eine Hand, die bis zur Partie reicht'], 'Bei uns im Club ist 2\u2666 die st\u00e4rkste Er\u00f6ffnung, in Standard American eine schwache.'] });
  W('RZ-WT-03', 'Partner er\u00f6ffnet schwach auf der Zweierstufe: Z\u00e4hl deine Punkte und deine Tr\u00fcmpfe zusammen. Ab 17 lohnt sich der Blick aufs Vollspiel.', {
    v: '@formel 14 + 3 = 17 | Punkte, Tr\u00fcmpfe, Vollspiel',
    q: ['Partner er\u00f6ffnet 2\u2660. Du hast 13 Figurenpunkte und zwei Piks. Was sagt die Regel der 17?', 'Passe', ['4\u2660'], '13 und 2 sind 15. Das reicht nicht.', { h: 'K4.AD83.KB72.D95' }] });
  W('KV-BLACKWOOD', 'Die einfache Assfrage: 4SA fragt nur, wie viele Asse der Partner hat.', {
    v: '@gebote 0_oder_4:5\u2663 1:5\u2666 2:5\u2665 3:5\u2660 | Der Club fragt genauer, n\u00e4mlich nach Schl\u00fcsselkarten.',
    q: ['Dein Partner fragt nach einfachem Blackwood mit 4SA. Du hast zwei Asse. Was antwortest du?', '5\u2665', ['5\u2663', '5\u2666', '5\u2660'], 'Von 5\u2663 an z\u00e4hlst du hoch: null, eins, zwei.', { h: 'A864.83.A95.D742' }] });
  W('KV-LEAPING', 'Der Gegner er\u00f6ffnet schwach in einer Oberfarbe, und du springst in 4\u2663 oder 4\u2666: Das zeigt zwei lange Farben und ein starkes Blatt.', {
    v: '@gebote Gegner:2\u2660 Du:4\u2666 | Du hast Karo und Coeur, je mindestens f\u00fcnf.',
    q: ['(2\u2660) \u2013 4\u2666 nach Leaping Michaels. Welche Farben hast du?', 'Karo und Coeur', ['Nur Karo', 'Karo und Treff'], 'Die gereizte Unterfarbe und die andere Oberfarbe.'] });
  W('AS-PLAN-06', 'Die teuersten Fehler passieren im ersten Stich. Wer vorher z\u00e4hlt, vermeidet die meisten.', {
    v: '@formel 7 + 2 = 9 | sichere Stiche, neue Stiche, Ziel | Erst die zwei neuen Stiche holen, dann die sicheren abziehen.',
    q: ['Du spielst 3SA und hast sieben sichere Stiche. Was tust du zuerst?', 'Die Farbe spielen, die zwei neue Stiche bringt', ['Alle sicheren Stiche abziehen'], 'Ziehst du erst alles ab, sind danach die Karten der Gegner hoch.'] });
  W('AS-FARB-12', 'Dir fehlt nur die Dame, und du k\u00f6nntest sie bei beiden Gegnern fangen. Dann suchst du Hinweise, wo sie sitzt.', {
    f: { h: 'AB3...|986...|KT4...|D72...', e: 'Du hast alles au\u00dfer der Dame. West hat gereizt, also vermutest du sie bei ihm.', z: ['S \u26604 \u26602 \u2660B \u26606 | Klein zum Buben. West hat die Dame, der Bube gewinnt.', 'N \u2660A \u26608 \u266010 \u26607 | Jetzt das Ass.', 'N \u26603 \u26609 \u2660K \u2660D | Und der K\u00f6nig f\u00e4ngt die Dame. Drei Stiche.'] },
    q: ['West hat 1\u2665 er\u00f6ffnet, Ost hat gepasst. Dir fehlt in Pik nur die Dame. Bei wem suchst du sie?', 'Bei West', ['Bei Ost'], 'Wer er\u00f6ffnet hat, hat die meisten Punkte, die euch fehlen.'] });
  W('TR-BOX-01', 'Gereizt wird ohne Worte, mit K\u00e4rtchen aus der Bietbox. Erst entscheiden, dann greifen.', {
    v: '@gebote Du:1\u2665 Gegner:Passe Partner:2\u2665 Gegner:Passe | Jeder legt seine K\u00e4rtchen nebeneinander, so bleibt die Reizung lesbar.',
    q: ['Du schwankst zwischen Passe und 2\u2665 und fasst erst das eine K\u00e4rtchen an, dann das andere. Ist das in Ordnung?', 'Nein', ['Ja'], 'Dein Partner sieht das Schwanken und wei\u00df dann mehr, als er darf.'] });
  W('TR-VERS-01', 'Hast du nur danebengegriffen, darfst du das Gebot berichtigen, solange dein Partner noch nicht gereizt hat.', {
    v: '@gebote gewollt:1\u2660 gelegt:1SA | Ein Fehlgriff. Ruf den Turnierleiter, dann darfst du tauschen.',
    q: ['Du legst 2\u2665 und merkst dann, dass du die Er\u00f6ffnung des Gegners \u00fcbersehen hast. Darfst du das Gebot zur\u00fccknehmen?', 'Nein', ['Ja'], 'Das war kein Fehlgriff. In dem Moment wolltest du 2\u2665 reizen.'] });
  W('RZ-WB-09', 'Dein Partner kontriert zur Information. Du passt nur, wenn du in der Farbe der Gegner lang und stark bist. Die Neunerregel rechnet es dir aus.', {
    v: '@formel 6 + 2 + 1 = 9 | Karten, Figuren, Stufe, Passe',
    q: ['(1\u2665) \u2013 Kontra \u2013 (Passe). Du hast \u2665 8 6 4 2 und kaum Punkte. Was tust du?', 'Reizen', ['Passen'], '4 Karten, keine Figur, Stufe 1: Das sind nur 5. Schw\u00e4che allein ist kein Grund zu passen.'] });
  W('RZ-GEG-11', 'Der Gegner er\u00f6ffnet 1 Sans Atout. Z\u00e4hl die Karten deiner zwei l\u00e4ngsten Farben und zieh deine Verlierer ab. Ab 2 darfst du reizen.', {
    v: '@formel 10 \u2212 7 = 3 | zwei l\u00e4ngste Farben, Verlierer, reizen',
    q: ['Der Gegner er\u00f6ffnet 1SA. Du hast f\u00fcnf Piks, eine Dreierfarbe, 12 Punkte und 7 Verlierer. Was sagt die Achterregel?', 'Passe', ['Reizen'], '5 + 3 = 8 Karten, minus 7 Verlierer ist nur 1. Das reicht nicht, trotz 12 Punkten.', { h: 'KD873.A52.K64.93' }] });
  W('GR-BEW-09', 'Schnellstiche sind die Stiche, die du in den ersten zwei Runden einer Farbe machst. Sie zeigen, wie stark du im Gegenspiel bist.', {
    v: '@formel 2 + 1 + 1 = 4 | Ass und K\u00f6nig, Ass, K\u00f6nig und Dame, Schnellstiche',
    q: ['Wie viele Schnellstiche hat \u2660 A K D B 7 5 3?', 'Zwei', ['Sieben', 'Vier'], 'Nur Ass und K\u00f6nig stechen sicher in den ersten zwei Runden. Sieben Stiche sind es nur, wenn Pik Trumpf ist.'] });
  W('AS-FS-10', 'Hast du vier Tr\u00fcmpfe in der Hand und vier am Tisch, \u00fcberlegst du zuerst, welche Hand schnappt und welche die Tr\u00fcmpfe zieht.', {
    q: ['4\u2665 mit vier Tr\u00fcmpfen auf jeder Seite. In der Hand hast du \u2663 A K 8 6 5 2, am Tisch \u2663 7 3. Wo schnappst du?', 'Am Tisch', ['In der Hand'], 'Die Hand mit der langen Treff-Farbe ist dein Hauptblatt. Der Tisch schnappt einen Treff, dann laufen die \u00fcbrigen.'] });

  // Welcher Film erkl\u00e4rt welchen Eintrag? Kennungen aus js/views-videos.js
  var F = G.WissenFilm = {};
  function film(id, ids) { ids.split(' ').forEach(function (e) { (F[e] = F[e] || []).push(id); }); }
  film('grundlagen-1', 'GR-SPIEL-01 GR-SPIEL-04');
  film('grundlagen-2', 'GR-SPIEL-03');
  film('grundlagen-3', 'GR-BEW-01 GR-BEW-02 RZ-ER-01');
  film('grundlagen-4', 'GR-SPIEL-02');
  film('punkte-und-faller', 'GR-ABR-01 GR-ABR-02 GR-ABR-04 GR-ABR-05 GR-GEF-01 GL-OPFER GL-FALLER');
  film('eroeffnung-sans-atout-1', 'RZ-ER-06 RZ-ER-07 GR-BEW-06');
  film('eroeffnung-sans-atout-2', 'RZ-1SA-01 RZ-1SA-02 KV-STAYMAN');
  film('eroeffnung-sans-atout-3', 'RZ-1SA-03 KV-JACOBY GL-TRANSFER');
  film('eroeffnung-oberfarbe-1', 'RZ-ER-05');
  film('eroeffnung-oberfarbe-2', 'RZ-ANT-OF-01 RZ-ANT-OF-02 GR-BEW-03');
  film('eroeffnung-oberfarbe-3', 'RZ-ANT-01 RZ-ANT-05');
  film('eroeffnung-unterfarbe-1', 'RZ-ER-04 RZ-ER-03');
  film('eroeffnung-unterfarbe-2', 'RZ-ANT-UF-01 RZ-ANT-UF-02');
  film('eroeffnung-unterfarbe-3', 'RZ-WG-01 RZ-WG-02');
  film('schnitt-1', 'AS-FARB-01 AS-FARB-04 GL-SCHNITT GL-IMPASS');
  film('schnitt-2', 'AS-FARB-02 AS-FARB-03 GL-EXPASS');
  film('schnitt-3', 'AS-FARB-05');
  film('endspiel-1', 'AS-FORT-01 GL-ENDSPIEL');
  film('endspiel-3', 'AS-FARB-12');
  film('karten-zaehlen-1', 'GR-MERK-01 AS-FS-01');
  film('karten-zaehlen-2', 'AS-FORT-08 GS-ZAEHL-03');
  film('karten-zaehlen-3', 'AS-FARB-12 AS-FARB-07');
  film('spielplan-1', 'AS-PLAN-01 AS-PLAN-02 AS-PLAN-06 AS-SA-02');
  film('spielplan-2', 'AS-SA-03 GL-HOLDUP');
  film('spielplan-3', 'AS-PLAN-03 AS-FS-02 AS-FS-03');
  film('ausspiel-1', 'AM-WAHL-01 AM-WAHL-02 AM-WAHL-03');
  film('ausspiel-2', 'AM-AUS-01 AM-AUS-02 AM-AUS-04 AM-AUS-05 KV-35 GL-SEQUENZ');
  film('gegenreizung-1', 'RZ-GEG-01 RZ-GEG-02 RZ-GEG-04');
  film('gegenreizung-2', 'RZ-GEG-05 RZ-GEG-06 KV-INFOX GL-INFOX');
  film('gegenreizung-3', 'RZ-WB-01 KV-NEGX GL-NEGX');
  film('clubabend-1', 'TR-BOX-01 TR-STOP-01 TR-ALERT-01 GR-SPIEL-02');
  film('clubabend-2', 'GR-TURN-05 TR-AUS-01 TR-STRAF-01');
  film('markierungen-1', 'AM-MARK-01 AM-MARK-02');
  film('markierungen-2', 'AM-MARK-03 AM-MARK-04 KV-LAVINTHAL GL-LAVINTHAL');
  film('markierungen-3', 'AM-MARK-01 GS-ZAEHL-01 GL-ELFERREGEL');
})(window);
