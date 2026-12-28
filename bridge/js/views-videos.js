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
  var FILME = [
    { id: 'grundlagen', g: 'grundlagen', ordner: 'Grundlagen', t: 'Wie Bridge gespielt wird', d: 'Der Tisch, der Stich, Ober- und Unterfarben, das Reizen und die Punkte, von Anfang an erkl\u00e4rt.', s: 598, k: [[0, 'Einleitung'], [24.5, 'Der Tisch und die Karten'], [87.2, 'Der Stich'], [175.9, 'Oberfarben und Unterfarben'], [221.1, 'Das Reizen'], [305.3, 'Punkte z\u00e4hlen'], [410.4, 'Das Spielen'], [501.1, 'Drei Fragen'], [570.9, 'Zusammenfassung']] },
    { id: 'eroeffnung-sans-atout', g: 'reizung', ordner: 'Sans-Atout-Eroeffnung', t: 'Er\u00f6ffnen mit Sans Atout', d: 'Wann du 1 SA oder 2 SA er\u00f6ffnest und wie der Partner mit Stayman und Transfer antwortet.', s: 594, k: [[0, 'Einleitung'], [27.5, 'Punkte z\u00e4hlen'], [73.7, '1 SA er\u00f6ffnen'], [173.8, '2 SA er\u00f6ffnen'], [217.5, 'Der Partner antwortet'], [301.5, 'Stayman'], [372.8, 'Transfer'], [484.2, 'Quiz'], [561.3, 'Zusammenfassung']] },
    { id: 'eroeffnung-oberfarbe', g: 'reizung', ordner: 'Oberfarbe-Eroeffnung', t: 'Er\u00f6ffnen in Oberfarbe', d: 'Wann du 1 Pik oder 1 Coeur er\u00f6ffnest und wie der Partner mit und ohne Fit antwortet.', s: 596, k: [[0, 'Einleitung'], [24.8, 'Die Er\u00f6ffnung'], [89.5, 'Beispiele zur Er\u00f6ffnung'], [143, 'Antwort mit Fit'], [222.3, 'Die 25-Punkte-Rechnung'], [283.3, 'Beispiel: Was bieten Sie?'], [345.3, 'Antwort ohne Fit'], [438.1, 'Drei Beispiele'], [499.3, 'Drei Fragen zum Schluss'], [568.2, 'Das Wichtigste']] },
    { id: 'eroeffnung-unterfarbe', g: 'reizung', ordner: 'Unterfarb-Eroeffnung', t: 'Er\u00f6ffnen in Unterfarbe', d: 'Wann du 1 Karo oder 1 Treff er\u00f6ffnest, was der Partner antwortet und wie es weitergeht.', s: 586, k: [[0, 'Einleitung'], [25.3, 'Wann Sie eine Unterfarbe er\u00f6ffnen'], [84.5, 'Zum Mitdenken: er\u00f6ffnen?'], [159.1, 'Karo oder Treff?'], [182, 'Was der Partner antwortet'], [252.2, 'Zum Mitdenken: antworten?'], [328.6, 'Hebung und Verteilungspunkte'], [427.8, 'Das zweite Gebot des Er\u00f6ffners'], [497.7, 'Quiz'], [555.9, 'Merkregeln']] },
    { id: 'schnitt', g: 'spieltechniken', ordner: 'Schnitt-Impass-Expass', t: 'Schnitt: Impass und Expass', d: 'Wie du mit einer kleineren Figur einen Stich machst, obwohl der Gegner die h\u00f6here hat, und wann du es besser l\u00e4sst.', s: 597, k: [[0, 'Einleitung'], [27.6, 'Die Idee'], [69.4, 'Der Impass'], [168, 'Der Expass'], [241.7, 'Impass oder Expass?'], [259.9, 'Darf ich eine Figur vorlegen?'], [324.2, 'Schneiden oder von oben?'], [385.6, 'Beides in einem Spiel'], [484.7, 'Quiz'], [563, 'Merks\u00e4tze']] },
    { id: 'markierungen', g: 'spieltechniken', ordner: 'Markierungen', t: 'Markierungen', d: 'Wie du dem Partner im Gegenspiel mit einer kleinen Karte sagst, was er wissen muss.', s: 672, k: [[0, 'Einleitung'], [40.8, 'Hoch-Tief'], [148.3, 'Gerade oder ungerade'], [271.9, 'Lavinthal'], [425.4, 'Elferregel'], [538.1, 'Welche Markierung gilt wann?'], [557.7, 'Quiz'], [637.2, 'Zusammenfassung']] },
    { id: 'endspiel', g: 'spieltechniken', ordner: 'Endspiel', t: 'Das Endspiel', d: 'Wie du dem Gegner einen Stich \u00fcberl\u00e4sst und er dir daf\u00fcr den entscheidenden schenkt.', s: 595, k: [[0, 'Einleitung'], [31.8, 'Drei Geschenke'], [107.4, 'Das Rezept in vier Schritten'], [155.6, 'Das Endspiel am Tisch'], [321.4, 'Nie mehr raten'], [412.3, 'Endspiel in Sans Atout'], [456.3, 'Wann an ein Endspiel denken?'], [472.7, 'Quiz'], [567.3, 'Zusammenfassung']] },
    { id: 'punkte-und-faller', g: 'grundlagen', ordner: 'Punkte-und-Faller', t: 'Punkte und Faller', d: 'Wie Punkte entstehen, was Faller kosten und wann sich ein Opfergebot lohnt.', s: 610, k: [[0, 'Einleitung'], [36.6, 'Wie Punkte entstehen'], [124, 'Gefahr und Faller'], [204, 'Das Opfergebot'], [280.8, 'Die 3-2-1-Regel'], [331, 'Opfern oder passen?'], [433.1, 'Kleine Opfer im Alltag'], [498.8, 'Quiz'], [572.2, 'Merkregeln']] }
  ];
  App.filme = FILME; // f\u00fcr den Bridge-Mate (ort.js)
  function zeit(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function bild(f) { return '<span class="vbild">' + (G.NETZ ? '<img src="film/' + f.id + '.webp" alt="" width="1280" height="720">' : '') + '<i aria-hidden="true"></i><b>' + Math.round(f.s / 60) + ' Minuten</b></span>'; }

  function gruppen(zeile) {
    return GRUPPEN.map(function (g) {
      var l = FILME.filter(function (x) { return x.g === g.id; });
      return l.length || g.bald ? '<section class="vgruppe"><h2>' + esc(g.t) + '</h2>' + (l.length ? zeile(l) : '<p class="muted">' + esc(g.bald) + '</p>') + '</section>' : '';
    }).join('');
  }

  App.views.videos = function (el, args) {
    var f = FILME.filter(function (x) { return x.id === args[0]; })[0];
    if (!G.NETZ) {
      el.innerHTML = '<h1>Lernvideos</h1><p class="lead">Die Videos laufen auf der Bridge-Seite im Netz.</p>' + gruppen(function (l) { return '<ul>' + l.map(function (x) { return '<li><a href="' + SEITE + '#videos/' + x.id + '" target="_blank" rel="noopener">' + esc(x.t) + '</a>: ' + esc(x.d) + '</li>'; }).join('') + '</ul>'; });
      return;
    }
    if (!f) {
      el.innerHTML = '<h1>Lernvideos</h1><p class="lead">Zum Zur\u00fccklehnen und Mitdenken, jeweils mit einem Quiz am Ende.</p>' + gruppen(function (l) { return '<div class="vliste">' + l.map(function (x) { return '<a href="#videos/' + x.id + '">' + bild(x) + '<h3>' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p></a>'; }).join('') + '</div>'; });
      App.fbContext = function () { return '\u00dcbersicht der Lernvideos: ' + FILME.map(function (x) { return x.t; }).join(', '); };
      return;
    }
    var key = 'film.' + f.id, start = +args[1] || App.store.get(key, 0), zuletzt = 0;
    el.innerHTML = '<p class="vzur"><a href="#videos">Alle Lernvideos</a></p><h1>' + esc(f.t) + '</h1><div class="vseite"><div><video id="vF" controls playsinline preload="metadata" poster="film/' + f.id + '.webp"><source src="film/' + f.id + '.mp4" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="film/' + f.id + '.vtt"></video><p class="err" id="vE" role="alert"></p><div class="vhin" id="vH"></div><p class="muted">' + esc(f.d) + '</p></div>' +
      '<nav aria-label="Kapitel"><h2>Kapitel</h2><ol class="vkap">' + f.k.map(function (k, i) { return '<li><button type="button" data-i="' + i + '"><span>' + esc(k[1]) + '</span><time>' + zeit(k[0]) + '</time></button></li>'; }).join('') + '</ol></nav></div>';
    var v = $('#vF', el), kn = App.$$('.vkap button', el);
    function kapitel() { var j = 0; f.k.forEach(function (k, i) { if (v.currentTime >= k[0] - 0.3) j = i; }); return j; }
    function zeige() { var j = kapitel(); kn.forEach(function (b, i) { if (i === j) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
    v.addEventListener('loadedmetadata', function () { if (start > 10 && start < f.s - 15) v.currentTime = start; zeige(); });
    v.addEventListener('timeupdate', function () { zeige(); if (Math.abs(v.currentTime - zuletzt) > 4) { zuletzt = v.currentTime; App.store.set(key, Math.floor(zuletzt)); } });
    v.addEventListener('ended', function () { App.store.set(key, 0); });
    $('source', v).addEventListener('error', function () { $('#vE', el).textContent = 'Das Video ist hier nicht erreichbar.'; });
    kn.forEach(function (b) { b.onclick = function () { v.currentTime = f.k[+b.getAttribute('data-i')][0]; var p = v.play(); if (p && p.catch) p.catch(function () { }); }; });
    App.filmKorrektur(v, f, $('#vH', el));
    App.leave = function () { v.pause(); };
    App.fbContext = function () { return 'Lernvideo \u201e' + f.t + '\u201c, Stelle ' + zeit(v.currentTime) + ', Kapitel ' + f.k[kapitel()][1] + '\nInhalt: ' + f.d; };
  };
})(window);
