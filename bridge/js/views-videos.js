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
    { id: 'markierungen', g: 'spieltechniken', ordner: 'Markierungen', t: 'Markierungen', d: 'Wie du dem Partner im Gegenspiel mit einer kleinen Karte sagst, was er wissen muss.', s: 672, k: [[0, 'Einleitung'], [40.8, 'Hoch-Tief'], [148.3, 'Gerade oder ungerade'], [271.9, 'Lavinthal'], [425.4, 'Elferregel'], [538.1, 'Welche Markierung gilt wann?'], [557.7, 'Quiz'], [637.2, 'Zusammenfassung']] },
    { id: 'punkte-und-faller', g: 'grundlagen', ordner: 'Punkte-und-Faller', t: 'Punkte und Faller', d: 'Wie Punkte entstehen, was Faller kosten und wann sich ein Opfergebot lohnt.', s: 610, k: [[0, 'Einleitung'], [36.6, 'Wie Punkte entstehen'], [124, 'Gefahr und Faller'], [204, 'Das Opfergebot'], [280.8, 'Die 3-2-1-Regel'], [331, 'Opfern oder passen?'], [433.1, 'Kleine Opfer im Alltag'], [498.8, 'Quiz'], [572.2, 'Merkregeln']] }
  ];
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
    var key = 'film.' + f.id, start = App.store.get(key, 0), zuletzt = 0;
    el.innerHTML = '<p class="vzur"><a href="#videos">Alle Lernvideos</a></p><h1>' + esc(f.t) + '</h1><div class="vseite"><div><video id="vF" controls playsinline preload="metadata" poster="film/' + f.id + '.webp"><source src="film/' + f.id + '.mp4" type="video/mp4"><track kind="captions" srclang="de" label="Deutsch" src="film/' + f.id + '.vtt"></video><p class="err" id="vE" role="alert"></p><p class="muted">' + esc(f.d) + '</p></div>' +
      '<nav aria-label="Kapitel"><h2>Kapitel</h2><ol class="vkap">' + f.k.map(function (k, i) { return '<li><button type="button" data-i="' + i + '"><span>' + esc(k[1]) + '</span><time>' + zeit(k[0]) + '</time></button></li>'; }).join('') + '</ol></nav></div>';
    var v = $('#vF', el), kn = App.$$('.vkap button', el);
    function kapitel() { var j = 0; f.k.forEach(function (k, i) { if (v.currentTime >= k[0] - 0.3) j = i; }); return j; }
    function zeige() { var j = kapitel(); kn.forEach(function (b, i) { if (i === j) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
    v.addEventListener('loadedmetadata', function () { if (start > 10 && start < f.s - 15) v.currentTime = start; zeige(); });
    v.addEventListener('timeupdate', function () { zeige(); if (Math.abs(v.currentTime - zuletzt) > 4) { zuletzt = v.currentTime; App.store.set(key, Math.floor(zuletzt)); } });
    v.addEventListener('ended', function () { App.store.set(key, 0); });
    $('source', v).addEventListener('error', function () { $('#vE', el).textContent = 'Das Video ist hier nicht erreichbar.'; });
    kn.forEach(function (b) { b.onclick = function () { v.currentTime = f.k[+b.getAttribute('data-i')][0]; var p = v.play(); if (p && p.catch) p.catch(function () { }); }; });
    App.leave = function () { v.pause(); };
    App.fbContext = function () { return 'Lernvideo \u201e' + f.t + '\u201c, Stelle ' + zeit(v.currentTime) + ', Kapitel ' + f.k[kapitel()][1] + '\nInhalt: ' + f.d; };
  };
})(window);
