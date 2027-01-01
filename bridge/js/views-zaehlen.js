/* Merken und Mitz\u00e4hlen: Blatt merken, Tr\u00fcmpfe der Gegner z\u00e4hlen, Blatt von West ausz\u00e4hlen.
   Die Bl\u00e4tter sind zuf\u00e4llig, gereizt vom Bidder und vollst\u00e4ndig vorgespielt; gefragt wird nach einzelnen Stichen. */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, Play = G.Play, Bidder = G.Bidder, $ = App.$, SU = ['\u2660', '\u2665', '\u2666', '\u2663'];
  var NAMES = ['Tisch', 'Ost', 'Du', 'West'], TRUMPF = ['Pik', 'Herz', 'Karo', 'Treff'];
  function zufall(l) { return l[Math.floor(Math.random() * l.length)]; }
  function mische(l) { l = l.slice(); for (var i = l.length; i > 1;) { var k = Math.floor(Math.random() * i--), x = l[i]; l[i] = l[k]; l[k] = x; } return l; }
  function zahlen(r, max) { var a = Math.max(0, Math.min(r - Math.floor(Math.random() * 4), max - 3)); return [0, 1, 2, 3].map(function (k) { return a + k; }).filter(function (x) { return x <= max; }); }
  function karten(n, ein, mehr) { return n === 1 ? 'eine ' + ein : n === 0 ? 'keine ' + ein : n + ' ' + mehr; }
  function zaehler(el) { var n = 0, ok = 0; return function (r) { n++; if (r) ok++; $('#uS', el).textContent = ok + ' von ' + n + ' richtig'; }; }

  // Eine Frage mit Antworten; q = { q, opts, r, y }
  function frage(root, q, fertig, knopf, weiter) {
    var wahl = null;
    (function male() {
      root.innerHTML = '<p class="wfrage">' + App.txt(q.q) + '</p><div class="lopts wopts">' + q.opts.map(function (o) { o = String(o); return '<button type="button" class="lopt' + (wahl === null ? '' : o === String(q.r) ? ' right' : o === wahl ? ' wrong' : '') + '" data-k="' + o + '"' + (wahl !== null ? ' disabled' : '') + '>' + App.txt(o) + '</button>'; }).join('') + '</div>' +
        (wahl === null ? '' : '<div aria-live="polite">' + App.explBox(wahl === String(q.r) ? '<span class="okc">\u2713 Richtig</span>' : 'Fast. Richtig ist ' + App.txt(String(q.r)), q.y, [], wahl === String(q.r) ? 'ok' : 'bad') + '</div><p><button type="button" class="btn pri" data-w>' + knopf + '</button></p>');
      App.$$('[data-k]', root).forEach(function (b) { b.onclick = function () { wahl = b.getAttribute('data-k'); fertig(wahl === String(q.r)); male(); $('[data-w]', root).focus({ preventScroll: true }); }; });
      var w = root.querySelector('[data-w]'); if (w) w.onclick = weiter;
    })();
  }

  // ---------- 1. Das eigene Blatt merken ----------
  function merken(el, lebt) {
    var root = $('#uB', el), zaehl = zaehler(el), uhr = null;
    function start() {
      var sek = App.store.get('merkzeit', 20), h = B.randomDeal()[2], rest = sek;
      root.innerHTML = '<div class="seg" role="group" aria-label="Zeit zum Merken">' + [30, 20, 10].map(function (s) { return '<button type="button" data-s="' + s + '" aria-pressed="' + (s === sek) + '"' + (s === sek ? ' class="on"' : '') + '>' + s + ' Sekunden</button>'; }).join('') + '</div><div class="zblatt" id="zH"><p class="muted">Dein Blatt liegt verdeckt.</p></div><p><button type="button" class="btn pri big" id="zA">Aufdecken</button></p>';
      App.$$('[data-s]', root).forEach(function (b) { b.onclick = function () { clearInterval(uhr); App.store.set('merkzeit', +b.getAttribute('data-s')); start(); }; });
      $('#zA', root).onclick = function () {
        $('#zH', root).innerHTML = B.fanHTML(h) + '<p class="zuhr"><i style="animation-duration:' + sek + 's"></i></p>';
        this.textContent = 'Ich hab es'; this.onclick = weg;
        uhr = setInterval(function () { if (!lebt() || !document.body.contains(root)) { clearInterval(uhr); return; } if (--rest <= 0) weg(); }, 1000);
      };
      function weg() { clearInterval(uhr); fragen(h); }
    }
    function fragen(h) {
      var l = h.map(B.popcnt), i = 0, qs = [], s = zufall([0, 1, 2, 3]), da = [], nicht = [];
      qs.push({ q: 'Wie viele ' + TRUMPF[s] + '-Karten hattest du?', r: l[s], opts: zahlen(l[s], 13), y: 'Deine Verteilung war \u2660 ' + l[0] + ', \u2665 ' + l[1] + ', \u2666 ' + l[2] + ', \u2663 ' + l[3] + '. Merk dir zuerst immer diese vier Zahlen.' });
      h.forEach(function (m, f) { for (var r = 8; r < 13; r++) (m & (1 << r) ? da : nicht).push(SU[f] + B.RANK_DE[r]); });
      if (da.length && nicht.length >= 3) { var x = zufall(da); qs.push({ q: 'Welche dieser Karten hattest du?', r: x, opts: mische([x].concat(mische(nicht).slice(0, 3))), y: 'Die hohen Karten sind die zweite Sache, die du dir merkst.' }); }
      var p = B.hcp(h); qs.push({ q: 'Wie viele Figurenpunkte waren es?', r: p, opts: zahlen(p, 37), y: 'Ass 4, K\u00f6nig 3, Dame 2, Bube 1. Z\u00e4hl sie einmal, dann steht die Zahl f\u00fcr das ganze Blatt fest.' });
      (function next() {
        if (i === qs.length) { root.innerHTML = '<div class="zblatt"><p class="wlab">Das war dein Blatt</p>' + B.fanHTML(h) + '</div><p><button type="button" class="btn pri big" data-neu>Neues Blatt</button></p>'; $('[data-neu]', root).onclick = start; return; }
        frage(root, qs[i], zaehl, i === qs.length - 1 ? 'Blatt ansehen' : 'N\u00e4chste Frage', function () { i++; next(); });
      })();
    }
    start();
  }

  // ---------- Blatt erzeugen und vorspielen ----------
  // S\u00fcd wird immer Alleinspieler. Liefert alle 13 Stiche in Reihenfolge.
  function spiel(nurFarbe) {
    for (var v = 0; v < 400; v++) {
      var d = Math.floor(Math.random() * 4), h = B.randomDeal(), a = Bidder.bidDeal(h, d, Bidder.DEFAULTS, 'None').auction, c = B.finalContract(a, d);
      if (!c || (nurFarbe && c.strain > 3)) continue;
      var dreh = (6 - c.declarer) & 3, hands = []; for (var p = 0; p < 4; p++) hands[(p + dreh) & 3] = h[p];
      c = { level: c.level, strain: c.strain, declarer: 2, dbl: c.dbl };
      var t = c.strain, g = new Play.Game(hands, c, { auction: a, dealer: (d + dreh) & 3 });
      if (t < 4 && B.popcnt(hands[0][t]) + B.popcnt(hands[2][t]) < 7) continue;
      while (!g.done()) { var z = zug(g, t); if (!g.play(z.s, z.r)) break; }
      if (g.done()) return { hands: hands, c: c, tricks: g.tricks };
    }
    return null;
  }
  // Der Alleinspieler zieht erst Trumpf, sonst spielt der Roboter
  function zug(g, t) {
    var p = g.turn();
    if (t < 4 && !g.trick.length && !(p & 1) && g.hands[p][t] && (g.hands[1][t] | g.hands[3][t])) {
      var c = B.ranksOf(g.hands[p][t]), hoch = B.ranksOf(g.hands[1][t] | g.hands[3][t])[0];
      return { s: t, r: c[0] > hoch ? c[0] : c[c.length - 1] };
    }
    return Play.heuristicMove(g, Play.SIG_DEFAULTS);
  }

  // Trumpffragen: nach jedem Stich, in dem ein Gegner Trumpf gelegt hat
  function trumpfBlatt() {
    for (var v = 0; v < 60; v++) {
      var x = spiel(true); if (!x) return null;
      var t = x.c.strain, wir = B.popcnt(x.hands[0][t]) + B.popcnt(x.hands[2][t]), ganz = 13 - wir, weg = 0, fr = {}, n = 0, letzter = 0;
      x.tricks.forEach(function (st, i) {
        var k = st.cards.filter(function (c) { return (c.p & 1) && c.s === t; }).length; if (!k) return;
        weg += k; n++; letzter = i;
        fr[i] = { q: 'Wie viele Tr\u00fcmpfe haben die Gegner jetzt noch?', r: ganz - weg, opts: zahlen(ganz - weg, ganz), y: 'Du und der Tisch hattet zusammen ' + wir + ' Tr\u00fcmpfe, also fehlten ' + ganz + '. Davon ' + (weg === 1 ? 'ist einer' : 'sind ' + weg) + ' gefallen, es ' + (ganz - weg === 1 ? 'bleibt einer' : ganz - weg ? 'bleiben ' + (ganz - weg) : 'bleibt keiner') + '.' };
      });
      if (ganz >= 3 && n >= 2 && letzter <= 8 && weg === ganz) { x.fr = fr; x.ende = letzter; x.tipp = 'Z\u00e4hl nur die ' + ganz + ' Tr\u00fcmpfe, die dir und dem Tisch fehlen. Nicht alle 13.'; return x; }
    }
    return null;
  }

  // Ausz\u00e4hlen: Bedient ein Gegner nicht, steht die Farbe f\u00fcr beide fest
  function handBlatt() {
    for (var v = 0; v < 400; v++) {
      var x = spiel(false); if (!x) return null;
      var weiss = {}, fr = {}, n = 0, ende = -1;
      for (var i = 0; i < 11 && ende < 0; i++) {
        var st = x.tricks[i], f = st.cards[0].s;
        if (weiss[f] !== undefined) continue;
        var wer = st.cards.filter(function (c) { return (c.p & 1) && c.s !== f; })[0]; if (!wer) continue;
        var l = [0, 1, 2, 3].map(function (p) { return B.popcnt(x.hands[p][f]); }), wir = l[0] + l[2];
        weiss[f] = l[3]; n++;
        fr[i] = { f: f, q: NAMES[wer.p] + ' bedient ' + SU[f] + ' nicht mehr. Wie viele ' + SU[f] + ' hatte West am Anfang?', r: l[3], opts: zahlen(l[3], 13 - wir),
          y: wer.p === 3 ? 'West hat bis dahin ' + karten(l[3], SU[f] + '-Karte', SU[f] + '-Karten') + ' gelegt, mehr waren es nicht.' : 'Du und der Tisch hattet ' + wir + ' ' + SU[f] + ', Ost hat ' + l[1] + ' gelegt. 13 \u2212 ' + wir + ' \u2212 ' + l[1] + ' = ' + l[3] + '.' };
        if (n === 3) {
          var u = [0, 1, 2, 3].filter(function (s) { return weiss[s] === undefined; })[0], r = B.popcnt(x.hands[3][u]), sum = 13 - r;
          fr[i].dann = { f: u, q: 'Jetzt kennst du drei Farben. Wie viele ' + SU[u] + ' hatte West am Anfang?', r: r, opts: zahlen(r, 13), y: 'West hatte 13 Karten. In den drei anderen Farben waren es ' + sum + ', bleiben ' + r + ' ' + SU[u] + '. Du kennst das ganze Blatt von West, ohne es zu sehen.' };
          ende = i;
        }
      }
      if (ende >= 3) { x.fr = fr; x.ende = ende; x.west = true; x.tipp = 'Achte darauf, wann ein Gegner nicht mehr bedient. Dann steht die Farbe f\u00fcr beide Gegner fest.'; return x; }
    }
    return null;
  }

  // ---------- 2. und 3. Stich f\u00fcr Stich ansehen und gefragt werden ----------
  function ansehen(el, lebt, neuesBlatt) {
    var root = $('#uB', el), zaehl = zaehler(el), uhr = null;
    (function start() {
      var x = neuesBlatt(); if (!x) { root.innerHTML = '<p class="err">Gerade lie\u00df sich kein passendes Blatt finden.</p><p><button type="button" class="btn" data-neu>Noch einmal</button></p>'; $('[data-neu]', root).onclick = start; return; }
      var H = B.cloneHands(x.hands), i = -1, liegt = [], laeuft = false, notiz = ['?', '?', '?', '?'];
      var kon = x.c.level + (x.c.strain < 4 ? SU[x.c.strain] : 'SA'), still = G.matchMedia && G.matchMedia('(prefers-reduced-motion:reduce)').matches;
      root.innerHTML = '<p class="zkopf">Du spielst <b>' + App.txt(kon) + '</b>. <span class="muted">' + App.txt(x.tipp) + '</span></p><div class="mini ztisch" id="zT"></div><div id="zN"></div><div id="zF"></div>';
      function sitz(p) {
        var n = H[p].reduce(function (a, m) { return a + B.popcnt(m); }, 0);
        return '<div class="st ' + 'nesw'[p] + '" style="grid-area:' + 'nesw'[p] + '"><span>' + NAMES[p] + '</span><div class="cards">' + (p & 1 ? (n ? '<span class="pc back"></span>' : '') : n ? B.fanHTML(H[p]) : '') + '</div></div>';
      }
      function male() {
        $('#zT', root).innerHTML = sitz(0) + sitz(3) + sitz(1) + sitz(2) + '<div class="c">' + liegt.map(function (c) { return '<span class="k' + 'NESW'[c.p] + '">' + B.pc(c.s, c.r) + '</span>'; }).join('') + '</div>';
        if (x.west) $('#zN', root).innerHTML = '<p class="znotiz"><span>West am Anfang</span>' + notiz.map(function (n, s) { return '<b>' + App.txt(SU[s]) + ' ' + n + '</b>'; }).join('') + '</p>';
      }
      function knopf() {
        $('#zF', root).innerHTML = '<p class="row"><button type="button" class="btn pri big" data-st>' + (i < 0 ? 'Erster Stich' : 'N\u00e4chster Stich') + '</button><span class="muted">' + (i < 0 ? '' : 'Stich ' + (i + 1) + ' ist gespielt') + '</span></p>';
        $('[data-st]', root).onclick = stich;
      }
      function stich() {
        if (laeuft) return; laeuft = true; i++; liegt = []; var n = 0, t = x.tricks[i].cards;
        var b = $('[data-st]', root); if (b) b.disabled = true;
        (function lege() {
          if (!lebt() || !document.body.contains(root)) { clearTimeout(uhr); return; }
          var c = t[n++]; H[c.p][c.s] &= ~(1 << c.r); liegt.push(c); male();
          if (n < 4) uhr = setTimeout(lege, still ? 0 : 520); else { laeuft = false; nachStich(); }
        })();
      }
      function nachStich() { var f = x.fr[i]; if (f) stelle(f); else knopf(); }
      function stelle(f) {
        var schluss = !f.dann && i === x.ende;
        frage($('#zF', root), f, function (r) { zaehl(r); if (f.f !== undefined) { notiz[f.f] = f.r; male(); } }, f.dann ? 'Und die letzte Farbe?' : schluss ? 'Neues Blatt' : 'N\u00e4chster Stich', function () { if (f.dann) stelle(f.dann); else if (schluss) start(); else stich(); });
      }
      male(); knopf();
    })();
  }

  var ARTEN = { merken: ['Das Blatt merken', merken], trumpf: ['Tr\u00fcmpfe z\u00e4hlen', function (el, l) { ansehen(el, l, trumpfBlatt); }], hand: ['Die Hand ausz\u00e4hlen', function (el, l) { ansehen(el, l, handBlatt); }] };
  App.zaehlen = function (el, id, lebt) {
    var x = ARTEN[id];
    if (!x) {
      el.innerHTML = '<p class="crumb"><a href="#ueben">\u00dcben</a></p><h1>Merken und Mitz\u00e4hlen</h1><p class="lead">Drei \u00dcbungen, von leicht bis schwer. Zwei Minuten am Tag reichen.</p><div class="tiles">' +
        [['merken', '13', 'Das Blatt merken', 'Ein paar Sekunden ansehen, dann aus dem Kopf antworten.'], ['trumpf', '\u2660', 'Tr\u00fcmpfe z\u00e4hlen', 'Ein Blatt wird gespielt. Wie viele Tr\u00fcmpfe sind noch drau\u00dfen?'], ['hand', '4-3-3-3', 'Die Hand ausz\u00e4hlen', 'Finde heraus, was West am Anfang hatte.']].map(function (t) { return '<a class="tile" href="#ueben/zaehlen/' + t[0] + '"><div class="big">' + App.txt(t[1]) + '</div><h3>' + t[2] + '</h3><p>' + t[3] + '</p></a>'; }).join('') + '</div>';
      return;
    }
    el.innerHTML = '<p class="crumb"><a href="#ueben">\u00dcben</a> / <a href="#ueben/zaehlen">Merken und Mitz\u00e4hlen</a></p><h1>' + x[0] + '</h1><div id="uB" class="lesson" style="margin-left:0"></div><p class="small muted" id="uS" style="margin-top:18px"></p>';
    x[1](el, lebt);
  };
  // F\u00fcr die Pr\u00fcfung
  App.zaehlPruefen = { trumpf: trumpfBlatt, hand: handBlatt };
})(window);
