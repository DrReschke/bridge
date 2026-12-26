/* Spieltisch (Alleinspiel und Gegenspiel am Computer), Ausspiel- und Markierungsaufgaben */
(function (G) {
  'use strict';
  var B = G.B, Bidder = G.Bidder, Play = G.Play, App = G.App, $ = App.$, esc = App.esc;
  var SN = ['\u2660', '\u2665', '\u2666', '\u2663', 'SA'];
  function cardTxt(s, r) { return B.SUITS[s] + B.RANK_DE[r]; }
  function strainHTML(st) { return st === 4 ? 'SA' : '<span class="s' + st + '">' + B.SUITS[st] + '</span>'; }

  // ================= SPIEL & ANALYSE =================
  var MODES = [['decl', 'Alleinspiel'], ['def', 'Gegenspiel'], ['ana', 'Alles offen']];
  function imps(d) { var T = [20, 50, 90, 130, 170, 220, 270, 320, 370, 430, 500, 600, 750, 900, 1100, 1300, 1500, 1750, 2000, 2250, 2500, 3000, 3500, 4000], a = Math.abs(d), n = 0; while (n < T.length && a >= T[n]) n++; return n; }
  App.views.spiel = function (el) {
    var P = App.playState;
    if (!P || P.bdVersion !== App.boardVersion || P.bd !== App.board) { P = App.playState = initState(App.board, App.nextPlayMode || (P ? P.mode : 'decl')); App.nextPlayMode = null; }
    var timer = null, alive = true;
    App.leave = function () { alive = false; clearTimeout(timer); App.DD.cancelPlay(); };

    var zurueck = App.playReturn || { hash: 'ueben', label: '\u00dcben' };
    el.innerHTML = '<p class="crumb"><a href="#' + zurueck.hash + '">' + esc(zurueck.label) + '</a></p><div class="row" style="justify-content:space-between;margin-bottom:12px"><h1 style="margin:0">Spielen</h1><div class="seg" id="pMode">' + MODES.map(function (m) { return '<button type="button" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="grid2"><div><div id="pTable"></div><div id="pStatus" class="small" style="min-height:26px;margin-top:8px" aria-live="polite"></div>' +
      '<div class="row" style="margin:8px 0"><button type="button" class="btn sm" id="pHint">Tipp</button><button type="button" class="btn sm" id="pUndo">Zur\u00fcck</button><button type="button" class="btn sm" id="pRestart">Von vorn</button><button type="button" class="btn sm" id="pNew">Neues Blatt</button><button type="button" class="btn sm" data-analyse>Zur Analyse</button></div>' +
      '<div id="pHintOut"></div><div id="pResult"></div></div>' +
      '<div>' + App.fold('pCon', 'Kontrakt und Reizung', '<div id="pContract"></div>', App.wide()) +
      App.fold('pPlan', 'Spielplan', '<div id="pPlan"></div>', false) +
      App.fold('pLog', 'Spielverlauf', '<div id="pLog" class="log"></div>', false) +
      App.fold('pDD', 'Was ist machbar?', '<p class="small muted" style="margin-top:0">Stiche, wenn alle vier mit offenen Karten perfekt spielen. Ein Tipp auf eine Zahl \u00fcbernimmt den Kontrakt.</p>' + App.ddTableHTML('pDD') + '<p class="small" id="pSum"><span class="spin"></span> rechnet \u2026</p><label class="row small" style="gap:8px;min-height:44px"><input type="checkbox" id="pAll"> Alle Karten zeigen</label><label class="row small" style="gap:8px;min-height:44px"><input type="checkbox" id="pZahl"> Stichzahlen auf meinen Karten</label>', false) + '</div></div>';

    var bd = P.bd;
    // ---- DD-Tabelle ----
    var tbl = $('#pDD', el);
    App.DD.table(bd.hands, function (st, d, v) { App.ddFillCell(tbl, st, d, v); markCur(); }).then(function (tab) {
      if (!alive) return; P.tab = tab; $('#pSum', el).innerHTML = App.ddSummary(tab, bd.vul); drawResult();
    }).catch(function (e) { var s = $('#pSum', el); if (s) s.textContent = 'Analyse nicht m\u00f6glich: ' + e.message; });
    tbl.addEventListener('click', function (e) {
      var td = e.target.closest('td[data-st]'); if (!td || td.classList.contains('pending')) return;
      var st = +td.getAttribute('data-st'), d = +td.getAttribute('data-d'), v = parseInt(td.textContent, 10);
      setContract({ level: Math.max(1, Math.min(7, v - 6)), strain: st, declarer: d, dbl: '' });
    });
    function markCur() { App.$$('td.cur', tbl).forEach(function (x) { x.classList.remove('cur'); }); var c = P.contract; var td = tbl.querySelector('td[data-st="' + c.strain + '"][data-d="' + c.declarer + '"]'); if (td) td.classList.add('cur'); }

    // ---- Steuerung ----
    App.$$('#pMode button', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === P.mode); b.onclick = function () { P.mode = b.getAttribute('data-m'); restart(); App.$$('#pMode button', el).forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    $('#pNew', el).onclick = function () {
      if (App.playReturn && App.playReturn.neu) { App.playReturn.neu(); return; }
      if (App.playReturn) { App.go(App.playReturn.hash); return; }
      var nb = App.newBoard(B.randomDeal()); App.ensureAuction(nb); App.setBoard(nb); App.playState = null; App.render();
    };
    App.bindAna(el, function () { bd.contract = P.contract; return bd; });
    $('#pRestart', el).onclick = restart;
    $('#pAll', el).checked = !!P.showAll; $('#pAll', el).onchange = function (e) { P.showAll = e.target.checked; draw(); };
    $('#pZahl', el).checked = !!App.settings.ui.showDD; $('#pZahl', el).onchange = function (e) { App.settings.ui.showDD = e.target.checked; App.saveSettings(); draw(); };
    $('#pUndo', el).onclick = function () {
      var g = P.game, us = userSeats(); clearTimeout(timer); App.DD.cancelPlay();
      if (!g.history.length) return;
      // bis vor den letzten eigenen Zug zur\u00fcck
      var guard = 0;
      do { var last = lastCard(g); g.undo(); guard++; if (last && us.indexOf(last.p) >= 0) break; } while (g.history.length && guard < 60);
      P.log = P.log.slice(0, g.playedCards().length); P.dd = null; $('#pHintOut', el).innerHTML = '';
      draw(); tick();
    };
    $('#pHint', el).onclick = hint;
    function lastCard(g) { if (g.trick.length) return g.trick[g.trick.length - 1]; var t = g.tricks[g.tricks.length - 1]; return t ? t.cards[3] : null; }

    // ---- Kontrakt ----
    function drawContract() {
      var c = P.contract, a = bd.auction || [];
      var by = { system: 'Reizung nach eurem System (automatisch)', du: 'deine Reizung', import: 'Reizung aus der Datei' }[bd.auctionBy] || '';
      var h = '<p class="small muted" style="margin-top:0">' + esc(App.boardInfo(bd)) + '</p>' + (a.length ? B.auctionHTML(a, bd.dealer, { notes: (bd.notes || []).map(function (n) { return n ? n.expl : ''; }) }) + '<p class="small muted">' + esc(by) + (bd.notes ? '. Tipp auf ein Gebot zeigt die Erkl\u00e4rung.' : '') + '</p>' : '');
      h += '<div class="row"><b>Gespielt wird:</b> ' + B.contractHTML(c) + '</div><details style="margin-top:8px"><summary class="small">Anderen Kontrakt w\u00e4hlen</summary><div class="row" style="margin-top:8px">' +
        '<select id="cL">' + [1, 2, 3, 4, 5, 6, 7].map(function (l) { return '<option' + (l === c.level ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select>' +
        '<select id="cS">' + [4, 0, 1, 2, 3].map(function (s) { return '<option value="' + s + '"' + (s === c.strain ? ' selected' : '') + '>' + SN[s] + '</option>'; }).join('') + '</select>' +
        '<select id="cD">' + [0, 1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (d === c.declarer ? ' selected' : '') + '>' + B.SEAT_NAMES[d] + '</option>'; }).join('') + '</select>' +
        '<select id="cX"><option value="">\u2013</option><option value="X"' + (c.dbl === 'X' ? ' selected' : '') + '>X</option><option value="XX"' + (c.dbl === 'XX' ? ' selected' : '') + '>XX</option></select><button class="btn sm" id="cGo">\u00dcbernehmen</button></div></details>';
      $('#pContract', el).innerHTML = h;
      $('#cGo', el).onclick = function () { setContract({ level: +$('#cL', el).value, strain: +$('#cS', el).value, declarer: +$('#cD', el).value, dbl: $('#cX', el).value }); };
    }
    function setContract(c) { P.contract = c; bd.contract = c; restart(); drawContract(); drawPlan(); markCur(); }

    // ---- Spielplan ----
    function drawPlan() {
      var box = $('#pPlan', el), c = P.contract;
      if (P.mode === 'def' && !P.game.done()) { box.innerHTML = '<p class="small muted">Im Gegenspiel wird der Plan des Alleinspielers erst am Ende gezeigt. Nutze \u201eTipp\u201c, wenn du nicht weiterwei\u00dft.</p>' + App.refChips(['GS-ALLG-01', 'GS-POS-01', 'GS-POS-03', 'GS-ZAEHL-04']); return; }
      var pl = Play.plan(bd.hands, c), d = c.declarer, dm = (d + 2) & 3;
      var h = '<p class="small" style="margin-top:0">Alleinspieler ' + B.SEAT_NAMES[d] + ', Tisch ' + B.SEAT_NAMES[dm] + '.</p>' + pl.text.map(function (t) { return '<div class="expl">' + App.txt(t) + '</div>'; }).join('');
      h += App.refChips(['AS-PLAN-01', c.strain === 4 ? 'AS-PLAN-02' : 'AS-PLAN-03']);
      var tips = '';
      pl.suits.forEach(function (sc, s) {
        if (!sc || !sc.tips || !sc.tips.length) return;
        tips += '<div class="item"><b class="s' + s + '">' + B.SUITS[s] + '</b> <span class="small muted">' + esc(B.SEAT_NAMES[d]) + ': ' + suitStr(bd.hands[d][s]) + ' \u00b7 Tisch: ' + suitStr(bd.hands[dm][s]) + '</span>' + sc.tips.map(function (t) { return '<div class="small">' + App.txt(t.t) + ' ' + App.refChips([t.ref]) + '</div>'; }).join('') + '</div>';
      });
      h += tips ? '<h3 style="margin-top:12px">Farbbehandlung, Schnitte</h3><div class="log">' + tips + '</div>' : '';
      box.innerHTML = h;
    }
    function suitStr(m) { var r = B.ranksOf(m).map(function (x) { return B.RANK_DE[x]; }); return r.length ? r.join(' ') : '\u2013'; }

    // ---- Spiel ----
    function userSeats() {
      var d = P.contract.declarer;
      if (P.mode === 'ana') return [0, 1, 2, 3];
      if (P.mode === 'decl') return [d, (d + 2) & 3];
      return [(d + 1) & 3];
    }
    function restart() {
      clearTimeout(timer); App.DD.cancelPlay();
      P.game = new Play.Game(bd.hands, P.contract, { auction: bd.auction || [], dealer: bd.dealer });
      P.log = []; P.dd = null; P.techNotes = null; $('#pHintOut', el).innerHTML = ''; $('#pResult', el).innerHTML = '';
      draw(); drawPlan(); tick();
    }
    function visible(p) {
      var g = P.game, d = P.contract.declarer, dm = (d + 2) & 3;
      if (P.mode === 'ana' || P.showAll || g.done()) return true;
      if (P.mode === 'decl' && (p === d || p === dm)) return true;
      if (P.mode === 'def' && p === ((d + 1) & 3)) return true;
      if (p === dm && g.playedCards().length > 0) return true;
      return false;
    }
    function ddLabelFor(p, s, r) {
      var dd = P.dd; if (!dd || dd.key !== posKey()) return '';
      var g = P.game, declSide = P.contract.declarer & 1, rem = 13 - g.tricks.length;
      for (var i = 0; i < dd.res.length; i++) {
        var m = dd.res[i]; if (m.s !== s || m.r !== r) continue;
        var fut = declSide === 0 ? m.ns : rem - m.ns, tot = g.won[declSide] + fut;
        var cls = tot === dd.bestTot ? 'best' : 'bad';
        return '<span class="dd ' + cls + '">' + tot + '</span>';
      }
      return '';
    }
    function showDDLabels() { return P.mode === 'ana' || App.settings.ui.showDD || P.game.done(); }
    function posKey() { var g = P.game; return g.playedCards().length + ':' + g.tricks.length; }
    function draw() {
      if (!alive) return;
      var g = P.game, turn = g.turn(), us = userSeats(), d = P.contract.declarer, dm = (d + 2) & 3;
      function seatHTML(p) {
        var title = B.SEAT_NAMES[p] + (p === d ? ' \u00b7 Alleinspieler' : p === dm ? ' \u00b7 Tisch' : '') + (us.indexOf(p) >= 0 && P.mode !== 'ana' ? ' (du)' : '');
        if (!visible(p)) { var n = g.hands[p].reduce(function (a, m) { return a + B.popcnt(m); }, 0); return '<div class="hand hidden-hand' + (turn === p && !g.done() ? ' turn' : '') + '"><div class="htitle">' + esc(title) + '</div><div class="muted">' + n + ' Karten verdeckt</div></div>'; }
        var mine = us.indexOf(p) >= 0 && turn === p && !g.done();
        return B.handHTML(g.done() ? bd.hands[p] : g.hands[p], {
          title: esc(title), cls: (turn === p && !g.done() ? 'turn' : '') + (p === dm ? ' dummy' : ''), info: false,
          clickable: mine, legal: function (s, r) { return g.legal(p, s, r); },
          label: mine && showDDLabels() ? function (s, r) { return ddLabelFor(p, s, r); } : null
        });
      }
      var felt = '<div class="felt">';
      var show = g.trick.length ? g.trick : (g.lastTrick ? g.lastTrick.cards : []);
      var winner = g.trick.length ? null : (g.lastTrick ? g.lastTrick.winner : null);
      show.forEach(function (c) { felt += '<div class="slot s' + 'NESW'[c.p] + (winner === c.p ? ' win' : '') + '"' + (g.trick.length ? '' : ' style="opacity:.75"') + '><span class="s' + c.s + '">' + B.SUITS[c.s] + B.RANK_DE[c.r] + '</span></div>'; });
      var ds = d & 1;
      felt += '<div class="mid">' + (winner != null && !g.trick.length ? 'Stich an<br>' + B.SEAT_NAMES[winner] : '') + '</div></div><div class="feltbar"><b>' + B.contractHTML(P.contract) + '</b> \u00b7 Alleinspieler ' + g.won[ds] + ' \u00b7 Gegner ' + g.won[1 - ds] + '</div>';
      $('#pTable', el).innerHTML = '<div class="deal' + (P.mode !== 'ana' && (us[0] & 1) ? ' ow' : '') + '"><div class="dN">' + seatHTML(0) + '</div><div class="dW">' + seatHTML(3) + '</div><div class="dC">' + felt + '</div><div class="dE">' + seatHTML(1) + '</div><div class="dS">' + seatHTML(2) + '</div></div>';
      App.$$('#pTable .card-btn', el).forEach(function (b) { b.onclick = function () { if (b.classList.contains('dim')) return; userPlay(+b.getAttribute('data-s'), +b.getAttribute('data-r')); }; });
      drawLog();
      var stt = $('#pStatus', el);
      if (g.done()) stt.innerHTML = '';
      else if (us.indexOf(turn) >= 0) stt.innerHTML = '<b>' + B.SEAT_NAMES[turn] + ' ist am Zug' + (P.mode !== 'ana' ? ' \u2013 du spielst.' : '.') + '</b>' + (P.ddBusy ? ' <span class="spin"></span> <span class="muted">Analyse l\u00e4uft \u2026</span>' : '');
      else stt.innerHTML = '<span class="muted">' + B.SEAT_NAMES[turn] + ' \u00fcberlegt \u2026</span>';
      App.fbContext = function () { return 'Spiel: ' + B.contractText(P.contract) + ', Modus ' + P.mode + '\nGespielt: ' + P.log.map(function (x) { return B.SEAT_PBN[x.p] + ':' + cardTxt(x.s, x.r); }).join(' '); };
    }
    function drawLog() {
      var g = P.game, out = '', n = 0;
      var all = g.playedCards();
      for (var t = 0; t * 4 < all.length; t++) {
        var cs = all.slice(t * 4, t * 4 + 4), tr = g.tricks[t];
        out += '<div class="item"><b>Stich ' + (t + 1) + ':</b> ' + cs.map(function (c, k) {
          var L = P.log[t * 4 + k] || {};
          return B.SEAT_PBN[c.p] + ' ' + B.cardHTML(c.s, c.r) + (L.cost ? ' <span class="err" title="kostet ' + L.cost + ' Stich">(\u2212' + L.cost + ')</span>' : L.ok ? ' <span class="okc">\u2713</span>' : '');
        }).join(' \u00b7 ') + (tr ? ' \u2192 ' + B.SEAT_NAMES[tr.winner] : '');
        cs.forEach(function (c, k) { var L = P.log[t * 4 + k]; if (L && (L.why || L.costTxt)) out += '<div class="muted" style="padding-left:10px">' + B.SEAT_NAMES[c.p] + ' ' + B.cardHTML(c.s, c.r) + ': ' + App.txt(L.costTxt ? L.costTxt + (L.why ? ' \u2013 ' + L.why : '') : L.why) + '</div>'; });
        if (g.done() && P.techNotes && P.techNotes[t]) P.techNotes[t].notes.forEach(function (x) { out += G.Tech.noteHTML(x); });
        out += '</div>'; n++;
      }
      $('#pLog', el).innerHTML = out || '<p class="muted">Noch keine Karte gespielt.' + (P.mode === 'def' ? ' Du spielst aus (' + B.SEAT_NAMES[(P.contract.declarer + 1) & 3] + ').' : '') + '</p>';
      var lg = $('#pLog', el); lg.style.maxHeight = g.done() ? 'none' : ''; if (!g.done()) lg.scrollTop = lg.scrollHeight;
    }
    function userPlay(s, r) {
      var g = P.game, p = g.turn();
      if (!g.legal(p, s, r)) return;
      var entry = { p: p, s: s, r: r, user: true };
      var nl = 0; for (var s9 = 0; s9 < 4; s9++) for (var r9 = 0; r9 < 13; r9++) if (g.legal(p, s9, r9)) nl++;
      if (nl === 1) entry.forced = true;
      var dd = P.dd;
      if (dd && dd.key === posKey()) {
        var declSide = P.contract.declarer & 1, rem = 13 - g.tricks.length, mine = (p & 1) === declSide;
        var mv = dd.res.filter(function (m) { return m.s === s && m.r === r; })[0];
        if (mv) {
          var tot = g.won[declSide] + (declSide === 0 ? mv.ns : rem - mv.ns);
          var cost = mine ? dd.bestTot - tot : tot - dd.bestTot;
          if (cost > 0) { entry.cost = cost; entry.costTxt = 'kostet ' + cost + ' Stich' + (cost > 1 ? 'e' : '') + ' gegen\u00fcber ' + dd.best.map(function (c) { return cardTxt(c.s, c.r); }).slice(0, 4).join(', '); }
          else entry.ok = true;
        }
      }
      g.play(s, r); P.log.push(entry); P.dd = null; $('#pHintOut', el).innerHTML = '';
      draw(); tick();
    }
    function robotPlay() {
      var g = P.game, p = g.turn(), d = P.contract.declarer, isDef = (p & 1) !== (d & 1), sig = App.settings.sig;
      var key = posKey();
      var nLegal = 0; for (var s0 = 0; s0 < 4; s0++) for (var r0 = 0; r0 < 13; r0++) if (g.legal(p, s0, r0)) nLegal++;
      function done(mv) {
        if (!alive || posKey() !== key) return;
        if (nLegal === 1) mv.why = 'einzige m\u00f6gliche Karte';
        g.play(mv.s, mv.r); P.log.push({ p: p, s: mv.s, r: mv.r, why: mv.why || '' });
        draw(); timer = setTimeout(tick, g.trick.length === 0 ? App.delay() * 1.8 : App.delay());
      }
      if (nLegal === 1) { for (var s1 = 0; s1 < 4; s1++) for (var r1 = 0; r1 < 13; r1++) if (g.legal(p, s1, r1)) { var only = { s: s1, r: r1 }; } setTimeout(function () { done(only); }, App.delay()); return; }
      if (isDef && g.tricks.length === 0 && g.trick.length === 0) {
        var L = Play.recommendLead(g.hands[p], P.contract, bd.auction || [], bd.dealer, p, sig);
        done({ s: L.s, r: L.r, why: L.expl }); return;
      }
      if (isDef && App.settings.ui.robot === 'regel') { done(Play.heuristicMove(g, sig)); return; }
      var t0 = Date.now();
      App.DD.best(g.hands, g.trump, g.leader, g.trick, 9000).then(function (res) {
        var mv = Play.pickAmongBest(g, res.best, sig);
        var wait = Math.max(0, App.delay() - (Date.now() - t0));
        setTimeout(function () { done(mv); }, wait);
      }).catch(function (e) { if (!alive || posKey() !== key) return; var mv = Play.heuristicMove(g, sig); mv.why = (mv.why || '') + ' (nach Regel, Analyse dauerte zu lange)'; done(mv); });
    }
    function analyseUserTurn() {
      var g = P.game, key = posKey();
      if (P.dd && P.dd.key === key) return;
      P.ddBusy = true; draw();
      App.DD.moves(g.hands, g.trump, g.leader, g.trick, 30000).then(function (res) {
        if (!alive || posKey() !== key) return;
        var declSide = P.contract.declarer & 1, rem = 13 - g.tricks.length, p = g.turn(), mine = (p & 1) === declSide;
        var tots = res.map(function (m) { return g.won[declSide] + (declSide === 0 ? m.ns : rem - m.ns); });
        var bestTot = mine ? Math.max.apply(null, tots) : Math.min.apply(null, tots);
        P.dd = { key: key, res: res, bestTot: bestTot, best: res.filter(function (m, i) { return tots[i] === bestTot; }) };
        P.ddBusy = false; draw();
      }).catch(function (e) { if (alive && posKey() === key) { P.ddBusy = false; draw(); if (e && e.message === 'timeout') $('#pStatus', el).innerHTML += ' <span class="muted">(Analyse f\u00fcr diese Stellung zu aufwendig \u2013 ohne Zahlen weiterspielen)</span>'; } });
    }
    function tick() {
      if (!alive) return;
      var g = P.game;
      if (g.done()) { drawResult(); drawPlan(); draw(); return; }
      if (userSeats().indexOf(g.turn()) >= 0) analyseUserTurn();
      else robotPlay();
    }
    function hint() {
      var g = P.game, p = g.turn(), out = $('#pHintOut', el), sig = App.settings.sig;
      if (g.done() || userSeats().indexOf(p) < 0) return;
      var html = '';
      if (g.tricks.length === 0 && g.trick.length === 0 && (p & 1) !== (P.contract.declarer & 1)) {
        var L = Play.recommendLead(g.hands[p], P.contract, bd.auction || [], bd.dealer, p, sig);
        html = App.explBox('Ausspiel-Tipp: ' + B.cardHTML(L.s, L.r), L.expl, L.refs, 'ok');
      }
      var dd = P.dd;
      if (dd && dd.key === posKey()) {
        var mv = Play.pickAmongBest(g, dd.best.map(function (c) { return { s: c.s, r: c.r }; }), sig);
        html += App.explBox('Beste Karten: ' + dd.best.map(function (c) { return B.cardHTML(c.s, c.r); }).join(' '), 'Damit bekommt der Alleinspieler ' + dd.bestTot + ' Stiche. Vorschlag: ' + cardTxt(mv.s, mv.r) + (mv.why ? ' \u2013 ' + mv.why : '') + '.', [], '');
      } else if (!html) html = '<p class="small muted"><span class="spin"></span> Analyse l\u00e4uft noch, gleich noch einmal dr\u00fccken.</p>';
      if (P.mode === 'decl' && g.tricks.length === 0 && g.trick.length <= 1) { var pl = Play.plan(bd.hands, P.contract); html += App.explBox('Plan', pl.text.join(' '), ['AS-PLAN-01'], ''); }
      out.innerHTML = html;
    }
    function drawResult() {
      var g = P.game, box = $('#pResult', el);
      if (!g || !g.done() || !box) return;
      var c = P.contract, ds = c.declarer & 1, t = g.won[ds], need = c.level + 6;
      var vul = B.isVul(bd.vul, c.declarer), sc = B.score(c, t, vul), nsScore = (c.declarer & 1) === 0 ? sc : -sc;
      var ddT = P.tab && P.tab[c.strain] ? P.tab[c.strain][c.declarer] : null;
      var userErr = P.log.filter(function (x) { return x.cost; });
      var unrated = P.log.filter(function (x) { return x.user && !x.cost && !x.ok && !x.forced; }).length;
      var vgl = '', full = P.tab && P.tab.every(function (r) { return r.every(function (x) { return x != null; }); });
      if (full && P.mode !== 'ana') {
        if (!P.sys) P.sys = B.finalContract(Bidder.bidDeal(bd.hands, bd.dealer, App.settings.bid, bd.vul).auction, bd.dealer) || 'passe';
        var sy = P.sys === 'passe' ? null : P.sys, sT = sy ? P.tab[sy.strain][sy.declarer] : 0, sS = sy ? B.score(sy, sT, B.isVul(bd.vul, sy.declarer)) * ((sy.declarer & 1) ? -1 : 1) : 0;
        var du = P.mode === 'def' ? (ds ? 1 : -1) : (ds ? -1 : 1), dif = (nsScore - sS) * du, im = imps(dif);
        vgl = '<p>Am anderen Tisch: ' + (sy ? B.contractHTML(sy) + ', ' + sT + ' Stiche' : 'alle passen') + '. ' + (im ? 'Du ' + (dif > 0 ? 'gewinnst' : 'verlierst') + ' ' + im + ' IMP.' : 'Das Blatt endet unentschieden.') + '</p>' + App.fold('imp', 'Was sind IMP?', '<p>IMP sind Vergleichspunkte aus dem Teamturnier. Dasselbe Blatt wird an zwei Tischen gespielt, der Unterschied in den Punkten wird in eine kleine Zahl zwischen 0 und 24 umgerechnet. Der andere Tisch reizt hier nach dem Clubsystem und spielt perfekt.</p>', false);
      }
      var h = '<div class="panel" style="margin-top:12px"><h2 style="margin:0 0 .2em">' + (t >= need ? 'Erf\u00fcllt' : 'Gefallen') + '</h2><p>' + B.contractHTML(c) + ' mit ' + t + ' Stichen, ' + (t >= need ? (t === need ? 'genau erf\u00fcllt' : (t - need) + ' mehr als n\u00f6tig') : (need - t) + ' zu wenig') + '. ' + (ddT != null ? (ddT === t ? 'Mehr war f\u00fcr beide Seiten nicht drin.' : 'Bei perfektem Spiel w\u00e4ren es ' + ddT + '.') : '') + '</p>' + vgl +
        (userErr.length ? '<p>Teure Karten: ' + userErr.map(function (x) { return B.cardHTML(x.s, x.r) + ' (' + x.cost + ' Stich' + (x.cost > 1 ? 'e' : '') + ')'; }).join(', ') + '</p>' : (P.mode !== 'ana' ? (unrated ? '<p class="small muted">' + unrated + ' Karte' + (unrated > 1 ? 'n waren' : ' war') + ' schneller gespielt als berechnet und ' + (unrated > 1 ? 'sind' : 'ist') + ' nicht bewertet.</p>' : '<p class="okc">Keine deiner Karten hat einen Stich gekostet.</p>') : '')) +
        '<div class="row"><button type="button" class="btn pri" id="rNew">N\u00e4chstes Blatt</button><button type="button" class="btn" id="rAna">Zur Analyse</button><button type="button" class="btn" id="rAgain">Nochmal</button><button type="button" class="btn" id="rPBN">Als Datei speichern</button></div></div>';
      var rep = G.Tech ? G.Tech.reportHTML(bd.hands, c, g.tricks) : null;
      if (rep) h += App.fold('rTech', 'Diese Techniken kamen vor', rep.summaryHTML, true);
      box.innerHTML = h;
      if (rep && !P.techNotes) { P.techNotes = rep.data.tricks; drawLog(); }
      $('#rAgain', box).onclick = restart; $('#rAna', box).onclick = function () { bd.contract = c; App.toAnalyse(bd, { tab: 'spiel' }); };
      $('#rNew', box).onclick = function () { $('#pNew', el).click(); };
      $('#rPBN', box).onclick = function () { var o = App.boardToExport(bd); o.contract = c; o.play = g.playedCards(); o.result = t; B.download('bridge-board-' + bd.board + '-gespielt.pbn', B.boardsToPBN([o])); };
    }
    drawContract(); markCur();
    restart();
  };
  function initState(bd, mode) {
    App.ensureAuction(bd);
    var c = bd.contract || B.finalContract(bd.auction || [], bd.dealer);
    if (!c) c = { level: 3, strain: 4, declarer: 2, dbl: '' };
    return { bd: bd, bdVersion: App.boardVersion, contract: c, mode: mode || 'decl', showAll: false };
  }

  // ================= AUSSPIEL & MARKIERUNG =================
  function sigSummary() {
    var s = App.settings.sig;
    return [
      ['Ausspiel von A K', s.akLead === 'K' ? 'K\u00f6nig' : 'Ass', 'AM-AUS-07'],
      ['Klein ausspielen (Farbspiel)', s.leadSmall === 'figur' ? 'Figurenanzeige' : '3./5.-Karte', s.leadSmall === 'figur' ? 'AM-AUS-03' : 'AM-AUS-05'],
      ['Gegen SA ohne Sequenz', '4.-h\u00f6chste', 'AM-AUS-02'],
      ['Positiv / negativ', s.att === 'tief' ? 'tief = positiv' : 'hoch = positiv', 'AM-MARK-02'],
      ['L\u00e4ngenmarke', s.count === 'tiefhoch' ? 'niedrig-hoch = gerade' : 'hoch-niedrig = gerade', 'AM-MARK-03'],
      ['Abw\u00fcrfe', { lavinthal: 'Lavinthal', oddeven: 'Odd-Even', revolving: 'Revolving', direkt: 'Direkt' }[s.discard], s.discard === 'lavinthal' ? 'AM-MARK-04' : 'AM-MARK-05']
    ];
  }
  function sigPanel() {
    return App.fold('absprachen', 'Eure Absprachen', '<table class="dd" style="max-width:none">' + sigSummary().map(function (x) { return '<tr><th style="text-align:left">' + esc(x[0]) + '</th><td style="text-align:left"><button type="button" class="linkbtn" data-ref="' + x[2] + '">' + esc(x[1]) + '</button></td></tr>'; }).join('') + '</table><p class="small"><a href="#optionen">In den Einstellungen \u00e4ndern</a></p>', false);
  }

  // ---------- Ausspiel-Quiz ----------
  function leadQuiz(root, isAlive) {
    var Q = App.leadQ;
    var score = App.leadScore || (App.leadScore = { n: 0, rule: 0, dd: 0 });
    function gen() {
      for (var tries = 0; tries < 200; tries++) {
        var num = 1 + Math.floor(Math.random() * 16), d = B.dealerOf(num), v = B.vulOf(num), h = B.randomDeal();
        var r = Bidder.bidDeal(h, d, App.settings.bid, v), c = B.finalContract(r.auction, d);
        if (!c || c.declarer < 0) continue;
        if (c.level < 2 && Math.random() < 0.7) continue;
        return { h: h, dealer: d, vul: v, board: num, auction: r.auction, notes: r.notes, c: c, leader: (c.declarer + 1) & 3, answer: null };
      }
      return null;
    }
    if (!Q) Q = App.leadQ = gen();
    function draw() {
      var L = Q.leader, ans = Q.answer;
      var rec = Play.recommendLead(Q.h[L], Q.c, Q.auction, Q.dealer, L, App.settings.sig);
      var h = '<p class="muted" style="margin-top:0">' + esc(App.boardInfo(Q)) + '</p><div class="grid2"><div><p style="margin-top:0">Gespielt wird <b>' + B.contractHTML(Q.c) + '</b>. Du sitzt ' + B.SEAT_NAMES[L] + '.</p>' + B.auctionHTML(Q.auction, Q.dealer, { notes: Q.notes.map(function (n) { return n.expl; }) }) + '<p class="small muted">Tipp auf ein Gebot zeigt, was es bedeutet.</p></div><div>' +
        '<p class="quiz-q" style="margin-top:0">' + (ans == null ? 'Welche Karte spielst du aus?' : 'Dein Blatt') + '</p>' + B.handHTML(Q.h[L], { title: B.SEAT_NAMES[L] + ' (du)', clickable: ans == null, legal: function () { return true; }, mark: ans ? function (s, r) { return s === ans.s && r === ans.r; } : null }) + '</div></div>' +
        '<div id="lqOut"></div>' + (ans ? '<div class="row" style="margin-top:14px"><button type="button" class="btn pri" id="lqNext">N\u00e4chstes Blatt</button><button type="button" class="btn" id="lqPlay">Weiterspielen</button>' + App.anaBtn + '</div><p class="small muted">' + score.n + ' Bl\u00e4tter, ' + score.rule + '-mal die Regelkarte getroffen</p>' : '') + sigPanel();
      root.innerHTML = h;
      App.$$('.card-btn', root).forEach(function (b) { b.onclick = function () { Q.answer = { s: +b.getAttribute('data-s'), r: +b.getAttribute('data-r') }; Q.counted = false; draw(); }; });

      App.fbContext = function () { return 'Ausspiel-Quiz: ' + B.contractText(Q.c) + ', Ausspieler ' + B.SEAT_NAMES[L] + '\nBlatt: ' + B.dealToPBN(Q.h) + '\nReizung: ' + Q.auction.map(B.bidText).join(' ') + '\nRegel-Ausspiel: ' + cardTxt(rec.s, rec.r) + (ans ? '\nGew\u00e4hlt: ' + cardTxt(ans.s, ans.r) : ''); };
      if (!ans) return;
      $('#lqNext', root).onclick = function () { Q = App.leadQ = gen(); draw(); };
      App.bindAna(root, function () { return App.newBoard(Q.h, { board: Q.board, dealer: Q.dealer, vul: Q.vul, auction: Q.auction, notes: Q.notes, contract: Q.c, source: 'Ausspiel' }); });
      var out = $('#lqOut', root);
      var sameCard = ans.s === rec.s && ans.r === rec.r, sameSuit = ans.s === rec.s;
      var o = (sameCard ? App.explBox('<span class="okc">\u2713 Genau die Regelkarte: ' + B.cardHTML(rec.s, rec.r) + '</span>', rec.expl, rec.refs, 'ok')
        : App.explBox((sameSuit ? 'Richtige Farbe, aber nach eurer Absprache die ' : 'Nach den Ausspielregeln: ') + B.cardHTML(rec.s, rec.r) + ' (du: ' + B.cardHTML(ans.s, ans.r) + ')', rec.expl, rec.refs, sameSuit ? 'warn' : 'bad'));
      var alt = rec.ranking.slice(1, 3).filter(function (x) { return x.reasons.length; }).map(function (x) { return B.SUITS[x.s] + ': ' + x.reasons.join('; '); });
      if (alt.length) o += '<p class="small muted">Andere Farben: ' + App.txt(alt.join(' \u00b7 ')) + '</p>';
      o += App.fold('lqAlle', 'Alle H\u00e4nde und jedes Ausspiel im Vergleich', '<div id="lqDD"><span class="spin"></span> rechnet alle Ausspiele durch \u2026</div><div style="margin-top:12px">' + B.dealHTML(Q.h, { dealer: Q.dealer }) + '</div>', App.wide());
      out.innerHTML = o;
      if (!Q.counted) { score.n++; if (sameCard) score.rule++; Q.counted = true; }
      $('#lqPlay', root).onclick = function () { var bd = App.newBoard(Q.h, { board: Q.board, dealer: Q.dealer, vul: Q.vul, auction: Q.auction, notes: Q.notes, contract: Q.c, source: 'Ausspiel-Quiz' }); bd.auctionBy = 'system'; App.setBoard(bd); App.playState = null; App.nextPlayMode = 'def'; App.go('spiel'); };
      var need = Q.c.level + 6;
      App.DD.moves(Q.h, Q.c.strain, L, [], 60000).then(function (res) {
        if (!isAlive() || !Q.answer) return;
        var defT = res.map(function (m) { var declNS = (Q.c.declarer & 1) === 0; var declT = declNS ? m.ns : 13 - m.ns; return { s: m.s, r: m.r, def: 13 - declT, decl: declT }; });
        var bestDef = Math.max.apply(null, defT.map(function (x) { return x.def; }));
        var mine = defT.filter(function (x) { return x.s === ans.s && x.r === ans.r; })[0];
        if (mine && mine.def === bestDef && !Q.ddCounted) { score.dd++; Q.ddCounted = true; }
        var bySuit = [0, 1, 2, 3].map(function (s) { var xs = defT.filter(function (x) { return x.s === s; }); if (!xs.length) return ''; return '<div><b class="s' + s + '">' + B.SUITS[s] + '</b> ' + xs.map(function (x) { var cl = x.def === bestDef ? 'okc' : x.decl >= need ? 'err' : ''; return '<span class="' + cl + '" title="Gegenspieler bekommen ' + x.def + ' Stiche">' + B.RANK_DE[x.r] + '<sub>' + x.def + '</sub></span>'; }).join(' ') + '</div>'; }).join('');
        var verdict = mine ? (mine.decl >= need ? 'Mit deinem Ausspiel erf\u00fcllt der Alleinspieler bei bestem Spiel (' + mine.decl + ' Stiche).' : 'Mit deinem Ausspiel f\u00e4llt der Kontrakt bei bestem Spiel (' + mine.decl + ' Stiche f\u00fcr den Alleinspieler).') : '';
        $('#lqDD', root).innerHTML = '<p style="margin-top:0">' + esc(verdict) + ' Das beste Ausspiel bringt den Gegenspielern ' + bestDef + ' Stiche.</p>' + bySuit +
          '<p class="muted">Die kleine Zahl sind die Stiche f\u00fcr die Gegenspieler nach diesem Ausspiel. Der Rechner kennt alle Karten. Am Tisch ist die Regel auf lange Sicht die beste Wahl.</p>';
      }).catch(function (e) { var x = $('#lqDD', root); if (x) x.textContent = 'Analyse nicht m\u00f6glich: ' + e.message; });
    }
    if (!Q) { root.innerHTML = '<p class="err">Kein Blatt gefunden.</p>'; return; }
    draw();
  }

  // ---------- Markierungs-Quiz ----------
  function lens(m) { return B.popcnt(m); }
  function spots(m) { return B.ranksOf(m).filter(function (r) { return r < 9; }); }
  function genSignal(kind) {
    var sig = App.settings.sig;
    for (var tries = 0; tries < 5000; tries++) {
      var h = B.randomDeal(), d = 2; // S\u00fcd spielt
      var tr = 4, best = -1;
      for (var s = 0; s < 4; s++) { var f = lens(h[0][s]) + lens(h[2][s]); if (f >= 8 && (best < 0 || f > lens(h[0][best]) + lens(h[2][best]))) best = s; }
      if (best >= 0 && Math.random() < 0.6) tr = best;
      var c = { level: tr === 4 ? 3 : best <= 1 ? 4 : 5, strain: tr, declarer: d, dbl: '' };
      if (kind === 'att') {
        // West spielt K aus K D (ohne A), du bist Ost
        for (var s1 = 0; s1 < 4; s1++) {
          var w = h[3][s1], e = h[1][s1];
          if (s1 === tr || !(w & (1 << 11)) || !(w & (1 << 10)) || (w & (1 << 12)) || lens(w) < 3) continue;
          if (lens(e) < 2 || spots(e).length < 2) continue;
          var pos = !!(e & (1 << 12)) || !!(e & (1 << 9)) || (tr < 4 && lens(e) === 2 && lens(h[1][tr]) > 0);
          var why0 = e & (1 << 12) ? 'Du hast das Ass: Partner soll weiterspielen.' : e & (1 << 9) ? 'Du hast den Buben: zusammen mit Partners K D ist die Farbe gut.' : pos ? 'Double mit Trumpf: du willst einen Schnapper.' : 'Keine Figur, die hilft: Partner soll lieber wechseln.';
          var ac = Play.attitudeCard(e, pos, sig);
          if (!ac) continue;
          return { kind: kind, h: h, c: c, you: 1, trick: [{ p: 3, s: s1, r: 11 }], q: 'Partner (West) spielt ' + cardTxt(s1, 11) + ' aus (K von K D). Der Tisch legt zu. Welche Karte gibst du?', ans: { s: s1, r: ac.card }, why: why0 + ' ' + ac.why, refs: ['AM-MARK-02', 'AM-MARK-01'], dummyCard: lowest(h[0][s1]) };
        }
      } else if (kind === 'count') {
        // SA: Tisch (Nord) hat lange Farbe ohne A; S\u00fcd spielt klein Richtung Tisch, du bist West
        if (tr !== 4) continue; c.strain = 4; c.level = 3;
        for (var s2 = 0; s2 < 4; s2++) {
          var n = h[0][s2], wst = h[3][s2];
          if (lens(n) < 5 || (n & (1 << 12)) || !(n & (1 << 11)) || !(n & (1 << 10)) || !h[2][s2]) continue;
          if (lens(wst) < 2 || lens(wst) > 5 || spots(wst).length < 2 || (wst & (1 << 12))) continue;
          var cc = Play.countCard(wst, sig); if (!cc) continue;
          return { kind: kind, h: h, c: c, you: 3, trick: [{ p: 2, s: s2, r: lowest(h[2][s2]) }], q: 'Der Alleinspieler (S\u00fcd) spielt klein ' + B.SUITS[s2] + ' Richtung Tisch (K D \u2026 ohne Ass). Partner braucht deine L\u00e4nge, um das Ass richtig zu ducken. Welche Karte gibst du?', ans: { s: s2, r: cc.card }, why: cc.why + '.', refs: ['AM-MARK-03', 'GS-SA-04'] };
        }
      } else {
        // Abwurf: S\u00fcd zieht eine Farbe, in der du (Ost) blank bist
        for (var s3 = 0; s3 < 4; s3++) {
          if (h[1][s3] || s3 === tr || !h[2][s3]) continue;
          var want = -1, bh = 0;
          for (var x = 0; x < 4; x++) { if (x === s3 || x === tr) continue; var hp = B.suitHcp(h[1][x]); if (hp >= 5 && lens(h[1][x]) >= 3 && hp > bh) { bh = hp; want = x; } }
          if (want < 0) continue;
          var ds = Play.discardSignal(h[1], s3, tr, want, sig); if (!ds) continue;
          var topS = B.ranksOf(h[2][s3])[0];
          return { kind: kind, h: h, c: c, you: 1, trick: [{ p: 2, s: s3, r: topS }, { p: 3, s: s3, r: lowest(h[3][s3]) || 0 }, { p: 0, s: s3, r: lowest(h[0][s3]) }].filter(function (t) { return h[t.p][t.s] & (1 << t.r); }), q: 'S\u00fcd spielt ' + cardTxt(s3, topS) + '. Du (Ost) hast kein ' + B.SUITS[s3] + ' mehr und musst abwerfen. Partner soll sp\u00e4ter ' + B.SUITS[want] + ' spielen. Welche Karte wirfst du ab?', ans: { s: ds.s, r: ds.r }, why: ds.why + '.', refs: [ds.ref, 'GS-SA-06'] };
        }
      }
    }
    return null;
  }
  function lowest(m) { var r = B.ranksOf(m); return r.length ? r[r.length - 1] : null; }
  App.leadQuiz = function (r, a) { return leadQuiz(r, a); }; App.signalQuiz = function (r) { return signalQuiz(r); };
  function signalQuiz(root) {
    var S = App.sigQ || (App.sigQ = { kind: 'att', task: null, score: [0, 0] });
    function next() { S.task = genSignal(S.kind); S.answer = null; draw(); }
    function draw() {
      var T = S.task;
      var kinds = [['att', 'Positiv / negativ'], ['count', 'L\u00e4ngenmarke'], ['disc', 'Abwurf']];
      var h = '<div><div><div class="row" style="margin-bottom:10px;justify-content:space-between"><div class="seg">' + kinds.map(function (k) { return '<button data-k="' + k[0] + '" class="' + (S.kind === k[0] ? 'on' : '') + '">' + k[1] + '</button>'; }).join('') + '</div><span class="small muted">' + S.score[0] + ' von ' + S.score[1] + ' richtig</span></div>';
      if (!T) { root.innerHTML = h + '<div class="panel err">Keine passende Situation gefunden. <button class="btn sm" id="sqN">Nochmal</button></div></div></div>'; bind(); return; }
      var you = T.you, d = T.c.declarer, dummy = (d + 2) & 3;
      var trick = T.trick.slice();
      if (T.kind === 'att' && T.dummyCard != null) trick.push({ p: 0, s: T.trick[0].s, r: T.dummyCard });
      var felt = '<div class="felt" style="min-height:150px">' + trick.map(function (c) { return '<div class="slot s' + 'NESW'[c.p] + '"><span class="s' + c.s + '">' + B.SUITS[c.s] + B.RANK_DE[c.r] + '</span></div>'; }).join('') + '<div class="mid"><b>' + B.contractHTML(T.c) + '</b></div></div>';
      var handNoTrick = T.h.map(function (hh) { return hh.slice(); }); trick.forEach(function (c) { handNoTrick[c.p][c.s] &= ~(1 << c.r); });
      var ans = S.answer;
      var led = trick[0].s, yourHand = handNoTrick[you];
      h += '<div><p class="quiz-q">' + App.txt(T.q) + '</p><div class="grid2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">' + B.handHTML(handNoTrick[dummy], { title: B.SEAT_NAMES[dummy] + ' (Tisch)', info: false }) + felt + '</div>' +
        B.handHTML(yourHand, { title: B.SEAT_NAMES[you] + ' (du)', clickable: !ans, info: false, legal: function (s) { return !yourHand[led] || s === led; }, mark: ans ? function (s, r) { return (s === ans.s && r === ans.r) || (s === T.ans.s && r === T.ans.r); } : null }) + '<div id="sqOut"></div></div></div><div>' + sigPanel() + '</div></div>';
      root.innerHTML = h; bind();
      App.$$('.card-btn', root).forEach(function (b) { b.onclick = function () { if (b.classList.contains('dim')) return; S.answer = { s: +b.getAttribute('data-s'), r: +b.getAttribute('data-r') }; S.score[1]++; if (S.answer.s === T.ans.s && S.answer.r === T.ans.r) S.score[0]++; draw(); }; });
      App.fbContext = function () { return 'Markierungs-Quiz (' + T.kind + '): ' + T.q + '\nBlatt: ' + B.dealToPBN(T.h) + '\nErwartet: ' + cardTxt(T.ans.s, T.ans.r) + ' \u2013 ' + T.why + (ans ? '\nGew\u00e4hlt: ' + cardTxt(ans.s, ans.r) : ''); };
      if (ans) {
        var ok = ans.s === T.ans.s && ans.r === T.ans.r;
        $('#sqOut', root).innerHTML = (ok ? App.explBox('<span class="okc">\u2713 Richtig: ' + B.cardHTML(T.ans.s, T.ans.r) + '</span>', T.why, T.refs, 'ok') : App.explBox('Nach eurer Absprache: ' + B.cardHTML(T.ans.s, T.ans.r) + ' (du: ' + B.cardHTML(ans.s, ans.r) + ')', T.why, T.refs, 'bad')) +
          '<details style="margin-top:8px"><summary class="small">Alle vier H\u00e4nde</summary>' + B.dealHTML(T.h, {}) + '</details><div class="row" style="margin-top:10px"><button class="btn pri" id="sqN">N\u00e4chste Aufgabe</button>' + App.anaBtn + '</div>';
        bind(); App.bindAna(root, function () { return App.newBoard(T.h, { board: 3, dealer: 2, vul: 'None', source: 'Markieren' }); });
      }
    }
    function bind() {
      App.$$('.seg button[data-k]', root).forEach(function (b) { b.onclick = function () { S.kind = b.getAttribute('data-k'); next(); }; });
      var n = $('#sqN', root); if (n) n.onclick = next;
    }
    if (!S.task) next(); else draw();
  }

})(window);
