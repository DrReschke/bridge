/* Zwei Seiten im Wissen: Spickzettel zum Drucken (#wissen/spickzettel) und Erster Clubabend (#wissen/clubabend).
   Der Spickzettel zeigt das Clubsystem. Was der Club noch nicht entschieden hat, steht nicht darauf. */
(function (G) {
  'use strict';
  var App = G.App;
  var KRUME = '<p class="crumb"><a href="#wissen">Wissen</a></p>';

  // ---------- Spickzettel ----------
  var BLATT = [
    ['Punkte', [['A K D B', '4, 3, 2, 1 Figurenpunkte (F)'], ['L\u00e4nge', '+1 ab der 5. Karte, wenn die Farbe 3 F hat (FL)'], ['K\u00fcrze', 'nur mit Fit: Chicane 3, Single 2, Double 1 (FV)'], ['Ziel', '25 f\u00fcr 3SA, 4\u2665, 4\u2660 \u00b7 29 f\u00fcr 5\u2663, 5\u2666 \u00b7 33 f\u00fcr 6 \u00b7 37 f\u00fcr 7']]],
    ['Er\u00f6ffnen ab 12 F oder 13 FL', [['1\u2663', 'ab 3er \u2663 (bei 3-3 in \u2663 und \u2666)'], ['1\u2666', 'ab 4er \u2666 (auch bei 4-4 in \u2666 und \u2663)'], ['1\u2665 1\u2660', '12\u201322, mindestens 5er'], ['1SA', '15\u201317 F, ausgeglichen, keine 5er-Oberfarbe'], ['2\u2663', 'stark: 20\u201322 FL mit guter 6er-Farbe oder 22\u201323 ausgeglichen'], ['2\u2666', 'Partie: ab 23 FL oder ab 24 ausgeglichen'], ['2\u2665 2\u2660', 'schwach: 6\u201310 F, gute 6er'], ['2SA', '20\u201321 F, ausgeglichen'], ['3 in Farbe', 'Sperre, 7er (4 in Farbe: 8er)']]],
    ['Ausgeglichen ohne 1SA', [['12\u201314', '1\u2663 oder 1\u2666, dann 1SA'], ['18\u201319', '1\u2663 oder 1\u2666, dann Sprung in 2SA'], ['22\u201323', '2\u2663, dann 2SA'], ['ab 24', '2\u2666, dann SA']]],
    ['Partner er\u00f6ffnet 1\u2665 oder 1\u2660', [['2 heben', '6\u201310 FV, ab 3 Karten'], ['3 heben', '11\u201312 FV, ab 3 Karten'], ['4 heben', '13\u201314 FV, ab 4 Karten'], ['mehr', 'erst neue Farbe, dann Fit zeigen'], ['1\u2660 auf 1\u2665', 'ab 6 FL, 4er'], ['2\u2663 2\u2666', 'ab 11 FL, 4er'], ['2\u2665 auf 1\u2660', 'ab 11 FL, 5er'], ['2\u2660 auf 1\u2665', 'schwach: 6\u201310 FL, 6er'], ['SA', '1SA: 6\u201310 \u00b7 2SA: 11\u201312 \u00b7 3SA: 13\u201315']]],
    ['Partner er\u00f6ffnet 1\u2663 oder 1\u2666', [['1\u2665 1\u2660', 'ab 6 FL, 4er'], ['1\u2666 auf 1\u2663', 'ab 6 FL, 4er'], ['2\u2663 auf 1\u2666', 'ab 11 FL, 4er'], ['2\u2665 2\u2660', 'schwach: 6\u201310 FL, 6er'], ['2 heben', '6\u201310 FV, 5er, keine 4er-Oberfarbe'], ['3 heben', '11\u201312 FV, 5er, keine 4er-Oberfarbe'], ['SA', '1SA: 6\u201310 \u00b7 2SA: 11\u201312 \u00b7 3SA: 13\u201315']]],
    ['Partner er\u00f6ffnet 1SA', [['Passe', '0\u20137 ohne 5er-Oberfarbe'], ['2\u2663', 'Stayman, ab 9 FL mit 4er \u2665 oder \u2660'], ['', 'Antwort: 2\u2666 keine, 2\u2665 4er \u2665, 2\u2660 4er \u2660'], ['2\u2666', 'Transfer, 5er \u2665, ab 0'], ['2\u2665', 'Transfer, 5er \u2660, ab 0'], ['2SA', '9 FL, l\u00e4dt ein'], ['3\u2663 3\u2666', 'ab 13 FL, 6er, denkt an Schlemm'], ['3SA', '10\u201315 FL']]],
    ['Nach dem Transfer', [['mit 5er', '0\u20137: Passe \u00b7 8: 2SA \u00b7 ab 9: 3SA'], ['mit 6er', '0\u20137: Passe \u00b7 8: auf 3 heben \u00b7 ab 9: auf 4']]],
    ['Partner er\u00f6ffnet h\u00f6her', [['2\u2663', 'immer 2\u2666'], ['2\u2666', 'immer 2\u2665'], ['2SA', '3\u2663 Stayman, 3\u2666 und 3\u2665 Transfer, 3SA ab 4\u20135']]],
    ['Der Gegner hat er\u00f6ffnet', [['1 in Farbe', 'ab 10, 5er'], ['2 in Farbe', 'ab 12, 6er oder sehr gute 5er'], ['1SA', '16\u201318 mit Stopper'], ['Kontra', 'ab 12, kurz in der Gegnerfarbe, oder sehr stark']]],
    ['Ausspielen', [['Sequenz', 'die h\u00f6chste: von K D B den K\u00f6nig'], ['gegen SA', 'sonst die 4.-h\u00f6chste'], ['gegen Farbe', 'nach Absprache, zum Beispiel 3. oder 5.'], ['Partners Farbe', 'von zwei Karten die h\u00f6here']]]
  ];
  function spickzettel(el) {
    el.innerHTML = '<div class="nodruck">' + KRUME + '<h1>Spickzettel</h1><p class="lead">Unser Clubsystem auf einer Seite A4.</p><p><button type="button" class="btn pri big" id="spD">Drucken</button></p></div>' +
      '<section class="spick" aria-label="Spickzettel"><p class="spt">Bridge-Spickzettel <span>Forum D mit Benjamin, 1SA 15\u201317</span></p><div class="sps">' + BLATT.map(function (b) {
        return '<div class="spb"><h2>' + App.txt(b[0]) + '</h2><dl>' + b[1].map(function (z) { return '<dt>' + App.txt(z[0]) + '</dt><dd>' + App.txt(z[1]) + '</dd>'; }).join('') + '</dl></div>';
      }).join('') + '</div><p class="spf">F Figurenpunkte, FL mit L\u00e4nge, FV mit Verteilung bei Fit. 4er hei\u00dft: mindestens vier Karten.</p></section>' +
      '<p class="muted nodruck">Zum \u00dcben zu Hause gedacht. Im Turnier darfst du beim Reizen und Spielen nicht darauf schauen.</p>';
    App.$('#spD', el).onclick = function () { G.print(); };
    App.fbContext = function () { return 'Wissen, Spickzettel zum Drucken'; };
  }

  // ---------- Erster Clubabend ----------
  var ABLAUF = [
    ['Ein paar Tage vorher', 'Ruf im Club an oder schau auf die Webseite. Frag drei Dinge: Sind G\u00e4ste willkommen? Brauche ich einen Partner, oder findet ihr einen f\u00fcr mich? Was kostet das Tischgeld? Sprich mit deinem Partner kurz ab, wie ihr er\u00f6ffnet, mit Stayman und Transfer.'],
    ['Ankommen', 'Sei etwa 20 Minuten fr\u00fcher da. Melde euch beim Turnierleiter an und sag ruhig, dass es dein erster Abend ist. Er sagt euch, an welchem Tisch ihr sitzt und ob Nord-S\u00fcd oder Ost-West. Handy aus.'],
    ['An den Tisch', 'Begr\u00fc\u00dft euch. Die Karten stecken im Board, einem K\u00e4stchen mit vier F\u00e4chern. Nimm nur dein Fach heraus und z\u00e4hl verdeckt nach: Es m\u00fcssen 13 sein.'],
    ['Reizen', 'Gereizt wird ohne Worte, mit K\u00e4rtchen aus der Bietbox. \u00dcberleg erst, greif dann zu. Springst du, legst du das Stopp-K\u00e4rtchen dazu. Hat ein Gebot deines Partners eine besondere Bedeutung, legst du \u201eAlert\u201c.'],
    ['Spielen', 'Jeder beh\u00e4lt seine Karten. Nach jedem Stich legst du deine Karte verdeckt vor dich: hochkant, wenn ihr gewonnen habt, quer, wenn ihr verloren habt. So kann man am Ende nachz\u00e4hlen.'],
    ['Nach dem Spiel', 'Einigt euch auf die Stiche. Meist tr\u00e4gt Nord das Ergebnis ein, Ost oder West best\u00e4tigt es. Dann steckt jeder seine 13 Karten ins eigene Fach zur\u00fcck.'],
    ['Wechseln', 'Nach ein paar Boards sagt der Turnierleiter den Wechsel an. Oft bleibt Nord-S\u00fcd sitzen und Ost-West geht weiter. Kommst du nicht hinterher, macht das nichts: Der Turnierleiter hilft.'],
    ['Am Ende', 'Es gibt ein Ergebnis in Prozent. 50 Prozent ist der Durchschnitt, beim ersten Mal sind 35 oder 40 v\u00f6llig in Ordnung. Alle haben dieselben Karten gespielt, deshalb l\u00e4sst es sich gut nachbesprechen.']
  ];
  var FAELLE = [
    ['Dein Partner \u00fcberlegt sehr lange und passt. Dein Blatt ist ein Grenzfall. Darfst du reizen, weil er offenbar etwas hat?', 'Nein', ['Ja'], 'Das Z\u00f6gern darf dir nicht helfen. Reize so, wie du es ohne die Pause getan h\u00e4ttest.'],
    ['Du bist Tisch. Dein Partner will gerade aus der falschen Hand spielen. Darfst du ihn warnen?', 'Ja', ['Nein'], 'Solange die Karte noch nicht gespielt ist, darfst du den Fehler verhindern.'],
    ['Du bist Tisch und siehst, dass ein Gegner falsch bedient hat. Wann darfst du es sagen?', 'Nach dem Spiel', ['Sofort', 'Nach dem Stich'], 'Der Tisch macht w\u00e4hrend des Spiels nicht auf Fehler der Gegner aufmerksam. Nach dem letzten Stich schon.'],
    ['Dein Partner ist Alleinspieler und wirft ab. Du bist Tisch. Darfst du fragen: \u201eKein Herz mehr?\u201c', 'Ja', ['Nein'], 'Das darf der Tisch, aber nur beim eigenen Partner. So l\u00e4sst sich ein Revoke noch rechtzeitig berichtigen.'],
    ['Du hast nur eine Karte in der Farbe. Darfst du kurz z\u00f6gern, damit der Alleinspieler an mehr glaubt?', 'Nein', ['Ja'], 'Mit Karten darfst du t\u00e4uschen, mit Z\u00f6gern nicht.'],
    ['Der Gegner links reizt 2\u2666, rechts kommt \u201eAlert\u201c. Du bist dran und willst wissen, was 2\u2666 bedeutet. Wen fragst du?', 'Den Gegner rechts', ['Den Gegner links', 'Deinen Partner'], 'Die Erkl\u00e4rung gibt immer der Partner von dem, der gereizt hat.'],
    ['Dein Partner erkl\u00e4rt dein Gebot falsch. Ihr werdet Gegenspieler. Wann stellst du es richtig?', 'Nach dem Spiel', ['Sofort', 'Vor dem Ausspiel'], 'Sonst w\u00fcsste dein Partner mehr, als er darf. Nach dem Spiel rufst du den Turnierleiter dazu. Nur wenn eure Seite den Kontrakt spielt, kl\u00e4rst du es schon vor dem Ausspiel.'],
    ['Alle vier Karten liegen offen, deine auch noch. Du hast nicht aufgepasst. Darfst du den Stich noch einmal sehen?', 'Ja', ['Nein'], 'Ja, solange deine eigene Karte offen liegt und deine Seite nicht weitergespielt hat. Danach nicht mehr.'],
    ['Ein Gegner spielt aus, obwohl er nicht dran ist. Alle sind nett. Was macht ihr?', 'Den Turnierleiter rufen', ['Karte zur\u00fccknehmen', 'Abstimmen'], 'Rufen ist keine Beschwerde. Der Turnierleiter nennt euch die M\u00f6glichkeiten, niemand muss die Regel auswendig kennen.'],
    ['Du schaust nur zu und siehst einen Fehler, den keiner bemerkt. Sagst du etwas?', 'Nein', ['Ja'], 'Wer zuschaut, schweigt und verzieht keine Miene. Nur wenn der Turnierleiter fragt, antwortest du.'],
    ['Dein Partner hat den Kontrakt verspielt. Was sagst du am Tisch?', '\u201eN\u00e4chstes Board\u201c', ['\u201eWarum nicht Trumpf?\u201c', '\u201eIch h\u00e4tte gewonnen\u201c'], 'Notiert euch das Board und sprecht sp\u00e4ter in Ruhe dar\u00fcber. Ein ruhiger Partner spielt das n\u00e4chste Blatt besser.']
  ];
  function clubabend(el) {
    el.innerHTML = '<div class="kb-detail">' + KRUME + '<h1>Dein erster Clubabend</h1><p class="lead">So l\u00e4uft er ab, und was am Tisch erlaubt ist.</p>' +
      '<section class="wbox"><h2>Darf ich das?</h2><p class="small muted" id="caN"></p><div id="caF"></div></section>' +
      '<h2 class="wh">So l\u00e4uft der Abend</h2>' + ABLAUF.map(function (a, i) { return App.fold('ca-' + i, a[0], '<p>' + App.txt(a[1]) + '</p>', i === 0); }).join('') +
      '<p class="row" style="margin-top:24px"><a class="btn" href="#videos/clubabend-1">\u25b6 Film ansehen</a><a class="btn" href="#wissen/spickzettel">Spickzettel drucken</a><a class="btn" href="#wissen/07-turnierregeln">Turnierregeln</a></p></div>';
    var i = 0, box = App.$('#caF', el);
    (function stelle() {
      App.$('#caN', el).textContent = 'Fall ' + (i + 1) + ' von ' + FAELLE.length;
      var f = document.createElement('div'); box.innerHTML = ''; box.appendChild(f);
      G.WissenZeig.frage(f, FAELLE[i], { t: i === FAELLE.length - 1 ? 'Noch einmal von vorn' : 'N\u00e4chster Fall', f: function () { i = (i + 1) % FAELLE.length; stelle(); } });
    })();
    App.fbContext = function () { return 'Wissen, Dein erster Clubabend, Fall: ' + FAELLE[i][0] + ' Richtig: ' + FAELLE[i][1] + '. ' + FAELLE[i][3]; };
  }
  App.wissenSeiten = { spickzettel: spickzettel, clubabend: clubabend };
})(window);
