/* Kartenspiel: Ausspielregeln, Markierungen, Spielplan, Par, Spielzustand, Roboter */
(function (G) {
  'use strict';
  var B = G.B;
  var SN = ['\u2660', '\u2665', '\u2666', '\u2663', 'SA'];
  var RK = B.RANK_DE;
  var SIG_DEFAULTS = { leadSmall: '35', akLead: 'A', att: 'hoch', count: 'hochtief', discard: 'lavinthal' };
  function has(m, r) { return !!(m & (1 << r)); }
  function cards(m) { return B.ranksOf(m); } // absteigend
  function txt(s, r) { return SN[s] + RK[r]; }

  // ================= Ausspiel =================
  // Sequenzerkennung: liefert {type, card}
  function seqInfo(m, vsNT) {
    var c = cards(m), n = c.length;
    if (n < 2) return null;
    var hon = function (r) { return r >= 8; }; // 10 und h\u00f6her
    // geschlossene Sequenz (mind. 2 Figuren nebeneinander, gegen SA 3 bzw. 2+ mit n\u00e4chster L\u00fccke von 1)
    if (hon(c[0]) && c[1] === c[0] - 1) {
      if (!vsNT) return { type: 'Sequenz', card: c[0], why: 'Von einer Sequenz die h\u00f6chste Karte' };
      if (n >= 3 && (c[2] === c[0] - 2 || c[2] === c[0] - 3)) return { type: c[2] === c[0] - 2 ? 'geschlossene Sequenz' : 'unterbrochene Sequenz', card: c[0], why: 'Gegen SA z\u00e4hlt auch die unterbrochene Sequenz (z. B. K D 10): h\u00f6chste Karte' };
    }
    if (vsNT && n >= 3 && hon(c[1]) && c[2] === c[1] - 1 && c[0] >= c[1] + 2 && hon(c[0])) return { type: 'innere Sequenz', card: c[1], why: 'Innere Sequenz (z. B. K B 10, A D B): die h\u00f6here der zusammenh\u00e4ngenden Karten' };
    return null;
  }
  function chooseCard(m, ctx) {
    // ctx: {vsNT, partnerSuit, set}
    var c = cards(m), n = c.length, set = ctx.set || SIG_DEFAULTS;
    if (n === 1) return { card: c[0], why: 'Single: die einzige Karte' };
    if (!ctx.vsNT && has(m, 12) && has(m, 11)) return set.akLead === 'K' ? { card: 11, why: 'Von A K der K\u00f6nig (eure Absprache: K aus A K)', ref: 'AM-AUS-07' } : { card: 12, why: 'Von A K das Ass (Club: h\u00f6chste der Sequenz)', ref: 'AM-AUS-07' };
    var sq = seqInfo(m, ctx.vsNT);
    if (sq) return { card: sq.card, why: sq.why, ref: 'AM-AUS-01' };
    if (!ctx.vsNT && has(m, 12)) return { card: 12, why: 'Gegen Farbkontrakte nie unter dem Ass ausspielen: das Ass', ref: 'AM-WAHL-02' };
    if (n === 2) return { card: c[0], why: 'Von zwei Karten die h\u00f6here (Double: hoch, dann klein)', ref: ctx.partnerSuit ? 'AM-AUS-04' : 'AM-AUS-05' };
    if (ctx.vsNT && !ctx.partnerSuit) {
      if (n >= 4) return { card: c[3], why: 'Ohne Sequenz die 4.-h\u00f6chste (Grundlage der Elferregel)', ref: 'AM-AUS-02' };
      var honor = c[0] >= 9;
      return honor ? { card: c[2], why: 'Von drei Karten mit Figur die kleinste', ref: 'AM-AUS-05' } : { card: c[0], why: 'Aus drei kleinen: hoch (Top of nothing)', ref: 'AM-AUS-09' };
    }
    // Farbkontrakt oder Partnerfarbe: 3./5. bzw. Figurenanzeige
    if (set.leadSmall === 'figur' && !ctx.partnerSuit) {
      var hasHon = c.some(function (r) { return r >= 9; });
      return hasHon ? { card: c[n - 1], why: 'Figurenanzeige: kleine Karte = ich habe eine Figur', ref: 'AM-AUS-03' } : { card: c[0], why: 'Figurenanzeige: hohe Karte = keine Figur', ref: 'AM-AUS-03' };
    }
    if (n === 3) return { card: c[2], why: '3./5.: von drei Karten die kleinste (8 5 3 \u2192 3)', ref: 'AM-AUS-05' };
    if (n === 4) return { card: c[2], why: '3./5.: von vier Karten die dritte (8 5 3 2 \u2192 3)', ref: 'AM-AUS-05' };
    return { card: c[4], why: '3./5.: von f\u00fcnf und mehr Karten die f\u00fcnfte', ref: 'AM-AUS-05' };
  }
  function suitsBidBy(auction, dealer, side) {
    var out = [0, 0, 0, 0];
    auction.forEach(function (b, i) { var p = (dealer + i) & 3, st = B.bidStrain(b); if ((p & 1) === side && st >= 0 && st < 4) out[st] = 1; });
    return out;
  }
  function recommendLead(hand, contract, auction, dealer, leader, set) {
    set = Object.assign({}, SIG_DEFAULTS, set || {});
    var vsNT = contract.strain === 4, trump = contract.strain, L = B.lens(hand);
    var mySide = leader & 1, pd = (leader + 2) & 3;
    var pdSuits = [0, 0, 0, 0], oppSuits = suitsBidBy(auction || [], dealer || 0, 1 - mySide);
    (auction || []).forEach(function (b, i) { var p = ((dealer || 0) + i) & 3, st = B.bidStrain(b); if (p === pd && st >= 0 && st < 4) pdSuits[st] = 1; });
    var slam = contract.level >= 6;
    var cands = [];
    for (var s = 0; s < 4; s++) {
      if (!L[s]) continue;
      var m = hand[s], c = cards(m), sc = 0, reasons = [], refs = [];
      var sq = seqInfo(m, vsNT);
      var ak = has(m, 12) && has(m, 11);
      if (pdSuits[s]) { sc += 40; reasons.push('Partner hat ' + SN[s] + ' gereizt'); refs.push('AM-WAHL-01'); }
      if (vsNT) {
        if (oppSuits[s]) { sc -= 25; reasons.push('Farbe der Gegner'); }
        sc += L[s] * 6 + B.suitHcp(m);
        if (sq) { sc += 10; reasons.push('Sequenz'); }
        if (L[s] >= 4 && !pdSuits[s]) reasons.push('l\u00e4ngste, beste Farbe gegen SA');
        if (slam) { sc = (sq ? 30 : 0) + (B.suitHcp(m) === 0 ? 20 : 0) - (c[0] >= 9 && !sq ? 15 : 0); reasons = [slam ? 'gegen Schlemm in SA passiv ausspielen' : ''].concat(sq ? ['Sequenz'] : []); refs.push('AM-WAHL-01'); }
        if (pdSuits[s] && L[s] === 1) sc -= 20;
      } else {
        if (s === trump) {
          sc += 5; var tl = suitsBidBy(auction || [], dealer || 0, 1 - mySide).reduce(function (a, b) { return a + b; }, 0);
          if (tl >= 2) { sc += 18; reasons.push('Gegner haben zwei Farben gezeigt: Trumpf gegen Schnapper am Tisch'); refs.push('AM-WAHL-03'); }
          if (has(m, 12) || ((has(m, 11) || has(m, 10) || has(m, 9)) && L[s] <= 4)) sc -= 18;
          if (L[s] >= 4) sc -= 10;
          if (!reasons.length) reasons.push('passives Trumpfausspiel');
        } else {
          if (ak) { sc += 32; reasons.push('A K: man sieht den Tisch und beh\u00e4lt die Kontrolle'); }
          else if (sq) { sc += 30; reasons.push('Sequenz mit zwei Figuren (z. B. K D)'); }
          else if (L[s] === 1 && L[trump] <= 3 && B.hcp(hand) < 13) { sc += 22; reasons.push('Single: Schnapperchance'); refs.push('GS-FB-02'); }
          else if (L[s] === 1) { sc += 8; reasons.push('Single'); }
          else if (B.suitHcp(m) === 0 && L[s] >= 3) { sc += 15; reasons.push('klein von kleinen: verschenkt nichts'); }
          else if (L[s] === 2 && c[0] < 9) { sc += 10; reasons.push('Double ohne Figur (Schnapperchance sp\u00e4ter)'); }
          if (has(m, 12) && !has(m, 11) && !pdSuits[s]) { sc -= 25; reasons.push('Ausspiel von einem Ass ohne K\u00f6nig gibt oft einen Stich ab'); }
          if (!sq && !ak && (has(m, 11) || has(m, 10)) && c[0] < 12) { sc -= 18; reasons.push('Ausspiel von einer Figur ohne Nachbarn (K x x, D x x, Gabel) schenkt oft einen Stich'); }
          if (L[s] === 2 && c[0] >= 9 && !sq) { sc -= 10; reasons.push('Double-Figur'); }
          if (oppSuits[s]) { sc -= 10; reasons.push('Farbe der Gegner'); }
          if (slam && has(m, 12)) { sc += 10; reasons.push('gegen Schlemm: Ass abziehen, wenn ein zweiter Stich m\u00f6glich ist'); }
          refs.push('AM-WAHL-02');
        }
      }
      var cc = chooseCard(m, { vsNT: vsNT, partnerSuit: !!pdSuits[s], set: set });
      if (cc.ref) refs.push(cc.ref);
      cands.push({ s: s, r: cc.card, score: sc, reasons: reasons.filter(Boolean), cardWhy: cc.why, refs: refs });
    }
    cands.sort(function (a, b) { return b.score - a.score; });
    var best = cands[0];
    var expl = 'Ausspiel ' + txt(best.s, best.r) + ': ' + (best.reasons.length ? best.reasons.join('; ') + '. ' : '') + best.cardWhy + '.';
    return { s: best.s, r: best.r, expl: expl, refs: uniq(best.refs.concat(vsNT ? ['AM-WAHL-01'] : ['AM-WAHL-02'])), ranking: cands };
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  // ================= Markierungen =================
  // Liefert empfohlene Karte f\u00fcr eine Signal-Situation und Erkl\u00e4rung
  function attitudeCard(m, positive, set) {
    var c = cards(m), n = c.length;
    if (!n) return null;
    // kleine Karten (keine Figuren, wenn m\u00f6glich)
    var spots = c.filter(function (r) { return r < 9; });
    var pool = spots.length ? spots : c;
    var high = pool[0], low = pool[pool.length - 1];
    if (pool.length >= 2 && positive && pool[0] >= 9 && pool.length > 1) high = pool[0];
    var wantHigh = (set.att === 'hoch') === positive;
    return { card: wantHigh ? high : low, why: (positive ? 'Positiv (weiterspielen)' : 'Negativ (nicht weiterspielen)') + ': ' + (set.att === 'hoch' ? 'hoch = positiv, tief = negativ' : 'tief = positiv, hoch = negativ') + ' \u2192 ' + (wantHigh ? 'die h\u00f6chste entbehrliche Karte' : 'die kleinste Karte'), ref: 'AM-MARK-02' };
  }
  function countCard(m, set) {
    var c = cards(m), n = c.length;
    if (!n) return null;
    var even = n % 2 === 0;
    var spots = c.filter(function (r) { return r < 9; }); if (!spots.length) spots = c;
    var highFirst = (set.count === 'hochtief') === even;
    // hoch-niedrig: vom Double die h\u00f6here, sonst die zweith\u00f6chste kleine Karte (gut lesbar, verschenkt nichts)
    var card = highFirst ? (n <= 2 || spots.length < 2 ? spots[0] : spots[1]) : spots[spots.length - 1];
    return { card: card, why: 'L\u00e4ngenmarke: ' + n + ' Karten (' + (even ? 'gerade' : 'ungerade') + ') \u2192 ' + (highFirst ? 'hoch-niedrig' : 'niedrig-hoch') + ' (eure Absprache: ' + (set.count === 'hochtief' ? 'hoch-niedrig = gerade' : 'niedrig-hoch = gerade') + ')', ref: 'AM-MARK-03' };
  }
  // Abwurf: welche Farbe will ich, aus welcher Farbe werfe ich ab
  function discardSignal(hand, ledSuit, trump, wantSuit, set) {
    var L = B.lens(hand), out = null;
    if (set.discard === 'lavinthal') {
      // werfe aus einer Farbe ab, die ich nicht will; hoch = rangh\u00f6here der beiden \u00fcbrigen
      var best = null;
      for (var d = 0; d < 4; d++) {
        if (d === ledSuit || d === trump || d === wantSuit || !L[d]) continue;
        var others = [0, 1, 2, 3].filter(function (x) { return x !== ledSuit && x !== d && x !== trump; });
        if (others.indexOf(wantSuit) < 0) continue;
        var hi = Math.min.apply(null, others) === wantSuit; // kleinerer Index = rangh\u00f6her
        var c = cards(hand[d]).filter(function (r) { return r < 9; }); if (!c.length) c = cards(hand[d]);
        var card = hi ? c[0] : c[c.length - 1];
        var cand = { s: d, r: card, why: 'Lavinthal: Abwurf in ' + SN[d] + ', ' + (hi ? 'hoch' : 'niedrig') + ' = ' + (hi ? 'rangh\u00f6here' : 'rangniedrigere') + ' der beiden \u00fcbrigen Farben (' + others.map(function (x) { return SN[x]; }).join(' / ') + ') \u2192 ' + SN[wantSuit] + ' gew\u00fcnscht', ref: 'AM-MARK-04' };
        if (!best || L[d] > L[best.s]) best = cand;
      }
      out = best;
    } else if (set.discard === 'oddeven') {
      var odd = cards(hand[wantSuit]).filter(function (r) { return (r + 2) % 2 === 1 && r < 9; });
      if (odd.length) out = { s: wantSuit, r: odd[odd.length - 1], why: 'Odd-Even: ungerade Karte in ' + SN[wantSuit] + ' = will diese Farbe', ref: 'AM-MARK-05' };
    } else if (set.discard === 'revolving') {
      for (var d2 = 0; d2 < 4 && !out; d2++) {
        if (d2 === ledSuit || d2 === trump || d2 === wantSuit || !L[d2]) continue;
        var up = nextSuit(d2, -1, trump, ledSuit), down = nextSuit(d2, 1, trump, ledSuit);
        if (up === wantSuit) { var cc = cards(hand[d2]); out = { s: d2, r: cc[0], why: 'Revolving: hoch = die Farbe dar\u00fcber (' + SN[wantSuit] + ')', ref: 'AM-MARK-05' }; }
        else if (down === wantSuit) { var cd = cards(hand[d2]); out = { s: d2, r: cd[cd.length - 1], why: 'Revolving: niedrig = die Farbe darunter (' + SN[wantSuit] + ')', ref: 'AM-MARK-05' }; }
      }
    } else {
      var cw = cards(hand[wantSuit]).filter(function (r) { return r < 9; });
      if (cw.length) out = { s: wantSuit, r: set.att === 'hoch' ? cw[0] : cw[cw.length - 1], why: 'Direkter Abwurf: ' + (set.att === 'hoch' ? 'hohe' : 'tiefe') + ' Karte in der gew\u00fcnschten Farbe', ref: 'AM-MARK-05' };
    }
    return out;
  }
  function nextSuit(s, dir, trump, skip) { var x = s; for (var i = 0; i < 4; i++) { x = (x + dir + 4) % 4; if (x !== trump && x !== skip) return x; } return s; }
  function interpretSignal(card, handCardsSeen, kind, set) {
    // card {s,r}; kind 'att'|'count'
    var spots = [2, 3, 4, 5, 6, 7, 8, 9, 10];
    var high = card.r >= 5; // 7 und h\u00f6her als hoch (relativ grob)
    if (kind === 'att') { var pos = (set.att === 'hoch') === high; return 'Partner legt ' + txt(card.s, card.r) + ': ' + (high ? 'eher hohe' : 'eher niedrige') + ' Karte \u2192 ' + (pos ? 'positiv (weiterspielen)' : 'negativ (wechseln)') + ' nach eurer Absprache (' + (set.att === 'hoch' ? 'hoch = positiv' : 'tief = positiv') + '). Karten immer relativ beurteilen!'; }
    return '';
  }

  // ================= Spielplan / Finessen =================
  function suitCombos(dh, dm, s, declName, dummyName) {
    // dh: Maske Alleinspieler, dm: Tisch
    var all = dh | dm, n = B.popcnt(all), lh = B.popcnt(dh), lm = B.popcnt(dm), out = [];
    if (!n) return out;
    var miss = function (r) { return !has(all, r); };
    var tops = 0; for (var r = 12; r >= 0; r--) { if (has(all, r)) tops++; else break; }
    var sure = Math.min(tops, Math.max(lh, lm));
    var A = 12, K = 11, Q = 10, J = 9, T = 8;
    function who(r) { return has(dh, r) ? declName : dummyName; }
    function other(r) { return has(dh, r) ? dummyName : declName; }
    var opp = 13 - n;
    // Schnitt gegen K: A D in einer Hand
    if (miss(K) && has(all, A) && has(all, Q)) {
      if ((has(dh, A) && has(dh, Q)) || (has(dm, A) && has(dm, Q))) out.push({ t: 'Schnitt gegen den K\u00f6nig: von ' + other(A) + ' Richtung A D in ' + who(A) + ' spielen, D einsetzen, wenn der linke Gegner klein bleibt (50 %).', ref: 'AS-FARB-01' });
      else out.push({ t: 'A und D auf zwei H\u00e4nde verteilt: klein Richtung D spielen (gewinnt, wenn der K\u00f6nig vor der D sitzt).', ref: 'AS-FARB-01' });
      if (n >= 11) out.push({ t: 'Mit 11 Karten: Ass ziehen kann den Single-K\u00f6nig fallen lassen (fast gleichwertig).', ref: 'AS-FARB-05' });
    }
    if (miss(Q) && has(all, A) && has(all, K) && has(all, J)) {
      if (n >= 9) out.push({ t: 'Dame fehlt, ' + n + ' Karten: \u201eneun nie\u201c \u2013 A und K ziehen, die Dame f\u00e4llt oft (Schnitt nur mit Zusatzinformation).', ref: 'AS-FARB-05' });
      else out.push({ t: 'Dame fehlt, ' + n + ' Karten: \u201eacht immer\u201c \u2013 Schnitt gegen die Dame (Richtung A K B).', ref: 'AS-FARB-05' });
    }
    if (miss(A) && has(all, K) && !has(all, Q) && B.popcnt(has(dh, K) ? dh : dm) <= 3) out.push({ t: 'K x: klein Richtung K\u00f6nig spielen (gewinnt, wenn das Ass vor dem K\u00f6nig sitzt, 50 %).', ref: 'AS-FARB-01' });
    if (miss(A) && has(all, K) && has(all, Q)) out.push({ t: 'K D: das Ass austreiben, danach ' + (n >= 7 ? 'L\u00e4ngenstiche' : 'ein bis zwei Stiche') + '.', ref: 'AS-PLAN-02' });
    if (miss(K) && miss(Q) && has(all, A) && has(all, J) && has(all, T)) out.push({ t: 'A B 10: Doppelschnitt \u2013 zweimal Richtung A B 10 spielen (76 % f\u00fcr mindestens einen Zusatzstich).', ref: 'AS-FARB-04' });
    if (miss(A) && miss(Q) && has(all, K) && has(all, J)) out.push({ t: 'K B: zweimal Richtung K B spielen, erst den Buben einsetzen (Tiefschnitt) \u2013 hilft, wenn D vor K B sitzt.', ref: 'AS-FARB-04' });
    if (miss(K) && has(all, A) && has(all, J) && has(all, T) && !has(all, Q)) { }
    if (miss(A) && miss(K) && has(all, Q) && has(all, J)) out.push({ t: 'D B x: zweimal Richtung D B spielen, um einen Stich zu entwickeln.', ref: 'AS-FARB-07' });
    if (miss(Q) && miss(J) && has(all, A) && has(all, K) && has(all, T)) out.push({ t: 'A K 10: Schnitt mit der 10 (gegen D B beim linken Gegner), oder A K ziehen bei vielen Karten.', ref: 'AS-FARB-04' });
    // L\u00e4ngenstiche
    var long = Math.max(lh, lm);
    if (long >= 5 && opp <= 5) {
      var split = opp <= 3 ? '2-1 (78 %)' : opp === 4 ? '3-1 / 2-2 (2-2: 40 %, 3-1: 50 %)' : '3-2 (68 %)';
      out.push({ t: 'L\u00e4ngenfarbe: ' + long + ' Karten, Gegner haben ' + opp + '. H\u00e4ufigste Verteilung ' + split + '. Auf \u00dcberg\u00e4nge achten.', ref: 'GR-WAHR-01' });
    }
    // Blockade
    if (lh && lm && tops >= 2) {
      var hiH = cards(dh)[0], hiM = cards(dm)[0];
      var shortHand = lh < lm ? declName : lm < lh ? dummyName : null;
      if (shortHand) out.push({ t: 'Blockade vermeiden: zuerst die hohen Karten der kurzen Hand (' + shortHand + ') spielen.', ref: 'AS-FARB-08' });
    }
    return { sure: sure, tops: tops, n: n, lh: lh, lm: lm, tips: out };
  }
  function plan(hands, contract) {
    var d = contract.declarer, m = (d + 2) & 3, tr = contract.strain;
    var dn = B.SEAT_NAMES[d], mn = B.SEAT_NAMES[m] + ' (Tisch)';
    var res = { suits: [], sure: 0, losers: null, text: [] };
    for (var s = 0; s < 4; s++) { var sc = suitCombos(hands[d][s], hands[m][s], s, dn, mn); res.suits.push(sc); res.sure += sc.sure || 0; }
    if (tr < 4) {
      // Verlierer aus Sicht der Hand mit mehr Tr\u00fcmpfen
      var main = B.popcnt(hands[d][tr]) >= B.popcnt(hands[m][tr]) ? d : m, side = main === d ? m : d;
      var los = 0, detail = [];
      for (s = 0; s < 4; s++) {
        var mh = hands[main][s], sh = hands[side][s], l = B.popcnt(mh), top = Math.min(3, l), c = cards(mh), lost = 0;
        for (var i = 0; i < top; i++) { var r = c[i], need = 12 - i; if (!(has(mh, need) || (has(sh, need) && B.popcnt(sh) > i))) lost++; }
        if (s !== tr && B.popcnt(sh) < l && B.popcnt(hands[side][tr]) > 0) { var ruffs = Math.min(l - B.popcnt(sh), B.popcnt(hands[side][tr])); lost = Math.max(0, lost - (B.popcnt(sh) === 0 ? ruffs : 0)); }
        los += lost; detail.push(SN[s] + ' ' + lost);
      }
      res.losers = los; res.loserDetail = detail.join(', ') + ' (aus Sicht von ' + B.SEAT_NAMES[main] + ')';
      res.text.push('Verlierer z\u00e4hlen (Farbspiel): ca. ' + los + ' Verlierer \u2013 ' + res.loserDetail + '. Erlaubt sind ' + (13 - contract.level - 6) + '.');
      if (los > 13 - contract.level - 6) res.text.push('Zu viele Verlierer: Schnapper an der kurzen Hand, Abw\u00fcrfe auf L\u00e4ngen- oder Topstiche, Schnitte pr\u00fcfen, bevor Trumpf gezogen wird.');
      else res.text.push('Genug Stiche in Sicht: Trumpf ziehen (au\u00dfer du brauchst Tr\u00fcmpfe am Tisch zum Schnappen).');
    } else {
      res.text.push('Gewinner z\u00e4hlen (SA): ' + res.sure + ' sichere Stiche, ben\u00f6tigt ' + (contract.level + 6) + '. ' + (res.sure >= contract.level + 6 ? 'Abziehen, nichts riskieren.' : 'Es fehlen ' + (contract.level + 6 - res.sure) + ' \u2013 Farbe entwickeln (meist die l\u00e4ngste), Holdup in der Ausspielfarbe pr\u00fcfen.'));
    }
    return res;
  }

  // ================= Par (vereinfacht mit Opfergeboten) =================
  function par(tab, vul) {
    // tab[strain][decl] Stiche
    var vNS = B.isVul(vul, 0), vEW = B.isVul(vul, 1);
    function bestFor(side, minRank) {
      var best = null;
      for (var lvl = 1; lvl <= 7; lvl++) for (var st = 0; st < 5; st++) {
        var rank = (lvl - 1) * 5 + [3, 2, 1, 0, 4][st];
        if (rank < minRank) continue;
        var t = Math.max(tab[st][side], tab[st][side + 2]), dcl = tab[st][side] >= tab[st][side + 2] ? side : side + 2;
        var c = { level: lvl, strain: st, declarer: dcl, dbl: '' };
        var make = t >= lvl + 6;
        if (!make) c.dbl = 'X';
        var sc = B.score(c, t, side === 0 ? vNS : vEW);
        if (!best || sc > best.score) best = { c: c, score: sc, rank: rank, tricks: t };
      }
      return best;
    }
    var cur = null, turn = 0, guard = 0;
    // Startpunkt: beste Seite
    var bNS = bestFor(0, 0), bEW = bestFor(1, 0);
    cur = bNS.score >= bEW.score ? bNS : bEW; var curSide = bNS.score >= bEW.score ? 0 : 1;
    if (cur.score <= 0) return { text: 'Alle passen (Par 0)', score: 0 };
    while (guard++ < 20) {
      var other = 1 - curSide, alt = bestFor(other, cur.rank + 1);
      if (alt && alt.score > -cur.score) { cur = alt; curSide = other; } else break;
    }
    var c = cur.c, sc = curSide === 0 ? cur.score : -cur.score;
    return { contract: c, score: sc, text: c.level + SN[c.strain] + (c.dbl ? ' X' : '') + ' ' + B.SEAT_NAMES[c.declarer] + ' (' + (sc > 0 ? '+' : '') + sc + ' f\u00fcr NS)' };
  }

  // ================= Spielzustand =================
  function Game(hands, contract, opts) {
    this.start = B.cloneHands(hands);
    this.hands = B.cloneHands(hands);
    this.contract = contract;
    this.trump = contract.strain;
    this.leader = (contract.declarer + 1) & 3;
    this.trick = [];
    this.tricks = [];
    this.won = [0, 0]; // NS, EW
    this.history = [];
    this.opts = opts || {};
  }
  Game.prototype.turn = function () { return (this.leader + this.trick.length) & 3; };
  Game.prototype.done = function () { return this.tricks.length === 13; };
  Game.prototype.legal = function (p, s, r) {
    if (!(this.hands[p][s] & (1 << r))) return false;
    if (this.trick.length === 0) return true;
    var led = this.trick[0].s;
    return s === led || !this.hands[p][led];
  };
  Game.prototype.play = function (s, r) {
    var p = this.turn();
    if (!this.legal(p, s, r)) return false;
    this.history.push(JSON.stringify({ h: this.hands, l: this.leader, t: this.trick, ts: this.tricks, w: this.won }));
    this.hands[p][s] &= ~(1 << r);
    this.trick.push({ p: p, s: s, r: r });
    if (this.trick.length === 4) {
      var w = 0, t = this.trick;
      for (var i = 1; i < 4; i++) { if (t[i].s === t[w].s) { if (t[i].r > t[w].r) w = i; } else if (t[i].s === this.trump) w = i; }
      var wp = t[w].p;
      this.tricks.push({ cards: t, winner: wp, leader: this.leader });
      this.won[wp & 1]++;
      this.leader = wp; this.trick = [];
      this.lastTrick = this.tricks[this.tricks.length - 1];
    }
    return true;
  };
  Game.prototype.undo = function () {
    var x = this.history.pop(); if (!x) return false;
    var o = JSON.parse(x); this.hands = o.h; this.leader = o.l; this.trick = o.t; this.tricks = o.ts; this.won = o.w; return true;
  };
  Game.prototype.declTricks = function () { return this.won[this.contract.declarer & 1]; };
  Game.prototype.playedCards = function () { var out = []; this.tricks.forEach(function (t) { out = out.concat(t.cards); }); return out.concat(this.trick); };
  Game.prototype.currentWinner = function () {
    var t = this.trick; if (!t.length) return null; var w = 0;
    for (var i = 1; i < t.length; i++) { if (t[i].s === t[w].s) { if (t[i].r > t[w].r) w = i; } else if (t[i].s === this.trump) w = i; }
    return t[w];
  };

  // ================= Heuristischer Roboter =================
  function lowest(m) { var c = cards(m); return c[c.length - 1]; }
  function heuristicMove(g, set) {
    var p = g.turn(), h = g.hands[p], t = g.trick, tr = g.trump, decl = g.contract.declarer, dummy = (decl + 2) & 3;
    var isDef = (p & 1) !== (decl & 1);
    if (!t.length) {
      if (g.tricks.length === 0 && isDef) { var L = recommendLead(h, g.contract, g.opts.auction || [], g.opts.dealer || 0, p, set); return { s: L.s, r: L.r, why: L.expl }; }
      // Ausspiel im Verlauf: Gewinner abziehen, sonst l\u00e4ngste Farbe klein
      for (var s = 0; s < 4; s++) {
        if (!h[s]) continue;
        var all = 0; for (var q = 0; q < 4; q++) all |= g.hands[q][s];
        var top = 31 - Math.clz32(all);
        if (has(h[s], top) && (s === tr || tr === 4 || !isDef || true)) return { s: s, r: top, why: 'Gewinner abziehen' };
      }
      if (!isDef && tr < 4 && h[tr]) { var oppT = g.hands[(p + 1) & 3][tr] | g.hands[(p + 3) & 3][tr]; if (oppT) return { s: tr, r: lowest(h[tr]), why: 'Trumpf ziehen' }; }
      var best = -1; for (s = 0; s < 4; s++) if (h[s] && (s !== tr || !isDef) && (best < 0 || B.popcnt(h[s]) > B.popcnt(h[best]))) best = s;
      if (best < 0) for (s = 0; s < 4; s++) if (h[s]) best = s;
      return { s: best, r: lowest(h[best]), why: 'L\u00e4ngste Farbe entwickeln' };
    }
    var led = t[0].s, w = g.currentWinner(), pdWin = (w.p & 1) === (p & 1);
    if (h[led]) {
      var c = cards(h[led]);
      var winners = c.filter(function (r) { return w.s === led && r > w.r; });
      if (t.length === 1) {
        // 2. Hand klein, Figur auf Figur
        if (t[0].r >= 9 && winners.length && isDef) return { s: led, r: winners[winners.length - 1], why: 'Figur auf Figur (decken)' };
        return { s: led, r: c[c.length - 1], why: '2. Hand klein' };
      }
      if (pdWin) return { s: led, r: c[c.length - 1], why: 'Partner gewinnt: klein' };
      if (winners.length && !(w.s !== led)) return { s: led, r: t.length === 3 ? winners[winners.length - 1] : winners[0] >= 9 ? winners[winners.length - 1] : winners[0], why: t.length === 2 ? '3. Hand hoch' : 'billigst gewinnen' };
      return { s: led, r: c[c.length - 1], why: 'kann nicht gewinnen: klein' };
    }
    if (tr < 4 && h[tr] && !pdWin) {
      var trs = cards(h[tr]).filter(function (r) { return w.s !== tr || r > w.r; });
      if (trs.length) return { s: tr, r: trs[trs.length - 1], why: 'schnappen' };
    }
    // abwerfen: kleinste Karte aus l\u00e4ngster Nebenfarbe
    var ds = -1; for (s = 0; s < 4; s++) if (h[s] && s !== tr && (ds < 0 || B.popcnt(h[s]) > B.popcnt(h[ds]))) ds = s;
    if (ds < 0) for (s = 0; s < 4; s++) if (h[s]) ds = s;
    return { s: ds, r: lowest(h[ds]), why: 'Abwurf' };
  }
  // Auswahl unter DD-gleichwertigen Karten nach Markierungsabsprachen
  function pickAmongBest(g, bestCards, set) {
    // bestCards: [{s,r}] DD-optimale Karten
    var p = g.turn(), t = g.trick, decl = g.contract.declarer, isDef = (p & 1) !== (decl & 1), h = g.hands[p];
    var heur = heuristicMove(g, set);
    var inBest = bestCards.some(function (c) { return c.s === heur.s && c.r === heur.r; });
    if (isDef && t.length) {
      var led = t[0].s, w = g.currentWinner(), pdWin = (w.p & 1) === (p & 1);
      var follow = bestCards.filter(function (c) { return c.s === led; });
      if (follow.length && t.length >= 1) {
        // Positiv/Negativ, wenn Partner Figur ausgespielt hat
        var pdLed = t[0].p === ((p + 2) & 3);
        if (pdLed && t[0].r >= 10 && g.trump !== 4 || (pdLed && t[0].r >= 11)) {
          var positive = has(h[led], 10) || has(h[led], 11) || B.popcnt(h[led]) === 2 && g.trump < 4;
          var ac = attitudeCard(h[led], positive, set);
          if (ac && follow.some(function (c) { return c.r === ac.card; })) return { s: led, r: ac.card, why: ac.why, signal: 'att' };
        }
        // L\u00e4ngenmarke auf Spiel des Alleinspielers
        if (!pdLed && (t[0].p === decl || t[0].p === ((decl + 2) & 3))) {
          var cc = countCard(h[led], set);
          if (cc && follow.some(function (c) { return c.r === cc.card; })) return { s: led, r: cc.card, why: cc.why, signal: 'count' };
        }
      }
      if (!h[led]) {
        // Abwurf: gew\u00fcnschte Farbe = Farbe mit bester Figur
        var want = -1, bestHcp = -1;
        for (var s = 0; s < 4; s++) { if (s === led || s === g.trump || !h[s]) continue; var hp = B.suitHcp(h[s]); if (hp > bestHcp) { bestHcp = hp; want = s; } }
        if (want >= 0 && bestHcp >= 3) {
          var ds = discardSignal(h, led, g.trump, want, set);
          if (ds && bestCards.some(function (c) { return c.s === ds.s && c.r === ds.r; })) return { s: ds.s, r: ds.r, why: ds.why, signal: 'discard' };
        }
      }
    }
    if (inBest) return heur;
    // sonst: kleinste der besten Karten (gleiche Farbe wie Heuristik bevorzugt)
    var sameSuit = bestCards.filter(function (c) { return c.s === heur.s; });
    var pool = sameSuit.length ? sameSuit : bestCards;
    pool.sort(function (a, b) { return a.r - b.r; });
    var pick = pool[0];
    return { s: pick.s, r: pick.r, why: 'Double-Dummy-beste Karte' };
  }

  G.Play = { recommendLead: recommendLead, chooseCard: chooseCard, attitudeCard: attitudeCard, countCard: countCard, discardSignal: discardSignal, interpretSignal: interpretSignal, plan: plan, suitCombos: suitCombos, par: par, Game: Game, heuristicMove: heuristicMove, pickAmongBest: pickAmongBest, SIG_DEFAULTS: SIG_DEFAULTS };
})(typeof window !== 'undefined' ? window : globalThis);
