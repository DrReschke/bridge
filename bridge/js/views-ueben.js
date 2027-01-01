/* \u00dcben: freies Blatt, Reizen nach Themen, Spielen nach Themen, Ausspiel, Markieren, Karten\u00fcbungen, gemischte Fragen.
   Jedes Blatt l\u00e4sst sich mit einem Knopf an die Analyse \u00fcbergeben. */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, Bidder = G.Bidder, L = G.Learn, $ = App.$, esc = App.esc, SUED = 2;
  var REIZEN = [['Er\u00f6ffnen und antworten', ['eroeff', 'antwort', 'reb', 'sa', 'saEr']], ['Stark und schwach', ['benj', 'benjA', 'weak', 'sperr', 'kc']], ['Wenn der Gegner mitreizt', ['gegen', 'infoX', 'negX']]];
  var RT = { eroeff: 'Er\u00f6ffnen', antwort: 'Antworten auf 1 in Farbe', reb: 'Das zweite Gebot des Er\u00f6ffners', sa: 'Antworten auf 1SA', saEr: 'Nach meiner 1SA-Er\u00f6ffnung', benj: 'Stark er\u00f6ffnen: 2\u2663 und 2\u2666', benjA: 'Antworten auf 2\u2663 und 2\u2666', weak: 'Antworten auf Weak Two', sperr: 'Sperren oder passen?', kc: 'Schlemm und Key Card', gegen: 'Gegenreizung', infoX: 'Partner hat kontriert', negX: 'Negativkontra' };
  var SPIELEN = [['Als Alleinspieler', [['mini', 'Mini-Bridge'], ['sa', 'Sans Atout'], ['trumpf', 'Farbspiel'], ['kurz', 'Schnappen am Tisch'], ['schnitt', 'Schnitt'], ['expass', 'Expass'], ['ducken', 'Ducken']]], ['Im Gegenspiel', [['gegSA', 'Gegen Sans Atout'], ['gegFarbe', 'Gegen Farbkontrakte']]]];
  var KARTEN = ['hoch', 'kurz', 'laenge', 'ducken', 'trumpf', 'schnapp', 'abwurf', 'schnitt', 'doppel', 'einwurf'];
  function chips(rows, base, cur) { return rows.map(function (r) { return '<h2 class="sech">' + r[0] + '</h2><div class="chips">' + r[1].map(function (x) { return '<a class="chip' + (x[0] === cur ? ' on' : '') + '" href="#ueben/' + base + '/' + x[0] + '">' + App.txt(x[1]) + '</a>'; }).join('') + '</div>'; }).join(''); }
  function kopf(t, zurueck) { return '<p class="crumb"><a href="#ueben">\u00dcben</a>' + (zurueck ? ' / <a href="#ueben/' + zurueck[0] + '">' + zurueck[1] + '</a>' : '') + '</p><h1>' + App.txt(t) + '</h1>'; }

  App.views.ueben = function (el, args) {
    var alive = true, isAlive = function () { return alive; }; App.leave = function () { alive = false; App.DD.cancelPlay(); };
    var a = args[0], id = args[1];
    if (a === 'frei') return frei(el, isAlive);
    if (a === 'reizen') {
      if (!RT[id]) { el.innerHTML = kopf('Reizen') + '<p class="lead">Such dir ein Thema aus. Jede Aufgabe ist ein neues Blatt.</p>' + chips(REIZEN.map(function (r) { return [r[0], r[1].map(function (k) { return [k, RT[k]]; })]; }), 'reizen'); return; }
      return aufgaben(el, kopf(RT[id], ['reizen', 'Reizen']), function (box, done, next) { App.lern.bid(box, id, done, next); });
    }
    if (a === 'spielen') {
      var th = App.lern.THEMES[id];
      if (!th) { el.innerHTML = kopf('Spielen') + '<p class="lead">Du bekommst ein Blatt, in dem genau diese Technik gebraucht wird.</p>' + chips(SPIELEN, 'spielen'); return; }
      el.innerHTML = kopf(name(id), ['spielen', 'Spielen']) + '<div id="uB" class="lesson" style="margin-left:0"></div>';
      return App.lern.deal($('#uB', el), id, { t: name(id), zurueck: 'ueben/spielen/' + id });
    }
    if (a === 'ausspiel') { el.innerHTML = kopf('Ausspielen') + '<div id="uB"></div>'; return App.leadQuiz($('#uB', el), isAlive); }
    if (a === 'markieren') { el.innerHTML = kopf('Markieren') + '<div id="uB" class="lesson" style="margin-left:0"></div>'; return App.signalQuiz($('#uB', el)); }
    if (a === 'karten') {
      if (!App.KARTEN[id]) { el.innerHTML = kopf('Karten\u00fcbungen') + '<p class="lead">Wenige Karten, ein klares Ziel. Eine Aufgabe dauert eine Minute.</p>' + '<div class="llist" style="padding:0">' + KARTEN.map(function (k) { var ok = App.store.get('karten', {})[k]; return '<a class="lrow' + (ok ? ' done' : '') + '" href="#ueben/karten/' + k + '"><span class="ldot">' + (ok ? '\u2713' : '') + '</span><span>' + App.txt(App.KARTEN[k].t) + '</span></a>'; }).join('') + '</div>'; return; }
      var n = KARTEN[KARTEN.indexOf(id) + 1];
      el.innerHTML = '<div class="lesson"><p class="crumb"><a href="#ueben">\u00dcben</a> / <a href="#ueben/karten">Karten\u00fcbungen</a></p><div id="uB"></div>' + (n ? '<div class="row lnav"><span></span><a href="#ueben/karten/' + n + '" style="text-align:right"><small>Weiter</small>' + App.txt(App.KARTEN[n].t) + '</a></div>' : '') + '</div>';
      return App.miniSpiel($('#uB', el), id, function (ok) { if (ok) { var s = App.store.get('karten', {}); s[id] = 1; App.store.set('karten', s); } });
    }
    if (a === 'zaehlen') return App.zaehlen(el, id, isAlive);
    if (a === 'mix') return mix(el);
    if (a === 'partner') return App.partner(el, id);
    function tile(h, big, t, p) { return '<a class="tile" href="#ueben/' + h + '"><div class="big">' + App.txt(big) + '</div><h3>' + t + '</h3><p>' + App.txt(p) + '</p></a>'; }
    el.innerHTML = '<h1>\u00dcben</h1><div class="panel lhead"><div><h2 style="margin:0 0 .2em">Freies Blatt</h2><p style="margin:0">Reize und spiele ein ganzes Blatt gegen den Computer. Zu jedem Gebot bekommst du eine R\u00fcckmeldung.</p></div><a class="btn pri big" href="#ueben/frei" id="uNeu">Karten austeilen</a></div><div class="panel lhead" style="margin-top:14px"><div><h2 style="margin:0 0 .2em">Zu zweit reizen</h2><p style="margin:0">Du und dein Partner, jeder am eigenen Ger\u00e4t. Ihr reizt dasselbe Blatt und seht danach gemeinsam, was gepasst hat.</p></div><a class="btn pri big" href="#ueben/partner">Partner einladen</a></div><h2 class="sech">Gezielt trainieren</h2><div class="tiles">' +
      tile('reizen', '1\u2665', 'Reizen', 'Ein Gebot zu einem Thema, immer neue Bl\u00e4tter.') + tile('spielen', '\u2660A', 'Spielen', 'Alleinspiel und Gegenspiel nach Themen.') +
      tile('ausspiel', '\u26665', 'Ausspielen', 'Die erste Karte: welche und warum?') + tile('markieren', '\u26639', 'Markieren', 'Mit kleinen Karten etwas sagen.') +
      tile('karten', '\u2665B', 'Karten\u00fcbungen', 'Kurze Aufgaben zu Schnitt, Ducken und mehr.') + tile('zaehlen', '13', 'Merken und Mitz\u00e4hlen', 'Blatt merken, Tr\u00fcmpfe z\u00e4hlen, Gegner ausz\u00e4hlen.') + tile('mix', '?', 'Gemischte Fragen', 'Quer durch den Kurs. Was nicht sitzt, kommt \u00f6fter.') + '</div>';
    $('#uNeu', el).onclick = function () { App.freiState = null; };
  };
  function name(id) { var n = ''; SPIELEN.forEach(function (r) { r[1].forEach(function (x) { if (x[0] === id) n = x[1]; }); }); return n; }
  function aufgaben(el, head, task) {
    el.innerHTML = head + '<div id="uB"></div><p class="small muted" id="uS" style="margin-top:18px"></p>'; var n = 0, ok = 0;
    (function next() { task($('#uB', el), function (r) { n++; if (r) ok++; $('#uS', el).textContent = ok + ' von ' + n + ' richtig'; }, next); })();
  }
  function mix(el) {
    var pool = [], S = App.lern, seen;
    L.order.concat(Array.prototype.concat.apply([], L.order.map(function (l) { return l.mehr; }))).forEach(function (l) { l.tasks.forEach(function (t) { if (typeof t === 'string' || t.bid) pool.push({ l: l, t: t, w: S.rec(l.id).n ? 4 : l.teilVon || l.kap === 'plus' ? 0.5 : 2 }); }); });
    seen = pool.filter(function (p) { return S.rec(p.l.id).n; }); if (seen.length >= 8) pool = seen;
    el.innerHTML = kopf('Gemischte Fragen') + '<div class="lesson" style="margin-left:0"><p class="muted" id="mL" style="margin-top:0"></p><div id="uB"></div><p class="small muted" id="uS" style="margin-top:18px"></p></div>'; var n = 0, ok = 0;
    (function next() {
      var w = function (p) { return S.state(p.l.id) === 'done' ? 0.6 : p.w; }, x = Math.random() * pool.reduce(function (a, p) { return a + w(p); }, 0), p = pool[0];
      for (var i = 0; i < pool.length; i++) { x -= w(pool[i]); if (x <= 0) { p = pool[i]; break; } }
      $('#mL', el).innerHTML = 'Aus <a href="#lernen/' + p.l.id + '">' + App.txt(p.l.t) + '</a>';
      var done = function (r) { n++; if (r) ok++; S.note(p.l.id, r); $('#uS', el).textContent = ok + ' von ' + n + ' richtig'; };
      if (typeof p.t === 'string') S.MC($('#uB', el), L.gen[p.t](), done, next); else S.bid($('#uB', el), p.t.bid, done, next);
    })();
  }

  // ---------- Freies Blatt: reizen, dann spielen ----------
  var WAHL = { alle: 'Alle Bl\u00e4tter', eroeffnen: 'Ich er\u00f6ffne', partner: 'Partner er\u00f6ffnet', gegner: 'Gegner er\u00f6ffnen', sa: 'SA-Bl\u00e4tter', stark: 'Starke Bl\u00e4tter', schlemm: 'Schlemmn\u00e4he' };
  function frei(el) {
    var st = App.freiState;
    function neu() {
      var f = App.BLATTWAHL.filter(function (x) { return x[0] === App.store.get('blattwahl', 'alle'); })[0] || App.BLATTWAHL[0], h = null, num, d, v;
      for (var i = 0; i < 30000 && !h; i++) { num = f[2] == null ? 1 + Math.floor(Math.random() * 16) : App.boardWithDealer(f[2]); d = B.dealerOf(num); v = B.vulOf(num); var x = B.randomDeal(); if (f[3](x, d, v)) h = x; }
      st = App.freiState = { bd: App.newBoard(h || B.randomDeal(), { board: num, dealer: d, vul: v, source: 'Freies Blatt' }), a: [], notes: [], user: {} }; computer();
    }
    function computer() {
      var bd = st.bd;
      while (!B.auctionOver(st.a) && ((bd.dealer + st.a.length) & 3) !== SUED) { var s = (bd.dealer + st.a.length) & 3, r = App.sugg(st.a, bd.dealer, bd.hands[s], bd.vul); st.notes[st.a.length] = r; st.a.push(r.bid); }
    }
    function fertig() { var b = Object.assign({}, st.bd, { auction: st.a.slice(), notes: st.notes.slice(), contract: B.finalContract(st.a, st.bd.dealer), auctionBy: 'du' }); return b; }
    function draw() {
      var bd = st.bd, over = B.auctionOver(st.a), u = st.user[st.last], h = '';
      if (u) h = u.sugg === st.a[st.last] ? App.explBox('<span class="okc">\u2713 ' + B.bidHTML(u.sugg) + ' passt</span>', u.expl, u.refs, 'ok') : App.explBox('Nach System: ' + B.bidHTML(u.sugg) + ' statt ' + B.bidHTML(st.a[st.last]), u.expl, u.refs, 'warn') + (over ? '' : '<button type="button" class="btn sm" id="fU">Gebot zur\u00fccknehmen</button>');
      var c = over ? B.finalContract(st.a, bd.dealer) : null;
      el.innerHTML = '<p class="crumb"><a href="#ueben">\u00dcben</a></p><div class="row" style="justify-content:space-between;margin-bottom:14px"><h1 style="margin:0">Freies Blatt</h1><div class="row"><select id="fW" aria-label="Welche Bl\u00e4tter?">' + Object.keys(WAHL).map(function (k) { return '<option value="' + k + '"' + (k === App.store.get('blattwahl', 'alle') ? ' selected' : '') + '>' + WAHL[k] + '</option>'; }).join('') + '</select><button type="button" class="btn" id="fN">Neues Blatt</button></div></div>' +
        '<div class="grid2"><div>' + (over ? '<h2 style="margin-top:0">' + (c ? 'Kontrakt: ' + B.contractHTML(c) : 'Alle haben gepasst') + '</h2><div class="row" style="margin-bottom:16px">' + (c ? '<button type="button" class="btn pri" id="fS">Jetzt spielen</button>' : '') + App.anaBtn + '</div>' : '') + B.handHTML(bd.hands[SUED], { title: 'Dein Blatt (S\u00fcd)' }) + '<p class="small muted">' + esc(App.boardInfo(bd)) + '</p>' + (over ? '' : '<p style="margin:0">' + App.anaBtn + '</p>') + '</div>' +
        '<div>' + B.auctionHTML(st.a, bd.dealer, { next: over ? null : 1, notes: st.notes.map(function (n) { return n ? n.expl : ''; }), highlight: function (i) { return !!st.user[i]; } }) + '<p class="small muted" style="margin:.3em 0 .8em">Tipp auf ein Gebot zeigt, was es bedeutet.</p>' + h +
        (over ? '' : '<p class="quiz-q">Was reizt du?</p>' + App.bidboxHTML(st.a, bd.dealer) + '<p><button type="button" class="linkbtn" id="fT">Tipp</button> <span id="fTt"></span></p>') +
        (st.a.length ? App.fold('fLog', 'Alle Gebote erkl\u00e4rt', App.callLogHTML(st.a, bd.dealer, st.notes.map(function (n, i) { return st.user[i] ? null : n; }), st.user), false) : '') + '</div></div>';
      $('#fW', el).onchange = function (e) { App.store.set('blattwahl', e.target.value); neu(); draw(); };
      $('#fN', el).onclick = function () { neu(); draw(); };
      App.bindAna(el, function () { return over ? fertig() : bd; });
      if ($('#fS', el)) $('#fS', el).onclick = function () { var b = fertig(); App.setBoard(b); App.playState = null; App.nextPlayMode = (b.contract.declarer & 1) ? 'def' : 'decl'; App.playReturn = { hash: 'ueben/frei', label: 'Freies Blatt', neu: function () { App.freiState = null; App.go('ueben/frei'); } }; App.go('spiel'); };
      if ($('#fU', el)) $('#fU', el).onclick = function () { st.a = st.a.slice(0, st.last); st.notes = st.notes.slice(0, st.last); delete st.user[st.last]; st.last = null; draw(); };
      if ($('#fT', el)) $('#fT', el).onclick = function () { var r = App.sugg(st.a, bd.dealer, bd.hands[SUED], bd.vul), z = this.textContent === 'Tipp'; $('#fTt', el).innerHTML = z ? App.txt(r.hand.desc) : B.bidHTML(r.bid) + ' ' + App.txt(r.expl); this.textContent = 'L\u00f6sung'; };
      App.$$('.bidbox [data-bid]', el).forEach(function (b) { b.onclick = function () { var x = b.getAttribute('data-bid'), r = App.sugg(st.a, bd.dealer, bd.hands[SUED], bd.vul), i = st.a.length; st.user[i] = { sugg: r.bid, expl: r.expl, refs: r.refs }; st.notes[i] = { bid: x, expl: r.bid === x ? r.expl : 'dein Gebot', refs: [] }; st.a.push(x); st.last = i; computer(); draw(); }; });
      App.fbContext = function () { return 'Freies Blatt, ' + App.boardInfo(bd) + '\nBlatt: ' + B.dealToPBN(bd.hands) + '\nReizung: ' + st.a.map(B.bidText).join(' ') + (u ? '\nLetztes Gebot: ' + B.bidText(st.a[st.last]) + ', System: ' + B.bidText(u.sugg) + ', ' + u.expl : ''); };
    }
    if (!st) neu(); draw();
  }
})(window);
