/* Kartenspiel des Computers: Ausspielregeln und Simulation. Der Computer sieht nur, was er am Tisch sehen dürfte:
   er mischt passende Verteilungen der verdeckten Karten und rechnet jede mit dem Solver durch. */
function BridgePlay(E, B) {
  const { suitOf, rankOf, SNAME, RG, SYM } = E;
  const up = (cards, s) => cards.filter(c => suitOf(c) === s).map(rankOf).sort((a, b) => b - a);

  // Karte in der gewählten Farbe
  function leadCard(r, nt, partnerSuit) {
    const n = r.length, seq3 = n >= 3 && r[0] >= 8 && r[0] - r[1] === 1 && (r[1] - r[2] === 1 || r[1] - r[2] === 2);
    const top2 = n >= 2 && r[0] >= 8 && r[0] - r[1] === 1;
    if (n === 1) return [r[0], 'das Single'];
    if (n === 2) return [r[0], 'vom Double die höhere Karte'];
    if (!nt && r[0] === 12 && r[1] === 11) return [12, 'von Ass-König das Ass'];
    if (seq3) return [r[0], 'die höchste Karte der Sequenz'];
    if (!nt && top2) return [r[0], 'die höhere von zwei benachbarten Figuren'];
    if (n >= 4 && r[0] >= 10 && r[1] >= 8 && r[1] - r[2] === 1 && r[0] - r[1] > 1 && !(r[0] === 12 && !nt)) return [r[1], 'die höchste Karte der inneren Sequenz'];
    if (!nt && r[0] === 12) return [12, 'gegen Farbkontrakte nie unter dem Ass weg – also das Ass'];
    if (n >= 4) return r[0] >= 8 ? [r[3], 'die vierthöchste Karte'] : [r[1], 'aus einer Farbe ohne Figur die zweithöchste Karte'];
    return r[0] >= 9 ? [r[2], 'von drei Karten mit Figur die kleinste'] : [r[0], 'von drei kleinen Karten die höchste'];
  }
  const isSeq = r => r.length >= 3 && r[0] >= 9 && r[0] - r[1] === 1 && r[1] - r[2] <= 2;
  function leadAdvice(cards, contract, hist, me) {
    const nt = contract.strain === 4, pd = me ^ 2, h = B.evalHand(cards), bidBy = side => new Set(hist.filter(x => x.seat % 2 === side && x.call >= 0 && !x.rule.art && E.strain(x.call) < 4).map(x => E.strain(x.call)));
    const ps = hist.filter(x => x.seat === pd && x.call >= 0 && !x.rule.art && E.strain(x.call) < 4).map(x => E.strain(x.call));
    const opp = bidBy(contract.declarer % 2), trump = contract.strain, list = [];
    const add = (s, v, why) => { if (h.len[s]) { const r = up(cards, s), [k, how] = leadCard(r, nt, ps.includes(s)); list.push({ suit: s, card: s * 13 + k, v, why: `${why} – ${how}` }); } };
    for (let s = 0; s < 4; s++) {
      if (s === trump) { add(s, 5, 'Trumpf: neutral, wenn nichts Besseres da ist'); continue; }
      const r = up(cards, s), n = r.length; if (!n) continue;
      if (ps.includes(s) && s !== trump) { add(s, 100, `${SNAME[s]} hat Ihr Partner gereizt`); continue; }
      const o = opp.has(s) ? 25 : 0;
      if (nt) add(s, n * 10 + (isSeq(r) ? 6 : 0) + h.sp[s] * 0.5 - o - (n < 4 ? 6 : 0), isSeq(r) && n >= 4 ? `${SNAME[s]} ist lang und hat eine Sequenz` : opp.has(s) ? `${SNAME[s]} hat der Gegner gereizt` : `${SNAME[s]} ist Ihre beste ungereizte Farbe`);
      else {
        let v = 15 - n, why = `${SNAME[s]} ist ungereizt und verschenkt wenig`;
        if (n >= 2 && r[0] === 12 && r[1] === 11) { v = 60; why = `Ass-König in ${SNAME[s]}: sicherer Stich mit Einblick in den Tisch`; }
        else if (isSeq(r)) { v = 50 + r[0] - 9; why = `Sequenz in ${SNAME[s]}: sicher und baut Stiche auf`; }
        else if (n === 1 && h.len[trump] >= 1 && h.len[trump] <= 3) { v = 40; why = `Single in ${SNAME[s]}: Aussicht auf einen Schnapper`; if (r[0] >= 10) v = 12; }
        else if (n >= 2 && r[0] >= 9 && r[0] < 12 && r[0] - r[1] === 1) { v = 32; why = `Benachbarte Figuren in ${SNAME[s]}`; }
        else if (r[0] === 12) { v = 1; why = `${SNAME[s]} mit Ass ohne König ist ungünstig`; }
        else if (n === 2) { v = r[0] >= 9 ? 6 : 20; why = `Double in ${SNAME[s]}`; }
        else if (r[0] === 10 || r[0] === 9) v = 18 - (r[0] - r[1] === 2 ? 4 : 0) + n * 0.3;
        else if (r[0] === 11) v = 14 - (r[1] === 9 ? 4 : 0) + n * 0.3;
        else v = 22 + n * 0.1;
        add(s, v - o, why);
      }
    }
    return list.sort((a, b) => b.v - a.v);
  }
  // gleichwertige Karten (benachbart in der eigenen Hand)
  function sameCard(cards, a, b) { if (suitOf(a) !== suitOf(b)) return false; const [lo, hi] = a < b ? [a, b] : [b, a]; for (let c = lo; c <= hi; c++) if (!cards.includes(c)) return false; return true; }

  /* v: {seat (am Zug), brain (wer denkt), hands, contract, trick, history:[Stiche], info, won:[NS,OW], dummyOpen} */
  function sampler(v, rand) {
    const { hands, contract, trick, history, info, brain } = v, dummy = (contract.declarer + 2) % 4;
    const known = [brain]; if (v.dummyOpen && dummy !== brain) known.push(dummy);
    const played = [[], [], [], []], voids = [0, 1, 2, 3].map(() => [false, false, false, false]);
    for (const t of history.concat([trick])) if (t.length) { const l = suitOf(t[0].card); for (const p of t) { played[p.seat].push(p.card); if (suitOf(p.card) !== l) voids[p.seat][l] = true; } }
    const seen = new Set(played.flat().concat(...known.map(k => hands[k])));
    const pool = []; for (let c = 0; c < 52; c++) if (!seen.has(c)) pool.push(c);
    const un = [0, 1, 2, 3].filter(s => !known.includes(s)), cnt = un.map(s => hands[s].length);
    // Übungen mit weniger als 52 Karten: Pool = tatsächlich verdeckte Karten
    const total = cnt.reduce((a, b) => a + b, 0);
    if (pool.length !== total) { pool.length = 0; for (const s of un) pool.push(...hands[s]); }
    const penalty = (s, cards) => {
      if (!info) return 0; let fp = 0; const len = [0, 0, 0, 0]; for (const c of cards.concat(played[s])) { fp += B.HCP[rankOf(c)]; len[suitOf(c)]++; }
      const I = info[s]; let p = Math.max(0, I.fp[0] - fp) + Math.max(0, fp - I.fp[1]);
      for (let k = 0; k < 4; k++) p += 3 * (Math.max(0, I.len[k][0] - len[k]) + Math.max(0, len[k] - I.len[k][1])); return p;
    };
    return () => {
      let best = null, bp = 1e9;
      for (let t = 0; t < 60 && bp > 0; t++) {
        const out = un.map(() => []), free = []; let okay = true;
        const deck = E.shuffle(pool.slice(), rand);
        for (const c of deck) { const can = un.map((s, i) => i).filter(i => !voids[un[i]][suitOf(c)]); if (can.length === 1) out[can[0]].push(c); else free.push([c, can.length ? can : un.map((_, i) => i)]); }
        for (const [c, can] of free) { const i = can.filter(j => out[j].length < cnt[j]).sort((a, b) => (cnt[b] - out[b].length) - (cnt[a] - out[a].length)); if (!i.length) { okay = false; break; }
          let tot = 0; for (const j of i) tot += cnt[j] - out[j].length; let x = rand() * tot, k = 0; while (k < i.length - 1 && (x -= cnt[i[k]] - out[i[k]].length) > 0) k++; out[i[k]].push(c); }
        if (!okay || out.some((o, i) => o.length !== cnt[i])) continue;
        const p = un.reduce((a, s, i) => a + penalty(s, out[i]), 0);
        if (p < bp) { bp = p; best = out; }
      }
      const res = hands.slice(); if (best) un.forEach((s, i) => { res[s] = best[i]; }); else return null;
      return res;
    };
  }
  function simulate(v, budget, seed, maxN) {
    const next = sampler(v, E.rng(seed)), t0 = Date.now(), side = v.seat % 2, dSide = v.contract.declarer % 2;
    const need = v.contract.level + 6, goal = side === dSide ? need : 14 - need, acc = new Map(); let n = 0;
    while (n < (maxN || 60) && (n === 0 || Date.now() - t0 < budget)) {
      const hs = next(); if (!hs) break;
      const mv = E.Solver(hs.map(E.masks), v.contract.strain, v.trick).evalMoves(v.seat);
      for (const m of mv) { const k = m.cards[0], a = acc.get(k) || { cards: m.cards, sum: 0 }; a.sum += m.tricks + (v.won[side] + m.tricks >= goal ? 1.5 : 0); acc.set(k, a); }
      n++;
    }
    return { n, moves: [...acc.values()] };
  }
  const merge = rs => { const m = new Map(); let n = 0; for (const r of rs) { n += r.n; for (const x of r.moves) { const a = m.get(x.cards[0]) || { cards: x.cards, sum: 0 }; a.sum += x.sum; m.set(x.cards[0], a); } } return { n, moves: [...m.values()] }; };
  function pick(v, res) {
    const legal = E.legalCards(v.hands[v.seat], v.trick.length ? suitOf(v.trick[0].card) : null);
    if (!res.moves.length) return legal[legal.length - 1];
    const tr = v.contract.strain, best = Math.max(...res.moves.map(m => m.sum / res.n));
    const top = res.moves.filter(m => m.sum / res.n > best - 0.04);
    top.sort((a, b) => { const f = m => { const c = m.cards[m.cards.length - 1]; return rankOf(c) + (suitOf(c) === tr ? 20 : 0); }; return f(a) - f(b); });
    const g = top[0].cards, defLead = !v.trick.length && v.seat % 2 !== v.contract.declarer % 2;
    return defLead ? g[0] : g[g.length - 1];
  }
  // offensichtliche Fälle ohne Simulation
  function forced(v) {
    const legal = E.legalCards(v.hands[v.seat], v.trick.length ? suitOf(v.trick[0].card) : null);
    if (legal.length === 1) return legal[0];
    const s = suitOf(legal[0]); if (legal.every(c => suitOf(c) === s) && legal.every(c => sameCard(legal, legal[0], c))) return legal[legal.length - 1];
    return null;
  }
  function chooseCard(v, budget, seed, maxN) {
    if (!v.dummyOpen && !v.trick.length && v.hist) return leadAdvice(v.hands[v.seat], v.contract, v.hist, v.seat)[0].card;
    const f = forced(v); if (f != null) return f;
    return pick(v, simulate(v, budget, seed || 1, maxN));
  }
  // Ganzes Spiel durch den Computer (Vergleichstisch)
  function playOut(hands, contract, info, hist, budget, maxN) {
    const hs = hands.map(h => h.slice()), history = [], won = [0, 0]; let seat = (contract.declarer + 1) % 4, trick = [], open = false; const dummy = (contract.declarer + 2) % 4;
    while (history.length < 13) {
      const card = chooseCard({ seat, brain: seat === dummy ? contract.declarer : seat, hands: hs, contract, trick, history, info, hist, won, dummyOpen: open }, budget, history.length * 4 + trick.length + 1, maxN);
      hs[seat] = hs[seat].filter(c => c !== card); trick.push({ seat, card }); open = true;
      if (trick.length === 4) { const w = E.trickWinner(trick, contract.strain); won[w % 2]++; history.push(trick); trick = []; seat = w; } else seat = (seat + 1) % 4;
    }
    return { history, tricks: won[contract.declarer % 2] };
  }
  // MiniBridge: Kontraktwahl des Computers bei Ansicht beider Hände
  function miniContract(a, b) {
    const A = B.evalHand(a), C = B.evalHand(b), pts = A.fp + C.fp; let s = 4, bestL = 7;
    for (const x of [3, 2, 1, 0]) { const l = A.len[x] + C.len[x]; if (l >= 8 && (x > 1 || bestL < 8) && l > bestL) { bestL = l; s = x; } }
    if (s < 2 && pts >= 25) s = 4;
    const p = pts + (s < 4 ? Math.max(A.short, C.short) : 0);
    const lv = p >= 37 ? 7 : p >= 33 ? 6 : s === 4 ? (p >= 25 ? 3 : p >= 23 ? 2 : 1) : s > 1 ? (p >= 25 ? 4 : p >= 23 ? 3 : 2) : (p >= 29 ? 5 : p >= 23 ? 3 : 2);
    return { level: lv, strain: s };
  }
  return { leadAdvice, leadCard, sameCard, simulate, merge, pick, forced, chooseCard, playOut, miniContract };
}
if (typeof module !== 'undefined') module.exports = BridgePlay;
