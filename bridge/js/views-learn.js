/* Lernen: der Kurs (Reihenfolge in kurs.js), Lektionen Schritt f\u00fcr Schritt, \u00dcbungen mit immer neuen Bl\u00e4ttern, Fortschritt */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, Bidder = G.Bidder, Play = G.Play, L = G.Learn, $ = App.$, esc = App.esc;
  var has = function (m, r) { return !!(m & (1 << r)); };

  // ---------- Fortschritt ----------
  var prog = App.store.get('learn', {});
  function rec(id) { return prog[id] || { n: 0, ok: 0, streak: 0 }; }
  function note(id, ok) { var r = prog[id] = rec(id); r.n++; if (ok) { r.ok++; r.streak++; } else r.streak = 0; r.last = Date.now(); App.store.set('learn', prog); }
  function state(id) { var r = rec(id); return r.streak >= 3 ? 'done' : r.n ? 'busy' : 'new'; }
  function chapProg(c) { return c.L.filter(function (l) { return state(l.id) === 'done'; }).length; }

  // ---------- Themenbl\u00e4tter: ganze Bl\u00e4tter passend zur Lektion ----------
  function comb(h, s) { return h[0][s] | h[2][s]; }
  function nsLen(h, s) { return B.popcnt(h[0][s]) + B.popcnt(h[2][s]); }
  var THEMES = {
    sa: { t: 'SA-Kontrakt als Alleinspieler', pre: function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 23; }, post: function (h, c) { return c.strain === 4 && c.level >= 2; } },
    trumpf: { t: 'Farbkontrakt als Alleinspieler', pre: function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 21; }, post: function (h, c) { return c.strain < 4 && c.level >= 2 && nsLen(h, c.strain) >= 8; } },
    kurz: { t: 'Farbkontrakt mit Schnapper am Tisch', pre: function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 20; }, post: function (h, c) { if (c.strain >= 4 || B.popcnt(h[0][c.strain]) < 3 || B.popcnt(h[0][c.strain]) > B.popcnt(h[2][c.strain])) return false; for (var s = 0; s < 4; s++) if (s !== c.strain && B.popcnt(h[0][s]) <= 1 && B.popcnt(h[2][s]) >= 3 && B.topHonors(h[2][s], 3) < 3) return true; return false; } },
    schnitt: { t: 'Blatt mit einem Schnitt', pre: function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 22; }, post: function (h, c) { if (c.level < 2) return false; for (var s = 0; s < 4; s++) { var m = comb(h, s); if (has(m, 12) && has(m, 10) && !has(m, 11) && nsLen(h, s) >= 6 && nsLen(h, s) <= 9 && ((has(h[0][s], 12) && has(h[0][s], 10)) || (has(h[2][s], 12) && has(h[2][s], 10))) && B.popcnt(h[0][s]) >= 2 && B.popcnt(h[2][s]) >= 2) return true; } return false; } },
    expass: { t: 'Blatt mit einem Expass', pre: function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 22; }, post: function (h, c) { if (c.level < 2) return false; for (var s = 0; s < 4; s++) { var m = comb(h, s); if (s !== c.strain && has(m, 11) && !has(m, 12) && !has(m, 10) && B.popcnt(h[0][s]) >= 2 && B.popcnt(h[2][s]) >= 2) return true; if (has(m, 12) && has(m, 10) && !has(m, 11) && has(h[0][s], 12) !== has(h[0][s], 10) && B.popcnt(h[0][s]) >= 2 && B.popcnt(h[2][s]) >= 2) return true; } return false; } },
    ducken: { t: '3SA mit nur einem Stopper', pre: function (h) { var p = B.hcp(h[0]) + B.hcp(h[2]); return p >= 24 && p <= 29; }, post: function (h, c) { if (c.strain !== 4 || c.level < 3) return false; var Ld = Play.recommendLead(h[3], c, [], 0, 3, App.settings.sig), s = Ld.s, m = comb(h, s); return B.popcnt(h[3][s]) >= 5 && has(m, 12) && !has(m, 11) && nsLen(h, s) <= 5 && nsLen(h, s) >= 4; } },
    gegSA: { def: true, t: 'Gegenspiel gegen SA', pre: function (h) { return B.hcp(h[1]) + B.hcp(h[3]) >= 23; }, post: function (h, c) { return c.strain === 4 && c.declarer === 1 && c.level >= 2; } },
    gegFarbe: { def: true, t: 'Gegenspiel gegen einen Farbkontrakt', pre: function (h) { return B.hcp(h[1]) + B.hcp(h[3]) >= 21; }, post: function (h, c) { return c.strain < 4 && c.declarer === 1 && c.level >= 2; } },
    mini: { t: 'Mini-Bridge', mini: true }
  };
  function themeDeal(key) {
    var th = THEMES[key];
    if (th.mini) { var hm = B.dealWhere(function (d) { var p = B.hcp(d[0]) + B.hcp(d[2]); return p >= 22 && B.hcp(d[2]) >= B.hcp(d[0]); }); return { h: hm, dealer: 2, vul: 'None', board: 1, mini: true }; }
    for (var i = 0; i < 4000; i++) {
      var h = B.randomDeal(); if (!th.pre(h)) continue;
      var num = 1 + Math.floor(Math.random() * 16), d = B.dealerOf(num), v = B.vulOf(num);
      var r = th.def ? Bidder.bidDeal(h, d, App.settings.bid, v) : App.bidSide(h, d, v, 0), c = B.finalContract(r.auction, d);
      if (!c) continue;
      if (!th.def && c.declarer === 0) { h = [h[2], h[3], h[0], h[1]]; d = (d + 2) & 3; r = App.bidSide(h, d, v, 0); c = B.finalContract(r.auction, d); if (!c || c.declarer !== 2) continue; }
      if (!th.def && c.declarer !== 2) continue;
      if (!th.post(h, c)) continue;
      return { h: h, dealer: d, vul: v, board: num, r: r, c: c };
    }
    return null;
  }

  // ---------- Aufgaben darstellen ----------
  function boardsHTML(bs) { return bs && bs.length ? '<div class="lboards">' + bs.map(function (b) { return '<div class="lboard"><div class="lb">' + esc(b.label) + '</div>' + b.html + '</div>'; }).join('') + '</div>' : ''; }
  // Kurzaufgabe (Auswahl); onDone(ok)
  function renderMC(box, t, onDone, onNext) {
    function draw() {
      var ans = t.answer != null;
      box.innerHTML = boardsHTML(t.boards) + (t.note ? '<p class="small muted">' + App.txt(t.note) + '</p>' : '') + '<p class="quiz-q">' + App.txt(t.q) + '</p><div class="lopts">' + t.opts.map(function (o, i) { return '<button class="lopt' + (ans ? (i === t.correct ? ' right' : i === t.answer ? ' wrong' : '') : '') + '" data-i="' + i + '"' + (ans ? ' disabled' : '') + '>' + App.txt(o) + '</button>'; }).join('') + '</div>' +
        (ans ? App.explBox(t.answer === t.correct ? '<span class="okc">\u2713 Richtig</span>' : 'Richtig ist: ' + App.txt(t.opts[t.correct]), t.why, [], t.answer === t.correct ? 'ok' : 'bad') + (t.reveal ? '<div class="panel" style="padding:10px 14px"><div class="small muted">Die Karten der Gegner</div>' + t.reveal + '</div>' : '') + '<div class="row" style="margin-top:10px"><button class="btn pri" data-next>N\u00e4chste Aufgabe</button></div>' : '');
      App.$$('.lopt', box).forEach(function (b) { b.onclick = function () { t.answer = +b.getAttribute('data-i'); onDone(t.answer === t.correct); draw(); }; });
      var n = box.querySelector('[data-next]'); if (n) { n.onclick = onNext; n.focus(); }
    }
    draw();
  }
  // Reizaufgabe an einem Zufallsblatt
  function renderBid(box, drillId, onDone, onNext) {
    var dr = App.DRILLS.filter(function (d) { return d.id === drillId; })[0];
    box.innerHTML = '<p class="muted"><span class="spin"></span> suche ein passendes Blatt \u2026</p>';
    setTimeout(function () {
      var t = App.genDrill(dr);
      if (!t) { box.innerHTML = '<p class="err">Kein passendes Blatt gefunden. <button class="btn sm" data-next>Nochmal</button></p>'; box.querySelector('[data-next]').onclick = onNext; return; }
      var a = t.full.auction.slice(0, t.idx), sys = t.full.notes[t.idx];
      function draw() {
        var ans = t.answer != null;
        var h = '<p class="small muted" style="margin:0 0 6px">' + App.txt(dr.d) + ' \u00b7 ' + esc(App.boardInfo(t)) + '</p><div class="grid2 hbid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)"><div>' + B.handHTML(t.h[2], { title: 'S\u00fcd (du)' }) + '</div><div>' + B.auctionHTML(ans ? a.concat([t.answer]) : a, t.dealer, { next: ans ? null : 1, highlight: function (i) { return i === t.idx; } }) + '</div></div>';
        if (!ans) h += '<p class="quiz-q">Was reizt du?</p>' + App.bidboxHTML(a, t.dealer);
        else h += (t.answer === sys.bid ? App.explBox('<span class="okc">\u2713 Richtig: ' + B.bidHTML(sys.bid) + '</span>', sys.expl, sys.refs, 'ok') : App.explBox('Nach eurem System: ' + B.bidHTML(sys.bid) + ' (du: ' + B.bidHTML(t.answer) + ')', sys.expl, sys.refs, 'bad')) + '<div class="row" style="margin-top:10px"><button class="btn pri" data-next>N\u00e4chste Aufgabe</button><button class="btn" data-full>Alle H\u00e4nde</button>' + App.anaBtn + '</div><div data-fullout></div>';
        box.innerHTML = h;
        App.$$('.bidbox [data-bid]', box).forEach(function (b) { b.onclick = function () { t.answer = b.getAttribute('data-bid'); onDone(t.answer === sys.bid); draw(); }; });
        if (ans) {
          box.querySelector('[data-next]').onclick = onNext;
          App.bindAna(box, function () { return App.newBoard(t.h, { board: t.board, dealer: t.dealer, vul: t.vul, source: '\u00dcben' }); });
          box.querySelector('[data-full]').onclick = function () { box.querySelector('[data-fullout]').innerHTML = '<div style="margin-top:12px">' + B.dealHTML(t.h, { dealer: t.dealer }) + B.auctionHTML(t.full.auction, t.dealer) + App.callLogHTML(t.full.auction, t.dealer, t.full.notes) + '</div>'; };
        }
        App.fbContext = function () { return 'Lernen, Reizaufgabe ' + dr.t + '\nBlatt: ' + B.dealToPBN(t.h) + ', Teiler ' + B.SEAT_NAMES[t.dealer] + '\nReizung bis S\u00fcd: ' + a.map(B.bidText).join(' ') + '\nSystem: ' + B.bidText(sys.bid) + (t.answer ? ', Antwort: ' + B.bidText(t.answer) : ''); };
      }
      draw();
    }, 20);
  }
  // ganzes Blatt zum Thema
  function renderDeal(box, key, lesson) {
    var th = THEMES[key];
    box.innerHTML = '<p class="muted"><span class="spin"></span> gibt ein passendes Blatt \u2026</p>';
    setTimeout(function () {
      var t = themeDeal(key);
      if (!t) { box.innerHTML = '<p class="err">Kein passendes Blatt gefunden. <button class="btn sm" data-again>Nochmal</button></p>'; box.querySelector('[data-again]').onclick = function () { renderDeal(box, key, lesson); }; return; }
      function start(c, auction, notes, mode) {
        var bd = App.newBoard(t.h, { board: t.board, dealer: t.dealer, vul: t.vul, auction: auction, notes: notes, contract: c, source: lesson.id ? 'Lektion: ' + lesson.t : lesson.t });
        bd.auctionBy = 'system'; App.setBoard(bd); App.playState = null; App.nextPlayMode = mode; App.playReturn = { hash: lesson.id ? 'lernen/' + lesson.id + '/ueben' : lesson.zurueck, label: lesson.t }; App.go('spiel');
      }
      if (t.mini) {
        var pN = B.hcp(t.h[0]), pS = B.hcp(t.h[2]);
        box.innerHTML = '<p class="small" style="margin-top:0">Mini-Bridge: Nord sagt ' + pN + ' Punkte an, Ost ' + B.hcp(t.h[1]) + ', du (S\u00fcd) ' + pS + ', West ' + B.hcp(t.h[3]) + '. Eure Seite hat ' + (pN + pS) + ', du bist Alleinspieler. Der Tisch wird aufgedeckt.</p>' + boardsHTML([{ label: 'Tisch (Nord)', html: B.handHTML(t.h[0], {}) }, { label: 'Du (S\u00fcd)', html: B.handHTML(t.h[2], {}) }]) +
          '<p class="quiz-q">Welchen Kontrakt sagst du an?</p><div class="row"><select data-st>' + [4, 0, 1, 2, 3].map(function (s) { return '<option value="' + s + '">' + (s === 4 ? 'ohne Trumpf (SA)' : 'Trumpf ' + B.SUIT_NAMES_DE(s)) + '</option>'; }).join('') + '</select><select data-lv><option value="t">Teilkontrakt (7 Stiche)</option><option value="v">Vollspiel</option></select><button class="btn pri" data-go>Ansagen und spielen</button><button class="btn" data-again>Anderes Blatt</button>' + App.anaBtn + '</div>';
        box.querySelector('[data-go]').onclick = function () { var st = +box.querySelector('[data-st]').value, v = box.querySelector('[data-lv]').value === 'v'; start({ level: v ? (st === 4 ? 3 : st <= 1 ? 4 : 5) : 1, strain: st, declarer: 2, dbl: '' }, null, null, 'decl'); };
      } else {
        var c = t.c, def = !!th.def;
        box.innerHTML = '<p class="small" style="margin-top:0"><b>' + esc(th.t) + '.</b> ' + esc(App.boardInfo(t)) + '. ' + (def ? 'Du sitzt auf S\u00fcd und spielst aus. Ost ist Alleinspieler in ' : 'Du bist Alleinspieler auf S\u00fcd in ') + B.contractHTML(c).replace(/ von .*$/, '') + '.</p>' +
          '<div class="grid2">' + (def ? '<div>' + B.handHTML(t.h[2], { title: 'S\u00fcd (du)' }) + '</div>' : '<div>' + boardsHTML([{ label: 'Tisch (Nord)', html: B.handHTML(t.h[0], {}) }, { label: 'Du (S\u00fcd)', html: B.handHTML(t.h[2], {}) }]) + '</div>') + '<div>' + B.auctionHTML(t.r.auction, t.dealer) + (def ? '' : '<p class="small muted">Ost und West passen in dieser \u00dcbung.</p>') + '</div></div>' +
          '<p class="small">' + (def ? '\u00dcberlege zuerst: Was verr\u00e4t die Reizung? Welche Farbe, welche Karte?' : 'Mach zuerst deinen Plan: ' + (c.strain === 4 ? 'Gewinner z\u00e4hlen, fehlende Stiche suchen.' : 'Verlierer z\u00e4hlen, dann \u00fcber das Trumpfziehen entscheiden.')) + '</p>' +
          '<div class="row"><button class="btn pri" data-go>Blatt spielen</button><button class="btn" data-again>Anderes Blatt</button>' + App.anaBtn + '</div>';
        box.querySelector('[data-go]').onclick = function () { start(c, t.r.auction, t.r.notes, def ? 'def' : 'decl'); };
      }
      App.bindAna(box, function () { return App.newBoard(t.h, { board: t.board, dealer: t.dealer, vul: t.vul, source: lesson.t }); });
      box.querySelector('[data-again]').onclick = function () { renderDeal(box, key, lesson); };
      App.fbContext = function () { return 'Lernen, Themenblatt ' + key + '\nBlatt: ' + B.dealToPBN(t.h); };
    }, 20);
  }

  // ---------- \u00dcbungsbereich einer Lektion ----------
  function practice(root, lesson, isAlive) {
    var quick = lesson.tasks.filter(function (t) { return typeof t === 'string' || t.bid; });
    var deals = lesson.tasks.filter(function (t) { return t.deal; }), embeds = lesson.tasks.filter(function (t) { return t.embed; }), tabs = [];
    if (quick.length) tabs.push(['quick', 'Fragen']);
    (lesson.karten || []).forEach(function (k, i, a) { tabs.push(['karten:' + k, a.length > 1 ? 'Karten ' + (i + 1) : 'Karten\u00fcbung']); });
    deals.forEach(function (d) { tabs.push(['deal:' + d.deal, d.deal === 'mini' ? 'Mini-Bridge spielen' : 'Ganzes Blatt']); });
    embeds.forEach(function (e) { tabs.push(['embed:' + e.embed, e.embed === 'lead' ? 'Ausspiel am Blatt' : 'Markieren am Blatt']); });
    var cur = App.learnTab && tabs.some(function (t) { return t[0] === App.learnTab[lesson.id]; }) ? App.learnTab[lesson.id] : tabs[0][0];
    root.innerHTML = (tabs.length > 1 ? '<div class="seg" data-tabs style="margin-bottom:14px">' + tabs.map(function (t) { return '<button type="button" data-t="' + t[0] + '"' + (t[0] === cur ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>' : '') + '<div data-task></div><p class="small muted" data-score style="margin-top:18px"></p>';
    var box = root.querySelector('[data-task]'), lastKey = '';
    function score() { var r = rec(lesson.id); root.querySelector('[data-score]').innerHTML = r.n ? r.ok + ' von ' + r.n + ' richtig' + (r.streak >= 3 ? ' \u00b7 <span class="okc">Das sitzt \u2713</span>' : r.streak ? ' \u00b7 ' + r.streak + ' in Folge' : '') : 'Nach drei richtigen in Folge gilt die Lektion als geschafft.'; }
    function done(ok) { note(lesson.id, ok); score(); }
    function next() {
      App.DD.cancelPlay();
      if (cur === 'quick') {
        var t = quick[Math.floor(Math.random() * quick.length)], k = 0;
        while (quick.length > 1 && JSON.stringify(t) === lastKey && k++ < 5) t = quick[Math.floor(Math.random() * quick.length)];
        lastKey = JSON.stringify(t);
        if (typeof t === 'string') { var task = L.gen[t](); App.fbContext = function () { return 'Lernen, Lektion ' + lesson.t + ' [lektion:' + lesson.id + ']\nAufgabe: ' + task.q + '\nAntworten: ' + task.opts.join(' | ') + '\nRichtig: ' + task.opts[task.correct]; }; renderMC(box, task, done, next); }
        else renderBid(box, t.bid, done, next);
      } else if (cur.indexOf('karten:') === 0) App.miniSpiel(box, cur.slice(7), done);
      else if (cur.indexOf('deal:') === 0) renderDeal(box, cur.slice(5), lesson);
      else if (cur === 'embed:lead') App.leadQuiz(box, isAlive);
      else App.signalQuiz(box);
    }
    App.$$('[data-tabs] button', root).forEach(function (b) { b.onclick = function () { cur = b.getAttribute('data-t'); (App.learnTab || (App.learnTab = {}))[lesson.id] = cur; App.$$('[data-tabs] button', root).forEach(function (x) { x.classList.toggle('on', x === b); }); next(); }; });
    score(); next();
  }
  App.lern = { MC: renderMC, bid: renderBid, deal: renderDeal, THEMES: THEMES, rec: rec, note: note, state: state };

  // Wo geht es weiter? Zuerst die zuletzt ge\u00f6ffnete Lektion, sonst die n\u00e4chste, die noch nicht sitzt
  App.weiter = function () {
    var last = L.map[App.store.get('lektion', '')], neu = !last && !L.order.some(function (l) { return rec(l.id).n; });
    if (last && last.teilVon) last = L.map[last.teilVon];
    if (last && state(last.id) !== 'done') return { l: last, neu: false };
    var i = last ? L.order.indexOf(last) : -1, off = function (l) { return state(l.id) !== 'done'; };
    return { l: L.order.slice(i + 1).filter(off)[0] || L.order.filter(off)[0] || L.order[0], neu: neu };
  };

  // ---------- Ansichten ----------
  App.views.lernen = function (el, args) {
    var alive = true; App.leave = function () { alive = false; App.DD.cancelPlay(); };
    var lesson = L.map[args[0]];
    if (lesson) return lessonView(el, lesson, args[1] === 'ueben', function () { return alive; });
    var n = App.weiter(), done = L.order.filter(function (l) { return state(l.id) === 'done'; }).length;
    el.innerHTML = '<h1>Lernen</h1><h2 class="sech" style="margin-top:0">Ich m\u00f6chte \u2026 lernen</h2><div class="chips hscroll">' + L.ziele.map(function (z) { return '<a class="chip" href="#lernen/' + z[1] + '">' + z[0] + '</a>'; }).join('') + '</div>' +
      '<div class="lhead" style="margin-top:34px"><div><h2 class="sech" style="margin:0 0 8px">Der Kurs, Schritt f\u00fcr Schritt</h2><div class="lbar"><i style="width:' + Math.round(done / L.order.length * 100) + '%"></i></div><p class="small muted" style="margin:.4em 0 0">' + (done ? done + ' von ' + L.order.length + ' Themen sitzen' : L.order.length + ' kurze Themen, jedes mit \u00dcbungen') + '</p></div><a class="btn pri" href="#lernen/' + n.l.id + '">' + (n.neu ? 'Anfangen' : 'Weiter: ' + App.txt(n.l.t)) + '</a></div>' +
      '<div class="lpath">' + L.kurs.map(function (c) {
        var cp = chapProg(c);
        return App.fold('lc-' + c.id, '<span class="nr">' + c.nr + '</span><span class="lct">' + App.txt(c.t) + '<small>' + App.txt(c.d) + '</small></span><span class="lccount' + (cp === c.L.length ? ' full' : '') + '">' + cp + '/' + c.L.length + '</span>', '<div class="llist">' +
          c.L.map(function (l) { var st = state(l.id); return '<a class="lrow ' + st + '" href="#lernen/' + l.id + '"><span class="ldot">' + (st === 'done' ? '\u2713' : '') + '</span><span>' + App.txt(l.t) + '</span></a>'; }).join('') + '</div>', c.id === n.l.kap, 'lchap');
      }).join('') + '</div>';
  };
  function lessonView(el, lesson, ueben, isAlive) {
    var teil = lesson.teilVon ? L.map[lesson.teilVon] : null, haupt = teil || lesson, ch = L.kurs.filter(function (c) { return c.id === haupt.kap; })[0];
    var reihe = teil ? teil.mehr : L.order, i = reihe.indexOf(lesson), prev = reihe[i - 1], next = reihe[i + 1];
    App.store.set('lektion', lesson.id);
    var th = lesson.th;
    if (th.indexOf('\n---\n') < 0) { var bl = th.split(/\n\n+/); if (bl.length >= 3) { var cut = Math.ceil(bl.length / 2); th = bl.slice(0, cut).join('\n\n') + '\n---\n' + bl.slice(cut).join('\n\n'); } }
    var steps = App.lessonSteps(th), key = 'step-' + lesson.id, cur = Math.min(App._fold[key] || 0, steps.length - 1);
    el.innerHTML = '<div class="lesson"><p class="crumb"><a href="#lernen">Lernen</a> / ' + (teil ? '<a href="#lernen/' + teil.id + '">' + App.txt(teil.t) + '</a>' : App.txt(ch.t)) + '</p><h1>' + App.txt(lesson.t) + '</h1>' +
      '<div class="atabs" role="tablist"><button type="button" role="tab" data-m="lesen">Verstehen</button><button type="button" role="tab" data-m="ueben">\u00dcben</button></div><div id="lBody"></div>' +
      '<div class="row lnav">' + (prev ? '<a href="#lernen/' + prev.id + '"><small>Zur\u00fcck</small>' + App.txt(prev.t) + '</a>' : '<span></span>') + (next ? '<a href="#lernen/' + next.id + '" style="text-align:right"><small>Weiter</small>' + App.txt(next.t) + '</a>' : teil ? '<a href="#lernen/' + teil.id + '" style="text-align:right"><small>Zur\u00fcck zum Thema</small>' + App.txt(teil.t) + '</a>' : '') + '</div></div>';
    var body = $('#lBody', el);
    function mode(u) {
      ueben = u; App.DD.cancelPlay();
      App.$$('.atabs button', el).forEach(function (b) { var on = (b.getAttribute('data-m') === 'ueben') === u; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      if (u) practice(body, lesson, isAlive); else lesen();
    }
    App.$$('.atabs button', el).forEach(function (b) { b.onclick = function () { mode(b.getAttribute('data-m') === 'ueben'); }; });
    function lesen() {
      body.innerHTML = (lesson.club ? '<div class="clubnote"><b>Im Club anders</b>' + App.txt(lesson.club) + '</div>' : '') + '<div class="lstep md" id="lStep"></div>' +
        (lesson.mehr && lesson.mehr.length ? App.fold('mehr-' + lesson.id, 'Mehr zu diesem Thema', '<div class="llist" style="padding-left:0">' + lesson.mehr.map(function (m) { return '<a class="lrow ' + state(m.id) + '" href="#lernen/' + m.id + '"><span class="ldot">' + (state(m.id) === 'done' ? '\u2713' : '') + '</span><span>' + App.txt(m.t) + '</span></a>'; }).join('') + '</div>', false) : '') +
        (lesson.src ? '<p class="dbvsrc">Frei nach dem Unterrichtsmaterial des Deutschen Bridge-Verbands. <a target="_blank" rel="noopener" href="' + esc(lesson.src) + '">Original als PDF</a></p>' : '');
      App.fbContext = function () { return 'Lernen, Lektion [lektion:' + lesson.id + '] ' + lesson.t + '\n' + lesson.th + '\nMerke: ' + lesson.merk; };
      drawStep();
    }
    function drawStep() {
      var st = steps[cur], last = cur === steps.length - 1, box = $('#lStep', el);
      box.innerHTML = '<div class="lsteph"><span class="lstepn">' + (cur + 1) + ' von ' + steps.length + '</span><span class="ldots">' + steps.map(function (x, i) { return '<button type="button" data-go="' + i + '" class="' + (i === cur ? 'on' : i < cur ? 'was' : '') + '" aria-label="Schritt ' + (i + 1) + '"></button>'; }).join('') + '</span></div>' +
        (st.title ? '<h2>' + App.txt(st.title) + '</h2>' : '') + st.html +
        (last ? '<div class="merk"><span>Merke</span>' + App.txt(lesson.merk) + '</div>' : '') +
        '<div class="row lstepb">' + (cur ? '<button type="button" class="btn" data-go="' + (cur - 1) + '">Zur\u00fcck</button>' : '<span></span>') + (last ? '<button type="button" class="btn pri" id="lGo">Jetzt \u00fcben</button>' : '<button type="button" class="btn pri" data-go="' + (cur + 1) + '">Weiter</button>') + '</div>';
      App.$$('[data-go]', box).forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-go'); App._fold[key] = cur; drawStep(); hoch(); }; });
      var go = $('#lGo', box); if (go) go.onclick = function () { mode(true); hoch(); };
    }
    function hoch() { var r = body.getBoundingClientRect(); if (r.top < 60) window.scrollBy(0, r.top - 140); }
    mode(!!ueben);
  }
})(window);
