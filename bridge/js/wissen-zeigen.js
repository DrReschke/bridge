/* Bausteine f\u00fcr die Wissensdatenbank: Kartenbilder, Stiche zum Durchklicken, Fragen und kleine Rechner.
   Die Inhalte stehen in wissen-bsp1.js bis wissen-bsp3.js. */
(function (G) {
  'use strict';
  var App = G.App, B = G.B, D = G.WissenBsp, esc = App.esc, SU = '\u2660\u2665\u2666\u2663', Z = G.WissenZeig = {};
  var RD = { A: 12, K: 11, D: 10, B: 9, T: 8, '10': 8 };
  function rang(t) { return t in RD ? RD[t] : parseInt(t, 10) - 2; }
  function mische(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function zufall(a) { return a[Math.floor(Math.random() * a.length)]; }
  function anz(n, eins, viele) { return n + ' ' + (n === 1 ? eins : viele); }
  function an(root, sel, fn) { App.$$(sel, root).forEach(function (b) { b.onclick = function () { fn(b); }; }); }

  // ---------- Beispiel eines Eintrags; kurze Verweise benutzen das Beispiel ihres Haupteintrags ----------
  var GLEICH = { 'RZ-ER-08': 'RZ-2KR-01', 'RZ-ER-09': 'RZ-2KA-01', 'RZ-ER-10': 'RZ-WT-01', 'RZ-WB-06': 'KV-LEBENSOHL' };
  Z.fuer = function (e) {
    var n = 0;
    while (e && n++ < 5) {
      if (D[e.id]) return D[e.id];
      var z = GLEICH[e.id] || (/^(KV|GL)-/.test(e.id) && e.siehe && e.siehe[0]); e = z ? App.kbMap[z] : null;
    }
    return null;
  };

  // ---------- Bilder ----------
  Z.bild = function (v) { return App.lessonSteps(v.replace(/_/g, '\u00a0'))[0].html; };

  // ---------- Stiche zum Durchklicken ----------
  Z.film = function (root, f) {
    var tr = f.tr ? SU.indexOf(f.tr) : -1, i = 0, timer = null, liegt = [], start = f.h.split('|').map(B.parseHandSpec);
    var stiche = f.z.map(function (z) {
      var p = z.split('|'), t = p[0].trim().split(/\s+/), l = 'NOSW'.indexOf(t[0].slice(-1));
      var c = t.slice(1).map(function (x, k) { return { p: (l + k) & 3, s: SU.indexOf(x[0]), r: rang(x.slice(1)) }; }), b = c[0];
      c.forEach(function (x) { if (x.s === b.s ? x.r > b.r : x.s === tr) b = x; });
      return { c: c, w: b.p, t: p.slice(1).join('|').trim() };
    });
    var N = f.offen ? ['Nord', 'Ost', 'S\u00fcd', 'West'] : f.du === 'O' ? ['Tisch', 'Du', 'Alleinspieler', 'Partner'] : f.du === 'W' ? ['Tisch', 'Partner', 'Alleinspieler', 'Du'] : ['Tisch', 'Ost', 'Du', 'West'];
    var ich = f.du ? 1 : 0;
    function haende() {
      var H = B.cloneHands(start);
      for (var k = 0; k < i; k++) stiche[k].c.forEach(function (c) { H[c.p][c.s] &= ~(1 << c.r); });
      liegt.forEach(function (c) { H[c.p][c.s] &= ~(1 << c.r); }); return H;
    }
    function male(neu) {
      var H = haende(), fertig = i === stiche.length, laeuft = timer !== null, letzter = i ? stiche[i - 1] : null;
      var mitte = laeuft ? liegt : letzter ? letzter.c : [], win = [0, 0];
      for (var k = 0; k < i; k++) win[stiche[k].w & 1]++;
      function platz(p) {
        var h = ''; H[p].forEach(function (m, s) { B.ranksOf(m).forEach(function (r) { h += B.pc(s, r); }); });
        return '<div class="st ' + 'nesw'[p] + '" style="grid-area:' + 'nesw'[p] + '"><span' + (N[p] === 'Du' ? ' class="ich"' : '') + '>' + N[p] + '</span><div class="cards">' + (h || '<small>keine Karten mehr</small>') + '</div></div>';
      }
      root.innerHTML = '<div class="wfilm"><div class="wfk"><span>' + (f.tr ? 'Trumpf: ' + App.txt(f.tr) : 'Ohne Trumpf') + '</span>' + (f.offen ? '' : '<span>Stiche: ihr <b>' + win[ich] + '</b>, Gegner <b>' + win[1 - ich] + '</b></span>') + '</div>' +
        '<div class="mini">' + platz(0) + platz(3) + platz(1) + platz(2) + '<div class="c">' + mitte.map(function (c, n) { return '<span class="k' + 'NESW'[c.p] + (laeuft && n === mitte.length - 1 && neu ? ' neu' : '') + (!laeuft ? c.p === letzter.w ? ' win' : ' lose' : '') + '">' + B.pc(c.s, c.r) + '</span>'; }).join('') + '</div></div>' +
        '<p class="wft" aria-live="polite">' + (laeuft ? '&nbsp;' : i ? '<b>Stich ' + i + '.</b> ' + App.txt(stiche[i - 1].t) : App.txt(f.e || '')) + '</p>' +
        '<div class="wfb"><button type="button" class="btn sm" data-z' + (i && !laeuft ? '' : ' disabled') + '>Zur\u00fcck</button><span class="wdots" aria-hidden="true">' + stiche.map(function (x, n) { return '<i' + (n < i ? ' class="on"' : '') + '></i>'; }).join('') + '</span><button type="button" class="btn sm pri" data-w' + (laeuft ? ' disabled' : '') + '>' + (fertig ? 'Noch einmal' : i ? 'N\u00e4chster Stich' : 'Zeig mir den ' + (stiche.length > 1 ? 'ersten ' : '') + 'Stich') + '</button></div></div>';
      root.querySelector('[data-z]').onclick = function () { i--; male(); fokus(); };
      root.querySelector('[data-w]').onclick = function () { if (fertig) { i = 0; male(); fokus(); } else spiele(); };
    }
    function fokus() { var b = root.querySelector('[data-w]'); if (b) b.focus({ preventScroll: true }); }
    function spiele() {
      var s = stiche[i], n = 0, ruhig = G.matchMedia && G.matchMedia('(prefers-reduced-motion:reduce)').matches; liegt = [];
      function naechste() {
        if (!document.body.contains(root)) return;
        if (n === 4) { timer = null; liegt = []; i++; male(); fokus(); return; }
        liegt.push(s.c[n++]); timer = setTimeout(naechste, ruhig ? 0 : n === 4 ? 650 : 430); male(true);
      }
      naechste();
    }
    male();
  };

  // ---------- Fragen ----------
  function kasten(ok, richtig, warum) { return '<div aria-live="polite">' + App.explBox(ok ? '<span class="okc">\u2713 Richtig</span>' : 'Fast. Richtig ist ' + App.txt(richtig), warum, [], ok ? 'ok' : 'bad') + '</div>'; }
  // A = { q, opts oder tap, r, y, h, t, a, v }
  function stelle(root, A, danach) {
    var wahl = null;
    function male() {
      var h = '';
      if (A.a) h += Z.bild('@gebote ' + A.a);
      if (A.v) h += Z.bild(A.v);
      if (A.t) h += '<p class="wlab">Der Tisch</p>' + B.fanHTML(B.parseHandSpec(A.t));
      if (A.h) h += '<p class="wlab">Dein Blatt</p>' + B.fanHTML(B.parseHandSpec(A.h), wahl !== null && A.zeig ? { f: A.zeig.indexOf('f') >= 0, l: A.zeig.indexOf('l') >= 0 } : {});
      h += '<p class="wfrage">' + App.txt(A.q) + '</p>';
      if (A.tap) {
        var c = A.tap.split(' '), s = SU.indexOf(c[0]);
        h += '<div class="wtap">' + c.slice(1).map(function (k) { return '<button type="button" data-k="' + k + '"' + (wahl !== null ? ' disabled' : '') + ' class="' + (wahl === null ? '' : k === A.r ? 'right' : k === wahl ? 'wrong' : 'rest') + '" aria-label="' + c[0] + k + '">' + B.pc(s, rang(k)) + '</button>'; }).join('') + '</div>';
      } else h += '<div class="lopts wopts">' + A.opts.map(function (o) { return '<button type="button" class="lopt' + (wahl === null ? '' : o === A.r ? ' right' : o === wahl ? ' wrong' : '') + '" data-k="' + esc(o) + '"' + (wahl !== null ? ' disabled' : '') + '>' + App.txt(o) + '</button>'; }).join('') + '</div>';
      root.innerHTML = h + (wahl !== null ? kasten(wahl === A.r, A.tap ? A.tap[0] + A.r : A.r, A.y) : '') + (wahl !== null && danach ? '<p><button type="button" class="btn pri" data-neu>' + danach.t + '</button></p>' : '');
      an(root, '[data-k]', function (b) { wahl = b.getAttribute('data-k'); male(); var n = root.querySelector('[data-neu]'); if (n) n.focus({ preventScroll: true }); });
      an(root, '[data-neu]', function () { danach.f(); });
    }
    male();
  }
  Z.frage = function (root, q, danach) {
    var x = q[4] || {}, o = [q[1]].concat(q[2]);
    // Ja/Nein und Zahlen in fester Reihenfolge, sonst gemischt
    o = o.every(function (t) { return /^\d+( %)?$/.test(t); }) ? o.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); }) : o.length === 2 && /^(Ja|Nein)$/.test(o[1]) ? (/^Ja/.test(o[0]) ? o : o.reverse()) : mische(o);
    stelle(root, { q: q[0], r: q[1], y: q[3], opts: o, tap: x.tap, h: x.h, t: x.t, a: x.a, v: x.v }, danach);
  };

  // ---------- \u00dcbungen ohne Ende ----------
  function hand() { return B.randomDeal()[2]; }
  function spec(h) { return h.map(function (m) { return B.ranksOf(m).map(function (r) { return r === 8 ? 'T' : B.RANK_DE[r]; }).join(''); }).join('.'); }
  function rund(n, min) { var a = Math.max(min || 0, n - Math.floor(Math.random() * 4)); return [0, 1, 2, 3].map(function (k) { return String(a + k); }); }
  function farbe(n, ok) { // n Karten einer Farbe
    for (var k = 0; k < 400; k++) { var r = mische([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, n).sort(function (a, b) { return b - a; }); if (ok(r)) return r; }
    return [7, 5, 3, 1, 0].slice(0, n);
  }
  function tap(r) { return zufall(SU.split('')) + ' ' + r.map(function (x) { return B.RANK_DE[x]; }).join(' '); }
  function folge(r) { return r.some(function (x, i) { return i && x >= 8 && r[i - 1] === x + 1; }); }
  var ORD = ['erste', 'zweite', 'dritte', 'vierte', 'f\u00fcnfte', 'sechste'];
  var ENDLOS = {
    punkte: ['Z\u00e4hl deine Punkte', function () { var h = hand(), n = B.hcp(h); return { h: spec(h), zeig: 'f', q: 'Wie viele Figurenpunkte hast du?', opts: rund(n), r: String(n), y: 'Ass 4, K\u00f6nig 3, Dame 2, Bube 1. \u00dcber den Karten siehst du, was jede z\u00e4hlt.' }; }],
    fl: ['Figuren und L\u00e4nge z\u00e4hlen', function () { var h; do h = hand(); while (!B.lp(h)); return { h: spec(h), q: 'Wie viele FL-Punkte hast du?', opts: rund(B.fl(h)), r: String(B.fl(h)), y: B.hcp(h) + ' Figurenpunkte und ' + anz(B.lp(h), 'L\u00e4ngenpunkt', 'L\u00e4ngenpunkte') + '. L\u00e4nge z\u00e4hlt ab der f\u00fcnften Karte, wenn in der Farbe mindestens 3 Figurenpunkte sind.' }; }],
    ltc: ['Verlierer z\u00e4hlen', function () { var h = hand(), n = B.losers(h); return { h: spec(h), q: 'Wie viele Verlierer hat dein Blatt?', opts: rund(n), r: String(n), y: h.map(function (m, s) { var e = [0, 0, 0, 0]; e[s] = m; return SU[s] + ' ' + B.losers(e); }).join(', ') + '. Gez\u00e4hlt werden nur die ersten drei Karten jeder Farbe.' }; }],
    aus: ['Ausgeglichen oder nicht?', function () { var j = Math.random() < 0.5, h; do h = hand(); while (B.isBalanced(h) !== j); return { h: spec(h), q: 'Ist dieses Blatt ausgeglichen?', opts: ['Ja', 'Nein'], r: j ? 'Ja' : 'Nein', y: 'Die Verteilung ist ' + B.shape(h).join('-') + '. Ausgeglichen sind nur 4-3-3-3, 4-4-3-2 und 5-3-3-2.' }; }],
    eroeffnung: ['Was er\u00f6ffnest du?', function () {
      var h, r, b, n = 0; do { h = hand(); r = G.Bidder.suggest([], 2, h, App.settings.bid, 'None'); b = B.bidText(r.bid); n++; } while (n < 40 && b === 'Passe' && (B.hcp(h) < 9 || Math.random() < 0.6));
      return { h: spec(h), q: 'Du bist als Erster dran. Was er\u00f6ffnest du?', r: b, opts: mische([b].concat(mische(['Passe', '1\u2663', '1\u2666', '1\u2665', '1\u2660', '1SA'].filter(function (x) { return x !== b; })).slice(0, 3))), y: r.expl };
    }],
    vierte: ['Finde die vierte Karte', function () { var n = zufall([4, 5, 5, 6]), r = farbe(n, function (x) { return !folge(x) && x[0] >= 9; }); return { tap: tap(r), q: 'Gegen Sans Atout: Welche Karte spielst du aus?', r: B.RANK_DE[r[3]], y: 'Von oben gez\u00e4hlt ist das die vierte.' }; }],
    dritte: ['Dritte oder F\u00fcnfte?', function () { var n = zufall([2, 3, 4, 5, 6]), k = [0, 0, 0, 2, 2, 4, 4][n], r = farbe(n, function (x) { return !folge(x) && x[0] !== 12 && x[0] < 11 && (n > 2 || x[0] < 9); }); return { tap: tap(r), q: 'Gegen einen Farbkontrakt: Welche Karte spielst du aus?', r: B.RANK_DE[r[k]], y: n === 2 ? 'Von zwei Karten nimmst du die h\u00f6here.' : 'Du hast ' + n + ' Karten, also die ' + ORD[k] + ' von oben.' }; }],
    laenge: ['Zeig deine L\u00e4nge', function () { var n = zufall([2, 3, 4, 5]), k = [0, 0, 0, 2, 1, 4][n], r = farbe(n, function (x) { return x[0] < 8; }); return { tap: tap(r), q: 'Der Alleinspieler spielt diese Farbe. Welche Karte gibst du zuerst?', r: B.RANK_DE[r[k]], y: n % 2 ? n + ' Karten sind ungerade: erst niedrig, dann h\u00f6her.' : n + ' Karten sind gerade: erst h\u00f6her, dann niedrig.' + (n === 4 ? ' Von vier Karten nimmst du die zweite.' : '') }; }]
  };
  function endlos(root, art) { (function neu() { stelle(root, ENDLOS[art][1](), { t: 'Noch eins', f: neu }); })(); }

  // ---------- Rechner ----------
  function regler(id, name, min, max, wert, einheit) { return '<label class="wreg"><span>' + name + '<output>' + wert + (einheit || '') + '</output></span><input type="range" data-r="' + id + '" min="' + min + '" max="' + max + '" value="' + wert + '"></label>'; }
  function reihe(id, name, opts, cur) { return '<div class="wreg"><span>' + name + '</span><div class="seg" role="group" aria-label="' + name + '">' + opts.map(function (o) { return '<button type="button" data-s="' + id + '" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '"' + (o[0] === cur ? ' class="on"' : '') + '>' + App.txt(o[1]) + '</button>'; }).join('') + '</div></div>'; }
  // Bedienelemente bleiben beim Ziehen stehen, nur das Ergebnis wird neu gemalt
  function rechner(root, S, felder, ergebnis) {
    function aus() { root.querySelector('.werg').innerHTML = ergebnis(S); }
    function alles() {
      root.innerHTML = '<div class="wrech"><div>' + felder(S) + '</div><div class="werg" aria-live="polite"></div></div>'; aus();
      App.$$('[data-r]', root).forEach(function (x) { x.oninput = function () { S[x.getAttribute('data-r')] = +x.value; x.parentNode.querySelector('output').textContent = x.value; aus(); }; });
      an(root, '[data-s]', function (b) { var k = b.getAttribute('data-s'), v = b.getAttribute('data-v'); S[k] = v === '' || isNaN(v) ? v : +v; alles(); var n = root.querySelector('[data-s="' + k + '"].on'); if (n) n.focus({ preventScroll: true }); });
    }
    alles();
  }
  var IMP = [0, 20, 50, 90, 130, 170, 220, 270, 320, 370, 430, 500, 600, 750, 900, 1100, 1300, 1500, 1750, 2000, 2250, 2500, 3000, 3500, 4000];
  var VERT = { 2: [['1-1', 52], ['2-0', 48]], 3: [['2-1', 78], ['3-0', 22]], 4: [['3-1', 50], ['2-2', 41], ['4-0', 10]], 5: [['3-2', 68], ['4-1', 28], ['5-0', 4]], 6: [['4-2', 48], ['3-3', 36], ['5-1', 15], ['6-0', 1]], 7: [['4-3', 62], ['5-2', 31], ['6-1', 7], ['7-0', 0.5]] };
  var RECHNER = {
    score: ['Rechne deinen Kontrakt aus', function (root) {
      rechner(root, { l: 4, s: 1, x: '', g: 0, t: 10 }, function (S) {
        return reihe('l', 'Stufe', [1, 2, 3, 4, 5, 6, 7].map(function (n) { return [n, n]; }), S.l) + reihe('s', 'Farbe', [[3, '\u2663'], [2, '\u2666'], [1, '\u2665'], [0, '\u2660'], [4, 'SA']], S.s) + reihe('g', 'In Gefahr?', [[0, 'Nein'], [1, 'Ja']], S.g) + reihe('x', 'Kontriert?', [['', 'Nein'], ['X', 'X'], ['XX', 'XX']], S.x) + regler('t', 'Gemachte Stiche', 0, 13, S.t);
      }, function (S) {
        var c = { level: S.l, strain: S.s, dbl: S.x }, p = B.score(c, S.t, !!S.g), d = S.t - S.l - 6, st = (S.l * (S.s === 2 || S.s === 3 ? 20 : 30) + (S.s === 4 ? 10 : 0)) * (S.x === 'XX' ? 4 : S.x ? 2 : 1);
        return '<b class="wzahl">' + Math.abs(p) + '</b><p><b>Punkte f\u00fcr ' + (p > 0 ? 'euch' : 'die Gegner') + '</b></p><p>' + App.txt(S.l + B.STRAIN[S.s] + (S.x ? ' ' + S.x : '')) + ' verspricht ' + (S.l + 6) + ' Stiche. ' + (d > 0 ? 'Du machst ' + anz(d, '\u00dcberstich', '\u00dcberstiche') + '.' : d ? 'Du f\u00e4llst ' + (d === -1 ? 'einmal' : -d + '-mal') + '.' : 'Genau erf\u00fcllt.') + '</p>' + (d >= 0 ? '<p class="muted">' + st + ' Stichpunkte: ' + (S.l === 7 ? 'ein Gro\u00dfschlemm.' : S.l === 6 ? 'ein Kleinschlemm.' : st >= 100 ? 'ein Vollspiel.' : 'ein Teilkontrakt.') + '</p>' : '');
      });
    }],
    prozent: ['Rechne deine Prozente aus', function (root) {
      rechner(root, { b: 4, g: 1, h: 2 }, function (S) {
        return regler('b', 'Tische mit schlechterem Ergebnis als du', 0, 12, S.b) + regler('g', 'Tische mit gleichem Ergebnis', 0, 12, S.g) + regler('h', 'Tische mit besserem Ergebnis', 0, 12, S.h);
      }, function (S) {
        var n = S.b + S.g + S.h, mp = 2 * S.b + S.g, top = 2 * n, p = n ? Math.round(mp / top * 100) : 50;
        if (!n) return '<p>Ohne andere Tische gibt es nichts zu vergleichen.</p>';
        return '<b class="wzahl">' + p + ' %</b><p><b>' + mp + ' von ' + top + ' Matchpunkten</b></p><p>2 Punkte f\u00fcr jeden Tisch, den du schl\u00e4gst, 1 f\u00fcr jeden mit gleichem Ergebnis.</p><p class="muted">' + (p === 100 ? 'Ein Top.' : p === 0 ? 'Eine Null. Abhaken, das n\u00e4chste Board z\u00e4hlt genauso viel.' : p >= 60 ? 'Ein gutes Board.' : p >= 40 ? 'Etwa Durchschnitt.' : 'Unter dem Durchschnitt.') + '</p>';
      });
    }],
    imp: ['Unterschied in IMP umrechnen', function (root) {
      root.innerHTML = '<div class="wrech"><div><label class="wreg"><span>Unterschied zwischen beiden Tischen<output>450</output></span><input type="range" min="0" max="2000" step="10" value="450"></label></div><div class="werg" aria-live="polite"></div></div>';
      var x = root.querySelector('input'); function m() { var v = +x.value, n = 0; IMP.forEach(function (g, i) { if (v >= g) n = i; }); root.querySelector('output').textContent = v; root.querySelector('.werg').innerHTML = '<b class="wzahl">' + n + ' IMP</b><p>' + (n < 24 ? 'Ab ' + IMP[n + 1] + ' Punkten Unterschied sind es ' + (n + 1) + '.' : '') + '</p>'; } x.oninput = m; m();
    }],
    verteilung: ['Wie liegen die fehlenden Karten?', function (root) {
      rechner(root, { n: 5 }, function (S) { return reihe('n', 'So viele Karten fehlen euch', [2, 3, 4, 5, 6, 7].map(function (n) { return [n, n]; }), S.n); }, function (S) {
        return VERT[S.n].map(function (v, i) { return '<div class="wbalk' + (i ? '' : ' top') + '"><span>' + v[0] + '</span><i><em style="width:' + v[1] + '%"></em></i><b>' + String(v[1]).replace('.', ',') + ' %</b></div>'; }).join('');
      });
    }],
    elfer: ['Die Elferregel ausprobieren', function (root) {
      rechner(root, { k: 7, t: 2, d: 1 }, function (S) { return regler('k', 'Partner spielt aus', 2, 9, S.k) + regler('t', 'H\u00f6here Karten am Tisch', 0, 5, S.t) + regler('d', 'H\u00f6here Karten bei dir', 0, 5, S.d); }, function (S) {
        var n = 11 - S.k, g = n - S.t - S.d;
        return '<b class="wzahl">' + (g < 0 ? '\u2013' : g) + '</b><p>11 \u2212 ' + S.k + ' = ' + n + '. So viele h\u00f6here Karten haben die drei anderen H\u00e4nde zusammen.</p><p>' + (g < 0 ? 'So viele kann es nicht geben. Dann war die Karte nicht die vierte von oben.' : g ? 'Davon ' + (g === 1 ? 'hat' : 'haben') + ' ' + S.t + ' der Tisch und ' + S.d + ' du. F\u00fcr den Alleinspieler ' + (g === 1 ? 'bleibt eine.' : 'bleiben ' + g + '.') : 'Der Alleinspieler hat keine h\u00f6here Karte!') + '</p>';
      });
    }],
    board: ['Schau auf ein Board', function (root) {
      rechner(root, { n: 1 }, function (S) { return regler('n', 'Board Nummer', 1, 16, S.n); }, function (S) {
        var v = B.vulOf(S.n), t = B.dealerOf(S.n);
        return '<div class="wboard">' + [0, 3, 1, 2].map(function (p) { return '<span style="grid-area:' + 'nesw'[p] + '" class="' + (B.isVul(v, p) ? 'rot' : 'ruhig') + '">' + B.SEAT_NAMES[p] + (t === p ? '<small>Teiler</small>' : '') + '</span>'; }).join('') + '<b style="grid-area:c">' + S.n + '</b></div><p>' + B.SEAT_NAMES[t] + ' reizt zuerst. In Gefahr: ' + B.VUL_DE[v] + '.</p>';
      });
    }],
    gebote: ['Tippe ein Gebot an', function (root) {
      var st = [3, 2, 1, 0, 4], sel = 7;
      function t(k) { return (Math.floor(k / 5) + 1) + B.STRAIN[st[k % 5]]; }
      function m() {
        var h = ''; for (var k = 0; k < 35; k++) h += '<button type="button" data-g="' + k + '" class="' + (k === sel ? 'on' : k < sel ? 'zu' : '') + '" aria-pressed="' + (k === sel) + '">' + App.txt(t(k)) + '</button>';
        root.innerHTML = '<div class="wrech"><div class="wleiter">' + h + '</div><div class="werg" aria-live="polite"><b class="wzahl">' + (Math.floor(sel / 5) + 7) + ' Stiche</b><p>' + App.txt(t(sel)) + ' verspricht ' + (Math.floor(sel / 5) + 1) + ' + 6 Stiche.</p><p>' + (sel < 34 ? 'Danach geht nur noch ' + App.txt(t(sel + 1)) + (sel < 33 ? ' oder h\u00f6her' : '') + '.' : 'H\u00f6her geht es nicht.') + '</p></div></div>';
        an(root, '[data-g]', function (b) { sel = +b.getAttribute('data-g'); m(); root.querySelector('[data-g].on').focus({ preventScroll: true }); });
      }
      m();
    }]
  };
  Z.labTitel = function (n) { return (ENDLOS[n] || RECHNER[n])[0]; };
  Z.lab = function (root, n) { if (ENDLOS[n]) endlos(root, n); else RECHNER[n][1](root); };
})(window);
