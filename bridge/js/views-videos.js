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
    { id: 'grundlagen', g: 'grundlagen', ordner: 'Grundlagen', t: 'Wie Bridge gespielt wird', d: 'Der Tisch, der Stich, Ober- und Unterfarben, das Reizen und die Punkte, von Anfang an erkl\u00e4rt.', s: 526, k: [[0, 'Einleitung'], [31.8, 'Der Tisch und die Karten'], [92.4, 'Der Stich'], [175, 'Oberfarben und Unterfarben'], [228.5, 'Das Reizen'], [291, 'Punkte z\u00e4hlen'], [335.5, 'Das Spielen'], [417.3, 'Vier Fragen'], [496.8, 'Zusammenfassung']] },
    { id: 'eroeffnung-sans-atout', g: 'reizung', ordner: 'Sans-Atout-Eroeffnung', t: 'Er\u00f6ffnen mit Sans Atout', d: 'Wann du 1 SA oder 2 SA er\u00f6ffnest und wie der Partner mit Stayman und Transfer antwortet.', s: 532, k: [[0, 'Einleitung'], [26.4, 'Punkte z\u00e4hlen'], [70.1, '1 SA er\u00f6ffnen'], [145.7, '2 SA er\u00f6ffnen'], [177, 'Der Partner antwortet'], [233.2, 'Stayman'], [307, 'Transfer'], [406.3, 'Quiz'], [502, 'Zusammenfassung']] },
    { id: 'eroeffnung-oberfarbe', g: 'reizung', ordner: 'Oberfarbe-Eroeffnung', t: 'Er\u00f6ffnen in Oberfarbe', d: 'Wann du 1 Pik oder 1 Coeur er\u00f6ffnest und wie der Partner mit und ohne Fit antwortet.', s: 539, k: [[0, 'Einleitung'], [35.7, 'Die Er\u00f6ffnung'], [80.8, 'Beispiele zur Er\u00f6ffnung'], [123.7, 'Antwort mit Fit'], [208, 'Wie hoch heben?'], [236.9, 'Beispiel: 1 Pik, 3 Pik, 4 Pik'], [285, 'Antwort ohne Fit'], [376.4, 'Drei Beispiele'], [423.2, 'Quiz'], [503.3, 'Das Wichtigste']] },
    { id: 'eroeffnung-unterfarbe', g: 'reizung', ordner: 'Unterfarb-Eroeffnung', t: 'Er\u00f6ffnen in Unterfarbe', d: 'Wann du 1 Karo oder 1 Treff er\u00f6ffnest, was der Partner antwortet und wie es weitergeht.', s: 594, k: [[0, 'Einleitung'], [29.4, 'Wann Sie eine Unterfarbe er\u00f6ffnen'], [110.4, 'Karo oder Treff?'], [165.3, 'Was der Partner antwortet'], [273.4, 'Hebung und Verteilungspunkte'], [384, 'Das zweite Gebot des Er\u00f6ffners'], [479.8, 'Quiz'], [556.6, 'Merkregeln']] },
    { id: 'schnitt', g: 'spieltechniken', ordner: 'Schnitt-Impass-Expass', t: 'Schnitt: Impass und Expass', d: 'Wie du mit einer kleineren Figur einen Stich machst, obwohl der Gegner die h\u00f6here hat, und wann du es besser l\u00e4sst.', s: 564, k: [[0, 'Einleitung'], [32.7, 'Die Idee'], [68.1, 'Der Impass'], [140.5, 'Der Doppelschnitt'], [156.1, 'Der Expass'], [234.4, 'Impass oder Expass?'], [249.4, 'Darf ich eine Figur vorlegen?'], [307.9, 'Schneiden oder von oben?'], [370.6, 'Beides in einem Spiel'], [443.9, 'Quiz'], [535, 'Merks\u00e4tze']] },
    { id: 'markierungen', g: 'spieltechniken', ordner: 'Markierungen', t: 'Markierungen', d: 'Wie du dem Partner im Gegenspiel mit einer kleinen Karte sagst, was er wissen muss.', s: 672, k: [[0, 'Einleitung'], [40.8, 'Hoch-Tief'], [148.3, 'Gerade oder ungerade'], [271.9, 'Lavinthal'], [425.4, 'Elferregel'], [538.1, 'Welche Markierung gilt wann?'], [557.7, 'Quiz'], [637.2, 'Zusammenfassung']] },
    { id: 'endspiel', g: 'spieltechniken', ordner: 'Endspiel', t: 'Das Endspiel', d: 'Wie du dem Gegner einen Stich \u00fcberl\u00e4sst und er dir daf\u00fcr den entscheidenden schenkt.', s: 506, k: [[0, 'Einleitung'], [29.1, 'Drei Geschenke'], [100.1, 'Das Rezept in vier Schritten'], [136.2, 'Das Endspiel am Tisch'], [244.5, 'Nie mehr raten'], [327.4, 'Endspiel in Sans Atout'], [368.5, 'Wann an ein Endspiel denken?'], [393.3, 'Quiz'], [480.5, 'Zusammenfassung']] },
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
