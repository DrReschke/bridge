/* Rechenkern: Karten, Teilung, Reizungsregeln, Abrechnung, Double-Dummy-Solver.
   Farben 0=Treff 1=Karo 2=Coeur 3=Pik 4=SA · Plätze 0=N 1=O 2=S 3=W (gerade = N/S)
   Karte = Farbe*13+Rang (Rang 0=2 … 12=Ass) · Gebote 0..34 = (Stufe-1)*5+Farbe, -1 Passe, -2 Kontra, -3 Rekontra */
function BridgeEngine() {
  const RANKS = '23456789TJQKA', RG = ['2','3','4','5','6','7','8','9','10','B','D','K','A'];
  const SYM = ['♣','♦','♥','♠','SA'], SNAME = ['Treff','Karo','Coeur','Pik','Sans Atout'];
  const SEAT = ['Nord','Ost','Süd','West'], SEATL = 'NOSW';
  const PASS = -1, DBL = -2, RDBL = -3;
  const suitOf = c => (c / 13) | 0, rankOf = c => c % 13;
  const bid = (l, s) => (l - 1) * 5 + s, level = b => ((b / 5) | 0) + 1, strain = b => b % 5;
  const callName = c => c === PASS ? 'Passe' : c === DBL ? 'Kontra' : c === RDBL ? 'Rekontra' : level(c) + SYM[strain(c)];
  const cardName = c => SYM[suitOf(c)] + RG[rankOf(c)];
  const popc = m => { let n = 0; while (m) { m &= m - 1; n++; } return n; };

  function rng(seed) {                       // mulberry32: gleiche Blattnummer = gleiches Blatt
    let a = (seed >>> 0) ^ 0x9E3779B9;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function deal(seed) {
    const d = shuffle([...Array(52).keys()], rng(seed));
    return [0, 1, 2, 3].map(i => sortHand(d.slice(i * 13, i * 13 + 13)));
  }
  const sortHand = h => h.slice().sort((a, b) => b - a);
  const masks = cards => { const m = [0, 0, 0, 0]; for (const c of cards) m[suitOf(c)] |= 1 << rankOf(c); return m; };
  function parseHand(str) {                  // "AKx.." als Pik.Coeur.Karo.Treff
    const out = []; str.split('.').forEach((t, i) => { for (const ch of t.toUpperCase()) { const r = RANKS.indexOf(ch); if (r >= 0) out.push((3 - i) * 13 + r); } });
    return sortHand(out);
  }
  const handStr = h => [3, 2, 1, 0].map(s => h.filter(c => suitOf(c) === s).sort((a, b) => b - a).map(c => RANKS[rankOf(c)]).join('')).join('.');

  // Teiler und Gefahr nach Boardnummer (Turnierfolge)
  const boardDealer = n => (n - 1) % 4;
  const boardVul = n => { const k = (n - 1) % 16, v = (k + ((k / 4) | 0)) % 4; return [v === 1 || v === 3, v === 2 || v === 3]; };

  function lastBid(auc) { for (let i = auc.length - 1; i >= 0; i--) if (auc[i] >= 0) return i; return -1; }
  function legalCall(auc, c) {
    if (auctionOver(auc)) return false;
    if (c === PASS) return true;
    const i = lastBid(auc);
    if (c >= 0) return c < 35 && (i < 0 || c > auc[i]);
    let j = auc.length - 1; while (j >= 0 && auc[j] === PASS) j--;
    if (j < 0) return false;
    const opp = (auc.length - j) % 2 === 1;
    return c === DBL ? auc[j] >= 0 && opp : auc[j] === DBL && opp;
  }
  function auctionOver(auc) {
    const n = auc.length; if (n < 4) return false;
    return auc[n - 1] === PASS && auc[n - 2] === PASS && auc[n - 3] === PASS;
  }
  function contractOf(auc, dealer) {
    const i = lastBid(auc); if (i < 0) return null;
    const st = strain(auc[i]), side = (dealer + i) % 2; let dbl = 0;
    for (let j = i + 1; j < auc.length; j++) { if (auc[j] === DBL) dbl = 1; if (auc[j] === RDBL) dbl = 2; }
    for (let j = 0; j <= i; j++) if (auc[j] >= 0 && strain(auc[j]) === st && (dealer + j) % 2 === side)
      return { level: level(auc[i]), strain: st, dbl, declarer: (dealer + j) % 4 };
  }
  const contractName = c => c ? c.level + SYM[c.strain] + ['', ' X', ' XX'][c.dbl] : 'Rundpasse';

  function score(c, tricks, vul) {           // aus Sicht der Alleinspieler
    const need = c.level + 6, d = tricks - need, mult = 1 << c.dbl;
    if (d < 0) {
      const n = -d;
      if (!c.dbl) return -n * (vul ? 100 : 50);
      let p = 0; for (let i = 1; i <= n; i++) p += vul ? (i === 1 ? 200 : 300) : (i === 1 ? 100 : i <= 3 ? 200 : 300);
      return -p * c.dbl;
    }
    const per = c.strain < 2 ? 20 : 30;
    const base = (c.level * per + (c.strain === 4 ? 10 : 0)) * mult;
    let s = base + (base >= 100 ? (vul ? 500 : 300) : 50);
    if (c.level === 6) s += vul ? 750 : 500; if (c.level === 7) s += vul ? 1500 : 1000;
    if (c.dbl) s += 50 * c.dbl;
    return s + d * (c.dbl ? (vul ? 200 : 100) * c.dbl : per);
  }
  const IMPT = [20,50,90,130,170,220,270,320,370,430,500,600,750,900,1100,1300,1500,1750,2000,2250,2500,3000,3500,4000];
  const imps = diff => { const a = Math.abs(diff); let n = 0; while (n < 24 && a >= IMPT[n]) n++; return diff < 0 ? -n : n; };

  const legalCards = (hand, ledSuit) => { if (ledSuit == null) return hand; const f = hand.filter(c => suitOf(c) === ledSuit); return f.length ? f : hand; };
  function trickWinner(trick, trump) {       // trick: [{seat,card}]
    let w = trick[0];
    for (const p of trick.slice(1)) {
      const s = suitOf(p.card), ws = suitOf(w.card);
      if (s === ws ? p.card > w.card : s === trump) w = p;
    }
    return w.seat;
  }

  /* Double-Dummy-Solver: Nullfenstersuche mit Transpositionstabelle. Gespeichert wird je Stellung
     nur, welche hohen Karten für das Ergebnis eine Rolle spielten – so deckt ein Eintrag viele Stellungen ab. */
  const topRank = m => 31 - Math.clz32(m);
  function Solver(handMasks, trump, trick) {
    trick = trick || [];
    const h = new Int32Array(16), rem = new Int32Array(4), orig = new Int32Array(16);
    for (let p = 0; p < 4; p++) for (let s = 0; s < 4; s++) { h[p * 4 + s] = orig[p * 4 + s] = handMasks[p][s]; }
    for (const t of trick) orig[t.seat * 4 + suitOf(t.card)] |= 1 << rankOf(t.card);
    for (let s = 0; s < 4; s++) rem[s] = orig[s] | orig[4 + s] | orig[8 + s] | orig[12 + s];
    const own = [], lk = [];
    for (let s = 0; s < 4; s++) { own.push(new Int32Array(8192).fill(-1)); lk.push(new Uint16Array(8192)); }
    function fillSuit(s, m) {
      let o = 0, sh = 24, l = 0;
      for (let r = 12; r >= 0; r--) if (m >> r & 1) {
        const b = 1 << r, p = orig[s] & b ? 0 : orig[4 + s] & b ? 1 : orig[8 + s] & b ? 2 : 3;
        o |= p << sh; sh -= 2; l += 1 << (p * 4);
      }
      lk[s][m] = l; own[s][m] = o; return o;
    }
    const tt = []; for (let i = 0; i < 56; i++) tt.push(null);
    const R = new Int8Array(80 * 4), T = new Int32Array(60), MV = new Int32Array(80 * 16), MS = new Int32Array(80 * 16);
    const Q = new Int8Array(4);
    let nodes = 0;
    const clr = row => { const q = row * 4; R[q] = R[q + 1] = R[q + 2] = R[q + 3] = 13; };

    function gen(row, seat, k, ls, wSeat, wS, wR) {
      let n = 0; const base = row * 16, pt = (seat + 2) & 3, l1 = (seat + 1) & 3, l2 = (seat + 3) & 3;
      let s0 = 0, s1 = 3;
      const follow = k > 0 && h[seat * 4 + ls] !== 0;
      if (follow) s0 = s1 = ls;
      for (let s = s0; s <= s1; s++) {
        let m = h[seat * 4 + s]; if (!m) continue;
        const oth = rem[s] & ~m, tr = s === trump;
        const best = topRank(rem[s]), pm = h[pt * 4 + s], len = popc(m);
        while (m) {
          const hi = topRank(m); let lo = hi; m ^= 1 << hi;
          while (m) { const nx = topRank(m); if (oth & ((1 << lo) - (1 << nx))) break; lo = nx; m ^= 1 << nx; }
          let sc;
          if (k === 0) {
            const e1 = h[l1 * 4 + s], e2 = h[l2 * 4 + s];
            const r1 = !e1 && trump < 4 && !tr && h[l1 * 4 + trump], r2 = !e2 && trump < 4 && !tr && h[l2 * 4 + trump];
            const ruffP = !pm && trump < 4 && !tr && h[pt * 4 + trump];
            if (r1 || r2) sc = -25 - lo;
            else if (hi === best) sc = 40 + len;
            else if (pm && topRank(pm) === best) sc = 34 + len - lo;
            else if (ruffP) sc = 30 - lo;
            else if (pm && e1 && e2 && topRank(pm) > topRank(e1) ) sc = 12 - lo + len;
            else sc = len - lo + (hi > lo ? 6 : 0) - (topRank(e2 | 1) === best ? 6 : 0);
            if (tr) sc += 4;
          } else {
            const beats = s === wS ? lo > wR : tr;
            const pw = wSeat === pt;
            if (k === 3) sc = pw ? (beats ? -10 - lo : 20 - lo) : beats ? 40 - lo : -lo;
            else {
              // schlägt die Karte alles, was noch kommt?
              let sure = beats;
              if (beats) { const e = h[l1 * 4 + s]; if (e && topRank(e) > hi) sure = false;
                if (!tr && trump < 4 && s === ls && !h[l1 * 4 + ls] && h[l1 * 4 + trump]) sure = false; }
              if (k === 2) { if (pw) { const e = h[l1 * 4 + wS]; const safe = !e || topRank(e) < wR; sc = safe ? 20 - lo - (beats ? 30 : 0) : sure ? 40 - lo : beats ? 10 + lo : 5 - lo; }
                else sc = sure ? 40 - lo : beats ? 15 + lo : -lo; }
              else sc = sure && hi === best ? 26 - lo : beats && tr && s !== ls ? 24 - lo : 20 - lo;
            }
            if (!follow && !tr) sc += len;
          }
          let i = n++; const mv = s << 4 | lo;
          while (i > 0 && MS[base + i - 1] < sc) { MS[base + i] = MS[base + i - 1]; MV[base + i] = MV[base + i - 1]; i--; }
          MS[base + i] = sc; MV[base + i] = mv;
        }
      }
      return n;
    }

    // Beginn eines Stichs: kann N/S noch mindestens need der left Stiche machen?
    function search(row, seat, need, left, t) {
      if (need <= 0) { clr(row); return true; }
      if (need > left) { clr(row); return false; }
      nodes++;
      const q = row * 4, ns = !(seat & 1);
      for (let s = 0; s < 4; s++) if (own[s][rem[s]] < 0) fillSuit(s, rem[s]);
      const o0 = own[0][rem[0]], o1 = own[1][rem[1]], o2 = own[2][rem[2]], o3 = own[3][rem[3]];
      // Schnelle Stiche der ausspielenden Hand
      let qt = 0, side = 0; Q[0] = Q[1] = Q[2] = Q[3] = 13;
      const a = (seat + 1) & 3, b = (seat + 3) & 3;
      for (let s = 0; s < 4; s++) {
        let m = h[seat * 4 + s]; if (!m) continue;
        const oth = rem[s] & ~m, la = popc(h[a * 4 + s]), lb = popc(h[b * 4 + s]);
        let cap = 13;
        if (trump < 4 && s !== trump) { if (h[a * 4 + trump]) cap = la; if (h[b * 4 + trump] && lb < cap) cap = lb; }
        const len = popc(m); let k = 0, low = 13; const ot = oth ? topRank(oth) : -1;
        while (m && k < cap) { const r = topRank(m); if (r < ot) break; low = r; k++; m ^= 1 << r; }
        const mx = Math.max(la, lb, popc(h[((seat + 2) & 3) * 4 + s]));
        if (k >= mx) k = Math.min(len, cap);
        if (k) { if (s === trump) qt += k; else side += k; Q[s] = mx ? low : 13; }
      }
      // hat der Partner nur noch Trümpfe, muss er stechen und übernimmt das Ausspiel
      if (trump < 4 && side) { const p4 = ((seat + 2) & 3) * 4, pt = popc(h[p4 + trump]); if (pt && side > left - pt) side = left - pt; }
      qt += side;
      if (ns ? qt >= need : left - qt < need) { R[q] = Q[0]; R[q + 1] = Q[1]; R[q + 2] = Q[2]; R[q + 3] = Q[3]; return ns; }
      if (trump < 4 && rem[trump]) {         // sichere Trumpfstiche der Gegenseite
        const tm = rem[trump]; let tp = topRank(tm), p = (orig[a * 4 + trump] >> tp & 1) ? a : (orig[b * 4 + trump] >> tp & 1) ? b : -1;
        if (p >= 0) {
          let m = h[p * 4 + trump], oth = tm & ~m, ot = oth ? topRank(oth) : -1, k = 0, low = 13;
          while (m) { const r = topRank(m); if (r < ot) break; low = r; k++; m ^= 1 << r; }
          if (ns ? left - k < need : k >= need) { clr(row); R[q + trump] = low; return !ns; }
        }
      }
      const slot = left * 4 + seat; const map = tt[slot] || (tt[slot] = new Map());
      const key = lk[0][rem[0]] + lk[1][rem[1]] * 65536 + lk[2][rem[2]] * 4294967296;
      let list = map.get(key);
      if (list) for (let i = 0; i < list.length; i++) {
        const e = list[i];
        if ((e.lb >= need || e.ub < need) && !((o0 ^ e.v0) & e.m0) && !((o1 ^ e.v1) & e.m1) && !((o2 ^ e.v2) & e.m2) && !((o3 ^ e.v3) & e.m3)) {
          R[q] = nth(rem[0], e.n0); R[q + 1] = nth(rem[1], e.n1); R[q + 2] = nth(rem[2], e.n2); R[q + 3] = nth(rem[3], e.n3);
          if (i > 2) { list[i] = list[i >> 1]; list[i >> 1] = e; }
          return e.lb >= need;
        }
      }
      const res = moves(row, 0, seat, need, left, t, 0, 0, 0, 0, 0, 0);
      const n0 = above(rem[0], R[q]), n1 = above(rem[1], R[q + 1]), n2 = above(rem[2], R[q + 2]), n3 = above(rem[3], R[q + 3]);
      const e = { lb: res ? need : 0, ub: res ? left : need - 1, n0, n1, n2, n3, v0: o0, v1: o1, v2: o2, v3: o3, m0: mask(n0), m1: mask(n1), m2: mask(n2), m3: mask(n3) };
      if (list) { if (list.length < 400) list.push(e); else list[(nodes % 400)] = e; } else map.set(key, [e]);
      return res;
    }
    const mask = n => n ? (0x3FFFFFF << (26 - 2 * n)) & 0x3FFFFFF : 0;
    const above = (m, r) => r > 12 ? 0 : popc(m >> r);
    function nth(m, n) { if (!n) return 13; let r = 13; while (n-- && m) { r = topRank(m); m ^= 1 << r; } return r; }

    // ein Zug im laufenden Stich (k Karten liegen schon)
    function moves(row, k, seat, need, left, t, ls, wSeat, wS, wR, nLead, nTr) {
      const ns = !(seat & 1), q = row * 4, base = row * 16, n = gen(row, seat, k, ls, wSeat, wS, wR);
      let u0 = 13, u1 = 13, u2 = 13, u3 = 13;
      for (let i = 0; i < n; i++) {
        const mv = MV[base + i], s = mv >> 4, r = mv & 15;
        const res = play(row, k, seat, s, r, need, left, t, ls, wSeat, wS, wR, nLead, nTr);
        const c = q + 4;
        if (res === ns) { R[q] = R[c]; R[q + 1] = R[c + 1]; R[q + 2] = R[c + 2]; R[q + 3] = R[c + 3]; return res; }
        if (R[c] < u0) u0 = R[c]; if (R[c + 1] < u1) u1 = R[c + 1]; if (R[c + 2] < u2) u2 = R[c + 2]; if (R[c + 3] < u3) u3 = R[c + 3];
      }
      R[q] = u0; R[q + 1] = u1; R[q + 2] = u2; R[q + 3] = u3;
      return !ns;
    }
    function play(row, k, seat, s, r, need, left, t, ls, wSeat, wS, wR, nLead, nTr) {
      const bit = 1 << r; h[seat * 4 + s] ^= bit; T[t + k] = s << 4 | r;
      if (k === 0) { ls = s; wSeat = seat; wS = s; wR = r; nLead = 1; nTr = s === trump ? 1 : 0; }
      else {
        if (s === ls) nLead++; if (s === trump) nTr++;
        if (s === wS ? r > wR : s === trump) { wSeat = seat; wS = s; wR = r; }
      }
      let res;
      if (k < 3) res = moves(row + 1, k + 1, (seat + 1) & 3, need, left, t, ls, wSeat, wS, wR, nLead, nTr);
      else {
        for (let i = 0; i < 4; i++) rem[T[t + i] >> 4] ^= 1 << (T[t + i] & 15);
        res = search(row + 1, wSeat, need - (wSeat & 1 ? 0 : 1), left - 1, t + 4);
        for (let i = 0; i < 4; i++) rem[T[t + i] >> 4] ^= 1 << (T[t + i] & 15);
        if ((wS === ls ? nLead : nTr) > 1) { const c = (row + 1) * 4 + wS; if (wR < R[c]) R[c] = wR; }
      }
      h[seat * 4 + s] ^= bit; return res;
    }

    // Stichzahl für N/S ab Stellung; first: optional festgelegte nächste Karte
    let guess = -1;
    const left0 = (() => { let n = 0; for (let s = 0; s < 4; s++) n += popc(rem[s]); return n >> 2; })();
    function test(seat, need, card) {
      let ls = 0, wSeat = 0, wS = 0, wR = 0, nL = 0, nT = 0;
      trick.forEach((p, i) => { const s = suitOf(p.card), r = rankOf(p.card); T[i] = s << 4 | r;
        if (!i) { ls = s; wSeat = p.seat; wS = s; wR = r; nL = 1; nT = s === trump ? 1 : 0; }
        else { if (s === ls) nL++; if (s === trump) nT++; if (s === wS ? r > wR : s === trump) { wSeat = p.seat; wS = s; wR = r; } } });
      const k = trick.length;
      if (card != null) return play(k, k, seat, suitOf(card), rankOf(card), need, left0, 0, ls, wSeat, wS, wR, nL, nT);
      return k ? moves(k, k, seat, need, left0, 0, ls, wSeat, wS, wR, nL, nT) : search(0, seat, need, left0, 0);
    }
    function value(seat, card) {
      let lo = 0, hi = left0, g = guess < 0 ? (left0 + 1) >> 1 : guess;
      while (lo < hi) { const n = Math.min(hi, Math.max(lo + 1, g)); if (test(seat, n, card)) { lo = n; g = n + 1; } else { hi = n - 1; g = n - 1; } }
      guess = lo; return lo;
    }
    // Werte aller unterscheidbaren Züge des Spielers am Zug (Stiche für dessen Seite, ab diesem Stich)
    function evalMoves(seat) {
      const hand = []; const k = trick.length; let sel = [0, 1, 2, 3];
      if (k) { const l = suitOf(trick[0].card); if (h[seat * 4 + l]) sel = [l]; }
      for (const s of sel) { const m = h[seat * 4 + s], oth = rem[s] & ~m; let grp = null, prev = -1;
        for (let r = 12; r >= 0; r--) if (m >> r & 1) {
          if (grp && !(oth & ((1 << prev) - (1 << r)))) grp.push(s * 13 + r); else { grp = [s * 13 + r]; hand.push(grp); }
          prev = r; } }
      return hand.map(g => { const v = value(seat, g[g.length - 1]); return { cards: g, tricks: seat & 1 ? left0 - v : v }; });
    }
    return { value, evalMoves, test, left: left0, get nodes() { return nodes; } };
  }
  // Stiche für den Alleinspieler bei offenen Karten
  function ddTricks(hands, st, declarer) {
    const S = Solver(hands.map(masks), st), v = S.value((declarer + 1) % 4);
    return declarer & 1 ? S.left - v : v;
  }
  return { RANKS, RG, SYM, SNAME, SEAT, SEATL, PASS, DBL, RDBL, suitOf, rankOf, bid, level, strain, callName, cardName, popc, rng, shuffle, deal,
    sortHand, masks, parseHand, handStr, boardDealer, boardVul, lastBid, legalCall, auctionOver, contractOf, contractName, score, imps, IMPT,
    legalCards, trickWinner, Solver, ddTricks };
}
if (typeof module !== 'undefined') module.exports = BridgeEngine;
