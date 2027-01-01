/* Lernvideos: \u00dcbersicht und Abspielseite mit Kapiteln. Adressen: #videos, #videos/markierungen
   Die Filme liegen nur auf der Netlify-Seite (film/, siehe netz.py); f\u00fcr claude.ai sind sie zu gro\u00df, dort f\u00fchrt ein Link hin. */
(function (G) {
  'use strict';
  var App = G.App, $ = App.$, esc = App.esc, SEITE = 'https://bridge-reschke.netlify.app/';
  // Untergruppen in dieser Reihenfolge; "bald" steht dort, solange die Gruppe noch keinen Film hat
  var GRUPPEN = [
    { id: 'grundlagen', t: 'Grundlagen' },
    { id: 'reizung', t: 'Reizung', bald: 'Die ersten Filme sind in Arbeit: Er\u00f6ffnen mit Sans Atout, Oberfarbe und Unterfarbe.' },
    { id: 'spieltechniken', t: 'Spieltechniken' }
  ];
  // Neuer Film: Zeile hier (g = Untergruppe, ordner = Ordner unter Lehrfilme/, daraus holt netz.py <ordner>-Lehrfilm.mp4), dazu film/<id>.webp und film/<id>.vtt
  // Mehrteilig: jeder Teil ist ein eigener Film mit ordner: 'Endspiel/Endspiel-Teil-1', reihe, teil und n (Name des Teils); Titel und Text der Reihe stehen hier
  var REIHEN = {
    'eroeffnung-sans-atout': { t: 'Er\u00f6ffnen mit Sans Atout', d: 'Wann du 1 SA oder 2 SA er\u00f6ffnest und wie der Partner mit Stayman und Transfer antwortet.' },
    'grundlagen': { t: 'Wie Bridge gespielt wird', d: 'Der Tisch, der Stich, Ober- und Unterfarben, das Reizen und die Punkte, von Anfang an erkl\u00e4rt.' },
    'eroeffnung-unterfarbe': { t: 'Er\u00f6ffnen in Unterfarbe', d: 'Wann du 1 Karo oder 1 Treff er\u00f6ffnest, was der Partner antwortet und wie es weitergeht.' },
    'eroeffnung-oberfarbe': { t: 'Er\u00f6ffnen in Oberfarbe', d: 'Wann du 1 Pik oder 1 Coeur er\u00f6ffnest und wie der Partner mit und ohne Fit antwortet.' },
    schnitt: { t: 'Der Schnitt: Impass und Expass', d: 'Wie du mit einer kleineren Figur einen Stich machst, obwohl der Gegner die h\u00f6here hat, und wann du es besser l\u00e4sst.' },
    endspiel: { t: 'Das Endspiel', d: 'Wie du dem Gegner einen Stich \u00fcberl\u00e4sst und er dir daf\u00fcr den entscheidenden schenkt.' },
    clubabend: { t: 'Dein erster Clubabend', d: 'Board, Bietbox, Stopp und Alert, Stiche ablegen und der Turnierleiter: was am Tisch im Club anders ist als zu Hause.' }
  };
  var FILME = [
    { id: 'grundlagen-1', g: 'grundlagen', ordner: 'Grundlagen/Grundlagen-Teil-1', reihe: 'grundlagen', teil: 1, n: 'Karten und Stiche', t: 'Wie Bridge gespielt wird, Teil 1: Karten und Stiche', d: 'Der Tisch, die Karten, wie du einen Stich gewinnst und was ein Trumpf ist.', s: 407, k: [[0, 'Einleitung'], [37.3, 'Der Tisch und die Karten'], [175.5, 'Der Stich'], [286.8, 'Der Trumpf'], [384.4, 'Zusammenfassung']] },
    { id: 'grundlagen-2', g: 'grundlagen', ordner: 'Grundlagen/Grundlagen-Teil-2', reihe: 'grundlagen', teil: 2, n: 'Farben und Gebote', t: 'Wie Bridge gespielt wird, Teil 2: Farben und Gebote', d: 'Ober- und Unterfarben, was ein Stich wert ist und was ein Gebot verspricht.', s: 377, k: [[0, 'Einleitung'], [19.1, 'Oberfarben und Unterfarben'], [78.6, 'Was ein Stich wert ist'], [191, 'Das Reizen'], [350.9, 'Zusammenfassung']] },
    { id: 'grundlagen-3', g: 'grundlagen', ordner: 'Grundlagen/Grundlagen-Teil-3', reihe: 'grundlagen', teil: 3, n: 'Punkte z\u00e4hlen', t: 'Wie Bridge gespielt wird, Teil 3: Punkte z\u00e4hlen', d: 'Wie gut dein Blatt ist, wann du er\u00f6ffnest und was ihr zu zweit braucht.', s: 417, k: [[0, 'Einleitung'], [19.6, 'Punkte z\u00e4hlen'], [67.6, 'Er\u00f6ffnen oder passen?'], [229.9, 'Zusammen mit dem Partner'], [394.8, 'Zusammenfassung']] },
    { id: 'grundlagen-4', g: 'grundlagen', ordner: 'Grundlagen/Grundlagen-Teil-4', reihe: 'grundlagen', teil: 4, n: 'Ein ganzes Spiel', t: 'Wie Bridge gespielt wird, Teil 4: Ein ganzes Spiel', d: 'Reizen, z\u00e4hlen und spielen an einem Blatt, dazu drei Fragen zum Schluss.', s: 347, k: [[0, 'Einleitung'], [16.6, 'Die Reizung'], [88.5, 'Das Spiel'], [223.5, 'Drei Fragen'], [311.7, 'Zusammenfassung']] },
    { id: 'clubabend-1', g: 'grundlagen', ordner: 'Erster-Clubabend/Erster-Clubabend-Teil-1', reihe: 'clubabend', teil: 1, n: 'Board, Bietbox, Stopp und Alert', t: 'Dein erster Clubabend, Teil 1: Board, Bietbox, Stopp und Alert', d: 'Wie die Karten im Board stecken, wie du mit der Bietbox reizt und wozu die Karten Stopp und Alert da sind.', s: 460, k: [[0, 'Einleitung'], [33.5, 'Das Board'], [127.7, 'Die Bietbox'], [205.6, 'Stopp und Alert'], [426.4, 'Zusammenfassung']] },
    { id: 'clubabend-2', g: 'grundlagen', ordner: 'Erster-Clubabend/Erster-Clubabend-Teil-2', reihe: 'clubabend', teil: 2, n: 'Ausspiel, Stiche, Turnierleiter', t: 'Dein erster Clubabend, Teil 2: Ausspiel, Stiche, Turnierleiter', d: 'Verdeckt ausspielen, die eigenen Karten hochkant oder quer ablegen und den Turnierleiter rufen, wenn etwas schiefgeht.', s: 322, k: [[0, 'Einleitung'], [14.9, 'Ausspiel und Tisch'], [54.6, 'Die Stiche ablegen'], [200, 'Den Turnierleiter rufen'], [290.7, 'Zusammenfassung']] },
    { id: 'eroeffnung-sans-atout-1', g: 'reizung', ordner: 'Sans-Atout-Eroeffnung/Sans-Atout-Teil-1-Eroeffnen', reihe: 'eroeffnung-sans-atout', teil: 1, n: 'Die Er\u00f6ffnung', t: 'Er\u00f6ffnen mit Sans Atout, Teil 1: Die Er\u00f6ffnung', d: 'Punkte z\u00e4hlen und erkennen, wann dein Blatt f\u00fcr 1 SA oder 2 SA passt.', s: 544, k: [[0, 'Einleitung'], [33, 'Punkte z\u00e4hlen'], [158, '1 SA er\u00f6ffnen'], [331.7, '2 SA er\u00f6ffnen'], [420.9, 'Quiz'], [511.1, 'Zusammenfassung']] },
    { id: 'eroeffnung-sans-atout-2', g: 'reizung', ordner: 'Sans-Atout-Eroeffnung/Sans-Atout-Teil-2-Antworten-Stayman', reihe: 'eroeffnung-sans-atout', teil: 2, n: 'Die Antwort und Stayman', t: 'Er\u00f6ffnen mit Sans Atout, Teil 2: Die Antwort und Stayman', d: 'Mit dem Partner rechnen und mit Stayman nach einer Oberfarbe fragen.', s: 524, k: [[0, 'Einleitung'], [26.4, 'Rechnen Sie mit'], [200.5, 'Stayman'], [300.2, 'Ein Beispiel'], [409.9, 'Quiz'], [488.7, 'Zusammenfassung']] },
    { id: 'eroeffnung-sans-atout-3', g: 'reizung', ordner: 'Sans-Atout-Eroeffnung/Sans-Atout-Teil-3-Transfer', reihe: 'eroeffnung-sans-atout', teil: 3, n: 'Der Transfer', t: 'Er\u00f6ffnen mit Sans Atout, Teil 3: Der Transfer', d: 'Wie du mit f\u00fcnf Karten in Oberfarbe den Partner deine Farbe bieten l\u00e4sst.', s: 473, k: [[0, 'Einleitung'], [28.6, 'Der Transfer'], [116, 'Nach dem Transfer'], [301.2, 'Nach 2 SA'], [342.9, 'Quiz'], [435.6, 'Zusammenfassung']] },
    { id: 'eroeffnung-oberfarbe-1', g: 'reizung', ordner: 'Oberfarbe-Eroeffnung/Oberfarbe-Eroeffnung-Teil-1', reihe: 'eroeffnung-oberfarbe', teil: 1, n: 'Die Er\u00f6ffnung', t: 'Er\u00f6ffnen in Oberfarbe, Teil 1: Die Er\u00f6ffnung', d: 'Warum f\u00fcnf Karten, wie stark dein Blatt sein muss und wann es f\u00fcr 1 Pik oder 1 Coeur reicht.', s: 504, k: [[0, 'Einleitung'], [36.4, 'Warum f\u00fcnf Karten?'], [110.7, 'Wie stark ist Ihr Blatt?'], [218.5, 'Reicht das f\u00fcr eine Er\u00f6ffnung?'], [330.3, 'Jetzt sind Sie dran'], [468, 'Das Wichtigste']] },
    { id: 'eroeffnung-oberfarbe-2', g: 'reizung', ordner: 'Oberfarbe-Eroeffnung/Oberfarbe-Eroeffnung-Teil-2', reihe: 'eroeffnung-oberfarbe', teil: 2, n: 'Die Antwort mit Fit', t: 'Er\u00f6ffnen in Oberfarbe, Teil 2: Die Antwort mit Fit', d: 'Wie du mit Fit neu z\u00e4hlst und mit der 25-Punkte-Rechnung die richtige H\u00f6he findest.', s: 513, k: [[0, 'Einleitung'], [19.8, 'Haben Sie einen Fit?'], [83.8, 'Mit Fit z\u00e4hlen Sie neu'], [164, 'Die 25-Punkte-Rechnung'], [321.4, 'Jetzt rechnen Sie'], [478.6, 'Das Wichtigste']] },
    { id: 'eroeffnung-oberfarbe-3', g: 'reizung', ordner: 'Oberfarbe-Eroeffnung/Oberfarbe-Eroeffnung-Teil-3', reihe: 'eroeffnung-oberfarbe', teil: 3, n: 'Die Antwort ohne Fit', t: 'Er\u00f6ffnen in Oberfarbe, Teil 3: Die Antwort ohne Fit', d: 'Wann du passt, eine neue Farbe nennst oder Sans Atout bietest.', s: 491, k: [[0, 'Einleitung'], [23.2, 'D\u00fcrfen Sie antworten?'], [92.8, 'Eine neue Farbe'], [249.8, 'Sans Atout'], [357.3, 'Vier Fragen, die helfen'], [454.5, 'Das Wichtigste']] },
    { id: 'eroeffnung-unterfarbe-1', g: 'reizung', ordner: 'Unterfarb-Eroeffnung/Unterfarb-Eroeffnung-Teil-1', reihe: 'eroeffnung-unterfarbe', teil: 1, n: 'Die Er\u00f6ffnung', t: 'Er\u00f6ffnen in Unterfarbe, Teil 1: Die Er\u00f6ffnung', d: 'Ab wann du er\u00f6ffnest, wann die Unterfarbe dran ist und ob Treff oder Karo.', s: 549, k: [[0, 'Einleitung'], [43.4, 'Wie viele Punkte brauchen Sie?'], [150.2, 'Zum Mitdenken: 9 und 11 Punkte'], [241.3, 'Wann nehmen Sie die Unterfarbe?'], [319.4, 'Zum Mitdenken: Was er\u00f6ffnen Sie?'], [368.4, 'Treff oder Karo?'], [455.6, 'Fragen zum Schluss'], [519.8, 'Merkregeln']] },
    { id: 'eroeffnung-unterfarbe-2', g: 'reizung', ordner: 'Unterfarb-Eroeffnung/Unterfarb-Eroeffnung-Teil-2', reihe: 'eroeffnung-unterfarbe', teil: 2, n: 'Die Antwort', t: 'Er\u00f6ffnen in Unterfarbe, Teil 2: Die Antwort', d: 'Ab wann der Partner antwortet, warum die Oberfarbe zuerst kommt und wie hoch er in Sans Atout geht.', s: 517, k: [[0, 'Einleitung'], [38.7, 'Wann antworten Sie \u00fcberhaupt?'], [107.6, 'Zuerst die Oberfarbe'], [189.2, 'Zum Mitdenken: ein Beispiel'], [257.9, 'Wie hoch in Sans Atout?'], [291.6, 'Zum Mitdenken: 9, 10, 11 und 13 Punkte'], [420.9, 'Fragen zum Schluss'], [487.7, 'Merkregeln']] },
    { id: 'eroeffnung-unterfarbe-3', g: 'reizung', ordner: 'Unterfarb-Eroeffnung/Unterfarb-Eroeffnung-Teil-3', reihe: 'eroeffnung-unterfarbe', teil: 3, n: 'Fit und zweites Gebot', t: 'Er\u00f6ffnen in Unterfarbe, Teil 3: Fit und zweites Gebot', d: 'Verteilungspunkte z\u00e4hlen, die Unterfarbe heben und das zweite Gebot des Er\u00f6ffners.', s: 467, k: [[0, 'Einleitung'], [29.2, 'Der Fit und die Verteilungspunkte'], [117.5, 'Wie hoch heben Sie?'], [139.2, 'Zum Mitdenken: Punkte z\u00e4hlen'], [230.1, 'Das zweite Gebot des Er\u00f6ffners'], [268.9, 'Zum Mitdenken: 14, 17 und 19 Punkte'], [353.6, 'Fragen zum Schluss'], [434.8, 'Merkregeln']] },
    { id: 'schnitt-1', g: 'spieltechniken', ordner: 'Schnitt-Impass-Expass/Schnitt-Teil-1-Impass', reihe: 'schnitt', teil: 1, n: 'Der Impass', t: 'Der Schnitt, Teil 1: Der Impass', d: 'Wie du mit Ass und Dame den K\u00f6nig des Gegners einf\u00e4ngst, auch zweimal hintereinander.', s: 510, k: [[0, 'Einleitung'], [47.6, 'Die Idee'], [126.2, 'Der Impass'], [300, 'Den Schnitt wiederholen'], [354.1, 'Der Doppelschnitt'], [411.5, 'Quiz'], [489.9, 'Zusammenfassung']] },
    { id: 'schnitt-2', g: 'spieltechniken', ordner: 'Schnitt-Impass-Expass/Schnitt-Teil-2-Expass', reihe: 'schnitt', teil: 2, n: 'Der Expass', t: 'Der Schnitt, Teil 2: Der Expass', d: 'Wie du auf eine einzelne Figur zuspielst und wann du eine Figur vorlegen darfst.', s: 473, k: [[0, 'Einleitung'], [15.4, 'Der Expass'], [109.6, 'Der Expass mit der Dame'], [180.2, 'Impass oder Expass?'], [216.9, 'Darf ich eine Figur vorlegen?'], [343.9, 'Quiz'], [448.5, 'Zusammenfassung']] },
    { id: 'schnitt-3', g: 'spieltechniken', ordner: 'Schnitt-Impass-Expass/Schnitt-Teil-3-Schneiden-oder-nicht', reihe: 'schnitt', teil: 3, n: 'Schneiden oder nicht?', t: 'Der Schnitt, Teil 3: Schneiden oder nicht?', d: 'Acht oder neun Karten: wann du schneidest und wann du besser von oben spielst.', s: 499, k: [[0, 'Einleitung'], [15.5, 'Acht oder neun Karten?'], [144, 'Der K\u00f6nig fehlt'], [215, 'Beides in einem Spiel'], [368.9, 'Quiz'], [453.1, 'Merks\u00e4tze']] },
    { id: 'markierungen', g: 'spieltechniken', ordner: 'Markierungen', t: 'Markierungen', d: 'Wie du dem Partner im Gegenspiel mit einer kleinen Karte sagst, was er wissen muss.', s: 672, k: [[0, 'Einleitung'], [40.8, 'Hoch-Tief'], [148.3, 'Gerade oder ungerade'], [271.9, 'Lavinthal'], [425.4, 'Elferregel'], [538.1, 'Welche Markierung gilt wann?'], [557.7, 'Quiz'], [637.2, 'Zusammenfassung']] },
    { id: 'endspiel-1', g: 'spieltechniken', ordner: 'Endspiel/Endspiel-Teil-1', reihe: 'endspiel', teil: 1, n: 'Idee und Rezept', t: 'Das Endspiel, Teil 1: Idee und Rezept', d: 'Drei Geschenke, die dir der Gegner machen kann, und das Rezept in vier Schritten.', s: 515, k: [[0, 'Einleitung'], [58.6, 'Drei Geschenke'], [258.9, 'Das Rezept in vier Schritten'], [383.8, 'Wann an ein Endspiel denken?'], [405.9, 'Zwei Fragen'], [482, 'Zusammenfassung']] },
    { id: 'endspiel-2', g: 'spieltechniken', ordner: 'Endspiel/Endspiel-Teil-2', reihe: 'endspiel', teil: 2, n: 'Ein Blatt Stich f\u00fcr Stich', t: 'Das Endspiel, Teil 2: Ein Blatt Stich f\u00fcr Stich', d: 'Ein ganzes Blatt in 4 Pik: z\u00e4hlen, vorbereiten, aussteigen und zur\u00fccklehnen.', s: 450, k: [[0, 'Einleitung'], [19, 'Erst z\u00e4hlen'], [90.6, 'Vorbereiten'], [183.1, 'Aussteigen und zur\u00fccklehnen'], [299.7, 'Was w\u00e4re, wenn?'], [354.7, 'Zwei Fragen'], [430, 'Zusammenfassung']] },
    { id: 'endspiel-3', g: 'spieltechniken', ordner: 'Endspiel/Endspiel-Teil-3', reihe: 'endspiel', teil: 3, n: 'Nie mehr raten', t: 'Das Endspiel, Teil 3: Nie mehr raten', d: 'Wie du dir das Raten nach einer Dame sparst und wie das Endspiel in Sans Atout geht.', s: 420, k: [[0, 'Einleitung'], [19.2, 'Nie mehr raten'], [210.2, 'Endspiel in Sans Atout'], [279.6, 'Zwei teure Fehler'], [295.7, 'Zwei Fragen'], [383.7, 'Zusammenfassung']] },
    { id: 'punkte-und-faller', g: 'grundlagen', ordner: 'Punkte-und-Faller', t: 'Punkte und Faller', d: 'Wie Punkte entstehen, was Faller kosten und wann sich ein Opfergebot lohnt.', s: 610, k: [[0, 'Einleitung'], [36.6, 'Wie Punkte entstehen'], [124, 'Gefahr und Faller'], [204, 'Das Opfergebot'], [280.8, 'Die 3-2-1-Regel'], [331, 'Opfern oder passen?'], [433.1, 'Kleine Opfer im Alltag'], [498.8, 'Quiz'], [572.2, 'Merkregeln']] }
  ];
  App.filme = FILME; // f\u00fcr den Bridge-Mate (ort.js)
  function zeit(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function minuten(s) { return Math.round(s / 60) + ' Minuten'; }
  function teile(r) { return FILME.filter(function (x) { return x.reihe === r; }).sort(function (a, b) { return a.teil - b.teil; }); }
  function karte(x) {
    if (!x.reihe) return '<a href="#videos/' + x.id + '">' + bild(x) + '<h3>' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p></a>';
    var l = teile(x.reihe), r = REIHEN[x.reihe]; if (l[0] !== x) return '';
    return '<div><a href="#videos/' + x.id + '">' + bild(x, l.length + ' Teile') + '<h3>' + esc(r.t) + '</h3><p>' + esc(r.d) + '</p></a><ol class="vteile">' +
      l.map(function (y) { return '<li><a href="#videos/' + y.id + '"><span>' + y.teil + '. ' + esc(y.n) + '</span><small>' + minuten(y.s) + '</small></a></li>'; }).join('') + '</ol></div>';
  }
  function bild(f, text) { return '<span class="vbild">' + (G.NETZ ? '<img src="film/' + f.id + '.webp" alt="" width="1280" height="720">' : '') + '<i aria-hidden="true"></i><b>' + (text || minuten(f.s)) + '</b></span>'; }

  function gruppen(zeile) {
    return GRUPPEN.map(function (g) {
      var l = FILME.filter(function (x) { return x.g === g.id; });
      return l.length || g.bald ? '<section class="vgruppe"><h2>' + esc(g.t) + '</h2>' + (l.length ? zeile(l) : '<p class="muted">' + esc(g.bald) + '</p>') + '</section>' : '';
    }).join('');
  }

  App.views.videos = function (el, args) {
    var f = FILME.filter(function (x) { return x.id === args[0]; })[0];
    if (!f && REIHEN[args[0]] && teile(args[0])[0]) { f = teile(args[0])[0]; history.replaceState(null, '', '#videos/' + f.id); } // alte Adresse der ganzen Reihe
    if (!G.NETZ) {
      el.innerHTML = '<h1>Lernvideos</h1><p class="lead">Die Videos laufen auf der Bridge-Seite im Netz.</p>' + gruppen(function (l) { return '<ul>' + l.map(function (x) { return '<li><a href="' + SEITE + '#videos/' + x.id + '" target="_blank" rel="noopener">' + esc(x.t) + '</a>: ' + esc(x.d) + '</li>'; }).join('') + '</ul>'; });
      return;
    }
    if (!f) {
      el.innerHTML = '<h1>Lernvideos</h1><p class="lead">Zum Zur\u00fccklehnen und Mitdenken, jeweils mit einem Quiz am Ende.</p>' + gruppen(function (l) { return '<div class="vliste">' + l.map(karte).join('') + '</div>'; });
      App.fbContext = function () { return '\u00dcbersicht der Lernvideos: ' + FILME.map(function (x) { return x.t; }).join(', '); };
      return;
    }
    var reihe = f.reihe ? teile(f.reihe) : [], danach = reihe[reihe.indexOf(f) + 1];
    var key = 'film.' + f.id, start = +args[1] || App.store.get(key, 0), zuletzt = 0;
    el.innerHTML = '<p class="vzur"><a href="#videos">Alle Lernvideos</a></p><h1>' + esc(f.reihe ? REIHEN[f.reihe].t : f.t) + '</h1>' +
      (reihe.length ? '<nav class="vwahl" aria-label="Teile">' + reihe.map(function (y) { return '<a href="#videos/' + y.id + '"' + (y === f ? ' aria-current="page"' : '') + '><small>Teil ' + y.teil + '</small>' + esc(y.n) + '</a>'; }).join('') + '</nav>' : '') + '<div class="vseite"><div><video id="vF" controls playsinline preload="metadata" poster="film/' + f.id + '.webp"><source src="film/' + f.id + '.mp4" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="film/' + f.id + '.vtt"></video><p class="err" id="vE" role="alert"></p><div class="vhin" id="vH"></div><p class="muted">' + esc(f.d) + '</p>' + (danach ? '<p><a class="btn" id="vW" href="#videos/' + danach.id + '">Weiter mit Teil ' + danach.teil + ': ' + esc(danach.n) + '</a></p>' : '') + '</div>' +
      '<nav aria-label="Kapitel"><h2>Kapitel</h2><ol class="vkap">' + f.k.map(function (k, i) { return '<li><button type="button" data-i="' + i + '"><span>' + esc(k[1]) + '</span><time>' + zeit(k[0]) + '</time></button></li>'; }).join('') + '</ol></nav></div>';
    var v = $('#vF', el), kn = App.$$('.vkap button', el);
    function kapitel() { var j = 0; f.k.forEach(function (k, i) { if (v.currentTime >= k[0] - 0.3) j = i; }); return j; }
    function zeige() { var j = kapitel(); kn.forEach(function (b, i) { if (i === j) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
    v.addEventListener('loadedmetadata', function () { if (start > 10 && start < f.s - 15) v.currentTime = start; zeige(); });
    v.addEventListener('timeupdate', function () { zeige(); if (Math.abs(v.currentTime - zuletzt) > 4) { zuletzt = v.currentTime; App.store.set(key, Math.floor(zuletzt)); } });
    v.addEventListener('ended', function () { App.store.set(key, 0); if (danach) $('#vW', el).classList.add('pri'); });
    $('source', v).addEventListener('error', function () { $('#vE', el).textContent = 'Das Video ist hier nicht erreichbar.'; });
    kn.forEach(function (b) { b.onclick = function () { v.currentTime = f.k[+b.getAttribute('data-i')][0]; var p = v.play(); if (p && p.catch) p.catch(function () { }); }; });
    App.filmKorrektur(v, f, $('#vH', el));
    App.leave = function () { v.pause(); };
    App.fbContext = function () { return 'Lernvideo \u201e' + f.t + '\u201c, Stelle ' + zeit(v.currentTime) + ', Kapitel ' + f.k[kapitel()][1] + '\nInhalt: ' + f.d; };
  };
})(window);
