/* Reizungs-Motor: Forum D 2015 mit Club-Absprachen (Club hat Vorrang).
   suggest(auction, dealer, hand, settings) -> {bid, expl, refs} */
(function (G) {
  'use strict';
  var B = G.B;
  var SP = 0, HE = 1, DI = 2, CL = 3, NT = 4;
  var SN = ['\u2660', '\u2665', '\u2666', '\u2663', 'SA'];
  var DEFAULTS = { rkcb: '0314', weak2: 'feature', twoOverOneNT: '15-17', vs1NT: 'natural', michaels: true, unusual: true, weakJumpOvercall: true, nt2Invite: '9' };

  function bf(l, st) { return B.bidFrom(l, st); }
  function R(bid, expl, refs) { return { bid: bid, expl: expl, refs: refs || [] }; }
  function sname(st) { return SN[st]; }
  function isMajor(s) { return s === SP || s === HE; }

  // ---------- Handanalyse ----------
  function evalHand(hand) {
    var L = B.lens(hand), hcp = B.hcp(hand);
    var o = { hand: hand, L: L, hcp: hcp, lp: B.lp(hand), fl: B.fl(hand), bal: B.isBalanced(hand), semi: B.isSemiBal(hand), shape: B.shape(hand) };
    o.longest = [0, 1, 2, 3].sort(function (a, b) { return L[b] - L[a] || a - b; })[0];
    o.maxLen = L[o.longest];
    o.void = L.some(function (x) { return x === 0; });
    o.single = L.some(function (x) { return x === 1; });
    o.desc = hcp + ' F' + (o.lp ? ', ' + o.fl + ' FL' : '') + ', Verteilung ' + L.join('-') + ' (\u2660-\u2665-\u2666-\u2663)';
    return o;
  }
  function quality(m) { return B.topHonors(m, 5); } // Anzahl von A K D B 10
  function goodSuit(m, n) { return quality(m) >= (n || 2); }
  function stopper(hand, s) { return B.stopper(hand[s]); }

  // ---------- Auktions-Kontext ----------
  function analyse(auction, dealer) {
    var n = auction.length, me = (dealer + n) & 3;
    var c = { auction: auction, dealer: dealer, n: n, me: me, pd: (me + 2) & 3, lho: (me + 1) & 3, rho: (me + 3) & 3 };
    c.calls = [[], [], [], []];
    auction.forEach(function (b, i) { c.calls[(dealer + i) & 3].push({ b: b, i: i }); });
    c.opener = -1; c.openIdx = -1;
    for (var i = 0; i < n; i++) if (B.bidLevel(auction[i])) { c.opener = (dealer + i) & 3; c.openIdx = i; break; }
    c.lc = B.lastContractBid(auction);
    c.lastBid = c.lc >= 0 ? auction[c.lc] : null;
    c.lastBy = c.lc >= 0 ? (dealer + c.lc) & 3 : -1;
    c.lastRank = c.lastBid ? B.bidRank(c.lastBid) : -1;
    c.ours = []; c.theirs = [];
    for (i = 0; i < n; i++) {
      var p = (dealer + i) & 3, b = auction[i];
      if (b === 'P') continue;
      ((p & 1) === (me & 1) ? c.ours : c.theirs).push({ seat: p, b: b, i: i });
    }
    c.myBids = c.ours.filter(function (x) { return x.seat === me; });
    c.pdBids = c.ours.filter(function (x) { return x.seat === c.pd; });
    c.passedHand = c.calls[me].length > 0 && c.calls[me][0].b === 'P' && c.myBids.length === 0;
    c.position = 0; for (i = 0; i < n; i++) { if (auction[i] !== 'P') break; c.position++; } // Anzahl Passe vor Er\u00f6ffnung
    c.rhoBid = c.calls[c.rho].length ? c.calls[c.rho][c.calls[c.rho].length - 1].b : null;
    c.lastDoubled = false; c.lastRedoubled = false;
    for (i = n - 1; i > c.lc && i >= 0; i--) { if (auction[i] === 'X') c.lastDoubled = true; if (auction[i] === 'XX') c.lastRedoubled = true; }
    return c;
  }
  function can(ctx, b) {
    if (b === 'P') return true;
    if (b === 'X') { return ctx.lc >= 0 && ((ctx.lastBy & 1) !== (ctx.me & 1)) && !ctx.lastDoubled && !ctx.lastRedoubled; }
    if (b === 'XX') return ctx.lastDoubled && !ctx.lastRedoubled && ((ctx.lastBy & 1) === (ctx.me & 1));
    return B.bidRank(b) > ctx.lastRank;
  }
  function cheapest(ctx, st) { for (var l = 1; l <= 7; l++) { var b = bf(l, st); if (B.bidRank(b) > ctx.lastRank) return l; } return 8; }
  function cheapBid(ctx, st) { var l = cheapest(ctx, st); return l <= 7 ? bf(l, st) : null; }
  function atLeast(ctx, l, st) { var c = cheapest(ctx, st); return bf(Math.max(c, l), st); }
  function vulMe(ctx, vul) { return B.isVul(vul || 'None', ctx.me); }

  // ---------- Er\u00f6ffnung ----------
  function openingSuit(E) {
    var L = E.L;
    // l\u00e4ngste Farbe; bei Gleichstand 5+ die h\u00f6here; ohne 5er: UF-Regeln
    var max = E.maxLen;
    if (max >= 5) {
      var cands = [0, 1, 2, 3].filter(function (s) { return L[s] === max; });
      if (cands.length === 1) {
        var s = cands[0];
        return s;
      }
      return cands[0]; // h\u00f6here Farbe
    }
    // keine 5er Farbe
    if (L[DI] >= 4 && L[CL] >= 4) return DI;
    if (L[DI] > L[CL]) return DI;
    if (L[CL] > L[DI]) return CL;
    if (L[DI] === 3 && L[CL] === 3) return CL;
    if (L[DI] === 3 && L[CL] === 2) return DI;
    return CL;
  }
  function opening(ctx, E, set, vul) {
    var pos = ctx.position + 1, h = E.hand, L = E.L, hcp = E.hcp, fl = E.fl;
    var pt = B.playingTricks(h);
    // starke Er\u00f6ffnungen
    if ((E.bal && hcp >= 24) || (!E.bal && (fl >= 23 || pt >= 9 && hcp >= 16)))
      return R('2D', 'Benjamin 2\u2666: partieforcierend. ' + (E.bal ? 'Ausgeglichen mit ' + hcp + ' F (24+).' : 'Ab 23 FL bzw. 9 Spielstiche (' + fl + ' FL, ca. ' + pt + ' Spielstiche).') + ' Partner antwortet immer 2\u2665.', ['RZ-2KA-01', 'KV-BENJAMIN']);
    if (E.bal && hcp >= 22 && hcp <= 23)
      return R('2C', 'Benjamin 2\u2663 mit 22\u201323 F ausgeglichen: Nach Partners 2\u2666 folgt 2SA.', ['RZ-2KR-01', 'RZ-2SA-02']);
    if (!E.bal && (fl >= 20 || pt >= 8) && hcp >= 16 && E.maxLen >= 6 && quality(h[E.longest]) >= 2 && L.filter(function (x) { return x >= 4; }).length === 1)
      return R('2C', 'Benjamin 2\u2663 semiforcing: Einf\u00e4rber mit ' + E.maxLen + 'er ' + sname(E.longest) + ', ' + fl + ' FL (20\u201322) bzw. ca. ' + pt + ' Spielstiche. Partner antwortet 2\u2666, dann nennst du deine Farbe.', ['RZ-2KR-01']);
    if (E.bal && hcp >= 20 && hcp <= 21)
      return R('2N', '2SA: 20\u201321 F ausgeglichen (' + hcp + ' F).', ['RZ-ER-07', 'RZ-2SA-01']);
    var fiveMajor = L[SP] >= 5 || L[HE] >= 5;
    if (E.bal && hcp >= 15 && hcp <= 17 && !fiveMajor)
      return R('1N', '1SA: 15\u201317 F, ausgeglichen, keine 5er-Oberfarbe (' + hcp + ' F, ' + L.join('-') + '). Wer 1SA er\u00f6ffnen kann, muss es tun.', ['RZ-ER-06', 'RZ-ER-03']);
    // Normale Er\u00f6ffnungsst\u00e4rke
    var rule20 = hcp + E.shape[0] + E.shape[1] >= 20;
    var openOK = hcp >= 12 || fl >= 13 || (hcp >= 11 && rule20);
    var why = '';
    if (pos === 3 && !openOK && hcp >= 10 && (E.maxLen >= 5 && goodSuit(h[E.longest], 2) || rule20)) { openOK = true; why = ' In 3. Hand darf man mit guter Farbe leichter er\u00f6ffnen.'; }
    if (pos === 4) {
      var r15 = hcp + L[SP];
      if (openOK && r15 < 15 && hcp <= 12 && fl <= 13) return R('P', 'In 4. Hand gilt die F\u00fcnfzehnerregel: F + Pikkarten = ' + hcp + ' + ' + L[SP] + ' = ' + r15 + ' < 15, also Passe (sonst gewinnen die Gegner den Teilkontrakt).', ['RZ-ER-01', 'RZ-ER-12']);
      if (!openOK && hcp >= 10 && r15 >= 15 && E.maxLen >= 5) { openOK = true; why = ' F\u00fcnfzehnerregel erf\u00fcllt (' + r15 + ').'; }
    }
    if (openOK) {
      var st = openingSuit(E);
      var w = '1' + sname(st) + ': ' + E.desc + '.';
      if (st <= 1) w += ' Eine 5er-Oberfarbe wird zuerst genannt' + (L[0] >= 5 && L[1] >= 5 ? ', mit 5-5 in OF 1\u2660.' : '.');
      else if (E.bal && hcp >= 18) w += ' Ausgeglichen mit 18\u201319: erst 1 in Unterfarbe, dann Sprung in 2SA.';
      else if (E.bal && hcp <= 14) w += ' Ausgeglichen mit 12\u201314: 1 in Unterfarbe, danach 1SA.';
      else if (E.maxLen < 5) w += (st === CL ? ' Keine 5er-OF: Unterfarbe, bei 3-3 1\u2663.' : ' Keine 5er-OF: Unterfarbe, \u2666 l\u00e4nger oder 4-4 \u2192 1\u2666.');
      else w += ' Die l\u00e4ngste Farbe wird zuerst genannt.';
      if (hcp < 12) w += ' Mit ' + hcp + ' F nur dank ' + (rule20 ? 'Zwanzigerregel (F + L\u00e4ngen der zwei l\u00e4ngsten Farben = ' + (hcp + E.shape[0] + E.shape[1]) + ')' : 'L\u00e4ngenpunkten') + '.';
      return R(bf(1, st), w + why, st <= 1 ? ['RZ-ER-05', 'RZ-ER-03'] : ['RZ-ER-04', 'RZ-ER-03']);
    }
    // schwache Er\u00f6ffnungen
    var v = B.isVul(vul || 'None', ctx.me);
    if (hcp >= 5 && hcp <= 10 && pos !== 4 || (pos === 4 && hcp >= 9)) {
      for (var s2 = 0; s2 < 4; s2++) {
        var len = L[s2], m = h[s2];
        var top3 = B.topHonors(m, 3);
        if (len >= 8 && top3 >= 1) return R(bf(s2 <= 1 ? 4 : 4, s2), 'Sperre auf 4er-Stufe: 8er ' + sname(s2) + ' mit ' + hcp + ' F. Ziel: dem Gegner Bietraum nehmen.', ['RZ-SP-02', 'RZ-ER-11']);
        if (len === 7 && top3 >= 1 && (!v || quality(m) >= 2)) return R(bf(3, s2), 'Sperransage 3' + sname(s2) + ': 7er-Farbe mit Spitzenfigur, ' + hcp + ' F (5\u201310). Regel der 2 und 3' + (v ? ' (in Gefahr: gute Farbe n\u00f6tig)' : '') + '.', ['RZ-SP-01', 'RZ-ER-11']);
      }
      for (s2 = 0; s2 <= 1; s2++) {
        if (L[s2] === 6 && hcp >= 6 && goodSuit(h[s2], 2) && L[1 - s2] < 4 && !E.void && pos !== 4)
          return R(bf(2, s2), 'Weak Two 2' + sname(s2) + ': 6\u201310 F (' + hcp + ') mit guter 6er-' + sname(s2) + ', keine 4er in der anderen OF.', ['RZ-WT-01', 'KV-WEAKTWO']);
      }
    }
    return R('P', 'Passe: ' + E.desc + '. F\u00fcr eine Er\u00f6ffnung braucht man 12 F bzw. 13 FL; f\u00fcr Weak Two eine gute 6er-OF mit 6\u201310 F, f\u00fcr eine Sperre eine 7er-Farbe.', ['RZ-ER-01', 'RZ-ER-02']);
  }

  // ---------- Antworten auf 1 in Farbe (ohne Einmischung) ----------
  function respondTo1Suit(ctx, E, os, set) {
    var h = E.hand, L = E.L, hcp = E.hcp, fl = E.fl;
    var refs = os <= 1 ? ['RZ-ANT-OF-0' + (os === HE ? 1 : 2), 'RZ-ANT-01'] : ['RZ-ANT-UF-0' + (os === CL ? 1 : 2), 'RZ-ANT-01'];
    var pts = Math.max(fl, hcp);
    if (os <= 1) {
      var fit = L[os] >= 3;
      var fv = fit ? B.fv(h, os) : fl;
      if (fl < 6 && fv < 6) return R('P', 'Passe: ' + E.desc + '. Unter 6 Punkten antwortet man nicht.', refs);
      if (fit) {
        if (hcp >= 13 || fv >= 15) {
          // Umweg \u00fcber neue Farbe
          var ns = newSuit2over1(ctx, E, os, true);
          if (ns) return R(ns, 'Fit in ' + sname(os) + ' und ' + fv + ' FV (zu stark f\u00fcr einen Sprung ins Vollspiel): Umweg \u00fcber eine neue Farbe (forcierend), danach Fit zeigen.', ['RZ-ANT-OF-03'].concat(refs));
        }
        if (fv >= 13 && L[os] >= 4) return R(bf(4, os), '4' + sname(os) + ': 13\u201314 FV mit 4+ Tr\u00fcmpfen, eher verteilungsstark (' + fv + ' FV).', refs);
        if (fv >= 11) return R(bf(3, os), '3' + sname(os) + ': einladende Hebung, 11\u201312 FV mit Fit (' + fv + ' FV, ' + L[os] + ' Tr\u00fcmpfe).', refs);
        if (fv >= 13) return R(bf(3, os), '3' + sname(os) + ': mindestens einladend mit Fit.', refs);
        return R(bf(2, os), 'Einfache Hebung 2' + sname(os) + ': 6\u201310 FV mit 3+ Karten (' + fv + ' FV, ' + L[os] + ' Tr\u00fcmpfe). Oberfarbfit sofort zeigen.', refs);
      }
      if (os === HE) {
        if (L[SP] >= 6 && hcp >= 6 && hcp <= 10) return R('2S', 'Schwacher Sprungwechsel 2\u2660: 6\u201310 FL mit 6er-Pik (Club).', ['RZ-ANT-04', 'KV-WJS'].concat(refs));
        if (L[SP] >= 4 && !(hcp >= 13 && Math.max(L[DI], L[CL]) > L[SP])) return R('1S', '1\u2660: ab 6 FL mit 4+ Pik, forcierend f\u00fcr eine Runde.', refs);
      }
      if (fl >= 11 || hcp >= 11) {
        if (E.bal && hcp >= 11 && hcp <= 12 && !(os === HE && L[SP] >= 4)) return R('2N', '2SA: 11\u201312 FL ausgeglichen, kein Fit, keine 4er-\u2660.', refs.concat(['RZ-ANT-06']));
        if (E.bal && hcp >= 13 && hcp <= 15) {
          var ns2 = newSuit2over1(ctx, E, os, false);
          if (!ns2 || L[ns2 ? B.bidStrain(ns2) : 0] < 5) return R('3N', '3SA: 13\u201315 FL ausgeglichen, kein Fit (' + hcp + ' F).', refs.concat(['RZ-ANT-06']));
        }
        var ns3 = newSuit2over1(ctx, E, os, false);
        if (ns3) return R(ns3, 'Neue Farbe auf 2er-Stufe (2 \u00fcber 1): ab 11 FL, ' + (B.bidStrain(ns3) === HE ? '5er-\u2665' : '4+ Karten') + ', forcierend. ' + E.desc + '.', refs);
      }
      return R('1N', '1SA: 6\u201310 FL ohne Fit und ohne Farbe auf 1er-Stufe (' + E.desc + '), limitiert, passbar.', refs.concat(['RZ-ANT-05']));
    }
    // Unterfarb-Er\u00f6ffnung
    if (fl < 6) return R('P', 'Passe: ' + E.desc + '. Unter 6 Punkten antwortet man nicht.', refs);
    for (var s = 0; s <= 1; s++) if (L[s] >= 6 && hcp <= 10 && L[1 - s] < 4) return R(bf(2, s), 'Schwacher Sprungwechsel 2' + sname(s) + ': 6\u201310 FL mit 6er-' + sname(s) + ' (Club).', ['RZ-ANT-04', 'KV-WJS'].concat(refs));
    var longMinorFirst = hcp >= 13 && ((os === CL && L[DI] >= 5 && L[DI] > Math.max(L[HE], L[SP])) || (os === DI && L[CL] >= 5 && L[CL] > Math.max(L[HE], L[SP])));
    if (longMinorFirst) return R(os === CL ? '1D' : '2C', 'Ab 13 Punkten wird die l\u00e4ngste Farbe zuerst genannt, auch eine Unterfarbe (Club-Regel).', refs);
    if (L[HE] >= 4 || L[SP] >= 4) {
      if (L[HE] >= 5 && L[SP] >= 5) return R('1S', '1\u2660: mit 5-5 in OF die h\u00f6here zuerst.', refs);
      if (L[SP] > L[HE] && L[SP] >= 5) return R('1S', '1\u2660: die l\u00e4ngere Oberfarbe zuerst.', refs);
      if (L[HE] > L[SP] && L[HE] >= 5) return R('1H', '1\u2665: die l\u00e4ngere Oberfarbe zuerst.', refs);
      if (L[HE] >= 4) return R('1H', '1\u2665: ab 6 FL mit 4er-\u2665' + (L[SP] >= 4 ? '; mit zwei 4er-OF die billigere zuerst (\u2660 kann danach noch gezeigt werden).' : '.'), refs);
      return R('1S', '1\u2660: ab 6 FL mit 4er-\u2660, forcierend.', refs);
    }
    if (E.bal || (E.semi && E.maxLen < 6)) {
      if (hcp >= 6 && hcp <= 10) {
        if (os === CL && L[DI] >= 5 && !E.bal) return R('1D', '1\u2666: ab 6 FL mit 4+ \u2666.', refs);
        return R('1N', '1SA: 6\u201310 FL ausgeglichen, keine 4er-OF.', refs.concat(['RZ-ANT-05']));
      }
      if (hcp >= 11 && hcp <= 12) return R('2N', '2SA: 11\u201312 FL ausgeglichen, keine 4er-OF (Stopper empfehlenswert).', refs.concat(['RZ-ANT-06']));
      if (hcp >= 13 && hcp <= 15) return R('3N', '3SA: 13\u201315 FL ausgeglichen, keine 4er-OF.', refs.concat(['RZ-ANT-06']));
    }
    if (os === CL) {
      if (L[DI] >= 4) return R('1D', '1\u2666: ab 6 FL mit 4+ \u2666, forcierend.', refs);
      if (L[CL] >= 5 && hcp <= 10) return R('2C', '2\u2663: 6\u201310 FV, unausgeglichen, keine 4er-OF, 5+ \u2663 (nat\u00fcrliche Hebung, kein Inverted Minor).', refs);
      if (L[CL] >= 5 && hcp <= 12) return R('3C', '3\u2663: 11\u201312 FV mit 5+ \u2663, keine 4er-OF (einladend).', refs);
      if (hcp <= 10) return R('1N', '1SA: 6\u201310 Punkte ohne passendere Antwort.', refs);
      return R('1D', 'Starke Hand ohne OF: forcierendes 1\u2666 als Umweg.', refs);
    }
    // 1\u2666
    if (L[DI] >= 5 && hcp <= 10) return R('2D', '2\u2666: 6\u201310 FV mit 5+ \u2666, keine 4er-OF.', refs);
    if (L[DI] >= 5 && hcp <= 12) return R('3D', '3\u2666: 11\u201312 FV mit 5+ \u2666, keine 4er-OF (einladend).', refs);
    if (L[CL] >= 4 && hcp >= 11) return R('2C', '2\u2663: ab 11 FL mit 4+ \u2663, forcierend.', refs);
    if (hcp <= 10) return R('1N', '1SA: 6\u201310 FL ohne passendere Antwort.', refs);
    return R(L[CL] >= 4 ? '2C' : '3N', 'Partiest\u00e4rke ohne Oberfarbe.', refs);
  }
  function newSuit2over1(ctx, E, os, withFit) {
    var L = E.L, best = -1;
    var order = [CL, DI, HE, SP];
    var cands = [];
    for (var s = 0; s < 4; s++) {
      if (s === os) continue;
      var b = cheapBid(ctx, s);
      if (!b) continue;
      var lvl = B.bidLevel(b);
      var need = (s === HE && os === SP) ? 5 : 4;
      if (lvl === 1 && L[s] >= 4) cands.push({ s: s, b: b, l: L[s] });
      else if (lvl === 2 && L[s] >= need) cands.push({ s: s, b: b, l: L[s] });
    }
    if (!cands.length) {
      if (withFit) { var mn = L[CL] >= L[DI] ? CL : DI; var bb = cheapBid(ctx, mn); return bb; }
      return null;
    }
    cands.sort(function (a, b) { return b.l - a.l || (a.l >= 5 ? a.s - b.s : order.indexOf(a.s) - order.indexOf(b.s)); });
    return cands[0].b;
  }

  // ---------- Wiedergebot des Er\u00f6ffners nach 1 in Farbe ----------
  function openerRebid(ctx, E, os, resp, set) {
    var h = E.hand, L = E.L, hcp = E.hcp, rs = B.bidStrain(resp), rl = B.bidLevel(resp);
    var refs = ['RZ-WG-01'];
    var strength = hcp <= 15 ? 'min' : hcp <= 18 ? 'mid' : 'max';
    // Hebung durch Partner
    if (rs === os && rl >= 2) {
      var fv = B.fv(h, os);
      if (rl === 2) {
        if (isMajor(os)) {
          if (fv >= 19) return R(bf(4, os), 'Partner zeigt 6\u201310 mit Fit, du hast ' + fv + ' FV: 4' + sname(os) + ' (Vollspiel).', ['RZ-ANT-OF-01']);
          if (fv >= 16) return R(bf(3, os), 'Einladung 3' + sname(os) + ': 16\u201318 FV, Partner geht mit Maximum ins Vollspiel.', ['RZ-ANT-OF-01']);
          return R('P', 'Passe: Partner hat 6\u201310, du hast ' + fv + ' FV, zusammen unter 25.', ['RZ-ANT-OF-01', 'GR-BEW-07']);
        }
        if (hcp >= 18 && E.bal) return R('3N', '3SA: 18\u201319 ausgeglichen, Partner hat 6\u201310.', refs);
        if (hcp >= 16 && E.bal) return R('2N', '2SA: einladend mit 16\u201317.', refs);
        return R('P', 'Passe: kein Vollspiel in Sicht (' + hcp + ' F + 6\u201310).', refs);
      }
      if (rl === 3) {
        if (isMajor(os)) return (fv >= 14 || hcp >= 13) ? R(bf(4, os), 'Partner l\u00e4dt mit 11\u201312 FV ein, du hast mehr als Minimum (' + fv + ' FV): 4' + sname(os) + '.', ['RZ-ANT-OF-01']) : R('P', 'Minimum (' + hcp + ' F): Einladung ablehnen.', ['RZ-ANT-OF-01']);
        if (hcp >= 13 && [0, 1, 2, 3].every(function (s) { return s === os || stopper(h, s) || L[s] >= 4; })) return R('3N', '3SA: Partner l\u00e4dt mit 11\u201312 ein, du hast ' + hcp + ' F und Stopper.', refs);
        return R('P', 'Passe: Minimum.', refs);
      }
      if (rl >= 4) return slamCheck(ctx, E, os, hcp + 13, 'Partner ist ins Vollspiel gegangen.') || R('P', 'Partner hat das Vollspiel gereizt: Passe.', refs);
    }
    if (resp === '1N') {
      if (E.bal && hcp <= 14) return R('P', 'Passe: ausgeglichen 12\u201314, Partner 6\u201310, kein Vollspiel.', ['RZ-WG-02']);
      if (E.bal && hcp >= 18) return R('3N', '3SA: 18\u201319 ausgeglichen gegen 6\u201310.', ['RZ-WG-02']);
      if (E.bal && hcp >= 15) return R('2N', '2SA: 15\u201317 (mit 5er-OF er\u00f6ffnet), einladend.', ['RZ-WG-02']);
    }
    if (rl === 2 && rs !== os && ctx.ours.length === 2 && resp !== '1N' && (B.bidRank(resp) === B.bidRank(bf(2, rs)) && B.bidRank(bf(1, rs)) < B.bidRank(bf(1, os))) === false && isWeakJump(os, resp)) {
      if (L[rs] >= 2 && hcp >= 17) return R(bf(isMajor(rs) ? 4 : 3, rs === 4 ? 4 : rs), 'Partner zeigt 6\u201310 mit 6er-Farbe (schwach). Mit ' + hcp + ' F und Anschluss geht es ins Vollspiel.', ['RZ-ANT-04']);
      return R('P', 'Partner zeigt einen schwachen Sprungwechsel (6\u201310, 6er): Passe.', ['RZ-ANT-04']);
    }
    if (resp === '2N') {
      if (hcp >= 14) return R('3N', '3SA: Partner 11\u201312, du ' + hcp + ' F, zusammen 25+.', refs);
      if (L[os] >= 6) return R(bf(3, os), '3' + sname(os) + ': Minimum mit 6er-Farbe.', refs);
      return R('P', 'Passe: Minimum gegen 11\u201312.', refs);
    }
    if (resp === '3N') return R('P', 'Partner hat 3SA mit 13\u201315 gereizt.', refs);
    // Partner nennt neue Farbe
    if (rs >= 0 && rs < 4 && rs !== os) {
      var twoOverOne = rl === 2 && B.bidRank(bf(1, rs)) < B.bidRank(bf(1, os));
      // Fit f\u00fcr Partners OF (4er auf 1er-Stufe, 3er bei 2/1-\u2665 nach 1\u2660)
      var fitNeed = twoOverOne ? (rs === HE ? 3 : 4) : 4;
      if (L[rs] >= fitNeed && (isMajor(rs) || twoOverOne || L[rs] >= 5)) {
        var fv2 = B.fv(h, rs);
        if (twoOverOne) return R(bf(3, rs), 'Fit f\u00fcr Partners Farbe nach 2 \u00fcber 1: 3' + sname(rs) + ' (forcierend, Partner hat 11+).', ['RZ-WG-04']);
        if (fv2 >= 19) return R(bf(4, rs), 'Doppelsprung 4' + sname(rs) + ': ab 19 FV mit 4er-Fit.', ['RZ-WG-04']);
        if (fv2 >= 16) return R(bf(3, rs), 'Sprunghebung 3' + sname(rs) + ': 16\u201318 FV, 4er-Fit, einladend.', ['RZ-WG-04']);
        if (isMajor(rs)) return R(bf(2, rs), 'Einfache Hebung 2' + sname(rs) + ': 12\u201315 FV mit 4er-Anschluss (' + fv2 + ' FV).', ['RZ-WG-04']);
      }
      // 1\u2660 zwischen OF auf 1er-Stufe
      if (!twoOverOne && rl === 1 && os !== SP && rs !== SP && L[SP] >= 4 && can(ctx, '1S') && !(E.bal && hcp >= 18)) return R('1S', '1\u2660: 4er-Pik auf 1er-Stufe zeigen (nat\u00fcrlich, 12\u201318, nicht forcierend).', ['RZ-WG-05']);
      if (E.bal) {
        if (twoOverOne) {
          if (set.twoOverOneNT === '15-17') {
            if (hcp >= 18) return R('3N', '3SA: 18\u201319 ausgeglichen nach 2 \u00fcber 1 (Club-Skript).', ['RZ-WG-02']);
            if (hcp >= 15) return R('2N', '2SA: 15\u201317 ausgeglichen nach 2 \u00fcber 1 (Club-Skript; offen, siehe RZ-WG-02).', ['RZ-WG-02']);
          } else {
            if (hcp <= 14) return R('2N', '2SA: 12\u201314 ausgeglichen (Forum D), forcierend.', ['RZ-WG-02']);
            if (hcp >= 15) return R('3N', '3SA: 15\u201317 ausgeglichen.', ['RZ-WG-02']);
          }
        } else {
          if (hcp <= 14) return R('1N', '1SA: 12\u201314 ausgeglichen' + (rl === 1 ? '' : '') + '.', ['RZ-WG-02']);
          if (hcp >= 18 && hcp <= 19) return R('2N', 'Sprung in 2SA: 18\u201319 ausgeglichen.', ['RZ-WG-02']);
        }
      }
      // Zweite Farbe
      var second = -1;
      for (var s = 0; s < 4; s++) if (s !== os && s !== rs && L[s] >= 4 && (second < 0 || L[s] > L[second])) second = s;
      var rebidOwn = L[os] >= 6;
      if (second >= 0) {
        var cb = cheapBid(ctx, second), cl = B.bidLevel(cb);
        var reverse = cl === 2 && B.bidRank(bf(1, second)) > B.bidRank(bf(1, os));
        if (cl === 1) return R(cb, 'Zweite Farbe auf 1er-Stufe: 4er-' + sname(second) + ', 12\u201318.', ['RZ-WG-05']);
        if (reverse) { if (hcp >= 16) return R(cb, 'Revers: zweite Farbe rangh\u00f6her auf 2er-Stufe, ab 16, erste Farbe l\u00e4nger, forcierend f\u00fcr eine Runde.', ['RZ-WG-05', 'RZ-WG-06']); }
        else if (cl === 2) {
          if (hcp >= 19 && !twoOverOne) return R(bf(3, second), 'High Reverse / Sprung in zweite Farbe: ab 19, partieforcierend.', ['RZ-WG-05']);
          if (!(rebidOwn && L[os] >= 6 && L[second] < 5)) return R(cb, 'Billiger Zweif\u00e4rber: ' + sname(second) + ' rangniedriger, 12\u201318, nicht forcierend.', ['RZ-WG-05']);
        }
      }
      if (rebidOwn || L[os] >= 5) {
        if (hcp >= 16 && L[os] >= 6) return R(atLeast(ctx, 3, os), 'Sprung in der eigenen Farbe: 16\u201318 (Club 16\u201319) mit guter 6er, einladend.', ['RZ-WG-03']);
        var cbo = cheapBid(ctx, os);
        return R(cbo, 'Wiederholung der eigenen Farbe: 12\u201315, meist 6er (' + L[os] + ' Karten).', ['RZ-WG-03']);
      }
      if (L[rs] >= 3 && isMajor(rs) && !twoOverOne) return R(cheapBid(ctx, rs), 'Hebung mit 3er-Anschluss mangels besserer Alternative.', ['RZ-WG-04']);
      if (twoOverOne && L[rs] >= 3) return R(bf(3, rs), 'Unterst\u00fctzung von Partners Farbe.', ['RZ-WG-04']);
      return R(cheapBid(ctx, NT) || 'P', 'Beschreibend: Notgebot in SA.', ['RZ-WG-02']);
    }
    return null;
  }
  function isWeakJump(os, resp) { var l = B.bidLevel(resp), s = B.bidStrain(resp); if (s >= 4 || l !== 2) return false; return B.bidRank(bf(1, s)) > B.bidRank(bf(1, os)); }

  // ---------- Schlemm ----------
  function rkcbAnswer(E, trump, set, extra) {
    var kc = 0, h = E.hand;
    for (var s = 0; s < 4; s++) if (h[s] & (1 << 12)) kc++;
    if (h[trump] & (1 << 11)) kc++;
    var q = !!(h[trump] & (1 << 10));
    var steps;
    if (set.rkcb === '1430') steps = (kc === 1 || kc === 4) ? 0 : (kc === 0 || kc === 3) ? 1 : (q ? 3 : 2);
    else steps = (kc === 0 || kc === 3) ? 0 : (kc === 1 || kc === 4) ? 1 : (q ? 3 : 2);
    if (kc === 5) steps = set.rkcb === '1430' ? 1 : 0;
    return { kc: kc, q: q, steps: steps };
  }
  function slamCheck(ctx, E, trump, combined, why) { var r = slamCheck0(ctx, E, trump, combined, why); if (r) r.slam = true; return r; }
  function slamCheck0(ctx, E, trump, combined, why) {
    if (combined < 33) return null;
    if (trump >= 0 && trump <= 1 && can(ctx, '4N')) return R('4N', why + ' Zusammen ca. ' + combined + ' Punkte mit Fit in ' + sname(trump) + ': Schlemmversuch mit 4SA (Key-Card-Frage, Antworten nach Einstellung 0314/1430).', ['RZ-SL-03', 'KV-RKCB']);
    if (trump >= 2 && trump <= 3 && can(ctx, '4N')) return R('4N', why + ' Zusammen ca. ' + combined + ' Punkte mit Fit in ' + sname(trump) + ': Key-Card-Frage. Hinweis: Im Club fragt mit Unterfarbfit eigentlich 4\u2663/4\u2666 (Minorwood); das Programm verwendet hier vereinfacht 4SA.', ['RZ-SL-03', 'KV-MINORWOOD']);
    if (trump >= 0 && trump <= 3 && can(ctx, bf(6, trump))) return R(bf(6, trump), why + ' Schlemm in ' + sname(trump) + '.', ['RZ-SL-01']);
    if (trump < 0 || trump === 4) return can(ctx, '6N') ? R('6N', why + ' Ohne Fit mit 33+ Punkten direkt 6SA (Club).', ['RZ-SL-03', 'RZ-SL-01']) : null;
    return null;
  }

  // ---------- 1SA / 2SA System ----------
  function respond1NT(ctx, E, level, set) {
    var L = E.L, hcp = E.hcp, fl = E.fl, refs = level === 1 ? ['RZ-1SA-01'] : ['RZ-2SA-01'];
    var off = level === 1 ? 0 : 1; // Stufe
    var inv = level === 1 ? 8 : 4, game = level === 1 ? 10 : 5;
    var stay = bf(2 + off, CL), trH = bf(2 + off, DI), trS = bf(2 + off, HE);
    var majors = (L[SP] >= 4 ? 1 : 0) + (L[HE] >= 4 ? 1 : 0);
    if (L[HE] >= 5 && L[SP] >= 5) return R(trH, 'Transfer ' + B.bidText(trH) + ' auf \u2665 (5-5 in OF: erst \u2665, dann \u2660).', ['RZ-1SA-03', 'KV-JACOBY']);
    if ((L[SP] >= 5 && L[HE] === 4 || L[HE] >= 5 && L[SP] === 4) && fl >= inv + (level === 1 ? 1 : 0)) return R(stay, 'Stayman mit 5-4 in OF und mindestens Einladungsst\u00e4rke: erst die 4er-OF suchen.', ['RZ-1SA-04', 'KV-STAYMAN']);
    if (L[HE] >= 5) return R(trH, 'Transfer ' + B.bidText(trH) + ': 5+ \u2665, beliebige St\u00e4rke (' + hcp + ' F). Er\u00f6ffner bietet \u2665.', ['RZ-1SA-03', 'KV-JACOBY']);
    if (L[SP] >= 5) return R(trS, 'Transfer ' + B.bidText(trS) + ': 5+ \u2660, beliebige St\u00e4rke (' + hcp + ' F). Er\u00f6ffner bietet \u2660.', ['RZ-1SA-03', 'KV-JACOBY']);
    if (majors && fl >= (level === 1 ? 9 : 4) && !(E.shape.join('') === '4333' && hcp >= 10 && false)) return R(stay, 'Stayman ' + B.bidText(stay) + ': 4er-OF und ' + (level === 1 ? 'ab 9 FL (Club; Skript ab 8)' : 'Vollspielst\u00e4rke') + ', fragt nach 4er-OF.', ['RZ-1SA-02', 'KV-STAYMAN']);
    if (level === 1) {
      if (fl >= 13 && (L[CL] >= 6 || L[DI] >= 6)) return R(L[CL] >= 6 ? '3C' : '3D', 'Ab 13 FL mit 6er-Unterfarbe: Schlemminteresse (Club).', refs);
      if (hcp >= 18) return R('6N', '18\u201319 F: 6SA direkt (15\u201317 + 18 = 33+).', refs);
      if (hcp >= 16) return R('4N', '4SA quantitativ: 16\u201317, l\u00e4dt zu 6SA ein.', refs.concat(['KV-QUANT']));
      if (fl >= 10) return R('3N', '3SA: 10\u201315 FL ohne 4er-OF.', refs);
      if (fl >= 8 && (set.nt2Invite === '8-9' || fl >= 9)) return R('2N', '2SA einladend: ' + fl + ' FL (' + (set.nt2Invite === '8-9' ? '8\u20139' : 'genau 9') + '), keine 4er-OF.', refs);
      return R('P', 'Passe: 0\u2013' + (set.nt2Invite === '8-9' ? 7 : 8) + ' Punkte ohne 5er-OF.', refs);
    }
    if (hcp >= 13) return R('6N', '13+ F gegen\u00fcber 20\u201321: 6SA.', refs);
    if (hcp >= 11) return R('4N', '4SA quantitativ (11\u201312).', refs);
    if (fl >= 4) return R('3N', '3SA: 4\u201310, Abschluss.', refs);
    return R('P', 'Passe: zu schwach f\u00fcr Vollspiel gegen\u00fcber 20\u201321.', refs);
  }
  function ntOpenerAfter(ctx, E, seq, base, set) {
    // seq: Partner-Antwort und weitere Gebote; base: 1 (1SA) oder 2 (2SA)
    var L = E.L, hcp = E.hcp, max = base === 1 ? hcp >= 16 : hcp >= 21;
    var off = base - 1, a1 = seq[1].b;
    var stay = bf(2 + off, CL), trH = bf(2 + off, DI), trS = bf(2 + off, HE);
    if (seq.length === 2) {
      if (a1 === stay) {
        if (L[HE] >= 4) return R(bf(2 + off, HE), 'Stayman-Antwort: 4er-\u2665 (\u2660 kann zus\u00e4tzlich vorhanden sein).', ['RZ-1SA-02']);
        if (L[SP] >= 4) return R(bf(2 + off, SP), 'Stayman-Antwort: 4er-\u2660, keine 4er-\u2665.', ['RZ-1SA-02']);
        return R(bf(2 + off, DI), 'Stayman-Antwort: keine 4er-Oberfarbe.', ['RZ-1SA-02']);
      }
      if (a1 === trH || a1 === trS) {
        var t = a1 === trH ? HE : SP;
        if (base === 1 && L[t] >= 4 && hcp >= 17) return R(bf(3, t), 'Super-Akzept: 4er-Anschluss und Maximum (Forum D).', ['RZ-1SA-03']);
        return R(bf(2 + off, t), 'Transfer ausf\u00fchren: ' + B.bidText(bf(2 + off, t)) + ' (Relais).', ['RZ-1SA-03', 'KV-JACOBY']);
      }
      if (a1 === '2N' && base === 1) return max ? R('3N', 'Einladung annehmen: ' + hcp + ' F (16\u201317).', ['RZ-1SA-01']) : R('P', 'Einladung ablehnen: Minimum (15).', ['RZ-1SA-01']);
      if (a1 === '4N') return max ? R('6N', 'Quantitative Einladung annehmen (Maximum).', ['KV-QUANT']) : R('P', 'Quantitative Einladung ablehnen (Minimum).', ['KV-QUANT']);
      if (/^3[CD]$/.test(a1) && base === 1) { var m = B.bidStrain(a1); return L[m] >= 3 ? R(bf(4, m), 'Fit in Partners Unterfarbe zeigen (Schlemminteresse).', ['RZ-1SA-01']) : R('3N', 'Kein Fit: 3SA.', ['RZ-1SA-01']); }
      return R('P', 'Partners Gebot ist ein Abschluss.', ['RZ-1SA-01']);
    }
    if (seq.length === 4) {
      var a2 = seq[2].b, a3 = seq[3].b;
      if (a1 === stay) {
        var shown = B.bidStrain(a2);
        if (a3 === '2N' || a3 === '3N') {
          // Partner hat die andere OF
          if (shown === HE && L[SP] >= 4) return a3 === '3N' ? R(bf(4, SP), 'Partner hat bei Stayman eine OF versprochen, nicht \u2665 \u2013 also \u2660. Mit 4-4: 4\u2660.', ['RZ-1SA-02']) : (max ? R('4S', 'Maximum und 4er-\u2660: 4\u2660.', ['RZ-1SA-02']) : R('3S', 'Minimum mit 4er-\u2660.', ['RZ-1SA-02']));
          if (a3 === '2N') return max ? R('3N', 'Einladung annehmen.', ['RZ-1SA-02']) : R('P', 'Einladung ablehnen.', ['RZ-1SA-02']);
          return R('P', 'Abschluss.', ['RZ-1SA-02']);
        }
        if (B.bidLevel(a3) === 3 && B.bidStrain(a3) === shown) return max ? R(bf(4, shown), 'Einladung annehmen: Maximum.', ['RZ-1SA-02']) : R('P', 'Einladung ablehnen.', ['RZ-1SA-02']);
        if (shown === DI && B.bidLevel(a3) === 2 && isMajor(B.bidStrain(a3))) return R('P', 'Partner zeigt 5er-OF schwach-einladend: mit Minimum passen.', ['RZ-1SA-04']);
        if (shown === DI && B.bidLevel(a3) === 3 && isMajor(B.bidStrain(a3))) { var mj = B.bidStrain(a3); return L[mj] >= 3 ? R(bf(4, mj), '3er-Anschluss f\u00fcr Partners 5er-OF: 4' + sname(mj) + '.', ['RZ-1SA-04']) : R('3N', 'Kein 3er-Anschluss: 3SA.', ['RZ-1SA-04']); }
        return R('P', 'Partner hat den Kontrakt gew\u00e4hlt.', ['RZ-1SA-02']);
      }
      if (a1 === trH || a1 === trS) {
        var tt = a1 === trH ? HE : SP;
        if (a3 === '2N') { if (L[tt] >= 3) return max ? R(bf(4, tt), 'Maximum mit 3er-Anschluss: 4' + sname(tt) + '.', ['RZ-1SA-03']) : R(bf(3, tt), 'Minimum mit 3er-Anschluss.', ['RZ-1SA-03']); return max ? R('3N', 'Maximum ohne Anschluss: 3SA.', ['RZ-1SA-03']) : R('P', 'Minimum ohne Anschluss.', ['RZ-1SA-03']); }
        if (a3 === '3N') return L[tt] >= 3 ? R(bf(4, tt), 'Mit 3er-Anschluss die OF w\u00e4hlen: 4' + sname(tt) + '.', ['RZ-1SA-03']) : R('P', 'Kein 3er-Anschluss: 3SA bleibt.', ['RZ-1SA-03']);
        if (B.bidStrain(a3) === tt && B.bidLevel(a3) >= 4) return R('P', 'Partner hat das Vollspiel bestimmt.', ['RZ-1SA-03']);
        if (a3 === bf(3, tt)) return max ? R(bf(4, tt), 'Einladung mit 6er-Farbe annehmen.', ['RZ-1SA-03']) : R('P', 'Einladung ablehnen.', ['RZ-1SA-03']);
        if (tt === HE && a3 === '2S') return R(L[SP] >= 3 ? (max ? '4S' : '3S') : (L[HE] >= 3 ? (max ? '4H' : '3H') : '3N'), 'Partner zeigt 5-5 in OF: die bessere OF w\u00e4hlen.', ['RZ-1SA-03']);
        var ns = B.bidStrain(a3);
        if (ns >= 0 && ns < 4) return R(L[tt] >= 3 ? bf(Math.max(3, cheapest(ctx, tt)), tt) : (L[ns] >= 4 ? cheapBid(ctx, ns) : (can(ctx, '3N') ? '3N' : 'P')), 'Partner zeigt einen Zweif\u00e4rber (forcierend): Fit zeigen oder SA.', ['RZ-1SA-03']);
        return R('P', 'Partner hat abgeschlossen.', ['RZ-1SA-03']);
      }
    }
    return null;
  }
  function ntResponderAfter(ctx, E, seq, base, set) {
    var L = E.L, hcp = E.hcp, fl = E.fl, off = base - 1;
    var a1 = seq[1].b, a2 = seq[2].b;
    var stay = bf(2 + off, CL), trH = bf(2 + off, DI), trS = bf(2 + off, HE);
    var inv = base === 1 ? (fl >= 8 && fl <= 9) : false, game = base === 1 ? fl >= 10 : fl >= 4;
    if (seq.length === 3) {
      if (a1 === stay) {
        var shown = B.bidStrain(a2);
        if (isMajor(shown) && L[shown] >= 4) {
          if (base === 1 && hcp >= 16) return slamCheck(ctx, E, shown, hcp + 16, 'Fit gefunden.') || R(bf(4, shown), 'Fit: 4' + sname(shown) + '.', ['RZ-1SA-02']);
          return game ? R(bf(4, shown), 'Fit in ' + sname(shown) + ' und Vollspielst\u00e4rke (' + fl + ' FL): 4' + sname(shown) + '.', ['RZ-1SA-02']) : R(bf(3, shown), 'Fit in ' + sname(shown) + ', einladend (8\u20139): 3' + sname(shown) + '.', ['RZ-1SA-02']);
        }
        if (shown === DI) {
          var five = L[SP] >= 5 ? SP : L[HE] >= 5 ? HE : -1;
          if (five >= 0) return game ? R(bf(3, five), 'Keine 4er-OF beim Er\u00f6ffner; du hast 5er-' + sname(five) + ' und Vollspielst\u00e4rke: 3' + sname(five) + ' (forcierend, fragt nach 3er-Anschluss).', ['RZ-1SA-04']) : R(bf(2, five), '5er-' + sname(five) + ' einladend/schwach: 2' + sname(five) + ' (nicht forcierend).', ['RZ-1SA-04']);
        }
        if (base === 1 && hcp >= 16) return R('4N', 'Kein Fit, 16\u201317: 4SA quantitativ.', ['KV-QUANT']);
        return game ? R('3N', 'Kein Fit: 3SA (' + fl + ' FL).', ['RZ-1SA-02']) : (inv ? R('2N', 'Kein Fit, einladend: 2SA.', ['RZ-1SA-02']) : R('P', 'Schwach: Passe.', ['RZ-1SA-02']));
      }
      if (a1 === trH || a1 === trS) {
        var t = a1 === trH ? HE : SP;
        if (base === 1 && B.bidLevel(a2) === 3 && B.bidStrain(a2) === t) return fl >= 6 ? R(bf(4, t), 'Super-Akzept: mit ' + fl + ' FL ins Vollspiel.', ['RZ-1SA-03']) : R('P', 'Super-Akzept, aber zu schwach.', ['RZ-1SA-03']);
        if (t === HE && L[SP] >= 5 && L[HE] >= 5) return R(game || fl >= 8 ? '3S' : '2S', '5-5 in OF: jetzt \u2660 zeigen.', ['RZ-1SA-03']);
        if (base === 1 && hcp >= 16 && L[t] >= 6) return R('4N', '6er-Farbe und Schlemmst\u00e4rke: 4SA Key-Card-Frage.', ['RZ-SL-03']);
        if (L[t] >= 6) return fl >= 9 || (base === 2 && fl >= 4) ? R(bf(4, t), '6er-' + sname(t) + ' und ab 9 FL: 4' + sname(t) + '.', ['RZ-1SA-03']) : (fl >= 8 ? R(bf(3, t), '6er-' + sname(t) + ' mit 8: einladend 3' + sname(t) + '.', ['RZ-1SA-03']) : R('P', '6er-' + sname(t) + ' mit 0\u20137: Passe.', ['RZ-1SA-03']));
        var other = [0, 1, 2, 3].filter(function (s) { return s !== t && L[s] >= 4 && s !== (t === HE ? SP : HE); })[0];
        if (base === 1 && fl >= 10 && other != null && L[other] >= 5) return R(bf(3, other), 'Zweif\u00e4rber mit Vollspielst\u00e4rke: neue Farbe forcierend.', ['RZ-1SA-03']);
        return fl >= 9 || (base === 2 && fl >= 4) ? R('3N', '5er-' + sname(t) + ' ab 9: 3SA, Er\u00f6ffner w\u00e4hlt mit 3er-Anschluss 4' + sname(t) + '.', ['RZ-1SA-03']) : (fl >= 8 ? R('2N', '5er-' + sname(t) + ' mit 8: 2SA einladend.', ['RZ-1SA-03']) : R('P', '5er-' + sname(t) + ' mit 0\u20137: Passe.', ['RZ-1SA-03']));
      }
      if (/^3[CD]$/.test(a1)) { var mm = B.bidStrain(a1); if (B.bidStrain(a2) === mm && B.bidLevel(a2) === 4) return R('4N', 'Fit in Unterfarbe, Schlemminteresse: Key-Card-Frage (Club: mit UF-Fit fragt eigentlich 4\u2663/4\u2666; hier 4SA vereinfachend).', ['RZ-SL-03', 'KV-MINORWOOD']); return fl >= 16 ? R('6N', 'Ohne Fit aber stark genug: 6SA.', ['RZ-SL-03']) : R('P', '3SA passt.', ['RZ-1SA-01']); }
    }
    return null;
  }

  // ---------- Benjamin ----------
  function benjamin(ctx, E, seq, set) {
    var L = E.L, hcp = E.hcp, fl = E.fl, first = seq[0].b, iOpened = seq[0].seat === ctx.me, n = seq.length;
    if (first === '2C') {
      if (n === 1 && !iOpened) return R('2D', '2\u2666 auf Benjamin 2\u2663: immer, k\u00fcnstlich (\u201eWas hast du?\u201c).', ['RZ-2KR-01']);
      if (n === 2 && iOpened) {
        if (E.bal) return R('2N', '2SA: 22\u201323 ausgeglichen.', ['RZ-2KR-01']);
        var s = E.longest;
        return R(cheapBid(ctx, s), 'Semiforcing in ' + sname(s) + ': ' + E.maxLen + 'er-Farbe mit 20\u201322 FL.', ['RZ-2KR-01']);
      }
      if (n === 3 && !iOpened) {
        var b2 = seq[2].b, os = B.bidStrain(b2);
        if (b2 === '2N') return respond1NT(ctx, E, 2, set);
        if (isMajor(os)) {
          var sup = L[os] >= 3;
          if (sup && fl >= 9) return R(bf(3, os), 'Anschluss und ab 9: 3' + sname(os) + ' (Schlemminteresse).', ['RZ-2KR-01']);
          if (sup && fl >= 3) return R(bf(4, os), 'Anschluss, max. 8 Punkte: 4' + sname(os) + '.', ['RZ-2KR-01']);
          if (hcp <= 4) return R('P', '0\u20134 ohne Anschluss: Passe.', ['RZ-2KR-01']);
          if (hcp <= 8) return R('2N', '5\u20138 ohne Anschluss: 2SA.', ['RZ-2KR-01']);
          for (var s2 = 0; s2 < 4; s2++) if (s2 !== os && L[s2] >= 5 && goodSuit(E.hand[s2], 2)) { var nb = cheapBid(ctx, s2); if (nb) return R(nb, 'Ab 9 ohne Anschluss mit guter 5er: neue Farbe.', ['RZ-2KR-01']); }
          return R('3N', '9\u201311 ohne Anschluss: 3SA.', ['RZ-2KR-01']);
        }
        if (os === CL || os === DI) {
          if (fl <= 2) return R('P', '0\u20132 FL: Passe.', ['RZ-2KR-01']);
          if (L[SP] >= 5 || L[HE] >= 5) return R(cheapBid(ctx, L[SP] >= 5 ? SP : HE), '5er-OF ab ca. 4.', ['RZ-2KR-01']);
          if (fl >= 10 && L[os] >= 3) return R(bf(4, os), 'Schlemminteresse mit Fit.', ['RZ-2KR-01']);
          return R('3N', 'Abschluss 3SA.', ['RZ-2KR-01']);
        }
      }
      if (n >= 4 && iOpened && seq[2].b === '2N') { var r = ntOpenerAfter(ctx, E, [{ b: '2N' }].concat(seq.slice(3)), 2, set); if (r) return r; }
      if (n === 5 && !iOpened && seq[2].b === '2N') { var r5 = ntResponderAfter(ctx, E, [{ b: '2N' }].concat(seq.slice(3)), 2, set); if (r5) return r5; }
      if (n >= 5 && !iOpened && B.bidLevel(seq[n - 1].b) >= 4 && seq[n - 1].seat === ctx.pd) return R('P', 'Partner hat das Vollspiel gereizt.', ['RZ-2KR-01']);
      if (n >= 4 && iOpened) {
        var os2 = B.bidStrain(seq[2].b), rb = seq[3].b;
        if (rb === 'P') return null;
        if (B.bidStrain(rb) === os2 && B.bidLevel(rb) === 3) return slamCheck(ctx, E, os2, hcp + 10, 'Partner hat Anschluss mit 9+.') || R(bf(4, os2), 'Vollspiel.', ['RZ-2KR-01']);
        if (rb === '2N') return L[os2] >= 6 ? R(bf(isMajor(os2) ? 4 : 3, os2), 'Lange Farbe wiederholen.', ['RZ-2KR-01']) : R('3N', '3SA.', ['RZ-2KR-01']);
        if (rb === '3N') return L[os2] >= 7 && isMajor(os2) ? R(bf(4, os2), '7er-Farbe: Farbkontrakt.', ['RZ-2KR-01']) : R('P', '3SA.', ['RZ-2KR-01']);
        return R('P', 'Partner hat den Kontrakt bestimmt.', ['RZ-2KR-01']);
      }
    }
    if (first === '2D') {
      if (n >= 4 && iOpened && seq[2].b === '2N') { var rr = ntOpenerAfter(ctx, E, [{ b: '2N' }].concat(seq.slice(3)), 2, set); if (rr) return rr; }
      if (n === 5 && !iOpened && seq[2].b === '2N') { var r6 = ntResponderAfter(ctx, E, [{ b: '2N' }].concat(seq.slice(3)), 2, set); if (r6) return r6; }
      if (n === 4 && iOpened && seq[3].b !== 'P') {
        var o4 = B.bidStrain(seq[2].b), rb4 = seq[3].b;
        if (o4 >= 0 && o4 < 4 && B.bidStrain(rb4) === o4) return slamCheck(ctx, E, o4, E.hcp + 8, 'Partner hat Anschluss mit Werten.') || R(bf(Math.max(cheapest(ctx, o4), isMajor(o4) ? 4 : 5), o4), 'Vollspiel.', ['RZ-2KA-01']);
      }
      if (n === 1 && !iOpened) return R('2H', '2\u2665 auf Benjamin 2\u2666: Relais (Club: immer 2\u2665), bis zum Vollspiel forcierend.', ['RZ-2KA-01']);
      if (n === 2 && iOpened) {
        if (E.bal) return hcp >= 26 ? R('3N', '3SA: 26\u201327 ausgeglichen.', ['RZ-2KA-01']) : R('2N', '2SA: 24\u201325 ausgeglichen (partieforcierend).', ['RZ-2KA-01']);
        var s3 = E.longest; return R(cheapBid(ctx, s3), 'Die eigene Farbe auf niedrigster Stufe: ' + sname(s3) + '.', ['RZ-2KA-01']);
      }
      if (n === 3 && !iOpened) {
        var b3 = seq[2].b, o3 = B.bidStrain(b3);
        if (b3 === '2N') return respond1NT(ctx, E, 2, set) || R('3N', '3SA.', ['RZ-2KA-01']);
        if (b3 === '3N') return hcp >= 7 ? R('6N', 'Schlemm.', ['RZ-2KA-01']) : R('P', 'Passe.', ['RZ-2KA-01']);
        if (o3 >= 0 && o3 < 4) {
          if (L[o3] >= 3) return hcp >= 6 ? R(bf(Math.max(3, cheapest(ctx, o3)), o3), 'Anschluss mit Werten: Hebung, Schlemminteresse.', ['RZ-2KA-01']) : R(bf(Math.max(4, cheapest(ctx, o3)), o3) === '4C' || bf(Math.max(4, cheapest(ctx, o3)), o3) === '4D' ? bf(5, o3) : bf(Math.max(4, cheapest(ctx, o3)), o3), 'Anschluss, schwach: Vollspiel.', ['RZ-2KA-01']);
          for (var s4 = 0; s4 < 4; s4++) if (s4 !== o3 && L[s4] >= 5) { var nb2 = cheapBid(ctx, s4); if (nb2 && B.bidLevel(nb2) <= 3) return R(nb2, 'Eigene 5er-Farbe zeigen.', ['RZ-2KA-01']); }
          return R(can(ctx, '2N') ? '2N' : '3N', 'Kein Anschluss: SA.', ['RZ-2KA-01']);
        }
      }
    }
    return null;
  }

  // ---------- Weak Two und Sperren ----------
  function weakTwoResp(ctx, E, os, set, vul) {
    var L = E.L, hcp = E.hcp, fv = B.fv(E.hand, os), refs = ['RZ-WT-01', 'KV-WEAKTWO'];
    if (L[os] >= 3) {
      if (fv >= 17 || hcp >= 16) return hcp >= 15 ? R('2N', '2SA-Frage: ab 15/16 F mit Fit. ' + (set.weak2 === 'ogust' ? 'Partner antwortet Ogust.' : 'Partner zeigt mit Maximum ein Feature.'), refs.concat([set.weak2 === 'ogust' ? 'KV-OGUST' : 'KV-FEATURE'])) : R(bf(4, os), 'Vollspiel zum Gewinnen: ' + fv + ' FV mit Fit.', refs);
      if (L[os] >= 4 && hcp <= 10) return R(bf(4, os), 'Sperrende Hebung auf 4' + sname(os) + ' mit 4+ Tr\u00fcmpfen und wenig Verteidigung.', refs);
      if (L[os] >= 3 && hcp <= 12) return R(bf(3, os), 'Rein sperrende Hebung 3' + sname(os) + ' (3 Tr\u00fcmpfe).', refs);
    }
    if (hcp >= 16 && E.maxLen >= 5) { var s = E.longest; var b = cheapBid(ctx, s); if (b) return R(b, 'Neue Farbe: nat\u00fcrlich, forcierend, ab 15/16 F ohne Fit.', refs); }
    if (hcp >= 16 && E.bal) return R('3N', '3SA: Abschluss mit Stoppern.', refs);
    return R('P', 'Passe: bis 16 FV ohne Fit (Club).', refs);
  }
  function weakTwoOpenerAfter2NT(ctx, E, os, set) {
    var hcp = E.hcp, h = E.hand, max = hcp >= 9;
    if (set.weak2 === 'ogust') {
      var good = B.topHonors(h[os], 3) >= 2;
      return R(!max ? (good ? '3H' : '3C') : (good ? '3S' : '3D'), 'Ogust: 3\u2663 Min/schlechte Farbe, 3\u2666 Max/schlechte, 3\u2665 Min/gute, 3\u2660 Max/gute (im Club-Skript gestrichen \u2013 Einstellung).', ['KV-OGUST', 'RZ-WT-01']);
    }
    if (!max) return R(bf(3, os), 'Feature: Minimum \u2192 3' + sname(os) + ' (R\u00fcckkehr in die eigene Farbe).', ['KV-FEATURE', 'RZ-WT-01']);
    if (B.topHonors(h[os], 3) === 3) return R('3N', 'Feature: geschlossene Farbe (A K D) \u2192 3SA.', ['KV-FEATURE']);
    for (var s = 0; s < 4; s++) if (s !== os && ((h[s] & (1 << 12)) || (h[s] & (1 << 11)))) { var b = cheapBid(ctx, s); if (b && B.bidLevel(b) === 3) return R(b, 'Feature: Maximum mit A oder K in ' + sname(s) + '.', ['KV-FEATURE']); }
    return R(bf(3, os), 'Maximum ohne Feature: 3' + sname(os) + '.', ['KV-FEATURE']);
  }
  function preemptResp(ctx, E, os, level, vul) {
    var L = E.L, hcp = E.hcp, h = E.hand, refs = ['RZ-SP-01'];
    var qt = 0;
    for (var s = 0; s < 4; s++) { if (s === os) continue; if (h[s] & (1 << 12)) qt += 1; if ((h[s] & (1 << 11)) && ((h[s] & (1 << 12)) || L[s] >= 2)) qt += (h[s] & (1 << 12)) ? 1 : 0.5; }
    if (B.topHonors(h[os], 3) >= 1 && L[os] >= 2) qt += 1;
    if (isMajor(os)) {
      if ((L[os] >= 2 || B.topHonors(h[os], 2) >= 1) && qt >= 3.5 && can(ctx, bf(4, os))) return R(bf(4, os), 'Konstruktive Hebung: der Sperrer bringt ca. 6 Stiche, du ca. ' + qt + ' Stiche mit Anschluss \u2192 Vollspiel.', refs);
      if (L[os] >= 3 && hcp <= 10 && !vulMe(ctx, vul) && level === 3 && can(ctx, bf(4, os))) return R(bf(4, os), 'Destruktive Hebung (Weitersperren) mit 3er-Anschluss, nicht in Gefahr.', refs.concat(['RZ-WB-07']));
    } else {
      var stops = [0, 1, 2, 3].filter(function (x) { return x !== os && stopper(h, x); }).length;
      if (L[os] >= 1 && B.topHonors(h[os], 3) >= 1 && stops >= 3 && hcp >= 14 && can(ctx, '3N')) return R('3N', 'Nach UF-Sperre ist 3SA das Ziel: Stopper in allen anderen Farben und Anschluss.', refs);
      if (L[os] >= 3 && hcp <= 10 && !vulMe(ctx, vul) && can(ctx, bf(level + 1, os))) return R(bf(level + 1, os), 'Weitersperren mit Anschluss.', refs);
    }
    if (isMajor(os) && L[os] >= 2 && hcp >= 16 && can(ctx, bf(4, os))) return R(bf(4, os), 'Vollspiel: ' + hcp + ' F und Anschluss, der Sperrer bringt ca. 6 Stiche.', refs);
    for (var om = 0; om < 2; om++) if (om !== os && L[om] >= 6 && hcp >= 15 && B.topHonors(h[om], 3) >= 2) { var ob = cheapBid(ctx, om); if (ob) return R(ob, 'Neue Farbe: gute 6er ' + sname(om) + ' und ' + hcp + ' F. Rundenforcierend, der Sperrer zeigt jetzt Anschluss oder wiederholt seine Farbe.', refs); }
    if (hcp >= (isMajor(os) ? 18 : 16) && E.maxLen >= 6) { var b = cheapBid(ctx, E.longest); if (b && E.longest !== os) return R(b, 'Neue Farbe (gute 6er), rundenforcierend.', refs); }
    return R('P', 'Passe: kein Vollspiel, keine sinnvolle Weitersperre.', refs);
  }

  // ---------- Key-Card-Antworten ----------
  function keyCardFlow(ctx, E, set) {
    var a = ctx.auction, n = a.length;
    // Partner hat gerade 4SA gefragt?
    var pdLast = ctx.pdBids.length ? ctx.pdBids[ctx.pdBids.length - 1] : null;
    var myLast = ctx.myBids.length ? ctx.myBids[ctx.myBids.length - 1] : null;
    var prevOurs = pdLast ? ctx.ours.filter(function (x) { return x.i < pdLast.i; }) : [];
    var quant = prevOurs.length && (B.bidStrain(prevOurs[prevOurs.length - 1].b) === 4 || (prevOurs.length === 3 && ((prevOurs[0].b === '1N' && /^2[CDH]$/.test(prevOurs[1].b)) || (prevOurs[0].b === '2N' && /^3[CDH]$/.test(prevOurs[1].b)))));
    var trump = pdLast && pdLast.b === '4N' ? trumpFor4N(ctx, pdLast.i, false) : -1;
    if (pdLast && pdLast.b === '4N' && !quant && trump >= 0 && trump <= 3 && pdLast.i === ctx.lc) {
      var ans = rkcbAnswer(E, trump, set);
      var bid = ['5C', '5D', '5H', '5S'][ans.steps];
      var meaning = set.rkcb === '1430' ? ['1 oder 4 Key Cards', '0 oder 3 Key Cards', '2 Key Cards ohne Trumpfdame', '2 Key Cards mit Trumpfdame'] : ['0 oder 3 Key Cards', '1 oder 4 Key Cards', '2 Key Cards ohne Trumpfdame', '2 Key Cards mit Trumpfdame'];
      return R(bid, 'Key-Card-Antwort (' + set.rkcb + '): ' + meaning[ans.steps] + '. Du hast ' + ans.kc + ' (Asse + Trumpfk\u00f6nig ' + sname(trump) + ')' + (ans.steps >= 2 ? '' : (ans.q ? ', Trumpfdame vorhanden' : '')) + '.', ['RZ-SL-03', 'KV-RKCB', 'KV-1430']);
    }
    if (myLast && myLast.b === '4N') trump = trumpFor4N(ctx, myLast.i, true);
    if (myLast && myLast.b === '4N' && trump >= 0 && trump <= 3 && pdLast && pdLast.i > myLast.i && /^5[CDHS]$/.test(pdLast.b)) {
      var mine = rkcbAnswer(E, trump, set).kc;
      var step = ['5C', '5D', '5H', '5S'].indexOf(pdLast.b);
      var opts = set.rkcb === '1430' ? [[1, 4], [0, 3], [2], [2]][step] : [[0, 3], [1, 4], [2], [2]][step];
      var pkc = opts.length === 1 ? opts[0] : (mine + opts[1] <= 5 && E.hcp < 16 ? opts[1] : opts[0]);
      if (opts.length > 1) { pkc = mine >= 3 ? opts[0] : (mine + opts[1] <= 5 ? opts[1] : opts[0]); }
      var total = mine + pkc;
      var trumpBid5 = bf(5, trump);
      if (total <= 3) return can(ctx, trumpBid5) ? R(trumpBid5, 'Es fehlen 2 Key Cards (' + total + ' von 5): Abschluss in 5' + sname(trump) + '.', ['RZ-SL-03']) : R('P', 'Es fehlen 2 Key Cards.', ['RZ-SL-03']);
      if (total === 5 && E.hcp >= 18 && E.hcp + estimatePartner(ctx).lo >= 35) return R(bf(7, trump), 'Alle 5 Key Cards: Gro\u00dfschlemm 7' + sname(trump) + '.', ['RZ-SL-01', 'RZ-SL-03']);
      return R(bf(6, trump), total + ' Key Cards (h\u00f6chstens eine fehlt): Kleinschlemm 6' + sname(trump) + '.', ['RZ-SL-01', 'RZ-SL-03']);
    }
    return null;
  }
  // nat\u00fcrliche Farbangaben (ohne Stayman, Transfer-Relais, Benjamin-Relais, Key-Card-Antworten, Cue-Bids)
  function naturalShows(ctx, limitIdx) {
    var out = [], bids = ctx.ours.filter(function (x) { return limitIdx == null || x.i < limitIdx; });
    var theirSuits = ctx.theirs.map(function (x) { return B.bidStrain(x.b); });
    for (var k = 0; k < bids.length; k++) {
      var x = bids[k], b = x.b, st = B.bidStrain(b), prev = k ? bids[k - 1].b : null, prev2 = k > 1 ? bids[k - 2].b : null;
      if (st < 0 || st === 4) continue;
      if (prev === '4N' && B.bidLevel(b) === 5) continue;
      if (k === 0 && (b === '2C' || b === '2D')) continue;
      if (k === 1 && (bids[0].b === '2C' && b === '2D' || bids[0].b === '2D' && b === '2H')) continue;
      if ((prev === '1N' && b === '2C') || (prev === '2N' && b === '3C')) continue;
      if (prev2 === '1N' && prev === '2C' && B.bidLevel(b) === 2) { if (b === '2D') continue; }
      if (prev2 === '2N' && prev === '3C' && B.bidLevel(b) === 3) { if (b === '3D') continue; }
      if ((prev === '1N' && (b === '2D' || b === '2H')) || (prev === '2N' && (b === '3D' || b === '3H'))) { out.push({ seat: x.seat, s: st === DI ? HE : SP }); continue; }
      if ((prev2 === '1N' && (prev === '2D' || prev === '2H') && B.bidLevel(b) === 2) || (prev2 === '2N' && (prev === '3D' || prev === '3H') && B.bidLevel(b) === 3)) { out.push({ seat: x.seat, s: st }); continue; }
      if (theirSuits.indexOf(st) >= 0) continue;
      out.push({ seat: x.seat, s: st });
    }
    return out;
  }
  function agreedTrump(ctx, limitIdx) {
    var sh = naturalShows(ctx, limitIdx), seen = [{}, {}], t = -1;
    sh.forEach(function (x) { var w = x.seat === ctx.me ? 0 : 1; seen[w][x.s] = 1; if (seen[0][x.s] && seen[1][x.s]) t = x.s; });
    return t;
  }
  function trumpFor4N(ctx, askIdx, askerIsMe) {
    var t = agreedTrump(ctx, askIdx);
    if (t >= 0) return t;
    // sonst: erste Farbe des Partners des Fragenden
    var sh = naturalShows(ctx, askIdx);
    var answerer = askerIsMe ? ctx.pd : ctx.me;
    for (var k = 0; k < sh.length; k++) if (sh[k].seat === answerer) return sh[k].s;
    return -1;
  }
  // ---------- Gegenreizung ----------
  function overcall(ctx, E, set, vul) {
    var L = E.L, hcp = E.hcp, fl = E.fl, h = E.hand;
    var their = ctx.theirs, ob = their[0].b, os = B.bidStrain(ob), ol = B.bidLevel(ob);
    var balancing = ctx.auction.length >= 3 && ctx.auction.slice(-2).every(function (x) { return x === 'P'; }) && ctx.lastBy === ctx.lho;
    var adj = balancing ? 3 : 0;
    var refs = ['RZ-GEG-01'];
    if (ob === '1N' && ctx.lastBid === '1N') {
      if (set.vs1NT === 'multilandy') {
        if (L[SP] >= 5 && L[HE] >= 4 || L[HE] >= 5 && L[SP] >= 4) return R('2C', 'Multi-Landy 2\u2663: beide OF (5-4+).', ['KV-MULTILANDY', 'RZ-GEG-09']);
        if ((L[SP] >= 6 || L[HE] >= 6) && hcp >= 8) return R('2D', 'Multi-Landy 2\u2666: eine 6er-OF.', ['KV-MULTILANDY']);
        for (var s = 0; s <= 1; s++) if (L[s] >= 5 && (L[2] >= 4 || L[3] >= 4) && hcp >= 8) return R(bf(2, s), 'Multi-Landy: 5er-' + sname(s) + ' + 4er-Unterfarbe.', ['KV-MULTILANDY']);
        if (L[2] >= 5 && L[3] >= 5) return R('2N', 'Beide Unterfarben.', ['KV-MULTILANDY']);
        return R('P', 'Passe gegen 1SA (Clubfrage offen: was spielt ihr gegen 1SA?).', ['RZ-GEG-05']);
      }
      if (hcp >= 15 + (balancing ? -4 : 0)) return R('X', 'Kontra gegen 1SA: St\u00e4rke (gleich gute Hand), Strafe (nat\u00fcrlich; Clubfrage offen).', ['RZ-GEG-05']);
      for (var s1 = 0; s1 < 4; s1++) if ((L[s1] >= 6 || (L[s1] >= 5 && goodSuit(h[s1], 3))) && hcp >= 8 - (balancing ? 2 : 0)) return R(bf(2, s1), 'Nat\u00fcrliche Einmischung gegen 1SA: gute ' + L[s1] + 'er-' + sname(s1) + '.', ['RZ-GEG-05']);
      return R('P', 'Passe gegen 1SA (keine gute Farbe).', ['RZ-GEG-05']);
    }
    // 1SA-Einmischung
    if (E.bal && stopper(h, os) && ol === 1 && hcp >= (balancing ? 11 : 16) && hcp <= (balancing ? 14 : 18) && can(ctx, '1N')) return R('1N', '1SA-Einmischung: ' + (balancing ? '11\u201314 in Wiederbelebungsposition' : '16\u201318 (Club)') + ', ausgeglichen, Stopper in ' + sname(os) + '.', ['RZ-GEG-04']);
    if (E.bal && stopper(h, os) && ol === 2 && hcp >= 15 && hcp <= 18 && can(ctx, '2N')) return R('2N', '2SA gegen Weak Two: 15\u201318 mit Stopper.', ['RZ-WT-02']);
    // Michaels / Unusual
    if (set.michaels && ol === 1 && os < 4 && hcp >= 8 && can(ctx, bf(2, os))) {
      if (isMajor(os)) { var om = os === HE ? SP : HE; if (L[om] >= 5 && (L[CL] >= 5 || L[DI] >= 5) && !(L[DI] >= 5 && L[CL] < 5)) return R(bf(2, os), 'Michaels-\u00dcberruf (Forum D Plus): andere OF + \u2663, 5-5 (Clubfrage offen).', ['KV-MICHAELS', 'RZ-GEG-08']); }
      else if (L[HE] >= 5 && L[SP] >= 5) return R(bf(2, os), 'Michaels-\u00dcberruf: beide OF 5-5 (Clubfrage offen).', ['KV-MICHAELS', 'RZ-GEG-08']);
    }
    if (set.unusual && ol === 1 && isMajor(os) && L[CL] >= 5 && L[DI] >= 5 && hcp >= 7 && can(ctx, '2N')) return R('2N', 'Unusual 2SA: beide Unterfarben (5-5).', ['KV-UNUSUAL2SA', 'RZ-GEG-08']);
    // Info-Kontra
    var unbid = [0, 1, 2, 3].filter(function (s) { return !their.some(function (x) { return B.bidStrain(x.b) === s; }); });
    var shortOK = L[os] <= 2;
    var takeout = false, txt = '';
    if (os < 4 && can(ctx, 'X')) {
      if (hcp + adj >= 12 && shortOK) {
        if (isMajor(os)) { var other = os === HE ? SP : HE; if (L[other] === 4 && unbid.every(function (s) { return L[s] >= 3; })) { takeout = true; txt = 'genau 4er in der anderen OF'; } }
        else if ((L[HE] >= 4 && L[SP] >= 3) || (L[SP] >= 4 && L[HE] >= 3)) { takeout = true; txt = 'mindestens 4-3 in den Oberfarben'; }
      }
      if (hcp + adj >= 15 && unbid.every(function (s) { return L[s] >= 3; }) && !takeout && L[os] <= 3) { takeout = true; txt = '15\u201318 mit mindestens 3 Karten in jeder ungereizten Farbe'; }
      if (hcp >= 11 && E.shape.join('') === '4441' && L[os] === 1) { takeout = true; txt = '4-4-4-1 mit Single in der Gegnerfarbe'; }
      if (hcp >= 19) { takeout = true; txt = 'starke Hand (19+), danach eigene Farbe oder SA'; }
      if (takeout && !(hcp < 15 && E.maxLen >= 5 && unbid.indexOf(E.longest) >= 0 && L[E.longest] >= 6)) return R('X', 'Informationskontra: ' + hcp + ' F' + (balancing ? ' (Wiederbelebung)' : '') + ', K\u00fcrze in ' + sname(os) + ', ' + txt + '.', ['RZ-GEG-05', 'KV-INFOX']);
    }
    // Farbeinmischung
    var best = -1;
    for (var s2 = 0; s2 < 4; s2++) {
      if (s2 === os) continue;
      var b = cheapBid(ctx, s2); if (!b) continue;
      var lvl = B.bidLevel(b);
      var ok = lvl === 1 ? (L[s2] >= 5 && hcp + adj >= 10) : lvl === 2 ? ((L[s2] >= 6 || (L[s2] >= 5 && quality(h[s2]) >= 3)) && hcp + adj >= 12) : (L[s2] >= 6 && quality(h[s2]) >= 3 && hcp + adj >= 14);
      if (ok && (best < 0 || L[s2] > L[best] || (L[s2] === L[best] && s2 < best))) best = s2;
    }
    if (best >= 0 && hcp <= 18) { var bb = cheapBid(ctx, best); return R(bb, 'Farbeinmischung ' + B.bidText(bb) + ': ' + L[best] + 'er-' + sname(best) + ', ' + hcp + ' F (Club: 1er-Stufe ab 10 mit 5er, 2er-Stufe ab 12 mit 6er/sehr guter 5er).', ['RZ-GEG-02']); }
    // Schwache Sprungeinmischung
    if (set.weakJumpOvercall && !balancing && hcp >= 6 && hcp <= 10) for (var s3 = 0; s3 < 4; s3++) { if (s3 === os || L[s3] < 6 || !goodSuit(h[s3], 2)) continue; var c = cheapest(ctx, s3); if (c + 1 <= 3) return R(bf(c + 1, s3), 'Schwache Sprungeinmischung: 6er-' + sname(s3) + ', 6\u201310 F (Sperre, Forum D Plus).', ['KV-HEADBANGER', 'RZ-GEG-02']); }
    if (hcp >= 16 && can(ctx, 'X') && os < 4) return R('X', 'Starke Hand: erst kontrieren, dann beschreiben.', ['RZ-GEG-05']);
    return R('P', 'Passe: keine passende Gegenreizung (' + E.desc + '). Gegenreizung braucht eine eigene Farbe, die Info-Kontra-Verteilung oder 1SA-Werte.', refs);
  }
  function advance(ctx, E, set) {
    // Partner hat eingemischt / kontriert, wir sind dran
    var L = E.L, hcp = E.hcp, h = E.hand, pdB = ctx.pdBids[0].b, os = B.bidStrain(ctx.theirs[0].b);
    var rhoActed = ctx.rhoBid && ctx.rhoBid !== 'P';
    if (pdB === 'X' && ctx.pdBids.length === 1 && ctx.myBids.length === 0) {
      var refs = ['RZ-GEG-06'];
      if (!rhoActed && L[os] >= 5 && quality(h[os]) >= 3 && hcp >= 6) return R('P', 'Strafpass: 5 sehr gute Tr\u00fcmpfe in der Gegnerfarbe.', refs);
      var unbid = [0, 1, 2, 3].filter(function (s) { return s !== os && !ctx.theirs.some(function (x) { return B.bidStrain(x.b) === s; }); });
      var best = unbid.slice().sort(function (a, b) { return (L[b] + (isMajor(b) ? 0.5 : 0)) - (L[a] + (isMajor(a) ? 0.5 : 0)); })[0];
      if (rhoActed && hcp < 6) return R('P', 'Rechter Gegner hat gereizt: Du musst nicht mehr reizen.', refs);
      if (hcp >= 12) {
        if (isMajor(best) && L[best] >= 5) return R(bf(4, best), 'Ab 12: Vollspiel in der 5er-OF.', refs);
        if (stopper(h, os) && E.bal && can(ctx, '3N')) return R('3N', 'Ab 13 mit Stopper: 3SA.', refs);
        var cue = cheapBid(ctx, os); if (cue) return R(cue, '\u00dcberruf der Gegnerfarbe: ab 12, partieforcierend.', refs);
      }
      if (stopper(h, os) && L[best] < 4 + (isMajor(best) ? 0 : 1)) {
        if (hcp >= 10 && hcp <= 12 && can(ctx, '2N')) return R('2N', '2SA: 10\u201312 mit Stopper.', refs);
        if (hcp >= 6 && hcp <= 9 && can(ctx, '1N')) return R('1N', '1SA: 6\u20139 mit Stopper, keine OF.', refs);
      }
      var c = cheapBid(ctx, best);
      if (hcp >= 9 && hcp <= 11) { var j = bf(B.bidLevel(c) + 1, best); if (can(ctx, j) && B.bidLevel(j) <= 3) return R(j, 'Sprung in ' + sname(best) + ': 9\u201311 Punkte.', refs); }
      return R(c, 'Antwort auf Info-Kontra: l\u00e4ngste Farbe billig (0\u20138), OF bevorzugt: ' + L[best] + 'er-' + sname(best) + '.', refs);
    }
    if (B.bidLevel(pdB) && ctx.pdBids.length === 1 && ctx.myBids.length === 0) {
      var ps = B.bidStrain(pdB), refs2 = ['RZ-GEG-02', 'RZ-GEG-03'];
      if (pdB === '1N') return respond1NT(ctx, E, 1, set);
      if (ps < 4 && L[ps] >= 3) {
        var fv = B.fv(h, ps);
        if (isMajor(ps) && fv >= 15) return R(bf(4, ps), 'Hebung ins Vollspiel: ab 15 mit 3er-Anschluss.', refs2);
        if (fv >= 10) { var cue2 = cheapBid(ctx, os); if (cue2) return R(cue2, '\u00dcberruf der Gegnerfarbe: Fit mit einladender Hand oder mehr (Club).', ['RZ-GEG-03']); }
        if (fv >= 7) { var r = cheapBid(ctx, ps); if (r && B.bidLevel(r) <= 3) return R(r, 'Einfache Hebung: 7\u201311 mit 3er-Anschluss.', refs2); }
      }
      if (stopper(h, os) && E.bal) {
        if (hcp >= 15 && can(ctx, '3N')) return R('3N', '3SA: ab 15 mit Stopper.', refs2);
        if (hcp >= 12 && can(ctx, '2N')) return R('2N', '2SA: 12\u201314 mit Stopper.', refs2);
        if (hcp >= 8 && can(ctx, '1N')) return R('1N', '1SA: 8\u201311 mit Stopper.', refs2);
      }
      for (var s = 0; s < 4; s++) if (s !== ps && s !== os && L[s] >= 5 && goodSuit(h[s], 2)) { var nb = cheapBid(ctx, s); if (nb && (B.bidLevel(nb) === 1 && hcp >= 8 || B.bidLevel(nb) === 2 && hcp >= 12)) return R(nb, 'Neue Farbe (5er): ab 8 bzw. 12 auf 2er-Stufe, rundenforcierend.', refs2); }
      return R('P', 'Passe: keine passende Antwort auf Partners Einmischung.', refs2);
    }
    return null;
  }
  function responderInComp(ctx, E, os, set) {
    // Partner er\u00f6ffnet 1 Farbe, rechter Gegner reizt
    var L = E.L, hcp = E.hcp, h = E.hand, ob = ctx.rhoBid, obs = B.bidStrain(ob), obl = B.bidLevel(ob);
    var refs = ['RZ-WB-01', 'KV-NEGX'];
    if (ob === 'X') {
      if (hcp >= 10) return R('XX', 'Rekontra nach Info-Kontra: ab 10 Punkten, Strafinteresse.', ['RZ-WB-02']);
      var r = respondTo1Suit(ctx, E, os, set); return r;
    }
    if (obs < 0) return null;
    if (L[os] >= (isMajor(os) ? 3 : 5)) {
      var fv = B.fv(h, os);
      if (fv >= 10 && obs !== os) { var cue = cheapBid(ctx, obs); if (cue && fv >= 10 && fv <= 12) return R(cue, '\u00dcberruf der Gegnerfarbe: Fit mit einladender Hand (10\u201312).', ['RZ-GEG-03']); }
      if (isMajor(os) && fv >= 13) return R(bf(Math.max(4, cheapest(ctx, os)), os), 'Fit und Vollspielst\u00e4rke.', ['RZ-GEG-03']);
      if (fv >= 6 && (isMajor(os) || hcp <= 10)) { var rb = cheapBid(ctx, os); if (rb && B.bidLevel(rb) <= 3) return R(rb, 'Einfache Hebung trotz Einmischung: 6\u20139 mit Fit.', ['RZ-GEG-03']); }
    }
    var minNeg = obl === 1 ? 6 : 8;
    var unbidM = [SP, HE].filter(function (s) { return s !== os && s !== obs; });
    if (can(ctx, 'X') && obl <= 3 && hcp >= minNeg) {
      if (os === CL && obs === DI && L[HE] === 4 && L[SP] === 4) return R('X', 'Negativkontra 1\u2663\u2013(1\u2666)\u2013X: genau 4-4 in den Oberfarben.', refs);
      if (unbidM.length === 1 && L[unbidM[0]] === 4) {
        var lvl = cheapest(ctx, unbidM[0]);
        if (!(lvl === 1 && obl === 1)) return R('X', 'Negativkontra: genau 4er-' + sname(unbidM[0]) + ', ab ' + minNeg + ' Punkten (' + hcp + ' F).', refs);
        if (L[unbidM[0]] === 4 && lvl === 1) return R(bf(1, unbidM[0]), '4er-OF auf 1er-Stufe direkt nennen.', refs);
      }
      if (unbidM.length === 2 && L[HE] >= 4 && L[SP] >= 4 && hcp >= (obl === 2 ? 8 : 6)) return R('X', 'Negativkontra: beide OF.', refs);
      if (unbidM.length === 0 && L[CL] >= 4 && L[DI] >= 4) return R('X', 'Negativkontra: beide Unterfarben (4-4+).', refs);
    }
    // eigene Farbe
    for (var s = 0; s < 4; s++) {
      if (s === os || s === obs || L[s] < 5) continue;
      var b = cheapBid(ctx, s), l = B.bidLevel(b);
      if (l === 1 && hcp >= 6 || l === 2 && hcp >= 11) return R(b, 'Neue Farbe nach Einmischung: 5er-' + sname(s) + ', ' + (l === 2 ? 'ab 11, ' : '') + 'forcierend.', ['RZ-ANT-01']);
    }
    if (stopper(h, obs)) {
      if (hcp >= 13 && can(ctx, '3N')) return R('3N', '3SA mit Stopper in ' + sname(obs) + '.', ['RZ-ANT-06']);
      if (hcp >= 11 && can(ctx, '2N')) return R('2N', '2SA mit Stopper, 11\u201312.', ['RZ-ANT-06']);
      if (hcp >= 8 && can(ctx, '1N')) return R('1N', '1SA mit Stopper.', ['RZ-ANT-05']);
    }
    if (L[obs] >= 4 && quality(h[obs]) >= 2 && hcp >= 8) return R('P', 'Strafpass: L\u00e4nge und St\u00e4rke in der Gegnerfarbe. Der Er\u00f6ffner soll mit K\u00fcrze wiederbelebend kontrieren.', ['RZ-WB-02']);
    return R('P', 'Passe nach Einmischung: keine passende Reizung.', refs);
  }

  function penaltyOrPass(ctx, E) {
    var st = B.bidStrain(ctx.lastBid), lvl = B.bidLevel(ctx.lastBid);
    if ((ctx.lastBy & 1) !== (ctx.me & 1) && can(ctx, 'X')) {
      if (st < 4 && E.L[st] >= 4 && B.topHonors(E.hand[st], 4) >= 2 && E.hcp >= 11 && lvl >= 3) return R('X', 'Strafkontra: gute Trumpfl\u00e4nge (' + E.L[st] + ' Karten) und ' + E.hcp + ' F gegen den Kontrakt der Gegner.', ['RZ-WB-02']);
      if (st === 4 && E.hcp >= 15 && lvl >= 3) return R('X', 'Strafkontra gegen SA: ' + E.hcp + ' F hinter bzw. vor dem Alleinspieler.', ['RZ-WB-02']);
    }
    return R('P', 'Passe: Die Gegner haben ihren Kontrakt gefunden; eine sp\u00e4te Einmischung w\u00e4re zu riskant (' + E.desc + ').', ['RZ-GEG-01']);
  }
  // ---------- Allgemeine Platzierung (Kapit\u00e4nsprinzip) ----------
  var OPEN_RANGE = { '1C': [12, 21], '1D': [12, 21], '1H': [12, 21], '1S': [12, 21], '1N': [15, 17], '2N': [20, 21], '2C': [20, 23], '2D': [23, 30], '2H': [6, 10], '2S': [6, 10] };
  function estimatePartner(ctx) {
    var lo = 0, hi = 20, suits = [0, 0, 0, 0];
    var pb = ctx.pdBids;
    if (!pb.length) return { lo: 0, hi: 12, suits: suits };
    var first = pb[0].b;
    var pdOpened = ctx.opener === ctx.pd;
    if (pdOpened && OPEN_RANGE[first]) { lo = OPEN_RANGE[first][0]; hi = OPEN_RANGE[first][1]; }
    else if (pdOpened && B.bidLevel(first) >= 3) { lo = 5; hi = 10; }
    else if (!pdOpened) { lo = ctx.opener === ctx.me ? 6 : 8; hi = ctx.opener === ctx.me ? 18 : 17; }
    var nat = naturalShows(ctx).filter(function (x) { return x.seat === ctx.pd; });
    nat.forEach(function (x, k) { var s = x.s; suits[s] = Math.max(suits[s], suits[s] ? suits[s] + 1 : (k === 0 && pdOpened ? (s >= 2 ? 3 : 5) : 4)); });
    if (pdOpened && (first === '2H' || first === '2S')) suits[B.bidStrain(first)] = 6;
    var oppOpened = ctx.opener >= 0 && (ctx.opener & 1) !== (ctx.me & 1);
    pb.forEach(function (x, k) {
      if (oppOpened && k === 0 && !ctx.myBids.length && (x.b === '1N' || (x.b === '2N' && B.bidLevel(ctx.auction[ctx.openIdx]) === 2))) { lo = 16; hi = 18; return; }
      if (x.b === '3N' && !pdOpened && k === 0 && !oppOpened && ctx.myBids.length && B.bidLevel(ctx.myBids[0].b) === 1 && !ctx.theirs.length) { lo = 13; hi = 15; }
      if (x.b === '1N' && !pdOpened) { lo = 6; hi = 10; }
      if (x.b === '2N' && !pdOpened && k === 0) { lo = 11; hi = 12; }
    });
    // Hebung meiner Farbe durch Partner
    if (ctx.myBids.length) {
      var myFirst = ctx.myBids[0].b, ms = B.bidStrain(myFirst);
      pb.forEach(function (x) { if (B.bidStrain(x.b) === ms && x.i > ctx.myBids[0].i) { suits[ms] = Math.max(suits[ms], ms <= 1 && !pdOpened ? 3 : 4); var lv = B.bidLevel(x.b) - B.bidLevel(myFirst); if (lv > 1 && forcedLevel(ctx, x)) lv = 1; if (pdOpened) { if (lv === 1) { lo = 12; hi = 15; } else if (lv === 2) { lo = 16; hi = 18; } else if (lv >= 3) { lo = 19; hi = 21; } } else { if (lv === 1) { lo = 6; hi = 10; } else if (lv === 2) { lo = 11; hi = 12; } } } });
    }
    if (pdOpened && OPEN_RANGE[first] && B.bidLevel(first) === 1 && B.bidStrain(first) < 4 && pb.length === 1 && ctx.calls[ctx.pd].length > 1) hi = Math.min(hi, 15);
    // Wiedergebot des Er\u00f6ffners (Partner)
    if (pdOpened && pb.length >= 2 && ctx.myBids.length && B.bidLevel(first) === 1) {
      var reb = pb[1].b, rs = B.bidStrain(reb), fs = B.bidStrain(first);
      if (reb === '1N') { lo = 12; hi = 14; }
      else if (reb === '2N' && ctx.myBids[0].b.charAt(0) === '1') { lo = 18; hi = 19; }
      else if (rs === fs) { var jump = B.bidLevel(reb) >= 3 && B.bidLevel(ctx.myBids[0].b) <= 2 && !forcedLevel(ctx, pb[1]); lo = jump ? 16 : 12; hi = jump ? 18 : 15; suits[fs] = Math.max(suits[fs], 6); }
      else if (rs >= 0 && rs < 4 && rs !== B.bidStrain(ctx.myBids[0].b)) { suits[rs] = Math.max(suits[rs], 4); if (B.bidLevel(reb) === 2 && B.bidRank(bf(1, rs)) > B.bidRank(bf(1, fs))) { lo = 16; hi = 21; } }
    }
    if (!ctx.theirs.length && pb.length >= 2) {
      var p2 = pb[1].b, myF = ctx.myBids.length ? ctx.myBids[0].b : null, my2 = ctx.myBids.length > 1 ? ctx.myBids[1].b : null, my2suit = my2 && B.bidStrain(my2) < 4 && B.bidLevel(my2) <= 1;
      if (pdOpened && B.bidLevel(first) === 1 && B.bidStrain(first) < 4 && p2 === '3N' && myF) { if (B.bidLevel(myF) === 1) { lo = 18; hi = 19; } else { lo = 16; hi = 19; } }
      if (pdOpened && first === '2C') { if (p2 === '2N') { lo = 22; hi = 23; } else { lo = 20; hi = 23; } }
      if (pdOpened && first === '2D') { if (p2 === '2N') { lo = 24; hi = 25; } else if (p2 === '3N') { lo = 26; hi = 27; } else { lo = 21; hi = 26; } }
      if (!pdOpened && ctx.opener === ctx.me && myF === '2C' && pb[0].b === '2D' && my2 && B.bidStrain(my2) < 4) { if (p2 === '2N') { lo = 5; hi = 8; } else if (p2 === '3N') { lo = 9; hi = 11; } }
      if (!pdOpened && ctx.opener === ctx.me && myF && B.bidLevel(myF) === 1 && B.bidStrain(myF) < 4 && B.bidLevel(pb[0].b) === 1 && my2suit) { if (p2 === '3N') { lo = 12; hi = 15; } else if (p2 === '2N') { lo = 11; hi = 12; } }
    }
    return { lo: lo, hi: hi, suits: suits };
  }
  // War das Gebot x nur wegen einer Zwischenreizung so hoch (also kein freiwilliger Sprung)?
  function forcedLevel(ctx, x) {
    var l = B.bidLevel(x.b), st = B.bidStrain(x.b); if (l <= 1) return true;
    var prevRank = -1; for (var i = x.i - 1; i >= 0; i--) if (B.bidLevel(ctx.auction[i])) { prevRank = B.bidRank(ctx.auction[i]); break; }
    return B.bidRank(bf(l - 1, st)) <= prevRank;
  }
  // Ist Partners Kontra ein Informationskontra? (erstes Gebot, bis 3er-Stufe, nicht nach eigenem Passe \u00fcber die Er\u00f6ffnung)
  function takeoutX(ctx) {
    var pc = ctx.calls[ctx.pd], k = -1;
    for (var i = pc.length - 1; i >= 0; i--) if (pc[i].b === 'X') { k = i; break; }
    if (k < 0) return false;
    var xi = pc[k].i, dbl = null;
    for (i = xi - 1; i >= 0; i--) if (B.bidLevel(ctx.auction[i])) { dbl = ctx.auction[i]; break; }
    if (!dbl || B.bidLevel(dbl) > 3 || B.bidStrain(dbl) === 4) return false;
    for (i = 0; i < k; i++) if (pc[i].b !== 'P' || pc[i].i > ctx.openIdx) return false;
    if (ctx.ours.some(function (x) { return x.i < xi && B.bidLevel(x.b); })) return ctx.opener === ctx.pd || ctx.opener === ctx.me ? B.bidLevel(dbl) <= 2 : false;
    return true;
  }
  function isGameBid(b) { var l = B.bidLevel(b), st = B.bidStrain(b); return l >= 6 || (st === 4 && l >= 3) || (st <= 1 && st >= 0 && l >= 4) || (st >= 2 && st <= 3 && l >= 5); }
  // Sicherheitsnetz nach der eigentlichen Gebotswahl: verhindert Weiterreizen \u00fcber das Vollspiel,
  // sp\u00e4te Alleing\u00e4nge und das Passen forcierender Gebote.
  function guard(ctx, E, r, set) {
    var L = E.L, h = E.hand, bid = r.bid, lvl = B.bidLevel(bid);
    var pdLast = ctx.pdBids.length ? ctx.pdBids[ctx.pdBids.length - 1] : null;
    var pdCalls = ctx.calls[ctx.pd], pdLastCall = pdCalls.length ? pdCalls[pdCalls.length - 1].b : null;
    var pdAsk = pdLastCall === '4N' || pdLastCall === '5N';
    if (lvl && !r.slam && !pdAsk) {
      var ourGame = ctx.ours.some(function (x) { return isGameBid(x.b); });
      if (ourGame) {
        var correction = isGameBid(bid) && lvl <= 5 && pdLast && isGameBid(pdLast.b) && ctx.lastBy === ctx.pd && !ctx.myBids.some(function (x) { return isGameBid(x.b); }) && B.bidStrain(bid) < 4 && L[B.bidStrain(bid)] >= 6 && B.bidStrain(bid) !== B.bidStrain(pdLast.b) && (lvl === 4 || B.bidStrain(bid) >= 2);
        if (!correction) return R('P', 'Das Vollspiel ist erreicht: Passe. Weiterreizen w\u00fcrde nur einen sicheren Kontrakt gef\u00e4hrden.', ['RZ-GRUND-03']);
      }
      // \u00dcberruf der Gegnerfarbe nicht oberhalb der 3er-Stufe; nach Gegnergebot nicht mit einer Nullhand frei reizen
      if (lvl >= 4 && B.bidStrain(bid) < 4 && ctx.theirs.some(function (x) { return B.bidStrain(x.b) === B.bidStrain(bid); }) && !ctx.ours.some(function (x) { return B.bidStrain(x.b) === B.bidStrain(bid); }))
        return R('P', 'Kein \u00dcberruf der Gegnerfarbe auf so hoher Stufe: Passe.', ['RZ-GEG-03']);
      if (E.hcp <= 3 && ctx.rhoBid && ctx.rhoBid !== 'P' && E.maxLen < 7) return R('P', 'Der rechte Gegner hat gereizt: mit ' + E.hcp + ' F bist du nicht mehr verpflichtet zu reizen. Passe.', ['RZ-WB-01']);
      // Partners Strafkontra stehen lassen (Kontra nach eigenem Passe oder ab der 4er-Stufe ist Strafe)
      if (pdLastCall === 'X' && !takeoutX(ctx)) return R('P', 'Partners Kontra ist hier ein Strafkontra (er hat vorher gepasst bzw. die Gegner sind schon hoch): stehen lassen.', ['RZ-WB-02']);
      // kein sp\u00e4ter Einstieg: ich habe schon gepasst, Partner zuletzt auch
      var myCalls = ctx.calls[ctx.me], myLastCall = myCalls.length ? myCalls[myCalls.length - 1] : null;
      if (myLastCall && myLastCall.b === 'P' && myLastCall.i > ctx.openIdx && ctx.openIdx >= 0 && (pdLastCall === 'P' || pdLastCall === 'X') && lvl >= 3 && !(pdLastCall === 'X' && takeoutX(ctx) && pdCalls[pdCalls.length - 1].i > myLastCall.i))
        return R('P', 'Du hast schon gepasst und Partner hat nichts Neues gezeigt: kein sp\u00e4ter Einstieg auf der ' + lvl + 'er-Stufe.', ['RZ-GEG-01']);
      // sp\u00e4te Alleing\u00e4nge: Partner hat nie etwas gereizt, ich habe schon gesprochen
      var pdSilent = !ctx.pdBids.length;
      if (pdSilent && ctx.calls[ctx.me].length >= 1 && ctx.myBids.length >= 1 && lvl >= 3 && E.hcp < 18 && !(L[B.bidStrain(bid) < 4 ? B.bidStrain(bid) : 0] >= 7 && B.bidStrain(bid) < 4))
        return R('P', 'Partner hat nichts gezeigt: nicht allein auf der ' + lvl + 'er-Stufe weiterreizen (' + E.desc + ').', ['RZ-GEG-01']);
    }
    if (bid === 'P') {
      var rhoPass = ctx.rhoBid === 'P' || ctx.rhoBid === null;
      var myFirst = ctx.myBids.length ? ctx.myBids[0].b : null;
      // Benjamin-Er\u00f6ffner passt nicht unter Vollspiel, wenn Partner etwas gezeigt hat
      if (ctx.opener === ctx.me && (myFirst === '2C' || myFirst === '2D') && pdLast && ctx.lastBy === ctx.pd && rhoPass && !isGameBid(pdLast.b) && !(myFirst === '2C' && pdLast.b === '2D') && B.bidLevel(pdLast.b)) {
        var own = E.longest, pst = B.bidStrain(pdLast.b), ob = null, ow = '';
        if (pst < 4 && L[pst] >= 3) { ob = cheapBid(ctx, pst); ow = 'Partners Farbe heben.'; }
        else if (L[own] >= 5) { ob = cheapBid(ctx, own); ow = 'eigene Farbe wiederholen.'; }
        else { ob = cheapBid(ctx, NT); ow = 'SA.'; }
        if (ob && B.bidLevel(ob) <= 5) return R(ob, 'Nach deiner starken Er\u00f6ffnung und Partners positiver Antwort wird nicht unter Vollspiel gepasst: ' + ow, ['KV-BENJAMIN']);
      }
      // starke Hand gegen\u00fcber schwachem Sprung des Partners
      if (ctx.opener === ctx.me && ctx.pdBids.length === 1 && ctx.myBids.length === 1 && pdLast && rhoPass && myFirst && B.bidLevel(myFirst) === 1 && B.bidStrain(myFirst) < 4 && isWeakJump(B.bidStrain(myFirst), pdLast.b) && !forcedLevel(ctx, pdLast) && E.hcp >= 19) {
        var wj = B.bidStrain(pdLast.b);
        if (L[wj] >= 2 && can(ctx, bf(4, wj))) return R(bf(4, wj), 'Partner zeigt 6\u201310 FL mit 6er-Farbe; mit ' + E.hcp + ' F und Anschluss: Vollspiel.', ['RZ-ANT-04']);
        if (can(ctx, '3N')) return R('3N', 'Partner zeigt 6\u201310 FL mit 6er-Farbe; mit ' + E.hcp + ' F: 3SA.', ['RZ-ANT-04']);
      }
      // Wiederbelebung gegen Sperrer\u00f6ffnung
      var a = ctx.auction, n = a.length;
      if (n >= 3 && a[n - 1] === 'P' && a[n - 2] === 'P' && ctx.lc === n - 3 && ctx.lc === ctx.openIdx && B.bidLevel(ctx.lastBid) >= 2 && B.bidLevel(ctx.lastBid) <= 3 && B.bidStrain(ctx.lastBid) < 4 && E.hcp >= 14) {
        var os2 = B.bidStrain(ctx.lastBid);
        for (var m = 0; m < 2; m++) if (m !== os2 && L[m] >= 5 && E.hcp < 19) { var mb = cheapBid(ctx, m); if (mb && B.bidLevel(mb) <= 3) return R(mb, 'Wiederbelebung nach der Sperrer\u00f6ffnung: gute 5er-Oberfarbe und ' + E.hcp + ' F.', ['RZ-GEG-05']); }
        if (L[os2] <= 2) return R('X', 'Wiederbelebung mit Informationskontra: ' + E.hcp + ' F und K\u00fcrze in der Gegnerfarbe. Nicht kampflos aufgeben.', ['RZ-GEG-05', 'RZ-GEG-06']);
        if (stopper(h, os2) && E.hcp >= 16 && can(ctx, '3N') && B.bidLevel(ctx.lastBid) === 3) return R('3N', '3SA mit Stopper und ' + E.hcp + ' F.', ['RZ-GEG-05']);
      }
      // Rekontra der Gegner auf Partners Info-Kontra: nicht stehen lassen
      if (ctx.lastRedoubled && (ctx.lastBy & 1) !== (ctx.me & 1) && B.bidLevel(ctx.lastBid) <= 2 && (pdLastCall === 'X' || (ctx.myBids.length && ctx.myBids[ctx.myBids.length - 1].b === 'X'))) {
        var os = B.bidStrain(ctx.lastBid), best = -1;
        for (var s = 0; s < 4; s++) if (s !== os && (best < 0 || L[s] > L[best])) best = s;
        var cb = cheapBid(ctx, best);
        if (cb && !(os < 4 && L[os] >= 5)) return R(cb, 'Nach dem Rekontra der Gegner nicht passen (sonst spielen sie rekontriert): l\u00e4ngste Farbe billig nennen.', ['RZ-GEG-06']);
      }
      if (pdLast && ctx.lastBy === ctx.pd && rhoPass && !isGameBid(pdLast.b) && B.bidStrain(pdLast.b) < 4) {
        var ps = B.bidStrain(pdLast.b), pdPassedFirst = pdCalls[0].b === 'P' && pdCalls[0].i < ctx.openIdx;
        var newSuit = !ctx.ours.some(function (x) { return x.i < pdLast.i && B.bidStrain(x.b) === ps; });
        var cue = ctx.theirs.some(function (x) { return B.bidStrain(x.b) === ps; });
        var iOpened = ctx.opener === ctx.me, first = ctx.myBids.length ? ctx.myBids[0].b : null;
        var respNew = iOpened && ctx.pdBids.length === 1 && ctx.myBids.length === 1 && B.bidLevel(first) === 1 && B.bidStrain(first) < 4 && newSuit && !cue && !pdPassedFirst && !(isWeakJump(B.bidStrain(first), pdLast.b) && !forcedLevel(ctx, pdLast));
        var overPre = iOpened && ctx.pdBids.length === 1 && ctx.myBids.length === 1 && B.bidLevel(first) >= 2 && B.bidStrain(first) < 4 && first !== '2C' && first !== '2D' && newSuit && !cue && !pdPassedFirst;
        var jumpShift = ctx.opener === ctx.pd && ctx.pdBids.length === 2 && ctx.myBids.length >= 1 && newSuit && !cue && !forcedLevel(ctx, pdLast) && B.bidLevel(ctx.pdBids[0].b) === 1;
        if (respNew || overPre || jumpShift || (cue && ctx.pdBids.length >= 1)) {
          var fs = B.bidStrain(first || '1N'), out = null, why = '';
          if (fs < 0 || fs > 3) { fs = -1; for (var q = 0; q < 4; q++) if (!ctx.theirs.some(function (y) { return B.bidStrain(y.b) === q; }) && (fs < 0 || L[q] > L[fs])) fs = q; first = fs >= 0 ? bf(1, fs) : null; if (cue && fs >= 0) { out = cheapBid(ctx, fs); why = 'eigene l\u00e4ngste Farbe nennen.'; } }
          if (!out && !cue && L[ps] >= (jumpShift ? 4 : 3)) { out = cheapBid(ctx, ps); why = 'Anschluss in Partners Farbe zeigen.'; }
          if (!out && jumpShift) { var p1 = B.bidStrain(ctx.pdBids[0].b); if (p1 < 4 && L[p1] >= 3) { out = cheapBid(ctx, p1); why = 'Pr\u00e4ferenz f\u00fcr Partners erste Farbe.'; } }
          if (!out && first && fs >= 0 && fs < 4 && L[fs] >= 6) { out = cheapBid(ctx, fs); why = 'eigene 6er-Farbe wiederholen.'; }
          if (!out) { var osu = ctx.theirs.length ? B.bidStrain(ctx.theirs[ctx.theirs.length - 1].b) : -1; if (osu < 0 || osu > 3 || stopper(h, osu)) { var nt = cheapBid(ctx, NT); if (nt && B.bidLevel(nt) <= 3) { out = nt; why = 'SA als beschreibendes Gebot.'; } } }
          if (!out && first && fs >= 0 && fs < 4) { out = cheapBid(ctx, fs); why = 'eigene Farbe wiederholen (Minimum).'; }
          if (!out && cue) { var pf = ctx.pdBids.filter(function (x) { return B.bidStrain(x.b) < 4 && !ctx.theirs.some(function (y) { return B.bidStrain(y.b) === B.bidStrain(x.b); }); })[0]; if (pf) { out = cheapBid(ctx, B.bidStrain(pf.b)); why = 'zur gemeinsamen Farbe zur\u00fcck.'; } }
          if (out && B.bidLevel(out) <= 4) return R(out, 'Partners Gebot ist forcierend, Passe ist nicht erlaubt: ' + why, ['RZ-FOLGE-06', 'RZ-ANT-01']);
        }
      }
    }
    return r;
  }
  function place(ctx, E, set, note) {
    var L = E.L, hcp = E.hcp, h = E.hand;
    var P = estimatePartner(ctx);
    var mid = Math.min(Math.round((P.lo + P.hi) / 2), P.lo + 2);
    // bester Fit
    var fit = -1, fitLen = 0;
    for (var s = 0; s < 4; s++) { var tot = L[s] + P.suits[s]; if (P.suits[s] && tot >= 8 && (tot > fitLen || (tot === fitLen && isMajor(s) && !isMajor(fit)))) { fit = s; fitLen = tot; } }
    if (fit >= 0 && !isMajor(fit) && [0, 1].some(function (m) { return L[m] + P.suits[m] >= 8; })) fit = L[0] + P.suits[0] >= 8 ? 0 : 1;
    var mine = fit >= 0 ? B.fv(h, fit) : hcp;
    var tot2 = mine + mid, totLo = mine + P.lo;
    var pdLast = ctx.pdBids.length ? ctx.pdBids[ctx.pdBids.length - 1] : null;
    var forcing = isForcing(ctx);
    var descr = 'Partner zeigt ca. ' + P.lo + '\u2013' + P.hi + ' Punkte' + (fit >= 0 ? ', Fit in ' + sname(fit) + ' (' + fitLen + ' Karten)' : '') + '; du hast ' + mine + (fit >= 0 ? ' FV' : ' F') + '. Zusammen etwa ' + (mine + P.lo) + '\u2013' + (mine + P.hi) + '.';
    var refs = ['GR-BEW-07', 'RZ-GRUND-03'];
    if (totLo >= 33 || (tot2 >= 33 && hcp + P.lo >= 32)) { var sl = slamCheck(ctx, E, fit >= 0 ? fit : 4, tot2, descr); if (sl) return sl; }
    if (fit >= 0 && isMajor(fit)) {
      if (tot2 >= 25 && can(ctx, bf(4, fit))) return R(bf(4, fit), descr + ' Vollspiel in der Oberfarbe.', refs);
      if (tot2 >= 25 && !can(ctx, bf(4, fit))) return R('P', descr + ' Vollspiel ist erreicht.', refs);
      if (tot2 >= 23 && can(ctx, bf(3, fit)) && ctx.lastRank < B.bidRank(bf(3, fit))) return R(bf(3, fit), descr + ' Einladung.', refs);
      if (pdLast && B.bidStrain(pdLast.b) === fit && ctx.lastBy === ctx.pd) return R('P', descr + ' Teilkontrakt in ' + sname(fit) + ' passt.', refs);
      var cb = cheapBid(ctx, fit); if (cb && B.bidLevel(cb) <= 2) return R(cb, descr + ' Fit zeigen.', refs);
    }
    var stopsAll = [0, 1, 2, 3].every(function (s) { return stopper(h, s) || P.suits[s] >= 4 || L[s] >= 4 && B.topHonors(h[s], 4) >= 1; });
    if (tot2 >= 25 && (stopsAll || fit < 0 || (fit >= 2 && tot2 < 29)) && can(ctx, '3N')) return R('3N', descr + ' Vollspiel in SA.', refs);
    if (tot2 >= 29 && fit >= 2 && can(ctx, bf(5, fit))) return R(bf(5, fit), descr + ' Unterfarb-Vollspiel.', refs);
    if (tot2 >= 23 && can(ctx, '2N') && E.bal) return R('2N', descr + ' Einladung mit 2SA.', refs);
    if (forcing) {
      if (fit >= 0) { var fb = cheapBid(ctx, fit); if (fb) return R(fb, descr + ' Partners Gebot ist forcierend: Fit zeigen.', refs.concat(['RZ-FOLGE-06'])); }
      if (L[E.longest] >= 6) { var lb = cheapBid(ctx, E.longest); if (lb) return R(lb, descr + ' Forcierend: eigene lange Farbe wiederholen.', ['RZ-FOLGE-06']); }
      var nt = cheapBid(ctx, NT); if (nt && B.bidLevel(nt) <= 3) return R(nt, descr + ' Forcierend: SA als beschreibendes Gebot.', ['RZ-FOLGE-06']);
      if (pdLast) { var pr = cheapBid(ctx, B.bidStrain(ctx.pdBids[0].b)); if (pr) return R(pr, descr + ' Pr\u00e4ferenz.', ['RZ-FOLGE-01']); }
    }
    // Pr\u00e4ferenz bei zwei Farben des Partners
    if (pdLast && ctx.lastBy === ctx.pd && ctx.pdBids.length >= 2) {
      var f1 = B.bidStrain(ctx.pdBids[0].b), f2 = B.bidStrain(pdLast.b);
      if (f1 >= 0 && f1 < 4 && f2 >= 0 && f2 < 4 && f1 !== f2 && L[f1] > L[f2] && L[f1] >= 2) { var pb = cheapBid(ctx, f1); if (pb && B.bidLevel(pb) <= 2) return R(pb, descr + ' Pr\u00e4ferenz f\u00fcr Partners erste Farbe (mehr Karten).', ['RZ-FOLGE-01']); }
    }
    return R('P', descr + ' Kein h\u00f6heres Ziel: Passe' + (note ? ' (' + note + ')' : '') + '.', refs);
  }
  function isForcing(ctx) {
    var pb = ctx.pdBids; if (!pb.length || ctx.lastBy !== ctx.pd) return false;
    var last = pb[pb.length - 1].b, s = B.bidStrain(last);
    if (last === 'X' && ctx.opener !== ctx.pd && pb.length === 1) return true;
    if (pb.length === 1 && ctx.opener === ctx.me && s >= 0 && s < 4 && ctx.myBids.length === 1 && !(B.bidLevel(last) === 2 && isWeakJump(B.bidStrain(ctx.myBids[0].b), last))) {
      return B.bidStrain(ctx.myBids[0].b) !== s; // neue Farbe des Antwortenden
    }
    if (pb.length === 1 && (last === '2C' || last === '2D') && ctx.opener === ctx.pd) return true;
    if (ctx.theirs.some(function (x) { return B.bidStrain(x.b) === s; }) && B.bidLevel(last)) return true; // Cue
    if (pb.length >= 2 && ctx.opener === ctx.pd) {
      var prev = pb[pb.length - 2].b; var ps = B.bidStrain(prev);
      if (s >= 0 && s < 4 && ps >= 0 && ps < 4 && B.bidLevel(last) === 2 && B.bidRank(bf(1, s)) > B.bidRank(bf(1, ps)) && ctx.myBids.length && B.bidLevel(ctx.myBids[0].b) === 1) return true; // Revers
    }
    return false;
  }

  // ---------- Hauptfunktion ----------
  function suggest(auction, dealer, hand, settings, vul) {
    var set = Object.assign({}, DEFAULTS, settings || {});
    var ctx = analyse(auction, dealer), E = evalHand(hand);
    var r = null;
    try { r = route(ctx, E, set, vul); } catch (e) { r = null; if (G.console) console.warn(e); }
    if (!r || !r.bid || !can(ctx, r.bid)) {
      var r2 = null;
      try { r2 = place(ctx, E, set); } catch (e) { r2 = null; }
      if (r2 && can(ctx, r2.bid)) r = r2; else r = R('P', 'Passe.', []);
    }
    try { var up = slamUpgrade(ctx, E, r, auction, dealer); if (up && can(ctx, up.bid)) { up.slam = true; r = up; } } catch (e) { if (G.console) console.warn(e); }
    var gExpl = r;
    try { r = guard(ctx, E, r, set) || r; } catch (e) { r = gExpl; if (G.console) console.warn(e); }
    if (!can(ctx, r.bid)) r = R('P', 'Passe.', []);
    if (G.Korrektur) { var k = G.Korrektur.gebot(auction, hand); if (k && can(ctx, k.bid)) r = R(k.bid, k.expl, []); }
    r.hand = E;
    return r;
  }
  // Wie stark habe ich mich aus Partners Sicht gezeigt? (Sch\u00e4tzung aus der Reizung bis vor Partners letztem Gebot)
  function shownByMe(ctx, auction, dealer) {
    var pl = ctx.pdBids.length ? ctx.pdBids[ctx.pdBids.length - 1] : null;
    if (!pl) return null;
    try { return estimatePartner(analyse(auction.slice(0, pl.i), dealer)); } catch (e) { return null; }
  }
  // Schlemm-Aufwertung: Das Vollspiel steht (oder wird gerade geboten), aber die gemeinsame St\u00e4rke reicht f\u00fcr mehr.
  function slamUpgrade(ctx, E, r, auction, dealer) {
    if (!r || r.slam || ctx.theirs.length) return null;
    var pdLast = ctx.pdBids.length ? ctx.pdBids[ctx.pdBids.length - 1] : null;
    var myLast = ctx.myBids.length ? ctx.myBids[ctx.myBids.length - 1] : null;
    if (!pdLast) return null;
    // Partner hat quantitativ mit 4SA eingeladen (unser Gebot davor war SA)
    if (pdLast.b === '4N' && pdLast.i === ctx.lc) {
      var before = ctx.ours.filter(function (x) { return x.i < pdLast.i; });
      var ntSys = before.length === 3 && ((before[0].b === '1N' && /^2[CDH]$/.test(before[1].b)) || (before[0].b === '2N' && /^3[CDH]$/.test(before[1].b))) && before[0].seat === ctx.me;
      if (before.length && ((B.bidStrain(before[before.length - 1].b) === 4 && before[before.length - 1].seat === ctx.me) || ntSys)) {
        var sh = ntSys ? { lo: OPEN_RANGE[before[0].b][0], hi: OPEN_RANGE[before[0].b][1] } : shownByMe(ctx, auction, dealer);
        if (sh) {
          var top = E.hcp * 2 >= sh.lo + sh.hi || E.hcp >= sh.hi;
          var pm = -1;
          if (ntSys) { var off = before[0].b === '1N' ? 2 : 3; if (before[1].b === bf(off, DI)) pm = HE; else if (before[1].b === bf(off, HE)) pm = SP; }
          if (top && pm >= 0 && E.L[pm] >= 3 && can(ctx, bf(6, pm))) return R(bf(6, pm), 'Partners 4SA nach dem Transfer ist quantitativ (Einladung zum Schlemm mit 5er-' + sname(pm) + '). Maximum und 3er-Anschluss: 6' + sname(pm) + '.', ['KV-QUANT', 'RZ-SL-01']);
          return top ? R('6N', 'Partners 4SA ist quantitativ (Einladung zu 6SA). Du hast ' + E.hcp + ' F und damit die obere H\u00e4lfte deiner gezeigten St\u00e4rke (' + sh.lo + '\u2013' + sh.hi + '): annehmen.', ['KV-QUANT', 'RZ-SL-01'])
            : R('P', 'Partners 4SA ist quantitativ (Einladung zu 6SA). Mit ' + E.hcp + ' F bist du im unteren Bereich deiner gezeigten St\u00e4rke (' + sh.lo + '\u2013' + sh.hi + '): ablehnen.', ['KV-QUANT']);
        }
      }
      return null;
    }
    if (ctx.ours.some(function (x) { return B.bidLevel(x.b) >= 5 || x.b === '4N'; })) return null;
    var st;
    if (r.bid === 'P') { if (!(isGameBid(pdLast.b) && ctx.lastBy === ctx.pd && pdLast.i === ctx.lc)) return null; st = B.bidStrain(pdLast.b); }
    else if (isGameBid(r.bid) && B.bidLevel(r.bid) <= 5) st = B.bidStrain(r.bid);
    else return null;
    if (myLast && isGameBid(myLast.b)) return null; // ich hatte schon abgeschlossen
    var P = estimatePartner(ctx);
    if (P.hi - P.lo > 6) { if (P.lo >= 20) P.hi = P.lo + 6; else return null; } // Partners St\u00e4rke zu ungenau bekannt
    var ntSysPd = ctx.ours.length === 3 && ((ctx.ours[0].b === '1N' && /^2[CDH]$/.test(ctx.ours[1].b)) || (ctx.ours[0].b === '2N' && /^3[CDH]$/.test(ctx.ours[1].b))) && ctx.ours[0].seat === ctx.pd;
    var fitOk = st < 4 && E.L[st] + Math.max(P.suits[st], 0) >= 8;
    var fit9 = fitOk && E.L[st] + Math.max(P.suits[st], 0) >= 9;
    // Kontrollen: keine Nebenfarbe mit zwei oder mehr Karten ohne Ass und K\u00f6nig (au\u00dfer Partner hat sie gereizt)
    var open1 = [0, 1, 2, 3].filter(function (x) { return !(x === st || E.L[x] < 2 || (E.hand[x] & 0x1800) || P.suits[x] >= 4); }).length;
    var ctrl = open1 === 0 || (open1 === 1 && P.lo >= 16);
    var bonus = fit9 && ctrl ? 6 : (fitOk && ctrl && E.L[st] >= 5 ? 4 : 3);
    var mine = fitOk ? Math.max(E.hcp, Math.min(B.fv(E.hand, st), E.hcp + bonus)) : E.hcp;
    var lo = mine + P.lo, hi = mine + P.hi;
    var descr = 'Partner zeigt ca. ' + P.lo + '\u2013' + P.hi + ' Punkte, du hast ' + mine + (fitOk ? ' FV' : ' F') + ': zusammen ' + lo + '\u2013' + hi + '.';
    var short = fitOk && ctrl && [0, 1, 2, 3].some(function (x) { return x !== st && E.L[x] <= 1; });
    if (lo >= 33 || (short && lo >= 32 && E.hcp + P.lo >= 27)) {
      if (st < 4 && fitOk && E.hcp + P.lo < 33 && !ctrl) return null;
      if (st < 4 && fitOk) return ntSysPd ? (can(ctx, bf(6, st)) ? R(bf(6, st), descr + ' Kleinschlemm in ' + sname(st) + '.', ['RZ-SL-01']) : null) : slamCheck0(ctx, E, st, Math.max(lo, 33), descr + (lo < 33 ? ' Dazu Fit, eine K\u00fcrze und Kontrollen in den Nebenfarben.' : ''));
      if (lo >= 37 && B.bidStrain(pdLast.b) === 4 && can(ctx, '7N')) return R('7N', descr + ' Ab 37 Punkten: Gro\u00dfschlemm 7SA.', ['RZ-SL-01']);
      return can(ctx, '6N') ? R('6N', descr + ' Ab 33 Punkten gemeinsam: Kleinschlemm 6SA.', ['RZ-SL-01', 'RZ-SL-03']) : null;
    }
    if (hi >= 33 && lo >= 31 && st === 4 && (B.bidStrain(pdLast.b) === 4 || ntSysPd) && can(ctx, '4N'))
      return R('4N', descr + ' Schlemm ist m\u00f6glich, wenn Partner im oberen Bereich ist: 4SA quantitativ (Einladung zu 6SA, kein Assfrage).', ['KV-QUANT', 'RZ-SL-01']);
    return null;
  }
  function route(ctx, E, set, vul) {
    var kc = keyCardFlow(ctx, E, set); if (kc) { kc.slam = true; return kc; }
    // Noch keine Er\u00f6ffnung
    if (ctx.opener < 0) return opening(ctx, E, set, vul);
    var ourOpen = (ctx.opener & 1) === (ctx.me & 1);
    var seq = ctx.ours, n = seq.length;
    var theyBid = ctx.theirs.length > 0;
    if (ourOpen) {
      var first = seq[0].b, iOpened = seq[0].seat === ctx.me;
      var fs = B.bidStrain(first), fl = B.bidLevel(first);
      // Spezialsysteme
      if ((first === '1N' || first === '2N') && !theyBid) {
        var base = first === '1N' ? 1 : 2;
        if (n === 1 && !iOpened) return respond1NT(ctx, E, base, set);
        if (iOpened && (n === 2 || n === 4)) { var o = ntOpenerAfter(ctx, E, seq, base, set); if (o) return o; }
        if (!iOpened && n === 3) { var rr = ntResponderAfter(ctx, E, seq, base, set); if (rr) return rr; }
        return place(ctx, E, set);
      }
      if ((first === '2C' || first === '2D') && !theyBid) { var bj = benjamin(ctx, E, seq, set); if (bj) return bj; return place(ctx, E, set); }
      if ((first === '2H' || first === '2S') && fl === 2) {
        if (n === 1 && !iOpened) return weakTwoResp(ctx, E, fs, set, vul);
        if (n === 2 && iOpened && seq[1].b === '2N') return weakTwoOpenerAfter2NT(ctx, E, fs, set);
        if (n === 2 && iOpened) {
          var nb = seq[1].b, nbs = B.bidStrain(nb);
          if (nbs >= 0 && nbs < 4 && nbs !== fs && B.bidLevel(nb) <= 3) {
            if (E.L[nbs] >= 3 || (E.L[nbs] >= 2 && B.topHonors(E.hand[nbs], 3) >= 1)) return R(cheapBid(ctx, nbs), 'Partners neue Farbe ist forcierend: Anschluss zeigen.', ['RZ-WT-01']);
            if (can(ctx, '3N') && [0, 1, 2, 3].filter(function (x) { return x !== fs && x !== nbs && stopper(E.hand, x); }).length >= 1 && E.hcp >= 9) return R(cheapBid(ctx, NT), 'Forcierend beantwortet: SA mit Nebenstopper.', ['RZ-WT-01']);
            return R(cheapBid(ctx, fs), 'Partners neue Farbe ist forcierend: ohne Anschluss die eigene Farbe wiederholen.', ['RZ-WT-01']);
          }
        }
        if (iOpened) return R('P', 'Weak Two ist beschrieben: der Partner ist Kapit\u00e4n.', ['RZ-GRUND-03', 'RZ-WT-01']);
        return place(ctx, E, set);
      }
      if (fl >= 3 && fs < 4) {
        if (n === 1 && !iOpened) return preemptResp(ctx, E, fs, fl, vul);
        if (!iOpened && n === 3 && !theyBid && !isMajor(fs) && seq[2] && B.bidStrain(seq[2].b) === fs && B.bidLevel(seq[2].b) === 4) {
          var mf = B.bidStrain(seq[1].b);
          if (mf >= 0 && mf < 2 && (E.L[mf] >= 7 || B.topHonors(E.hand[mf], 3) === 3) && can(ctx, bf(4, mf))) return R(bf(4, mf), 'Kein Anschluss beim Partner, aber die eigene ' + sname(mf) + '-Farbe ist lang oder stark genug.', ['RZ-SP-01']);
          if (E.L[fs] >= 2 && can(ctx, bf(5, fs))) return R(bf(5, fs), 'Vollspiel in Partners Unterfarbe: Anschluss und ' + E.hcp + ' F.', ['RZ-SP-01']);
        }
        if (iOpened && n === 2 && !theyBid) {
          var pn = seq[1].b, pf = B.bidStrain(pn), pl = B.bidLevel(pn);
          if (pf >= 0 && pf < 4 && pf !== fs && !(pl === 4 && pf < 2) && pl <= 4) {
            var auf = cheapBid(ctx, pf), eig = cheapBid(ctx, fs);
            if ((E.L[pf] >= 2 || B.topHonors(E.hand[pf], 3) >= 1) && auf && B.bidLevel(auf) <= 5) return R(auf, 'Partners neue Farbe ist forcierend: mit Double oder Figur in ' + sname(pf) + ' heben.', ['RZ-SP-01']);
            if (eig && B.bidLevel(eig) <= 5) return R(eig, 'Partners neue Farbe ist forcierend: ohne Anschluss die eigene Farbe wiederholen.', ['RZ-SP-01']);
          }
        }
        if (iOpened) return R('P', 'Sperre ist beschrieben: Partner entscheidet (Kapit\u00e4n).', ['RZ-SP-01', 'RZ-GRUND-03']);
        return place(ctx, E, set);
      }
      if (fl === 1 && fs < 4) {
        if (n === 1 && !iOpened) {
          if (ctx.rhoBid && ctx.rhoBid !== 'P') return responderInComp(ctx, E, fs, set);
          return respondTo1Suit(ctx, E, fs, set);
        }
        if (n === 2 && iOpened && !theyBid) { var ob = openerRebid(ctx, E, fs, seq[1].b, set); if (ob) return ob; }
        if (n === 2 && iOpened && theyBid) {
          if (seq[1].b === 'X') {
            // Negativkontra beantworten wie Farbe
            var obs = B.bidStrain(ctx.theirs[ctx.theirs.length - 1].b);
            var um = [SP, HE].filter(function (s) { return s !== fs && s !== obs; });
            for (var k = 0; k < um.length; k++) if (E.L[um[k]] >= 4) { var c = cheapBid(ctx, um[k]); if (c) return R(E.hcp >= 16 && B.bidLevel(c) <= 2 ? bf(B.bidLevel(c) + 1, um[k]) : c, 'Antwort auf Negativkontra: als h\u00e4tte Partner ' + sname(um[k]) + ' gereizt (' + (E.hcp >= 16 ? '16\u201318, Sprung' : '12\u201315') + ').', ['RZ-WB-01']); }
            if (stopper(E.hand, obs) && can(ctx, '1N') && E.bal) return R('1N', 'Antwort auf Negativkontra: 1SA mit Stopper.', ['RZ-WB-01']);
            var rb = cheapBid(ctx, E.L[fs] >= 6 ? fs : E.longest); if (rb && B.bidLevel(rb) <= 2) return R(rb, 'Antwort auf Negativkontra: eigene Farbe.', ['RZ-WB-01']);
          }
          var o2 = openerRebid(ctx, E, fs, seq[1].b, set); if (o2) return o2;
        }
        // Wiederbelebendes Kontra nach Strafpass-Situation
        if (n === 1 && iOpened && theyBid && ctx.calls[ctx.pd].length && ctx.calls[ctx.pd][ctx.calls[ctx.pd].length - 1].b === 'P' && ctx.lastBy === ctx.lho && ctx.rhoBid === 'P') {
          var tb = ctx.lastBid, ts = B.bidStrain(tb);
          if (ts < 4 && E.L[ts] <= 1 && can(ctx, 'X') && B.bidLevel(tb) <= 2) return R('X', 'Wiederbelebendes Kontra: K\u00fcrze in ' + sname(ts) + '. Partner k\u00f6nnte mit Strafinteresse gepasst haben.', ['RZ-WB-02']);
          var lb = E.L[fs] >= 6 ? cheapBid(ctx, fs) : null;
          if (lb && B.bidLevel(lb) <= 2) return R(lb, 'Eigene 6er-Farbe wiederholen.', ['RZ-WB-02']);
          return R('P', 'Passe.', []);
        }
      }
      // Partner hat negativ kontriert und ich (Er\u00f6ffner) habe bereits reagiert etc.
      return place(ctx, E, set);
    }
    // Gegner haben er\u00f6ffnet
    if (ctx.ours.length === 0) {
      var lvlT = B.bidLevel(ctx.lastBid), stT = B.bidStrain(ctx.lastBid);
      if (ctx.theirs.length <= 2 && (lvlT <= 2 || (lvlT === 3 && stT < 4 && ctx.theirs.length === 1)) && !(stT === 4 && lvlT >= 2 && ctx.theirs.length > 1)) return overcall(ctx, E, set, vul);
      return penaltyOrPass(ctx, E);
    }
    if (ctx.pdBids.length && ctx.myBids.length === 0) { var a = advance(ctx, E, set); if (a) return a; }
    // Kontrierender Spieler nach Antwort
    if (ctx.myBids.length === 1 && ctx.myBids[0].b === 'X' && ctx.pdBids.length === 1) {
      var E2 = E, pb = ctx.pdBids[0].b, ps = B.bidStrain(pb), hcp = E.hcp;
      if (ps >= 0 && ps < 4) {
        if (E.L[ps] >= 4 && hcp >= 19) return R(bf(Math.min(4, B.bidLevel(pb) + 2), ps), 'Sprunghebung: 19\u201321 mit 4er-Anschluss.', ['RZ-GEG-07']);
        if (E.L[ps] >= 4 && hcp >= 15) { var rr2 = cheapBid(ctx, ps); if (rr2) return R(rr2, 'Einfache Hebung: 15\u201318 mit 4er-Anschluss.', ['RZ-GEG-07']); }
        if (hcp >= 19 && E.bal && can(ctx, cheapBid(ctx, NT))) return R(cheapBid(ctx, NT), 'SA: 19\u201321 mit Stopper.', ['RZ-GEG-07']);
        return R('P', 'Minimum (bzw. ohne Fit): Passe.', ['RZ-GEG-07']);
      }
    }
    return place(ctx, E, set);
  }

  // Erkl\u00e4rung eines bereits gemachten Gebots (f\u00fcr importierte Reizungen) \u2013 nutzt die Hand, falls bekannt
  function explainCall(auction, dealer, idx, hands, settings, vul) {
    var seat = (dealer + idx) & 3;
    var r = suggest(auction.slice(0, idx), dealer, hands[seat], settings, vul);
    return { suggested: r.bid, expl: r.expl, refs: r.refs, same: r.bid === auction[idx] };
  }
  // Komplette Reizung f\u00fcr alle vier H\u00e4nde erzeugen
  function bidDeal(hands, dealer, settings, vul, maxCalls) {
    var auction = [], notes = [];
    maxCalls = maxCalls || 40;
    while (!B.auctionOver(auction) && auction.length < maxCalls) {
      var seat = (dealer + auction.length) & 3;
      var r = suggest(auction, dealer, hands[seat], settings, vul);
      auction.push(r.bid); notes.push(r);
    }
    return { auction: auction, notes: notes };
  }

  // Vom Meister freigegebene Reizregeln (korrektur.js, Partner-Training); die neueste passende gilt
  function kern(a) { var i = 0; while (i < a.length && a[i] === 'P') i++; return a.slice(i).join(' '); } // ohne f\u00fchrende Passe
  function ausRegeln(regeln, auction, hand) {
    if (!regeln.length) return null;
    var k = kern(auction);
    for (var i = regeln.length - 1; i >= 0; i--) {
      var r = regeln[i], b = r.bedingung || {}; if (kern(r.reizung) !== k) continue;
      var f = B.hcp(hand), L = B.lens(hand);
      if (b.fMin != null && f < b.fMin || b.fMax != null && f > b.fMax) continue;
      if (b.ausgeglichen != null && B.isBalanced(hand) !== !!b.ausgeglichen) continue;
      if (Object.keys(b.laenge || {}).some(function (s) { var n = L['SHDC'.indexOf(s)], g = b.laenge[s]; return n < g[0] || n > g[1]; })) continue;
      return { bid: r.gebot, expl: r.erklaerung + ' (Club-Korrektur)' };
    }
    return null;
  }

  G.Bidder = { ausRegeln: ausRegeln, suggest: suggest, bidDeal: bidDeal, explainCall: explainCall, evalHand: evalHand, DEFAULTS: DEFAULTS, analyse: analyse };
})(typeof window !== 'undefined' ? window : globalThis);
