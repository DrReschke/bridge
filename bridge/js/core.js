/* Kern: Karten, H\u00e4nde, Bewertung, PBN/LIN, Darstellung */
(function (G) {
  'use strict';
  var B = {};
  B.SUITS = ['\u2660', '\u2665', '\u2666', '\u2663'];
  B.SUIT_PBN = 'SHDC';
  B.STRAIN = ['\u2660', '\u2665', '\u2666', '\u2663', 'SA'];
  B.STRAIN_PBN = ['S', 'H', 'D', 'C', 'NT'];
  B.SEATS = ['N', 'O', 'S', 'W'];
  B.SEAT_NAMES = ['Nord', 'Ost', 'S\u00fcd', 'West'];
  B.SEAT_PBN = 'NESW';
  B.RANK_PBN = '23456789TJQKA';
  B.RANK_DE = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'B', 'D', 'K', 'A'];
  B.HCP = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4];

  B.popcnt = function (x) { var c = 0; while (x) { x &= x - 1; c++; } return c; };
  B.ranksOf = function (m) { var out = []; for (var r = 12; r >= 0; r--) if (m & (1 << r)) out.push(r); return out; };
  B.cardName = function (s, r) { return B.SUITS[s] + B.RANK_DE[r]; };
  B.suitClass = function (s) { return 's' + s; };
  B.esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  B.cardHTML = function (s, r) { return '<span class="cd ' + B.suitClass(s) + '">' + B.SUITS[s] + B.RANK_DE[r] + '</span>'; };
  B.suitHTML = function (s) { return '<span class="' + B.suitClass(s) + '">' + B.SUITS[s] + '</span>'; };
  B.cloneHands = function (h) { return h.map(function (x) { return x.slice(); }); };
  B.emptyHands = function () { return [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; };

  // ---------- Zufall ----------
  B.rng = Math.random;
  B.shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(B.rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  // Zufallsverteilung; fixed: Teilh\u00e4nde (Masken), die fest sind
  B.randomDeal = function (fixed) {
    var h = B.emptyHands(), used = [0, 0, 0, 0], need = [13, 13, 13, 13];
    if (fixed) for (var p = 0; p < 4; p++) if (fixed[p]) for (var s = 0; s < 4; s++) { h[p][s] = fixed[p][s]; used[s] |= fixed[p][s]; need[p] -= B.popcnt(fixed[p][s]); }
    var deck = [];
    for (s = 0; s < 4; s++) for (var r = 0; r < 13; r++) if (!(used[s] & (1 << r))) deck.push(s * 16 + r);
    B.shuffle(deck);
    var k = 0;
    for (p = 0; p < 4; p++) for (var i = 0; i < need[p]; i++) { var c = deck[k++]; h[p][c >> 4] |= 1 << (c & 15); }
    return h;
  };
  B.dealWhere = function (pred, fixed, tries) {
    tries = tries || 200000;
    for (var i = 0; i < tries; i++) { var h = B.randomDeal(fixed); if (pred(h)) return h; }
    return null;
  };

  // ---------- Bewertung ----------
  B.hcp = function (hand) { var t = 0; for (var s = 0; s < 4; s++) for (var r = 9; r <= 12; r++) if (hand[s] & (1 << r)) t += B.HCP[r]; return t; };
  B.suitHcp = function (m) { var t = 0; for (var r = 9; r <= 12; r++) if (m & (1 << r)) t += B.HCP[r]; return t; };
  B.lens = function (hand) { return hand.map(B.popcnt); };
  // L\u00e4ngenpunkte nach Forum D: ab 5. Karte +1, nur in Farben mit mind. 3 F (DBV)
  B.lp = function (hand) { var t = 0; for (var s = 0; s < 4; s++) { var l = B.popcnt(hand[s]); if (l > 4 && B.suitHcp(hand[s]) >= 3) t += l - 4; } return t; };
  B.fl = function (hand) { return B.hcp(hand) + B.lp(hand); };
  B.shape = function (hand) { return B.lens(hand).slice().sort(function (a, b) { return b - a; }); };
  B.isBalanced = function (hand) { var sh = B.shape(hand).join(''); return sh === '4333' || sh === '4432' || sh === '5332'; };
  B.isSemiBal = function (hand) { var sh = B.shape(hand).join(''); return sh === '5422' || sh === '6322'; };
  // Verteilungspunkte mit Fit (Club): Chicane 3, Single 2, Double 1
  B.dp = function (hand, trumpSuit) { var t = 0; for (var s = 0; s < 4; s++) { if (s === trumpSuit) continue; var l = B.popcnt(hand[s]); t += l === 0 ? 3 : l === 1 ? 2 : l === 2 ? 1 : 0; } return t; };
  B.fv = function (hand, trumpSuit) { return B.hcp(hand) + B.dp(hand, trumpSuit); };
  B.topHonors = function (m, n) { var c = 0; for (var r = 12; r > 12 - n; r--) if (m & (1 << r)) c++; return c; };
  B.stopper = function (m) { var l = B.popcnt(m); return (m & (1 << 12)) || ((m & (1 << 11)) && l >= 2) || ((m & (1 << 10)) && l >= 3) || ((m & (1 << 9)) && l >= 4 && (m & (1 << 8))); };
  B.losers = function (hand) {
    var t = 0;
    for (var s = 0; s < 4; s++) {
      var l = B.popcnt(hand[s]), top = Math.min(l, 3), m = hand[s];
      var have = 0; if (m & (1 << 12)) have++; if (l >= 2 && (m & (1 << 11))) have++; if (l >= 3 && (m & (1 << 10))) have++;
      t += top - have;
    }
    return t;
  };
  B.playingTricks = function (hand) {
    // grobe Spielstiche: lange Farben + Topfiguren
    var t = 0;
    for (var s = 0; s < 4; s++) {
      var m = hand[s], l = B.popcnt(m), top = 0;
      if (m & (1 << 12)) top++; if (m & (1 << 11)) top += (m & (1 << 12)) ? 1 : (l >= 2 ? 0.5 : 0); if (m & (1 << 10)) top += ((m & (1 << 11)) || (m & (1 << 12))) && l >= 3 ? 1 : (l >= 3 ? 0.5 : 0);
      if (l >= 5) top = Math.max(top, l - 3 + Math.min(B.topHonors(m, 3), 2));
      t += Math.min(top, l);
    }
    return t;
  };

  // ---------- Notation von H\u00e4nden ----------
  B.handToPBN = function (hand) { return hand.map(function (m) { return B.ranksOf(m).map(function (r) { return B.RANK_PBN[r]; }).join(''); }).join('.'); };
  B.handToText = function (hand) { return hand.map(function (m, s) { var rs = B.ranksOf(m).map(function (r) { return B.RANK_DE[r]; }); return B.SUITS[s] + ' ' + (rs.length ? rs.join(' ') : '\u2013'); }).join('  '); };
  B.parseSuitStr = function (str) {
    var m = 0; str = String(str || '').toUpperCase().replace(/10/g, 'T').replace(/[\s,]/g, '');
    if (str === '-' || str === '\u2013' || str === '') return 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i], r = -1;
      if (ch === 'B' || ch === 'J') r = 9; else if (ch === 'D' || ch === 'Q') r = 10; else if (ch === 'K') r = 11; else if (ch === 'A') r = 12; else if (ch === 'T' || ch === 'Z') r = 8;
      else if (ch >= '2' && ch <= '9') r = ch.charCodeAt(0) - 50;
      else if (ch === 'X') continue;
      else if (ch === '-' || ch === '\u2013') continue;
      else throw new Error('Unbekannte Karte \u201e' + ch + '\u201c');
      m |= 1 << r;
    }
    return m;
  };
  B.parseHandPBN = function (str) { var parts = str.split('.'); if (parts.length !== 4) throw new Error('Hand muss 4 Farben haben (Pik.Herz.Karo.Treff)'); return parts.map(B.parseSuitStr); };
  B.dealToPBN = function (h, first) { first = first || 0; var out = []; for (var i = 0; i < 4; i++) out.push(B.handToPBN(h[(first + i) & 3])); return B.SEAT_PBN[first] + ':' + out.join(' '); };
  B.parseDealPBN = function (str) {
    str = str.trim(); var m = /^([NESW]):(.*)$/i.exec(str);
    var first = 0, rest = str;
    if (m) { first = B.SEAT_PBN.indexOf(m[1].toUpperCase()); rest = m[2]; }
    var hs = rest.trim().split(/\s+/), h = B.emptyHands();
    hs.forEach(function (x, i) { if (x === '-') return; h[(first + i) & 3] = B.parseHandPBN(x); });
    // fehlende 4. Hand erg\u00e4nzen
    var cnt = h.map(function (x) { return x.reduce(function (a, b) { return a + B.popcnt(b); }, 0); });
    var missing = cnt.reduce(function (a, c, i) { return c === 0 ? a.concat(i) : a; }, []);
    if (missing.length === 1) { var used = [0, 0, 0, 0]; for (var p = 0; p < 4; p++) for (var s = 0; s < 4; s++) used[s] |= h[p][s]; h[missing[0]] = used.map(function (u) { return (~u) & 0x1FFF; }); }
    return h;
  };
  B.validateDeal = function (h) {
    var seen = [0, 0, 0, 0], errs = [];
    for (var p = 0; p < 4; p++) {
      var n = 0;
      for (var s = 0; s < 4; s++) { if (seen[s] & h[p][s]) errs.push('Karte doppelt in ' + B.SUITS[s]); seen[s] |= h[p][s]; n += B.popcnt(h[p][s]); }
      if (n !== 13) errs.push(B.SEAT_NAMES[p] + ' hat ' + n + ' Karten');
    }
    return errs;
  };

  // ---------- Gebote ----------
  // Gebot als String: 'P', 'X', 'XX', '1C','1D','1H','1S','1N' ...
  B.bidLevel = function (b) { return /^[1-7]/.test(b) ? +b[0] : 0; };
  B.bidStrain = function (b) { if (!/^[1-7]/.test(b)) return -1; return { S: 0, H: 1, D: 2, C: 3, N: 4 }[b[1]]; };
  B.bidRank = function (b) { var l = B.bidLevel(b); if (!l) return -1; var st = B.bidStrain(b); return (l - 1) * 5 + [3, 2, 1, 0, 4][st]; };
  B.bidFrom = function (level, strain) { return level + 'SHDCN'[strain]; };
  B.bidHTML = function (b) {
    if (b === 'P') return '<span class="bid pass">Passe</span>';
    if (b === 'X') return '<span class="bid dbl">X</span>';
    if (b === 'XX') return '<span class="bid rdbl">XX</span>';
    var st = B.bidStrain(b);
    return '<span class="bid">' + b[0] + (st === 4 ? 'SA' : '<span class="' + B.suitClass(st) + '">' + B.SUITS[st] + '</span>') + '</span>';
  };
  B.bidText = function (b) { if (b === 'P') return 'Passe'; if (b === 'X' || b === 'XX') return b; var st = B.bidStrain(b); return b[0] + (st === 4 ? 'SA' : B.SUITS[st]); };
  B.lastContractBid = function (auction) { for (var i = auction.length - 1; i >= 0; i--) if (B.bidLevel(auction[i])) return i; return -1; };
  B.auctionOver = function (auction) {
    if (auction.length >= 4 && auction.slice(0, 4).every(function (b) { return b === 'P'; }) && auction.length === 4) return true;
    var lc = B.lastContractBid(auction);
    if (lc < 0) return auction.length >= 4;
    var n = auction.length;
    return n - lc >= 4 && auction[n - 1] === 'P' && auction[n - 2] === 'P' && auction[n - 3] === 'P';
  };
  B.legalBids = function (auction, dealer) {
    var lc = B.lastContractBid(auction), out = ['P'];
    var minRank = lc < 0 ? 0 : B.bidRank(auction[lc]) + 1;
    for (var l = 1; l <= 7; l++) for (var st = 0; st < 5; st++) { var b = B.bidFrom(l, st); if (B.bidRank(b) >= minRank) out.push(b); }
    // Kontra / Rekontra
    var n = auction.length, me = (dealer + n) & 3;
    var lastNonPass = -1; for (var i = n - 1; i >= 0; i--) if (auction[i] !== 'P') { lastNonPass = i; break; }
    if (lastNonPass >= 0) {
      var who = (dealer + lastNonPass) & 3, opp = (who & 1) !== (me & 1);
      if (B.bidLevel(auction[lastNonPass]) && opp) out.push('X');
      if (auction[lastNonPass] === 'X' && opp) out.push('XX');
    }
    return out;
  };
  B.finalContract = function (auction, dealer) {
    var lc = B.lastContractBid(auction);
    if (lc < 0) return null;
    var bid = auction[lc], st = B.bidStrain(bid), side = ((dealer + lc) & 3) & 1;
    var dbl = '';
    for (var i = lc + 1; i < auction.length; i++) { if (auction[i] === 'X') dbl = 'X'; if (auction[i] === 'XX') dbl = 'XX'; }
    var decl = -1;
    for (i = 0; i <= lc; i++) { var p = (dealer + i) & 3; if ((p & 1) === side && B.bidStrain(auction[i]) === st) { decl = p; break; } }
    return { level: +bid[0], strain: st, declarer: decl, dbl: dbl };
  };
  B.contractText = function (c) { if (!c) return 'Alle passen'; return c.level + B.STRAIN[c.strain] + (c.dbl ? ' ' + c.dbl : '') + ' von ' + B.SEAT_NAMES[c.declarer]; };
  B.contractHTML = function (c) { if (!c) return 'Alle passen'; return B.bidHTML(B.bidFrom(c.level, c.strain)) + (c.dbl ? ' ' + c.dbl : '') + ' ' + B.SEAT_NAMES[c.declarer]; };

  // ---------- Abrechnung ----------
  B.score = function (c, tricks, vul) {
    if (!c) return 0;
    var need = c.level + 6, over = tricks - need, mult = c.dbl === 'XX' ? 4 : c.dbl === 'X' ? 2 : 1;
    if (over >= 0) {
      var per = c.strain <= 1 || c.strain === 4 ? 30 : 20;
      var base = c.level * per + (c.strain === 4 ? 10 : 0);
      base *= mult;
      var sc = base;
      sc += base >= 100 ? (vul ? 500 : 300) : 50;
      if (c.level === 6) sc += vul ? 750 : 500;
      if (c.level === 7) sc += vul ? 1500 : 1000;
      if (mult === 1) sc += over * per;
      else sc += over * (vul ? 200 : 100) * (mult / 2) + (mult === 2 ? 50 : 100);
      return sc;
    }
    var down = -over;
    if (mult === 1) return -down * (vul ? 100 : 50);
    var pen = 0;
    for (var i = 1; i <= down; i++) {
      if (vul) pen += i === 1 ? 200 : 300;
      else pen += i === 1 ? 100 : (i <= 3 ? 200 : 300);
    }
    return -pen * (mult / 2);
  };
  B.vulOf = function (board) { return ['None', 'NS', 'EW', 'All', 'NS', 'EW', 'All', 'None', 'EW', 'All', 'None', 'NS', 'All', 'None', 'NS', 'EW'][(board - 1) % 16]; };
  B.dealerOf = function (board) { return (board - 1) % 4; };
  B.isVul = function (vul, seat) { return vul === 'All' || vul === 'Both' || (vul === 'NS' && (seat & 1) === 0) || (vul === 'EW' && (seat & 1) === 1); };
  B.VUL_DE = { None: 'keiner', NS: 'Nord/S\u00fcd', EW: 'Ost/West', All: 'alle' };

  // ---------- PBN ----------
  B.parsePBN = function (text) {
    var boards = [], cur = null, lastTag = null, section = '';
    var lines = String(text).replace(/\r/g, '').split('\n');
    function finish() { if (cur && cur.tags.Deal) boards.push(B.boardFromTags(cur)); cur = null; }
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line.startsWith('%') || line.startsWith(';')) continue;
      if (!line) { section = ''; continue; }
      var m = /^\[(\w+)\s+"(.*)"\]$/.exec(line);
      if (m) {
        var tag = m[1], val = m[2];
        if (tag === 'Event' || tag === 'Board') { if (cur && cur.tags[tag] !== undefined) finish(); }
        if (!cur) cur = { tags: {}, sections: {} };
        if (cur.tags[tag] !== undefined && (tag === 'Deal')) { finish(); cur = { tags: {}, sections: {} }; }
        cur.tags[tag] = val; lastTag = tag; section = tag; cur.sections[tag] = cur.sections[tag] || '';
        continue;
      }
      if (cur && section) cur.sections[section] += ' ' + line;
    }
    finish();
    // Vererbung von "#"-Werten
    for (var b = 1; b < boards.length; b++) { var t = boards[b].tags; for (var k in t) if (t[k] === '#') t[k] = boards[b - 1].tags[k]; }
    return boards;
  };
  B.boardFromTags = function (cur) {
    var t = cur.tags, bd = { tags: t };
    bd.hands = B.parseDealPBN(t.Deal);
    bd.board = parseInt(t.Board, 10) || 1;
    bd.dealer = t.Dealer ? B.SEAT_PBN.indexOf(t.Dealer.toUpperCase()) : B.dealerOf(bd.board);
    var v = (t.Vulnerable || '').replace('Both', 'All').replace('Love', 'None').replace('-', 'None');
    bd.vul = ({ None: 'None', NS: 'NS', EW: 'EW', All: 'All' })[v] || B.vulOf(bd.board);
    bd.auction = [];
    if (cur.sections.Auction) {
      var toks = cur.sections.Auction.replace(/\{[^}]*\}/g, ' ').split(/\s+/).filter(Boolean);
      toks.forEach(function (x) {
        if (/^=\d+=$/.test(x) || x === '*' || x === '+' || x === 'AP' && false) return;
        if (x === 'AP') { for (var z = 0; z < 3; z++) bd.auction.push('P'); return; }
        x = x.replace(/[!?]+$/, '').toUpperCase();
        if (x === 'PASS') bd.auction.push('P'); else if (x === 'X' || x === 'XX') bd.auction.push(x);
        else if (/^[1-7](C|D|H|S|NT|N)$/.test(x)) bd.auction.push(x[0] + (x[1] === 'N' ? 'N' : x[1]));
      });
      bd.auctionStart = B.SEAT_PBN.indexOf((t.Auction || 'N').toUpperCase());
      if (bd.auctionStart >= 0 && bd.auctionStart !== bd.dealer) bd.dealer = bd.auctionStart;
    }
    if (t.Contract && /^[1-7]/.test(t.Contract)) {
      var cm = /^([1-7])(NT|[SHDC])(XX|X)?/.exec(t.Contract.toUpperCase());
      if (cm) bd.contract = { level: +cm[1], strain: cm[2] === 'NT' ? 4 : 'SHDC'.indexOf(cm[2]), declarer: B.SEAT_PBN.indexOf((t.Declarer || 'S').toUpperCase()), dbl: cm[3] || '' };
    }
    if (cur.sections.Play && t.Play) {
      var first = B.SEAT_PBN.indexOf(t.Play.toUpperCase());
      var toks2 = cur.sections.Play.replace(/\{[^}]*\}/g, ' ').split(/\s+/).filter(function (x) { return /^[SHDC][2-9TJQKA]$/i.test(x) || x === '-'; });
      // Spalten = Spieler ab first, Zeilen = Stiche
      bd.playRaw = { first: first, cards: toks2 };
    }
    if (t.Result) bd.result = parseInt(t.Result, 10);
    return bd;
  };
  B.boardToPBN = function (bd) {
    var L = [];
    function tag(k, v) { L.push('[' + k + ' "' + String(v).replace(/"/g, "'") + '"]'); }
    tag('Event', (bd.tags && bd.tags.Event) || 'Bridge-\u00dcbung');
    tag('Site', (bd.tags && bd.tags.Site) || '');
    tag('Date', (bd.tags && bd.tags.Date) || new Date().toISOString().slice(0, 10).replace(/-/g, '.'));
    tag('Board', bd.board || 1);
    tag('Dealer', B.SEAT_PBN[bd.dealer || 0]);
    tag('Vulnerable', bd.vul === 'All' ? 'All' : (bd.vul || 'None'));
    tag('Deal', B.dealToPBN(bd.hands, bd.dealer || 0));
    if (bd.contract) {
      tag('Declarer', B.SEAT_PBN[bd.contract.declarer]);
      tag('Contract', bd.contract.level + B.STRAIN_PBN[bd.contract.strain] + (bd.contract.dbl || ''));
      if (bd.result != null) tag('Result', bd.result);
    }
    if (bd.auction && bd.auction.length) {
      tag('Auction', B.SEAT_PBN[bd.dealer || 0]);
      var row = [];
      bd.auction.forEach(function (b, i) { row.push(b === 'P' ? 'Pass' : b.replace(/N$/, 'NT')); if (row.length === 4) { L.push(row.join(' ')); row = []; } });
      if (row.length) L.push(row.join(' '));
    }
    if (bd.ddTable) {
      tag('OptimumResultTable', 'Declarer;Denomination\\2R;Result\\2R');
      for (var d = 0; d < 4; d++) for (var st = 0; st < 5; st++) if (bd.ddTable[st] && bd.ddTable[st][d] != null) L.push(B.SEAT_PBN[d] + ' ' + B.STRAIN_PBN[st] + ' ' + bd.ddTable[st][d]);
    }
    if (bd.play && bd.play.length && bd.contract) {
      var lead = (bd.contract.declarer + 1) & 3;
      tag('Play', B.SEAT_PBN[lead]);
      // nach Stichen, Spalten ab Ausspieler
      for (var t = 0; t < bd.play.length; t += 4) {
        var tr = bd.play.slice(t, t + 4), cols = ['-', '-', '-', '-'];
        tr.forEach(function (c) { cols[(c.p - lead + 4) & 3] = B.SUIT_PBN[c.s] + B.RANK_PBN[c.r]; });
        L.push(cols.join(' '));
      }
    }
    return L.join('\n');
  };
  B.boardsToPBN = function (boards) { return '% PBN 2.1\n% Erstellt mit der Bridge-\u00dcbungsseite\n\n' + boards.map(B.boardToPBN).join('\n\n') + '\n'; };

  // ---------- LIN (BBO) ----------
  B.parseLIN = function (text) {
    var boards = [];
    text = String(text).replace(/\r?\n/g, '');
    // Mehrere Boards: an "qx|" oder "md|" trennen
    var re = /(\w\w)\|([^|]*)\|/g, m, cur = null;
    function finish() { if (cur && cur.hands) boards.push(cur); }
    while ((m = re.exec(text))) {
      var k = m[1].toLowerCase(), v = m[2];
      if (k === 'qx' || (k === 'md' && cur && cur.hands)) { finish(); cur = { tags: {}, auction: [], board: boards.length + 1 }; }
      if (!cur) cur = { tags: {}, auction: [], board: boards.length + 1 };
      if (k === 'qx') { var bn = parseInt(v.replace(/\D/g, ''), 10); if (bn) cur.board = bn; }
      else if (k === 'ah') { var bn2 = parseInt(v.replace(/\D/g, ''), 10); if (bn2) cur.board = bn2; }
      else if (k === 'pn') cur.tags.Players = v;
      else if (k === 'md') {
        var dealerDigit = parseInt(v[0], 10); // 1=S,2=W,3=N,4=E
        cur.dealer = [2, 3, 0, 1][dealerDigit - 1];
        var hs = v.slice(1).split(','), h = B.emptyHands();
        hs.forEach(function (hstr, i) {
          var seat = [2, 3, 0, 1][i]; if (!hstr) return;
          var cs = 0, mm = [0, 0, 0, 0];
          for (var j = 0; j < hstr.length; j++) {
            var ch = hstr[j].toUpperCase();
            if ('SHDC'.indexOf(ch) >= 0) cs = 'SHDC'.indexOf(ch); else mm[cs] |= 1 << B.RANK_PBN.indexOf(ch);
          }
          h[seat] = mm;
        });
        var cnt = h.map(function (x) { return x.reduce(function (a, b) { return a + B.popcnt(b); }, 0); });
        if (cnt[1] === 0) { var used = [0, 0, 0, 0]; for (var p = 0; p < 4; p++) for (var s = 0; s < 4; s++) used[s] |= h[p][s]; h[1] = used.map(function (u) { return (~u) & 0x1FFF; }); }
        cur.hands = h;
      }
      else if (k === 'sv') { var vv = v.toLowerCase(); cur.vul = vv === 'n' ? 'NS' : vv === 'e' ? 'EW' : vv === 'b' ? 'All' : 'None'; }
      else if (k === 'mb') { var b = v.toUpperCase().replace('!', ''); if (b === 'P') cur.auction.push('P'); else if (b === 'D') cur.auction.push('X'); else if (b === 'R') cur.auction.push('XX'); else if (/^[1-7][CDHSN]/.test(b)) cur.auction.push(b.slice(0, 2)); }
      else if (k === 'pc') { cur.playCards = cur.playCards || []; cur.playCards.push(v.toUpperCase()); }
    }
    finish();
    boards.forEach(function (bd) { if (bd.dealer == null) bd.dealer = B.dealerOf(bd.board); if (!bd.vul) bd.vul = B.vulOf(bd.board); });
    return boards;
  };
  B.boardToLIN = function (bd) {
    var order = [2, 3, 0, 1], dd = [3, 4, 1, 2][bd.dealer || 0];
    var hs = order.map(function (p, i) { if (i === 3) return ''; return bd.hands[p].map(function (m, s) { return 'SHDC'[s] + B.ranksOf(m).map(function (r) { return B.RANK_PBN[r]; }).join(''); }).join(''); });
    var sv = { None: 'o', NS: 'n', EW: 'e', All: 'b' }[bd.vul || 'None'];
    var out = 'qx|o' + (bd.board || 1) + '|md|' + dd + hs.join(',') + '|ah|Board ' + (bd.board || 1) + '|sv|' + sv + '|';
    (bd.auction || []).forEach(function (b) { out += 'mb|' + (b === 'X' ? 'd' : b === 'XX' ? 'r' : b === 'P' ? 'p' : b) + '|'; });
    (bd.play || []).forEach(function (c) { out += 'pc|' + B.SUIT_PBN[c.s] + B.RANK_PBN[c.r] + '|'; });
    return out;
  };
  B.bboHandviewerURL = function (bd) { return 'https://www.bridgebase.com/tools/handviewer.html?lin=' + encodeURIComponent(B.boardToLIN(bd)); };
  B.parseAny = function (text) {
    var t = String(text).trim();
    if (/\[Deal\s+"/.test(t)) return B.parsePBN(t);
    if (/md\|/.test(t)) return B.parseLIN(t);
    if (/^[NESW]:\S/.test(t)) { var h = B.parseDealPBN(t); return [{ hands: h, board: 1, dealer: 0, vul: 'None', auction: [], tags: {} }]; }
    throw new Error('Format nicht erkannt. Erwartet PBN ([Deal "N:..."]) oder BBO-LIN (md|...|).');
  };

  // ---------- Darstellung ----------
  B.handHTML = function (hand, opts) {
    opts = opts || {};
    var rows = hand.map(function (m, s) {
      var rs = B.ranksOf(m).map(function (r) {
        if (opts.clickable) return '<button class="card-btn ' + B.suitClass(s) + (opts.legal && !opts.legal(s, r) ? ' dim' : '') + (opts.mark && opts.mark(s, r) ? ' mark' : '') + '" data-s="' + s + '" data-r="' + r + '">' + B.RANK_DE[r] + (opts.label ? opts.label(s, r) : '') + '</button>';
        return '<span class="rk">' + B.RANK_DE[r] + '</span>';
      }).join('');
      return '<div class="hrow"><span class="hs ' + B.suitClass(s) + '">' + B.SUITS[s] + '</span><span class="hc">' + (rs || '<span class="void">\u2013</span>') + '</span></div>';
    }).join('');
    var info = opts.info === false ? '' : '<div class="hinfo">' + B.hcp(hand) + ' F \u00b7 ' + B.lens(hand).join('-') + '</div>';
    return '<div class="hand' + (opts.cls ? ' ' + opts.cls : '') + '">' + (opts.title ? '<div class="htitle">' + opts.title + '</div>' : '') + (opts.name ? '<div class="hname">' + B.esc(opts.name) + '</div>' : '') + rows + info + '</div>';
  };
  // Name und Seite (wir/die) an eine Hand schreiben; pl kommt aus App.turnierPlaetze
  B.platz = function (pl, p, o) { if (pl) { o.name = pl.namen[p]; o.cls = pl.cls[p]; } return o; };
  B.dealHTML = function (h, opts) {
    opts = opts || {};
    var show = opts.show || [1, 1, 1, 1];
    function cell(p) {
      var t = '<span>' + B.SEAT_NAMES[p] + '</span>' + (opts.dealer === p ? '<span class="badge">Teiler</span>' : '');
      return show[p] ? B.handHTML(h[p], B.platz(opts.plaetze, p, { title: t })) : '<div class="hand hidden-hand"><div class="htitle">' + t + '</div><div class="muted">verdeckt</div></div>';
    }
    var mid = '<div class="compass' + (opts.center ? '' : ' plain') + '"><div>N</div><div><span>W</span><span>O</span></div><div>S</div>' + (opts.center || '') + '</div>';
    return '<div class="deal"><div class="dN">' + cell(0) + '</div><div class="dW">' + cell(3) + '</div><div class="dC">' + mid + '</div><div class="dE">' + cell(1) + '</div><div class="dS">' + cell(2) + '</div></div>';
  };
  B.auctionHTML = function (auction, dealer, opts) {
    opts = opts || {};
    var head = '<tr>' + [3, 0, 1, 2].map(function (p) { return '<th>' + B.SEAT_NAMES[p] + '</th>'; }).join('') + '</tr>';
    var cells = [], col0 = [3, 0, 1, 2].indexOf(dealer);
    for (var i = 0; i < col0; i++) cells.push('<td></td>');
    auction.forEach(function (b, i) {
      var note = opts.notes && opts.notes[i] ? ' title="' + B.esc(opts.notes[i]) + '"' : '';
      var cls = opts.highlight && opts.highlight(i) ? ' class="hl"' : '';
      if (opts.still != null && ((dealer + i) & 1) === opts.still) { cells.push('<td class="still">\u00b7</td>'); return; }
      cells.push('<td' + cls + note + '>' + B.bidHTML(b) + (opts.marks && opts.marks[i] ? '<sup>' + opts.marks[i] + '</sup>' : '') + '</td>');
    });
    if (opts.next != null) cells.push('<td class="next">?</td>');
    var rows = '';
    for (i = 0; i < cells.length; i += 4) rows += '<tr>' + cells.slice(i, i + 4).join('') + '</tr>';
    return '<div class="scroll"><table class="auction">' + head + rows + '</table></div>';
  };
  B.download = function (name, text) {
    // im Artifact-Sandbox evtl. blockiert: claude downloads verwenden, sonst Link
    var data = String(text);
    function fallback() {
      try {
        var blob = new Blob([data], { type: 'text/plain' }), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { }
    }
    try {
      if (G.claude && G.claude.use) {
        G.claude.use('downloads').then(function (d) { if (d) d.save({ filename: name, data: data }).catch(function () { fallback(); }); else fallback(); }).catch(fallback);
        return;
      }
    } catch (e) { }
    fallback();
  };
  G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);
