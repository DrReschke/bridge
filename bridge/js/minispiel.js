/* Kleine Karten\u00fcbungen: wenige Karten, ein klares Stichziel. Du spielst Nord und S\u00fcd, der Computer verteidigt perfekt.
   Trumpf: 0 \u2660, 1 \u2665, 2 \u2666, 3 \u2663, 4 ohne Trumpf. Ausspieler: 0 Nord, 1 Ost, 2 S\u00fcd, 3 West. H\u00e4nde N, O, S, W als Pik.Coeur.Karo.Treff. */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, D = G.DDS;
  var EX = {
    hoch: { t: 'Das Ass heraustreiben', d: 'Ohne Trumpf, noch f\u00fcnf Karten. Mach 4 Stiche.', w: 'Spiel zuerst Pik, bis das Ass f\u00e4llt. Die roten Asse bringen dich danach wieder ans Spiel.', trump: 4, leader: 2, goal: 4, hands: ['QJT.A.2.', '864.J.7.', 'K5.32.A.', 'A97.KQ..'] },
    kurz: { t: 'Nicht blockieren', d: 'Ohne Trumpf. Du hast \u2660A B, am Tisch liegen \u2660K D 3 2. Mach 4 Stiche.', w: 'Erst \u2660A, dann den Buben mit K\u00f6nig oder Dame \u00fcbernehmen. Nur so bleibst du am Tisch.', trump: 4, leader: 2, goal: 4, hands: ['KQ32.4..', 'T96.K9..', 'AJ.765..', '875.AQ..'] },
    laenge: { t: 'Rechtzeitig ducken', d: 'Ohne Trumpf. Am Tisch liegen \u2660A K 4 3 2, sonst f\u00fchrt kein Weg dorthin. Mach 4 Stiche.', w: 'Leg in der ersten Pik-Runde auf beiden Seiten klein. Danach sind Ass, K\u00f6nig und die kleinen Piks hoch, und mit \u2665A kommst du wieder ans Spiel.', trump: 4, leader: 2, goal: 4, hands: ['AK432...', 'QT9.KQ..', '65.A32..', 'J87.JT..'] },
    ducken: { t: 'Das Ass zur\u00fcckhalten', d: 'Ohne Trumpf, West greift mit \u2660K an. Der Tisch hat lange Karos, aber den Gegnern geh\u00f6rt \u2666A. Mach 4 Stiche.', w: 'Gib zweimal Pik ab und nimm erst die dritte Runde mit dem Ass. Kommt Ost dann mit \u2666A zu Stich, hat er kein Pik mehr.', trump: 4, leader: 3, lead: [0, 11], goal: 4, hands: ['42..KQJT9.', '965.8.A85.', 'A73.A.432.', 'KQJT8.K.7.'] },
    trumpf: { t: 'Erst Trumpf, dann die Gewinner', d: 'Pik ist Trumpf. Am Tisch liegen \u2665A K D. Mach alle 5 Stiche.', w: 'Zieh dreimal Trumpf. Danach kann niemand mehr deine Herzen stechen.', trump: 0, leader: 2, goal: 5, hands: ['J2.AKQ..', '976.4..K', 'AKQ.32..', 'T8.J98..'] },
    schnapp: { t: 'Zweimal schnappen', d: 'Pik ist Trumpf. Du hast \u2665A 3 2, am Tisch liegt nur ein Herz. Mach alle 6 Stiche.', w: '\u2665A, dann ein Herz am Tisch stechen. Mit einem Karo-Schnapper zur\u00fcck in die Hand und das letzte Herz stechen. Den Rest machen deine hohen Tr\u00fcmpfe.', trump: 0, leader: 2, goal: 6, hands: ['J2.4.765.', '976.K9.A.', 'AKQ.A32..', 'T8.QJT.K.'] },
    abwurf: { t: 'Schnell abwerfen', d: 'Pik ist Trumpf, den Gegnern geh\u00f6rt noch \u2660A. Dein Treff-Verlierer ist in Gefahr. Mach 4 Stiche.', w: 'Karo zum Ass, auf \u2666K das Treff abwerfen und erst dann Trumpf spielen.', trump: 0, leader: 2, goal: 4, hands: ['T9..AK.4', 'A3..97.K', 'KQJ..4.2', '54..86.Q'] },
    schnitt: { t: 'Der einfache Schnitt', d: 'Ohne Trumpf, vier Karten. Der K\u00f6nig sitzt g\u00fcnstig. Mach 3 Stiche.', w: 'Spiel klein Pik zur Dame, danach das Ass.', trump: 4, leader: 2, goal: 3, hands: ['AQ2.4..', '963.9..', '754.A..', 'KT8.K..'] },
    doppel: { t: 'Zweimal schneiden', d: 'Ohne Trumpf. Mach 4 Stiche. Deine Herzfiguren bringen dich zur\u00fcck in die Hand.', w: 'Pik zur 10, die verliert. Mit Herz in die Hand und noch einmal Pik, diesmal zum Buben.', trump: 4, leader: 2, goal: 4, hands: ['AJT.32..', 'K63.T9..', '542.AK..', 'Q98.QJ..'] },
    einwurf: { t: 'Der Gegner muss helfen', d: 'Pik ist Trumpf, am Tisch liegen \u2666A D. Mach 3 Stiche, ohne zu schneiden.', w: 'Gib Herz ab. Ost ist am Stich und muss Karo in die Gabel A D spielen.', trump: 0, leader: 2, goal: 3, hands: ['A.3.AQ.', '.A.K54.', 'K.4.32.', '.2.T9.5'] }
  };
  App.KARTEN = EX;
  var NAMES = ['Tisch', 'Ost', 'Du', 'West'];
  App.miniSpiel = function (root, id, onDone) {
    var X = EX[id], H, trick, leader, won, last, hist, open = false, msg, timer = null, fertig;
    function legal(p, s) { return !trick.length || s === trick[0].s || !H[p][trick[0].s]; }
    function turn() { return (leader + trick.length) & 3; }
    function left() { return H.reduce(function (n, h) { return n + h.reduce(function (a, m) { return a + B.popcnt(m); }, 0); }, 0); }
    function gewinner(t) { var b = t[0]; t.forEach(function (c) { if (c.s === b.s ? c.r > b.r : c.s === X.trump) b = c; }); return b.p; }
    function snap() { return JSON.stringify([H, trick, leader, won, last]); }
    function start() { clearTimeout(timer); H = X.hands.map(B.parseHandPBN); trick = []; leader = X.leader; won = [0, 0]; last = null; hist = []; msg = ''; fertig = false; weiter(); }
    function lege(s, r) {
      var p = turn(); H[p][s] &= ~(1 << r); trick.push({ p: p, s: s, r: r });
      if (trick.length === 4) { var w = gewinner(trick); won[w & 1]++; last = { c: trick, w: w }; trick = []; leader = w; }
    }
    function weiter() {
      if (!left() && !trick.length) { fertig = true; draw(); if (onDone) onDone(won[0] >= X.goal); return; }
      draw(); var p = turn();
      if (p === 1 || p === 3) timer = setTimeout(function () {
        if (!document.body.contains(root)) return;
        var mv;
        if (X.lead && !last && !trick.length) mv = { s: X.lead[0], r: X.lead[1] };
        else { var b = D.bestMoves(H.map(function (h) { return h.slice(); }), X.trump, leader, trick).best; mv = b.slice().sort(function (a, c) { return a.r - c.r; })[0]; }
        lege(mv.s, mv.r); weiter();
      }, trick.length ? 480 : last ? 1100 : 600);
    }
    function seat(p) {
      var du = p === 0 || p === 2, dran = turn() === p && !fertig, h = '';
      if (du || open) H[p].forEach(function (m, s) { B.ranksOf(m).forEach(function (r) { var ok = du && dran && legal(p, s); h += du ? '<button type="button" class="pcb" data-s="' + s + '" data-r="' + r + '"' + (ok ? '' : ' disabled') + ' aria-label="' + B.cardName(s, r) + '">' + B.pc(s, r) + '</button>' : B.pc(s, r); }); });
      else { var n = H[p].reduce(function (a, m) { return a + B.popcnt(m); }, 0); h = n ? '<span class="pc back"></span><small>' + n + (n > 1 ? ' Karten' : ' Karte') + '</small>' : ''; }
      return '<div class="st ' + 'nesw'[p] + (dran ? ' tr' : '') + '"' + ' style="grid-area:' + 'nesw'[p] + '"><span>' + (dran && du ? '<b>' + NAMES[p] + ' ist dran</b>' : NAMES[p]) + '</span><div class="cards">' + h + '</div></div>';
    }
    function draw() {
      var t = trick.length ? trick : last && !fertig ? last.c : [];
      root.innerHTML = '<h3>' + App.txt(X.t) + '</h3><p>' + App.txt(X.d) + '</p><div class="mini">' + seat(0) + seat(3) + seat(1) + seat(2) + '<div class="c">' + t.map(function (c) { return '<span class="k' + 'NESW'[c.p] + '"' + (trick.length ? '' : ' style="opacity:' + (c.p === last.w ? 1 : 0.45) + '"') + '>' + B.pc(c.s, c.r) + '</span>'; }).join('') + '</div></div>' +
        '<div class="row" style="justify-content:space-between;margin:12px 0"><span><b>' + won[0] + '</b> von ' + X.goal + ' Stichen</span><span class="row"><button type="button" class="btn sm" data-u' + (hist.length ? '' : ' disabled') + '>Zur\u00fcck</button><button type="button" class="btn sm" data-o aria-pressed="' + open + '">' + (open ? 'Gegner verdecken' : 'Gegner zeigen') + '</button><button type="button" class="btn sm" data-h>Tipp</button></span></div>' +
        (fertig ? App.explBox(won[0] >= X.goal ? '<span class="okc">\u2713 Geschafft: ' + won[0] + ' Stiche</span>' : 'Das waren ' + won[0] + ' Stiche, ' + X.goal + ' sind m\u00f6glich', X.w, [], won[0] >= X.goal ? 'ok' : 'warn') + '<p><button type="button" class="btn" data-n>Noch einmal</button></p>' : msg ? App.explBox('Tipp', msg, [], '') : '');
      App.$$('.pcb', root).forEach(function (b) { b.onclick = function () { hist.push(snap()); lege(+b.getAttribute('data-s'), +b.getAttribute('data-r')); weiter(); }; });
      root.querySelector('[data-u]').onclick = function () { clearTimeout(timer); var a = JSON.parse(hist.pop()); H = a[0]; trick = a[1]; leader = a[2]; won = a[3]; last = a[4]; fertig = false; draw(); };
      root.querySelector('[data-o]').onclick = function () { open = !open; draw(); };
      root.querySelector('[data-h]').onclick = function () { msg = msg ? '' : X.w; draw(); };
      var n = root.querySelector('[data-n]'); if (n) n.onclick = start;
    }
    start();
  };
  // F\u00fcr die Pr\u00fcfung: h\u00f6chste Stichzahl bei bester Verteidigung
  App.kartenPruefen = function () { return Object.keys(EX).map(function (k) { var X = EX[k], H = X.hands.map(B.parseHandPBN), t = [], l = X.leader; if (X.lead) { H[3][X.lead[0]] &= ~(1 << X.lead[1]); t = [{ p: 3, s: X.lead[0], r: X.lead[1] }]; } return [k, D.solveNS(H, X.trump, l, t), X.goal]; }); };
})(window);
