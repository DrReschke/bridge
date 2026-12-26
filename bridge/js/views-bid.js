/* Reizen: Erkl\u00e4rungsliste, Blattauswahl und Themen f\u00fcr Reizaufgaben */
(function (G) {
  'use strict';
  var B = G.B, Bidder = G.Bidder, App = G.App, $ = App.$, esc = App.esc;
  var SOUTH = 2;

  // Erkl\u00e4rungsliste einer Reizung
  App.callLogHTML = function (auction, dealer, notes, userIdx) {
    return '<div class="log">' + auction.map(function (b, i) {
      var seat = (dealer + i) & 3, n = notes && notes[i], u = userIdx && userIdx[i];
      var who = u ? 'Du (' + B.SEAT_NAMES[seat] + ')' : B.SEAT_NAMES[seat];
      var body = '';
      if (u) {
        if (u.sugg === b) body = '<span class="okc">\u2713 wie das System.</span> ' + App.txt(u.expl || '');
        else body = '<span class="err">System: ' + B.bidHTML(u.sugg) + '</span> \u2013 ' + App.txt(u.expl || '');
        body += App.refChips(u.refs);
      } else if (n) body = App.txt(n.expl || '') + App.refChips(n.refs);
      return '<div class="item"><b>' + esc(who) + ':</b> ' + B.bidHTML(b) + ' <span class="small">' + body + '</span></div>';
    }).join('') + '</div>';
  };
  function boardWithDealer(dealer) { var c = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].filter(function (n) { return B.dealerOf(n) === dealer; }); return c[Math.floor(Math.random() * c.length)]; }
  function sugg(auction, dealer, hand, vul) { return Bidder.suggest(auction, dealer, hand, App.settings.bid, vul); }

  // ================= REIZUNG =================
  var FILTERS = [
    ['alle', 'Alle Bl\u00e4tter', null, function () { return true; }],
    ['eroeffnen', 'Ich habe Er\u00f6ffnung', SOUTH, function (h) { return B.fl(h[2]) >= 12; }],
    ['partner', 'Partner er\u00f6ffnet', 0, function (h, d, v) { return sugg([], 0, h[0], v).bid !== 'P' && B.hcp(h[2]) >= 5; }],
    ['gegner', 'Gegner er\u00f6ffnen (Gegenreizung)', 1, function (h, d, v) { return sugg([], 1, h[1], v).bid !== 'P' && B.hcp(h[2]) >= 8; }],
    ['sa', 'SA-Bl\u00e4tter', SOUTH, function (h, d, v) { var b = sugg([], 2, h[2], v).bid; return b === '1N' || b === '2N'; }],
    ['stark', 'Starke Bl\u00e4tter (Benjamin)', SOUTH, function (h, d, v) { var b = sugg([], 2, h[2], v).bid; return b === '2C' || b === '2D'; }],
    ['schlemm', 'Schlemmn\u00e4he', null, function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 31; }]
  ];
  App.BLATTWAHL = FILTERS; App.boardWithDealer = boardWithDealer; App.sugg = sugg;

  // ================= KONVENTIONEN =================
  function nIdx(a, i, d) { return (d + i) & 3; }
  function byPartnerFirst(a, d, i, test) { // Partner (Nord) hat als erstes er\u00f6ffnet und test(Er\u00f6ffnung)
    for (var k = 0; k < i; k++) if (B.bidLevel(a[k])) return nIdx(a, k, d) === 0 && test(a[k], k);
    return false;
  }
  var DRILLS = [
    { id: 'eroeff', t: 'Er\u00f6ffnungen', d: 'Welche Er\u00f6ffnung passt zu deinem Blatt?', refs: ['RZ-ER-01'], pre: function (h) { return B.fl(h[2]) >= 11; }, focus: function (a, i, d) { return a.slice(0, i).every(function (b) { return b === 'P'; }); } },
    { id: 'sa', t: '1SA: Stayman und Transfer', d: 'Partner er\u00f6ffnet 1SA. Wie antwortest du?', refs: ['KV-STAYMAN', 'KV-JACOBY'], pre: function (h) { return B.isBalanced(h[0]) && B.hcp(h[0]) >= 15 && B.hcp(h[0]) <= 17; }, focus: function (a, i, d) { return i >= 2 && a[i - 2] === '1N' && nIdx(a, i - 2, d) === 0 && a[i - 1] === 'P'; } },
    { id: 'saEr', t: '1SA: als Er\u00f6ffner weiter', d: 'Du hast 1SA er\u00f6ffnet, Partner fragt oder transferiert.', refs: ['KV-STAYMAN', 'KV-JACOBY'], pre: function (h) { return B.isBalanced(h[2]) && B.hcp(h[2]) >= 15 && B.hcp(h[2]) <= 17 && B.hcp(h[0]) >= 4; }, focus: function (a, i, d) { var k = a.indexOf('1N'); return k >= 0 && nIdx(a, k, d) === 2 && i === k + 4 && ['2C', '2D', '2H'].indexOf(a[k + 2]) >= 0 && a[k + 1] === 'P' && a[k + 3] === 'P'; } },
    { id: 'benj', t: 'Benjamin: starke Er\u00f6ffnungen', d: 'Starke Bl\u00e4tter: 2\u2663 / 2\u2666 nach Benjamin.', refs: ['KV-BENJAMIN'], pre: function (h) { return B.fl(h[2]) >= 19; }, focus: function (a, i, d) { return a.slice(0, i).every(function (b) { return b === 'P'; }) && (sugg2(a, i, d) === '2C' || sugg2(a, i, d) === '2D'); } },
    { id: 'benjA', t: 'Benjamin: Antworten', d: 'Partner er\u00f6ffnet 2\u2663 oder 2\u2666. Was antwortest du?', refs: ['KV-BENJAMIN'], pre: function (h) { return B.fl(h[0]) >= 19; }, focus: function (a, i, d) { return i >= 2 && (a[i - 2] === '2C' || a[i - 2] === '2D') && nIdx(a, i - 2, d) === 0 && a[i - 1] === 'P' && byPartnerFirst(a, d, i, function () { return true; }); } },
    { id: 'weak', t: 'Weak Two: Antworten', d: 'Partner er\u00f6ffnet 2\u2665 oder 2\u2660 (schwach).', refs: ['RZ-WT-01'], pre: function (h) { return (B.popcnt(h[0][0]) === 6 || B.popcnt(h[0][1]) === 6) && B.hcp(h[0]) <= 11 && B.hcp(h[2]) >= 9; }, focus: function (a, i, d) { return i >= 2 && (a[i - 2] === '2H' || a[i - 2] === '2S') && nIdx(a, i - 2, d) === 0 && a[i - 1] === 'P' && byPartnerFirst(a, d, i, function () { return true; }); } },
    { id: 'kc', t: 'Key Card (Assfrage)', d: 'Schlemmreizung: 4SA fragen oder antworten.', refs: ['RZ-SL-03', 'KV-RKCB'], pre: function (h) { return B.hcp(h[0]) + B.hcp(h[2]) >= 30; }, focus: function (a, i, d) { return (sugg2(a, i, d) === '4N') || (i >= 2 && a[i - 2] === '4N' && a[i - 1] === 'P' && nIdx(a, i - 2, d) === 0); } },
    { id: 'gegen', t: 'Gegenreizung', d: 'Der Gegner er\u00f6ffnet. Einmischen, Kontra oder Passe?', refs: ['RZ-GEG-01'], pre: function (h) { return B.hcp(h[2]) >= 9; }, focus: function (a, i, d) { var k = -1; for (var j = 0; j < i; j++) if (B.bidLevel(a[j])) { k = j; break; } return k >= 0 && k === i - 1 && (nIdx(a, k, d) & 1) === 1; } },
    { id: 'infoX', t: 'Informationskontra beantworten', d: 'Partner hat ein Informationskontra gegeben.', refs: ['RZ-GEG-06'], pre: function (h) { return B.hcp(h[0]) >= 12; }, focus: function (a, i, d) { return i >= 2 && a[i - 2] === 'X' && nIdx(a, i - 2, d) === 0 && B.bidLevel(a[i - 3] || '') && a.slice(0, i - 2).filter(function (b) { return b !== 'P'; }).length === 1; } },
    { id: 'negX', t: 'Negatives Kontra', d: 'Partner er\u00f6ffnet, der Gegner mischt sich ein.', refs: ['KV-NEGX'], pre: function (h) { return B.hcp(h[2]) >= 7; }, focus: function (a, i, d) { return i >= 2 && B.bidLevel(a[i - 1]) && nIdx(a, i - 1, d) === 1 && /^1/.test(a[i - 2]) && nIdx(a, i - 2, d) === 0 && a.slice(0, i - 2).every(function (b) { return b === 'P'; }); } },
    { id: 'reb', t: 'Zweites Gebot des Er\u00f6ffners', d: 'Du hast er\u00f6ffnet, Partner antwortet. Wie geht es weiter?', refs: ['RZ-ER-01'], pre: function (h) { return B.fl(h[2]) >= 12 && B.hcp(h[0]) >= 6; }, focus: function (a, i, d) { var k = -1; for (var j = 0; j < i; j++) if (B.bidLevel(a[j])) { k = j; break; } return k >= 0 && nIdx(a, k, d) === 2 && /^1[CDHS]$/.test(a[k]) && i === k + 4 && a[k + 1] === 'P' && B.bidLevel(a[k + 2]) && a[k + 3] === 'P'; } }
  ];
  DRILLS.push({ id: 'antwort', t: 'Antworten auf 1 in Farbe', d: 'Partner er\u00f6ffnet 1 in Farbe, der Gegner passt. Was antwortest du?', refs: ['RZ-ER-01'], pre: function (h) { return B.fl(h[0]) >= 12 && B.hcp(h[2]) >= 4; }, focus: function (a, i, d) { return i >= 2 && /^1[CDHS]$/.test(a[i - 2]) && nIdx(a, i - 2, d) === 0 && a[i - 1] === 'P' && a.slice(0, i - 2).every(function (b) { return b === 'P'; }); } });
  DRILLS.push({ id: 'sperr', t: 'Sperransagen', d: 'Schwaches Blatt mit langer Farbe: er\u00f6ffnen oder passen?', refs: ['RZ-WT-01'], pre: function (h) { var l = Math.max.apply(null, B.lens(h[2])); return l >= 6 && B.hcp(h[2]) >= 4 && B.hcp(h[2]) <= 11; }, focus: function (a, i, d) { return a.slice(0, i).every(function (b) { return b === 'P'; }) && i <= 2; } });
  App.DRILLS = DRILLS;
  var _bdCache = null;
  function sugg2(a, i, d) { return _bdCache && _bdCache.notes[i] ? _bdCache.notes[i].bid : null; }
  function genDrill(dr) {
    for (var tries = 0; tries < 6000; tries++) {
      var num = 1 + Math.floor(Math.random() * 16), d = B.dealerOf(num), v = B.vulOf(num), h = B.randomDeal();
      if (!dr.pre(h)) continue;
      var r = Bidder.bidDeal(h, d, App.settings.bid, v); _bdCache = r;
      for (var i = 0; i < r.auction.length; i++) {
        if (((d + i) & 3) !== SOUTH) continue;
        if (dr.focus(r.auction, i, d)) return { h: h, dealer: d, vul: v, board: num, full: r, idx: i };
      }
    }
    return null;
  }
  App.genDrill = genDrill;
})(window);
