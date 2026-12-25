/* Bietsystem (5er-Oberfarben, 15-17 SA, Stayman/Transfer, 2♣ semiforcing, 2♦ partieforcierend, Weak Two, RKCB 30-41).
   Jede Regel = Gebot + Bedeutung + Bedingungen. Dieselbe Regel dient zum Bieten, zum Erklären und zum Einschätzen der verdeckten Hände. */
function BridgeBidding(E) {
  const { bid, level, strain, PASS, DBL, RDBL, SYM, SNAME } = E;
  const C = 0, D = 1, H = 2, S = 3, NT = 4, INF = 40;
  const HCP = [0,0,0,0,0,0,0,0,0,1,2,3,4];

  function evalHand(cards) {
    const m = E.masks(cards), len = m.map(E.popc), sp = [0, 0, 0, 0];
    for (const c of cards) sp[E.suitOf(c)] += HCP[E.rankOf(c)];
    const fp = sp[0] + sp[1] + sp[2] + sp[3];
    let lp = 0, short = 0;
    for (let s = 0; s < 4; s++) { if (len[s] > 4 && sp[s] >= 3) lp += len[s] - 4; short += len[s] === 0 ? 3 : len[s] === 1 ? 2 : len[s] === 2 ? 1 : 0; }
    const srt = len.slice().sort((a, b) => b - a);
    const bal = srt[3] >= 2 && srt[2] >= 3;
    const has = (s, r) => (m[s] >> r & 1) === 1;
    const stop = s => has(s, 12) || (has(s, 11) && len[s] > 1) || (has(s, 10) && len[s] > 2) || (has(s, 9) && len[s] > 3);
    let pt = 0;                                    // Spielstiche
    for (let s = 0; s < 4; s++) {
      const top = [12, 11, 10].filter(r => has(s, r)).length;
      if (len[s] >= 5) pt += Math.max(0, len[s] - (has(s, 12) ? 0 : 1) - (has(s, 11) ? 0 : 1) - (has(s, 10) ? 0 : 0.5) - (len[s] === 5 ? 0.5 : 0) - (top ? 0 : 0.5));
      else pt += has(s, 12) ? (has(s, 11) ? 2 : has(s, 10) ? 1.5 : 1) : has(s, 11) && len[s] > 1 ? (has(s, 10) ? 1 : 0.5) : 0;
    }
    const aces = [0, 1, 2, 3].filter(s => has(s, 12)).length;
    return { m, len, sp, fp, flp: fp + lp, short, bal, has, stop, pt, aces, fvp: () => fp + short };
  }
  const good = (h, s) => h.sp[s] >= 5 || (h.sp[s] >= 4 && h.len[s] >= 6);

  // Regel bauen. c: {fp,flp,fvp:[min,max], len:{s:[min,max]}, bal, f:[[prüfung,text]...]}
  const R = (call, text, c, o) => Object.assign({ call, text, c: c || {} }, o);
  const rng = (a, b, u) => b >= INF ? `ab ${a} ${u}` : a <= 0 ? `höchstens ${b} ${u}` : a === b ? `${a} ${u}` : `${a}–${b} ${u}`;
  function fails(h, c) {
    const out = [];
    const chk = (v, r, u, name) => { if (r && (v < r[0] || v > r[1])) out.push(`${rng(r[0], r[1], u)} nötig – Sie haben ${v}`); };
    chk(h.fp, c.fp, 'FP'); chk(h.flp, c.flp, 'FLP'); chk(h.fvp(), c.fvp, 'FVP');
    if (c.len) for (const s in c.len) { const [a, b] = c.len[s], v = h.len[s]; if (v < a) out.push(`mindestens ${a}er-Länge in ${SNAME[s]} nötig – Sie haben ${v}`); else if (v > b) out.push(`höchstens ${b} Karten in ${SNAME[s]} – Sie haben ${v}`); }
    if (c.bal === true && !h.bal) out.push('eine SA-Verteilung (kein Single, höchstens ein Double) nötig');
    if (c.bal === false && h.bal) out.push('eine unausgeglichene Verteilung nötig');
    if (c.f) for (const [fn, t] of c.f) if (!fn(h)) out.push(t);
    return out;
  }
  const ok = (h, r) => fails(h, r.c).length === 0;
  function describe(c) {
    const t = [];
    if (c.fp) t.push(rng(c.fp[0], c.fp[1], 'FP')); if (c.flp) t.push(rng(c.flp[0], c.flp[1], 'FLP')); if (c.fvp) t.push(rng(c.fvp[0], c.fvp[1], 'FVP'));
    if (c.len) for (const s in c.len) { const [a, b] = c.len[s]; t.push(b >= 13 ? `ab ${a} ${SNAME[s]}` : a <= 0 ? `höchstens ${b} ${SNAME[s]}` : a === b ? `genau ${a} ${SNAME[s]}` : `${a}–${b} ${SNAME[s]}`); }
    if (c.bal === true) t.push('SA-Verteilung');
    if (c.f) for (const x of c.f) t.push(x[1]);
    return t.join(', ');
  }

  /* ---------- Eröffnung ---------- */
  function openRules(passes) {
    const r = [], longest = s => [h => h.len[s] === Math.max(...h.len), `${SNAME[s]} als längste Farbe`];
    r.push(R(bid(2, NT), 'Ausgeglichen und stark', { flp: [20, 21], bal: true }, { nt: [20, 21] }));
    r.push(R(bid(2, D), 'Künstlich, partieforcierend: Vollspiel auch gegenüber 0 Punkten', { flp: [24, INF] }, { art: 1, gf: 1 }));
    r.push(R(bid(2, D), 'Künstlich, partieforcierend: rund 10 Spielstiche', { fp: [18, INF], f: [[h => h.pt >= 10, 'rund 10 Spielstiche']] }, { art: 1, gf: 1 }));
    r.push(R(bid(2, C), 'Künstlich, semiforcing: 22–23 ausgeglichen', { flp: [22, 23], bal: true }, { art: 1, force: 1 }));
    r.push(R(bid(2, C), 'Künstlich, semiforcing: 8 Spielstiche mit Oberfarbe oder 9 mit Unterfarbe', { flp: [19, INF], bal: false, f: [[h => (Math.max(h.len[H], h.len[S]) >= 5 && h.pt >= 8) || (Math.max(h.len[C], h.len[D]) >= 6 && h.pt >= 9), '8 Spielstiche mit OF bzw. 9 mit UF']] }, { art: 1, force: 1 }));
    r.push(R(bid(1, NT), 'Ausgeglichen, keine 5er-Oberfarbe', { flp: [15, 17], bal: true, len: { [H]: [2, 4], [S]: [2, 4] } }, { nt: [15, 17] }));
    const op = [h => h.fp >= 12 || h.flp >= 13, 'Eröffnungsstärke (12 FP oder 13 FLP)'];
    for (const s of [S, H]) r.push(R(bid(1, s), `Natürlich: 5er-${SNAME[s]}`, { flp: [12, 23], len: { [s]: [5, 13] }, f: [op, longest(s)] }));
    if (passes < 3) {
      for (const s of [C, D]) r.push(R(bid(3, NT), `Gambling: stehende 7er-Unterfarbe, keine Nebenwerte`, { len: { [s]: [7, 8] }, f: [[h => h.has(s, 12) && h.has(s, 11) && h.has(s, 10) && h.fp - h.sp[s] <= 2, 'AKD in der langen Unterfarbe, sonst nichts']] }));
    }
    r.push(R(bid(1, D), 'Natürlich, meist ab 4 Karos', { flp: [12, 23], len: { [D]: [3, 13] }, f: [op, [h => h.len[D] >= 4 ? h.len[D] >= h.len[C] : h.len[D] > h.len[C], 'Karo als bessere Unterfarbe']] }));
    r.push(R(bid(1, C), 'Natürlich, ab 3 Treffs', { flp: [12, 23], len: { [C]: [3, 13] }, f: [op] }));
    if (passes < 3) {
      const q = s => [h => h.sp[s] >= 3 , `die Punkte vor allem in ${SNAME[s]}`];
      for (const s of [S, H, D, C]) r.push(R(bid(4, s), 'Sperransage mit 8er-Länge', { fp: [5, 11], len: { [s]: [8, 13] }, f: [q(s)] }));
      for (const s of [S, H, D, C]) r.push(R(bid(3, s), 'Sperransage mit 7er-Länge', { fp: [5, 10], len: { [s]: [7, 7] }, f: [q(s)] }));
      for (const s of [S, H]) r.push(R(bid(2, s), 'Weak Two: gute 6er-Länge, schwach', { fp: [6, 10], len: { [s]: [6, 6], [5 - s]: [0, 3] }, f: [[h => h.sp[s] >= 4, `mindestens 4 FP in ${SNAME[s]}`]] }));
    }
    r.push(R(PASS, 'Zu schwach für eine Eröffnung', { flp: [0, 12] }));
    return r;
  }

  /* ---------- Antworten auf SA (Stufe 1 oder 2; auch nach 2♣/2♦ … 2SA) ---------- */
  function ntRules(L, lo, hi) {
    const r = [], a = [L + 1], g = 25 - lo, inv = L === 1 ? 25 - hi + 1 : g;    // g = Punkte für sicheres Vollspiel
    const slam = 33 - hi, sure = 33 - lo;
    r.push(R(bid(6, NT), 'Kleinschlemm: gemeinsam 33 Punkte', { flp: [sure, INF], bal: true, len: { [H]: [2, 3], [S]: [2, 3] } }));
    r.push(R(bid(4, NT), 'Quantitativ: Einladung zum Kleinschlemm', { flp: [slam, sure - 1], bal: true, len: { [H]: [2, 3], [S]: [2, 3] } }, { quant: 33 - slam }));
    for (const s of [S, H]) r.push(R(bid(L + 1, s - 1), `Transfer: zeigt 5er-${SNAME[s]}, Partner bietet ${L + 1}${SYM[s]}`, { len: { [s]: [5, 13] }, f: [[h => h.len[s] > h.len[5 - s] || (s === S && h.len[S] === h.len[H]), `${SNAME[s]} als längere Oberfarbe`]] }, { art: 1, force: 1, transfer: s, show: { [s]: [5, 13] } }));
    r.push(R(bid(L + 1, C), 'Stayman: Frage nach einer 4er-Oberfarbe', { flp: [L === 1 ? inv : Math.max(g, 0), INF], f: [[h => h.len[H] === 4 || h.len[S] === 4, 'mindestens eine 4er-Oberfarbe']] }, { art: 1, force: 1, stayman: 1 }));
    if (L === 1) r.push(R(bid(2, NT), 'Einladung zum Vollspiel', { flp: [inv, g - 1], len: { [H]: [0, 3], [S]: [0, 3] } }));
    r.push(R(bid(3, NT), 'Vollspiel ohne Oberfarb-Interesse', { flp: [g, INF], len: { [H]: [0, 3], [S]: [0, 3] } }));
    r.push(R(PASS, 'Kein Vollspiel möglich', { flp: [0, (L === 1 ? inv : g) - 1] }));
    return r;
  }

  /* ---------- Antworten auf 1 in Farbe ohne Gegenreizung ---------- */
  function respRules(o) {
    const r = [], no4 = {}; for (const s of [H, S]) if (s !== o) no4[s] = [0, 3];
    if (o >= H) {
      const fit = { [o]: [3, 13] };
      r.push(R(bid(2, o), 'Einfache Hebung', { fvp: [6, 10], len: fit }));
      r.push(R(bid(3, o), 'Einladende Hebung', { fvp: [11, 12], len: fit }));
      r.push(R(bid(4, o), 'Hebung ins Vollspiel', { fvp: [13, 15], len: fit }));
      r.push(R(bid(4, NT), 'Assfrage (RKCB) mit Trumpffit', { fvp: [20, INF], len: { [o]: [4, 13] } }, { art: 1, force: 1, rkcb: o }));
      if (o === H) r.push(R(bid(1, S), 'Neue Farbe, forcierend', { flp: [6, INF], len: { [S]: [4, 13] } }, { force: 1 }));
      if (o === S) r.push(R(bid(2, H), 'Neue Farbe mit 5er-Coeur, forcierend', { flp: [11, INF], len: { [H]: [5, 13] } }, { force: 1 }));
      r.push(R(bid(2, NT), 'Ausgeglichen, einladend', { flp: [11, 12], bal: true, len: { ...no4, [o]: [2, 2] } }));
      r.push(R(bid(3, NT), 'Ausgeglichen, Vollspiel', { flp: [13, 15], bal: true, len: { ...no4, [o]: [2, 2] } }));
      const lg = s => [h => h.len[s] > h.len[1 - s] || (h.len[s] === h.len[1 - s] && (h.len[s] === 4 ? s === C : s === D)), 'die längere Unterfarbe (bei 4-4 zuerst Treff)'];
      for (const s of [C, D]) r.push(R(bid(2, s), 'Neue Farbe, forcierend', { flp: [11, INF], len: { [s]: [4, 13] }, f: [lg(s)] }, { force: 1 }));
      r.push(R(bid(4, o), 'Vollspiel mit Fit', { fvp: [13, INF], len: fit }));
      if (o === S) r.push(R(bid(3, NT), 'Vollspiel', { flp: [13, 17], len: { [H]: [0, 4] } }));
      r.push(R(bid(1, NT), 'Limitiert, kein Fit (beliebige Verteilung)', { flp: [6, 10], len: o === H ? { [S]: [0, 3] } : {} }));
      r.push(R(bid(2, NT), 'Einladend', { flp: [11, 12] }));
      r.push(R(PASS, 'Zu schwach für eine Antwort', { fvp: [0, 7], fp: [0, 5] }));
      r.push(R(bid(1, NT), 'Limitiert', { flp: [6, 10] }));
    } else {
      r.push(R(bid(1, H), 'Neue Farbe ab 4er-Länge, forcierend', { flp: [6, INF], len: { [H]: [4, 13] }, f: [[h => h.len[H] > h.len[S] || (h.len[H] === h.len[S] && h.len[H] === 4), 'die längere Oberfarbe (bei 4-4 zuerst Coeur, bei 5-5 zuerst Pik)']] }, { force: 1 }));
      r.push(R(bid(1, S), 'Neue Farbe ab 4er-Länge, forcierend', { flp: [6, INF], len: { [S]: [4, 13] } }, { force: 1 }));
      r.push(R(bid(2, NT), 'Ausgeglichen, einladend, keine 4er-OF', { flp: [11, 12], bal: true, len: no4 }));
      r.push(R(bid(3, NT), 'Ausgeglichen, Vollspiel, keine 4er-OF', { flp: [13, 15], bal: true, len: no4 }));
      r.push(R(bid(2, o), 'Hebung, keine 4er-OF', { fvp: [6, 10], len: { [o]: [5, 13], ...no4 } }));
      r.push(R(bid(3, o), 'Einladende Hebung, keine 4er-OF', { fvp: [11, 12], len: { [o]: [5, 13], ...no4 } }));
      if (o === C) r.push(R(bid(1, D), 'Neue Farbe, forcierend', { flp: [6, INF], len: { [D]: [4, 13], ...no4 } }, { force: 1 }));
      else r.push(R(bid(2, C), 'Neue Farbe, forcierend', { flp: [11, INF], len: { [C]: [4, 13], ...no4 } }, { force: 1 }));
      r.push(R(bid(6, NT), 'Kleinschlemm', { flp: [21, INF], len: no4 }));
      r.push(R(bid(3, NT), 'Vollspiel', { flp: [13, 20], len: no4 }));
      r.push(R(bid(2, NT), 'Einladend', { flp: [11, 12], len: no4 }));
      r.push(R(bid(1, NT), 'Limitiert, keine 4er-OF', { flp: [6, 10], len: no4 }));
      r.push(R(PASS, 'Zu schwach für eine Antwort', { flp: [0, 5] }));
    }
    return r;
  }

  /* ---------- Wiedergebot des Eröffners ---------- */
  function rebidRules(o, a) {
    const r = [], L = level(a), s = strain(a), M = o >= H;
    const second = (lo2, forceRev) => {          // Zweifärber
      for (const x of [S, H, D, C]) if (x !== o && x !== s) {
        let b = bid(level(a), x); if (b <= a) b += 5;
        const lv = level(b), rev = lv >= 3 ? true : lv === 2 && x > o;
        if (lv > 3) continue;
        if (lv === 1) { if (x >= H) r.push(R(b, `4er-${SNAME[x]} auf der 1er-Stufe`, { flp: [12, 20], len: { [x]: [4, 13] } })); continue; }
        const l2 = { [o]: [M ? 5 : 4, 13], [x]: [4, 13] };
        const un = [h => !h.bal || M, 'ein Zweifärber'];
        if (rev) r.push(R(b, 'Teurer Zweifärber (Revers), forcierend', { flp: [17, 23], len: { ...l2, [o]: [5, 13] }, f: [[h => h.len[o] >= h.len[x], 'die Eröffnungsfarbe ist mindestens gleich lang']] }, { force: 1 }));
        else {
          if (level(b + 5) <= 3 && L < 2) r.push(R(b + 5, 'Sprung in die zweite Farbe, partieforcierend', { flp: [20, 23], len: l2 }, { gf: 1 }));
          r.push(R(b, 'Billiger Zweifärber', { flp: [12, 19], len: l2, f: [un] }, L === 2 ? { force: 1 } : {}));
        }
      }
    };
    if (s === o) {                                // Hebung
      if (M) {
        const inv = L === 2 ? [17, 19] : null, g = L === 2 ? 20 : 15;
        if (L < 4) r.push(R(bid(4, NT), 'Assfrage (RKCB): Schlemm liegt in der Luft', { fvp: [L === 2 ? 25 : 22, INF] }, { art: 1, force: 1, rkcb: o }));
        else r.push(R(bid(4, NT), 'Assfrage (RKCB): Schlemm liegt in der Luft', { fvp: [20, INF] }, { art: 1, force: 1, rkcb: o }));
        if (inv) r.push(R(bid(3, o), 'Einladung zum Vollspiel', { fvp: inv }));
        if (L < 4) r.push(R(bid(4, o), 'Vollspiel: gemeinsam rund 26 Punkte', { fvp: [g, INF] }));
        r.push(R(PASS, L === 4 ? 'Vollspiel erreicht' : 'Kein Vollspiel möglich', { fvp: [0, L === 4 ? 19 : L === 2 ? 16 : 14] }));
      } else {
        const g = L === 2 ? 19 : 15;
        const st = [h => [0, 1, 2, 3].every(x => x === o || h.stop(x)), 'Stopper in allen Nebenfarben'];
        r.push(R(bid(3, NT), 'Vollspiel mit Stoppern', { flp: [g, INF], f: [st] }));
        if (L === 2) r.push(R(bid(2, NT), 'Einladung mit Stoppern', { flp: [16, 18], f: [st] }));
        r.push(R(bid(5, o), 'Vollspiel in Unterfarbe, 3SA scheitert am fehlenden Stopper', { fvp: [L === 2 ? 21 : 18, INF] }));
        if (L === 2) r.push(R(bid(3, o), 'Einladung ohne alle Stopper', { flp: [16, 20] }));
        r.push(R(PASS, 'Kein Vollspiel', { flp: [0, 18] }));
      }
      return r;
    }
    if (s === NT) {
      const lo = L === 1 ? 6 : L === 2 ? 11 : 13, hi = L === 1 ? 10 : L === 2 ? 12 : 15;
      if (L === 3) {
        r.push(R(bid(4, NT), 'Quantitativ: Einladung zum Schlemm', { flp: [19, INF], bal: true }, { quant: 14 }));
        if (M) r.push(R(bid(4, o), '6er-Oberfarbe: lieber Farbspiel', { len: { [o]: [6, 13] } }));
        r.push(R(PASS, 'Vollspiel erreicht')); return r;
      }
      if (L === 2) {
        if (M) { r.push(R(bid(4, o), 'Vollspiel mit 6er-Länge', { flp: [14, INF], len: { [o]: [6, 13] } })); r.push(R(bid(3, o), 'Minimum mit 6er-Länge', { flp: [0, 13], len: { [o]: [6, 13] } })); }
        r.push(R(bid(3, NT), 'Einladung angenommen', { flp: [14, INF] }));
        r.push(R(PASS, 'Minimum, Einladung abgelehnt', { flp: [0, 13] })); return r;
      }
      if (M) r.push(R(bid(4, o), 'Stark mit 6er-Länge', { flp: [20, INF], len: { [o]: [6, 13] } }));
      r.push(R(bid(3, o), 'Stark mit 6er-Länge, einladend', { flp: [17, 19], len: { [o]: [6, 13] } }));
      r.push(R(bid(3, NT), 'Vollspiel', { flp: [19, INF], bal: true }));
      r.push(R(bid(2, NT), 'Einladung', { flp: [17, 18], bal: true }));
      r.push(R(bid(2, o), '6er-Länge, Minimum', { flp: [12, 16], len: { [o]: [6, 13] } }));
      second();
      r.push(R(bid(3, NT), 'Vollspiel', { flp: [19, INF] }));
      r.push(R(PASS, 'Kein Vollspiel, 1SA ist gut genug', { flp: [0, 18] }));
      return r;
    }
    if (L === 1) {                                // neue Farbe auf 1er-Stufe
      if (s >= H) {
        r.push(R(bid(4, s), 'Fit und sehr stark: Vollspiel', { fvp: [20, INF], len: { [s]: [4, 13] } }));
        r.push(R(bid(3, s), 'Fit und stark: Einladung', { fvp: [17, 19], len: { [s]: [4, 13] } }));
        r.push(R(bid(2, s), 'Fit, Minimum', { fvp: [12, 16], len: { [s]: [4, 13] } }));
      }
      for (const x of [H, S]) if (x > s && x !== o && bid(1, x) > a) r.push(R(bid(1, x), `4er-${SNAME[x]} auf der 1er-Stufe`, { flp: [12, 20], len: { [x]: [4, 13] } }, {}));
      r.push(R(bid(2, NT), 'Ausgeglichen, zu stark für 1SA', { flp: [18, 19], bal: true }));
      if (M) r.push(R(bid(2, NT), 'Ausgeglichen mit 5er-Oberfarbe, stark', { flp: [17, 19], bal: true }));
      r.push(R(bid(1, NT), M ? 'Ausgeglichen, 12–16' : 'Ausgeglichen, zu schwach für 1SA-Eröffnung', { flp: [12, M ? 16 : 14], bal: true }));
      if (M) r.push(R(bid(4, o), 'Einfärber, Vollspielstärke', { flp: [20, INF], len: { [o]: [6, 13] } }));
      r.push(R(bid(3, o), 'Einfärber, stark', { flp: [17, 19], len: { [o]: [6, 13] } }));
      r.push(R(bid(2, o), 'Einfärber, Minimum', { flp: [12, 16], len: { [o]: [6, 13] } }));
      second();
      if (s < H) r.push(R(bid(2, s), 'Fit in Unterfarbe', { fvp: [12, 17], len: { [s]: [4, 13] } }));
      if (s >= H) r.push(R(bid(2, s), 'Hebung mit 3er-Anschluss', { fvp: [12, 17], len: { [s]: [3, 3] } }));
      r.push(R(bid(2, o), 'Wiederholung der eigenen Farbe', { flp: [12, 17], len: { [o]: [5, 13] } }));
      r.push(R(bid(2, NT), 'Stark', { flp: [17, INF] }));
      r.push(R(bid(1, NT), 'Notgebot ohne bessere Beschreibung', { flp: [12, 17] }));
      return r;
    }
    // neue Farbe auf 2er-Stufe (Partner ab 11)
    if (s === H) { r.push(R(bid(4, H), 'Fit: Vollspiel', { fvp: [15, INF], len: { [H]: [3, 13] } })); r.push(R(bid(3, H), 'Fit, Minimum', { fvp: [12, 14], len: { [H]: [3, 13] } })); }
    if (o >= H) { r.push(R(bid(3, o), 'Einfärber, stark, partieforcierend', { flp: [17, INF], len: { [o]: [6, 13] } }, { gf: 1 })); }
    else r.push(R(bid(3, o), 'Einfärber, stark, partieforcierend', { flp: [16, INF], len: { [o]: [6, 13] } }, { gf: 1 }));
    r.push(R(bid(2, o), 'Einfärber, Minimum', { flp: [12, 16], len: { [o]: [6, 13] } }));
    second();
    r.push(R(bid(3, NT), 'Ausgeglichen mit Zusatzstärke', { flp: [15, INF], bal: true }));
    r.push(R(bid(2, NT), 'Ausgeglichen, Minimum', { flp: [12, 14], bal: true }));
    if (s < H) r.push(R(bid(3, s), 'Fit in Partners Unterfarbe', { fvp: [12, INF], len: { [s]: [4, 13] } }));
    r.push(R(bid(2, o), 'Wiederholung der eigenen Farbe', { flp: [12, INF], len: { [o]: [5, 13] } }));
    r.push(R(bid(2, NT), 'Keine bessere Beschreibung', { flp: [12, INF] }));
    return r;
  }

  /* ---------- Antworten auf Weak Two, Sperransagen, 2♣/2♦ ---------- */
  function preResp(b) {
    const r = [], s = strain(b), L = level(b);
    if (s === NT) {
      r.push(R(PASS, 'Stopper vorhanden: 3SA probieren', { f: [[h => [H, S].every(h.stop) && h.fp >= 8, 'Stopper in den Oberfarben und etwas Stärke']] }));
      r.push(R(bid(4, C), 'Ausstieg in Partners Unterfarbe: Partner passt oder bietet 4♦', {}, { art: 1, force: 1 })); return r;
    }
    if (L === 2) {
      r.push(R(bid(4, s), 'Vollspiel mit Fit', { fvp: [16, INF], len: { [s]: [2, 13] } }));
      r.push(R(bid(4, s), 'Verlängerte Sperre mit viel Trumpf', { fp: [0, 10], len: { [s]: [4, 13] } }));
      r.push(R(bid(2, NT), 'Künstliche Frage: Stärke und Nebenwerte?', { fp: [15, INF] }, { art: 1, force: 1 }));
      r.push(R(bid(3, s), 'Verlängerte Sperre, Abschluss', { fp: [5, 12], len: { [s]: [3, 3] } }));
      r.push(R(PASS, 'Kein Vollspiel in Sicht', { fvp: [0, 15] })); r.push(R(PASS, 'Kein Vollspiel in Sicht', { fp: [0, 14] })); return r;
    }
    if (L === 3 && s >= H) {
      r.push(R(bid(4, s), 'Vollspiel mit harten Werten', { fp: [15, INF], len: { [s]: [1, 13] } }));
      r.push(R(bid(4, s), 'Verlängerte Sperre', { fp: [0, 9], len: { [s]: [3, 13] } }));
    } else if (L === 3) {
      r.push(R(bid(3, NT), 'Partners lange Farbe liefert die Stiche', { fp: [16, INF], len: { [s]: [2, 13] }, f: [[h => h.sp[s] >= 2, `hohe Figur in ${SNAME[s]}`], [h => [0, 1, 2, 3].every(x => x === s || h.stop(x)), 'Stopper in den Nebenfarben']] }));
      r.push(R(bid(5, s), 'Vollspiel in Unterfarbe', { fvp: [18, INF], len: { [s]: [3, 13] } }));
      r.push(R(bid(4, s), 'Verlängerte Sperre', { fp: [0, 9], len: { [s]: [4, 13] } }));
    }
    r.push(R(PASS, 'Die Sperransage hat ihren Zweck erfüllt', {}));
    return r;
  }
  function strongResp(b) {
    if (strain(b) === C) return [R(bid(2, D), 'Relais: jede Hand', {}, { art: 1, force: 1 })];
    const r = [], pos = [h => h.fp >= 8 || (h.aces >= 1 && [0, 1, 2, 3].some(s => h.has(s, 11))), '8 FP oder Ass und König'];
    for (const s of [S, H, D, C]) r.push(R(s === S ? bid(2, S) : bid(3, s), 'Positiv mit guter 5er-Länge', { fp: [7, INF], len: { [s]: [5, 13] }, f: [pos, [h => h.sp[s] >= 3, `mindestens K10xxx in ${SNAME[s]}`]] }, { gf: 1 }));
    r.push(R(bid(2, NT), 'Positiv ohne gute 5er-Länge', { fp: [7, INF], f: [pos] }, { gf: 1 }));
    r.push(R(bid(2, H), 'Negativ (0–7 FP), künstlich', { fp: [0, 7] }, { art: 1, gf: 1 }));
    return r;
  }
  function strongRebid(semi) {
    const r = [], lo = semi ? 22 : 24;
    r.push(R(bid(2, NT), `Ausgeglichen ${lo}–${lo + 1}`, { flp: [lo, semi ? 23 : 25], bal: true }, { nt: [lo, lo + 1] }));
    r.push(R(bid(3, NT), 'Ausgeglichen, sehr stark', { flp: [semi ? 24 : 26, INF], bal: true }));
    for (const s of [S, H, D, C]) {
      let b = bid(2, s); if (b <= bid(2, semi ? D : H)) b += 5;
      r.push(R(b, `Natürlich, ab 5er-${SNAME[s]}`, { fp: [16, INF], len: { [s]: [5, 13] }, f: [[h => h.len[s] === Math.max(...h.len), 'die längste Farbe']] }, semi ? { semi: 1 } : { gf: 1 }));
    }
    r.push(R(bid(3, NT), 'Stark ohne 5er-Länge', {}));
    return r;
  }

  /* ---------- Gegenreizung ---------- */
  function overcallRules(ctx) {
    const { high, oppSuits, balancing } = ctx, r = [], k = balancing ? 2 : 0;
    const L0 = level(high), o = strain(high);
    const next = s => { let b = bid(L0, s); return b > high ? b : b + 5; };
    if (o === NT) {
      if (L0 === 1) {
        r.push(R(DBL, 'Strafkontra: gleich stark wie der 1SA-Eröffner', { fp: [16, INF] }));
        for (const s of [S, H, D, C]) r.push(R(bid(2, s), 'Natürlich mit guter langer Farbe', { flp: [11, 17], len: { [s]: [L0 === 1 && s >= H ? 5 : 6, 13] }, f: [[h => h.sp[s] >= 5, `gute ${SNAME[s]}farbe`]] }));
      }
      r.push(R(PASS, 'Kein geeignetes Gebot')); return r;
    }
    const opp = oppSuits, unb = [0, 1, 2, 3].filter(s => !opp.includes(s));
    const stp = [h => opp.every(s => h.stop(s)), 'Stopper in Gegners Farbe'];
    const nt = L0 === 1 ? bid(1, NT) : L0 === 2 ? bid(2, NT) : bid(3, NT);
    if (L0 <= 3) r.push(R(nt, 'Ausgeglichen mit Stopper', { flp: [L0 === 3 ? 17 : 16 - 2 * k, L0 === 3 ? 21 : 18 - k], bal: true, f: [stp] }, L0 === 1 && !balancing ? { nt: [16, 18] } : {}));
    r.push(R(DBL, 'Informationskontra mit sehr starker Hand', { flp: [19 - k, INF] }, { force: 1, takeout: 1, strongX: 1 }));
    for (const s of [S, H, D, C]) if (unb.includes(s)) {
      const b = next(s), lv = level(b); if (lv > 4) continue;
      const lg = [h => h.len[s] >= Math.max(...unb.map(x => h.len[x])) && !unb.some(x => x > s && h.len[x] === h.len[s]), 'Ihre längste (bei gleicher Länge ranghöchste) Farbe'];
      if (lv === 1) r.push(R(b, 'Farbgegenreizung, 5er-Länge', { flp: [9 - k, 18], fp: [8 - k, 18], len: { [s]: [5, 13] }, f: [lg, [h => h.sp[s] >= 3 || h.fp >= 12, 'ordentliche Farbe']] }));
      else if (lv === 2) { r.push(R(b, 'Farbgegenreizung auf der 2er-Stufe', { flp: [11 - k, 18], len: { [s]: [5, 13] }, f: [lg, [h => h.len[s] >= 6 || h.sp[s] >= 5, 'gute 5er- oder eine 6er-Länge']] })); }
      else r.push(R(b, 'Farbgegenreizung auf höherer Stufe', { flp: [lv === 3 ? 13 : 15, 19], len: { [s]: [lv === 3 ? 5 : 6, 13] }, f: [lg, [h => h.len[s] >= 6 || h.sp[s] >= 6, 'gute Farbe']] }));
    }
    const sup = [h => unb.every(s => h.len[s] >= 3) && unb.filter(s => s >= H).every(s => h.len[s] >= (unb.filter(x => x >= H).length === 1 ? 4 : 3)) && unb.some(s => s >= H ? h.len[s] >= 4 : unb.every(x => x < H)), 'Anschluss in allen ungereizten Farben, vor allem den Oberfarben'];
    r.push(R(DBL, 'Informationskontra: „Partner, wähle eine Farbe“', { fp: [L0 >= 3 ? 14 : 12 - k, 18], f: [sup] }, { force: 1, takeout: 1 }));
    if (!balancing) for (const s of [S, H, D, C]) if (unb.includes(s)) {
      const b = next(s) + 5, lv = level(b); if (lv > 3 || L0 > 1) continue;
      r.push(R(b, `Sperrsprung mit ${lv === 2 ? '6er' : '7er'}-Länge`, { fp: [6, 10], len: { [s]: lv === 2 ? [6, 6] : [7, 8] }, f: [[h => h.sp[s] >= 3, 'Punkte in der Farbe']] }));
      if (lv === 2) r.push(R(b + 5, 'Sperrsprung mit 7er-Länge', { fp: [5, 10], len: { [s]: [7, 8] }, f: [[h => h.sp[s] >= 3, 'Punkte in der Farbe']] }));
    }
    r.push(R(PASS, 'Kein geeignetes Gebot'));
    return r;
  }
  function advanceOvercall(ctx, p) {               // Partner hat Farbe p gegengereizt
    const { high, oppSuits, pLevel } = ctx, r = [];
    const at = (l, s) => bid(l, s) > high ? bid(l, s) : -9;
    const stp = [h => oppSuits.every(s => h.stop(s)), 'Stopper in Gegners Farbe'];
    const add = (b, t, c, o) => { if (b >= 0) r.push(R(b, t, c, o)); };
    const hi = pLevel >= 2 ? 1 : 0;
    if (p >= H) {
      add(at(4, p), 'Vollspiel mit Fit', { fvp: [14 - hi, INF], len: { [p]: [3, 13] } });
      add(at(4, p), 'Vollspiel nach Verteilung', { fvp: [9, INF], len: { [p]: [5, 13] } });
      add(at(3, p), 'Einladende Hebung', { fvp: [11 - hi, 13], len: { [p]: [3, 13] } });
      add(at(3, p), 'Hebung mit 4 Trümpfen', { fvp: [8, 13], len: { [p]: [4, 13] } });
    } else {
      add(at(3, NT), 'Vollspiel mit Stopper', { flp: [15, INF], f: [stp] });
      add(at(3, p), 'Einladende Hebung', { fvp: [11, 15], len: { [p]: [3, 13] } });
    }
    if (pLevel === 1) add(at(2, p), 'Einfache Hebung', { fvp: [6, 10], len: { [p]: [3, 13] } });
    for (const s of [S, H, D, C]) if (s !== p && !oppSuits.includes(s)) {
      let b = at(1, s); if (b < 0) b = at(2, s); if (b >= 0) add(b, 'Eigene gute Farbe', { flp: [level(b) === 1 ? 8 : 10, INF], len: { [s]: [5, 13] }, f: [[h => h.sp[s] >= 3, 'ordentliche Farbe']] });
    }
    add(at(3, NT), 'Vollspiel mit Stopper', { flp: [15 - hi, INF], f: [stp] });
    add(at(2, NT), 'Einladend mit Stopper', { flp: [13 - 2 * hi, 14 - hi], f: [stp] });
    if (pLevel === 1) add(at(1, NT), 'Stopper, kein Fit', { flp: [8, 12], f: [stp] });
    r.push(R(PASS, 'Kein Fit, keine passende Aussage'));
    return r;
  }
  function advanceDouble(ctx) {                    // Antwort auf Informationskontra
    const { high, oppSuits, free } = ctx, r = [], o = strain(high), L0 = level(high);
    const nx = s => bid(L0, s) > high ? bid(L0, s) : bid(L0 + 1, s);
    const stp = [h => oppSuits.every(s => h.stop(s)), 'Stopper in Gegners Farbe'];
    const unb = [S, H, D, C].filter(s => !oppSuits.includes(s));
    const mj = unb.filter(s => s >= H), mn = unb.filter(s => s < H);
    const best = s => [h => { const pool = s >= H ? mj : unb; const mx = Math.max(...pool.map(x => h.len[x])); return h.len[s] === mx && !pool.some(x => x > s && h.len[x] === mx); }, 'Ihre längste passende Farbe'];
    if (!free && L0 === 1) r.push(R(PASS, 'Strafpasse: starke Trumpflänge beim Gegner', { fp: [6, INF], len: { [o]: [5, 13] }, f: [[h => h.sp[o] >= 5, `sehr gute ${SNAME[o]}farbe`]] }));
    for (const s of mj) {
      if (L0 < 4) r.push(R(bid(4, s), 'Vollspiel in der Oberfarbe', { flp: [12, INF], len: { [s]: [4, 13] }, f: [best(s)] }));
      if (level(nx(s) + 5) <= 3) r.push(R(nx(s) + 5, 'Sprung: einladend', { flp: [9, 11], len: { [s]: [4, 13] }, f: [best(s)] }));
      if (level(nx(s)) <= 4) r.push(R(nx(s), free ? 'Freies Gebot' : 'Billigstes Gebot, kann ganz schwach sein', { flp: [free ? [0, 6, 6, 9, 12][level(nx(s))] : 0, L0 > 1 ? 11 : free ? 11 : 8], len: { [s]: [4, 13] }, f: [best(s)] }));
    }
    if (L0 <= 3) r.push(R(bid(3, NT), 'Vollspiel mit Stopper', { flp: [L0 >= 2 ? 11 : 13, INF], f: [stp] }));
    if (L0 <= 2 && bid(2, NT) > high) r.push(R(bid(2, NT), 'Einladend mit Stopper', { flp: [L0 === 2 ? 8 : 11, L0 === 2 ? 10 : 12], f: [stp] }));
    if (L0 === 1) r.push(R(bid(1, NT), 'Stopper, keine 4er-Oberfarbe', { flp: [7, 10], f: [stp] }));
    for (const s of mn) {
      if (level(nx(s) + 5) <= 3) r.push(R(nx(s) + 5, 'Sprung: einladend', { flp: [9, 12], len: { [s]: [4, 13] }, f: [best(s)] }));
      if (level(nx(s)) <= 5) r.push(R(nx(s), free ? 'Freies Gebot' : 'Billigstes Gebot, kann ganz schwach sein', { flp: [free ? [0, 6, 6, 9, 12, 15][level(nx(s))] : 0, INF], len: { [s]: [free && level(nx(s)) > 2 ? 5 : 4, 13] }, f: [best(s)] }));
    }
    if (free) r.push(R(PASS, 'Der Gegner hat Sie aus der Pflicht entlassen'));
    else {
      for (const s of unb) if (level(nx(s)) <= 4) r.push(R(nx(s), 'Billigstes Gebot mangels 4er-Farbe', { flp: [0, INF], len: { [s]: [3, 13] } }));
      r.push(R(PASS, 'Kein besserer Vorschlag'));
    }
    return r;
  }
  function respOverOvercall(o, ctx) {              // Partner eröffnete 1 in Farbe, rechter Gegner reizte
    const { high, oppSuits, oppDbl } = ctx, r = [], add = (b, t, c, x) => { if (b > high) r.push(R(b, t, c, x)); };
    const L0 = level(high), M = o >= H;
    const stp = [h => oppSuits.every(s => h.stop(s)), 'Stopper in Gegners Farbe'];
    const need = M ? 3 : 5;
    if (M) add(bid(4, o), 'Vollspiel mit Fit', { fvp: [13, INF], len: { [o]: [3, 13] } });
    add(bid(3, o), M ? 'Einladende Hebung' : 'Hebung', { fvp: M ? [11, 12] : [10, 13], len: { [o]: [need, 13] } });
    if (M) add(bid(3, o), 'Sperrende Hebung mit 4 Trümpfen', { fvp: [6, 10], len: { [o]: [4, 13] }, f: [[h => h.fp <= 7, 'höchstens 7 FP']] });
    add(bid(2, o), 'Einfache Hebung', { fvp: [6, 10], len: { [o]: [need, 13] } });
    if (oppDbl) {
      r.push(R(RDBL, 'Rekontra: 10 und mehr FP, kein Fit', { fp: [10, INF] }));
      for (const s of [H, S]) if (s !== o) add(bid(1, s), 'Neue Farbe', { flp: [6, 11], len: { [s]: [4, 13] } }, { force: 1 });
      add(bid(1, NT), 'Limitiert', { flp: [7, 9], bal: true });
      r.push(R(PASS, 'Nichts zu sagen')); return r;
    }
    const um = [H, S].filter(s => s !== o && !oppSuits.includes(s));
    for (const s of [S, H, D, C]) if (s !== o && !oppSuits.includes(s)) {
      let b = bid(L0, s); if (b <= high) b += 5; const lv = level(b); if (lv > 3) continue;
      add(b, 'Neue Farbe ab 5er-Länge, forcierend', { flp: [lv === 1 ? 6 : lv === 2 ? 11 : 13, INF], len: { [s]: [5, 13] } }, { force: 1 });
    }
    if (um.length && L0 <= 3) r.push(R(DBL, `Negativkontra: zeigt die ungereizte Oberfarbe (${um.map(s => SNAME[s]).join('/')})`, { flp: [L0 === 1 ? 6 : L0 === 2 ? 8 : 10, INF], f: [[h => um.every(s => h.len[s] >= (um.length === 2 ? 4 : 4)) || um.some(s => h.len[s] >= 4 && h.flp >= 8), 'eine ungereizte Oberfarbe zu viert']] }, { force: 1, negX: um }));
    add(bid(3, NT), 'Vollspiel mit Stopper', { flp: [13, INF], f: [stp] });
    add(bid(2, NT), 'Einladend mit Stopper', { flp: [11, 12], f: [stp] });
    if (L0 === 1) add(bid(1, NT), 'Stopper, kein Fit', { flp: [7, 10], f: [stp] });
    r.push(R(PASS, 'Kein passendes Gebot'));
    return r;
  }

  /* ---------- Allgemeine Logik: gemeinsame Punkte und Fit aus Partners bisherigen Geboten ---------- */
  function genericRules(ctx, h) {
    const { me, info, high, highSide, side, force, gf, oppSuits, agreed, lastOwn, dblOn } = ctx, P = info[me ^ 2], I = info[me], r = [];
    const curOurs = highSide === side, pmin = P.pts[0], pmax = Math.min(P.pts[1], pmin + 3);
    const hl = high < 0 ? 0 : level(high), hs = high < 0 ? -1 : strain(high);
    const next = s => { if (high < 0) return bid(1, s); const b = bid(hl, s); return b > high ? b : b + 5; };
    const add = (b, t, c, o) => { if (b > high && b < 35) r.push(R(b, t, c, o)); };
    const G = Math.max(0, 25 - pmin), T = Math.max(0, 25 - pmax);          // sicher / vielleicht
    const stp = oppSuits.length ? [[h2 => oppSuits.every(s => h2.stop(s)), 'Stopper in Gegners Farbe']] : [];
    const needFor = s => Math.max(0, 8 - P.len[s][0]);
    const fits = [S, H, D, C].filter(s => !oppSuits.includes(s) && P.len[s][0] >= 3 || (I.len[s][0] >= 5 && P.len[s][0] >= 2));
    const inGame = curOurs && high >= 0 && (high >= bid(4, H) || high === bid(3, NT));
    if (!inGame || hs === NT && hl === 3) for (const s of fits) if (!(inGame && s < H)) {
      if (s >= H || P.len[s][0] >= 5) add(bid(4, NT), `Assfrage (RKCB), Trumpf ${SNAME[s]}: gemeinsam Schlemmstärke`, { fvp: [Math.max(16, 33 - pmin), INF], len: { [s]: [Math.max(needFor(s), 3), 13] } }, { art: 1, force: 1, rkcb: s });
    }
    if (!inGame) {
      if (curOurs || high < 0 || hl <= 3) {
        add(bid(6, NT), 'Kleinschlemm mit gemeinsam 33 Punkten', { flp: [Math.max(12, 33 - pmin), INF], bal: true, f: stp });
        for (const s of [S, H]) if (fits.includes(s)) add(bid(4, s), 'Vollspiel mit Fit: gemeinsam rund 25 Punkte', { fvp: [G, INF], len: { [s]: [needFor(s), 13] } });
        for (const s of [S, H]) if (I.len[s][0] >= 5 && P.len[s][0] < 3) add(bid(4, s), 'Vollspiel in der eigenen langen Farbe', { fvp: [G, INF], len: { [s]: [7, 13] } });
        // forcierend beschreiben, wenn noch eine Oberfarbe offen ist
        if ((gf || force) && !curOurs === false) for (const s of [S, H, D, C]) if (I.len[s][0] < 4 && !oppSuits.includes(s) && level(next(s)) <= 3 && P.len[s][0] < 4 && !lastOwn.includes(s))
          add(next(s), 'Neue lange Farbe', { flp: [gf ? 0 : 8, INF], len: { [s]: [5, 13] } }, gf ? {} : { force: 1 });
        add(bid(3, NT), 'Vollspiel ohne Oberfarbfit', { flp: [G, INF], f: stp });
        for (const s of [D, C]) if (fits.includes(s)) add(bid(5, s), 'Vollspiel in Unterfarbe', { fvp: [G + 2, INF], len: { [s]: [needFor(s), 13] } });
        // Einladungen
        for (const s of [S, H]) if (fits.includes(s) && level(next(s)) <= 3 && curOurs && !(hs === s && hl === 3)) add(bid(3, s), 'Einladung mit Fit', { fvp: [Math.max(T, 1), G - 1], len: { [s]: [needFor(s), 13] } });
        if (curOurs && !gf) add(bid(2, NT), 'Einladung ohne Fit', { flp: [Math.max(T, 1), G - 1], f: stp });
      }
      // Ausbessern in den besten Teilkontrakt
      if (curOurs) for (const s of [S, H, D, C]) if (s !== hs && fits.includes(s) && level(next(s)) <= 3)
        add(next(s), 'Ausbessern in den besseren Trumpf', { flp: [0, gf ? INF : G + 1], len: { [s]: [needFor(s), 13] }, f: [[h2 => hs === NT ? s >= H || !h2.bal : h2.len[s] + P.len[s][0] > h2.len[hs] + P.len[hs][0], 'besserer Fit als im jetzigen Kontrakt']] });
      if (!curOurs && high >= 0 && hl <= 3) {     // Wettbewerb
        for (const s of fits) { const b = next(s), lv = level(b); if (lv <= 3) add(b, 'Wettbewerb mit Fit', { fvp: [Math.max(lv === 3 ? 8 : 5, (lv === 3 ? 20 : 17) - pmin), INF], len: { [s]: [Math.max(needFor(s), 6 + lv - P.len[s][0]), 13] } }); }
        for (const s of [S, H, D, C]) if (!oppSuits.includes(s) && level(next(s)) <= (I.fp[0] >= 11 ? 3 : 2)) add(next(s), 'Eigene lange Farbe im Wettbewerb', { flp: [level(next(s)) === 3 ? 15 : 11, INF], len: { [s]: [6, 13] } });
      }
      if (ctx.strongX) for (const s of [S, H, D, C]) if (!oppSuits.includes(s) && level(next(s)) <= 3) add(next(s), 'Kontra war stark: jetzt die eigene Farbe', { flp: [19, INF], len: { [s]: [5, 13] } });
    }
    if (!curOurs && high >= 0 && hs < 4 && hl >= 3 && !dblOn && pmin >= 6) r.push(R(DBL, 'Strafkontra: gemeinsam klar mehr Punkte', { fp: [Math.max(8, 23 - pmin), INF], len: { [hs]: [hl >= 4 ? 3 : 4, 13] } }));
    const must = (force || gf) && !inGame && curOurs;
    if (!must) r.push(R(PASS, inGame ? 'Endkontrakt erreicht' : 'Kein höherer Kontrakt in Sicht', {}));
    else {
      for (const s of [S, H, D, C]) if (level(next(s)) <= 3 && I.len[s][0] >= 5) add(next(s), 'Wiederholung der eigenen Farbe', { len: { [s]: [6, 13] } });
      for (const s of [S, H, D, C]) if (level(next(s)) <= 3 && P.len[s][0] >= 5) add(next(s), 'Bevorzugung von Partners Farbe', { len: { [s]: [2, 13] } });
      if (level(next(NT)) <= 3) add(next(NT), 'Billigstes beschreibendes Gebot', { f: stp });
      for (const s of [S, H, D, C]) if (P.len[s][0] >= 3) add(next(s), 'Zurück in Partners Farbe', { len: { [s]: [2, 13] } });
      if (level(next(NT)) <= 3) add(next(NT), 'Billigstes Gebot', {});
      r.push(R(PASS, 'Kein sinnvolles Gebot mehr', {}));
    }
    return r;
  }

  /* ---------- Assfrage ---------- */
  function rkcbAnswer(t) {
    const kc = h => h.aces + (h.has(t, 11) ? 1 : 0), q = h => h.has(t, 10);
    return [R(bid(5, C), '0 oder 3 Schlüsselkarten', { f: [[h => kc(h) % 3 === 0, '0 oder 3 der 5 Schlüsselkarten (4 Asse + Trumpf-König)']] }, { art: 1, force: 1, kc: [0, 3], tr: t }),
      R(bid(5, D), '1 oder 4 Schlüsselkarten', { f: [[h => kc(h) === 1 || kc(h) === 4, '1 oder 4 Schlüsselkarten']] }, { art: 1, force: 1, kc: [1, 4], tr: t }),
      R(bid(5, H), '2 Schlüsselkarten ohne Trumpf-Dame', { f: [[h => (kc(h) === 2 || kc(h) === 5) && !q(h), '2 Schlüsselkarten, keine Trumpf-Dame']] }, { art: 1, force: 1, kc: [2, 5], tr: t }),
      R(bid(5, S), '2 Schlüsselkarten mit Trumpf-Dame', { f: [[h => (kc(h) === 2 || kc(h) === 5) && q(h), '2 Schlüsselkarten und Trumpf-Dame']] }, { art: 1, force: 1, kc: [2, 5], tr: t, qn: 1 })];
  }
  function rkcbFollow(ans, high) {
    const t = ans.tr, kc = h => h.aces + (h.has(t, 11) ? 1 : 0);
    const tot = h => { const m = kc(h), [a, b] = ans.kc; return m + b <= 5 && (a === 0 ? m <= 2 && h.fp >= 14 && m + 3 <= 5 && h.fp < 24 : false) ? m + b : m + a; };
    const r = [], q = h => ans.qn || h.has(t, 10) || h.len[t] >= 6;
    r.push(R(bid(7, t), 'Großschlemm: alle Schlüsselkarten, Trumpf-Dame und viel Zusatzstärke', { fvp: [25, INF], f: [[h => tot(h) >= 5 && q(h), 'alle 5 Schlüsselkarten und Trumpf-Dame']] }));
    r.push(R(bid(6, t), 'Kleinschlemm: höchstens eine Schlüsselkarte fehlt', { f: [[h => tot(h) >= 5 || (tot(h) === 4 && q(h)), 'mindestens 4 Schlüsselkarten samt Trumpf-Dame']] }));
    if (strain(high) === t) r.push(R(PASS, 'Zwei Schlüsselkarten fehlen: auf der 5er-Stufe bleiben'));
    else if (bid(5, t) > high) r.push(R(bid(5, t), 'Es fehlen zwei Schlüsselkarten: Abschluss', {}));
    else r.push(R(bid(6, t), 'Abschluss in der Trumpffarbe', {}));
    return r;
  }

  /* ---------- Reizung nachvollziehen ---------- */
  const newInfo = () => ({ fp: [0, 37], pts: [0, 40], len: [[0, 13], [0, 13], [0, 13], [0, 13]] });
  function applyInfo(info, call, rules) {
    const rs = rules.filter(r => r.call === call); if (!rs.length) return;
    let f = [99, -1], g = [99, -1]; const L = [[99, -1], [99, -1], [99, -1], [99, -1]];
    for (const r of rs) {
      let a = 0, b = 37, a2 = 0, b2 = 40; const c = r.c;
      for (const x of [c.fp, c.flp, c.fvp]) if (x) { a2 = Math.max(a2, x[0]); b2 = Math.min(b2, x[1]); }
      g = [Math.min(g[0], a2), Math.max(g[1], b2)];
      if (c.fp) { a = Math.max(a, c.fp[0]); b = Math.min(b, c.fp[1]); }
      if (c.flp) { a = Math.max(a, c.flp[0] - 1); b = Math.min(b, c.flp[1]); }
      if (c.fvp) { a = Math.max(a, c.fvp[0] - 2); b = Math.min(b, c.fvp[1]); }
      f = [Math.min(f[0], a), Math.max(f[1], b)];
      for (let s = 0; s < 4; s++) { let l = c.bal === true ? [2, 5] : [0, 13]; if (c.len && c.len[s]) l = [Math.max(l[0], c.len[s][0]), Math.min(l[1], c.len[s][1])]; L[s] = [Math.min(L[s][0], l[0]), Math.max(L[s][1], l[1])]; }
      if (r.takeout && !r.strongX || r.negX) {}
    }
    const cut = (x, y) => { const a = Math.max(x[0], y[0]), b = Math.min(x[1], y[1]); return a <= b ? [a, b] : x; };
    info.fp = cut(info.fp, f); info.pts = cut(info.pts, g); for (let s = 0; s < 4; s++) info.len[s] = cut(info.len[s], L[s]);
  }

  // Zustand vor dem nächsten Gebot
  function analyse(auc, dealer) {
    const st = { info: [newInfo(), newInfo(), newInfo(), newInfo()], hist: [], gf: [false, false], agreed: [null, null] };
    for (let i = 0; i < auc.length; i++) {
      const seat = (dealer + i) % 4, rules = rulesFor(st, auc.slice(0, i), dealer);
      const rule = rules.find(r => r.call === auc[i]) || { call: auc[i], text: 'Außerhalb des Systems', c: {} };
      if (rule.text !== 'Außerhalb des Systems') applyInfo(st.info[seat], auc[i], rules);
      else if (auc[i] >= 0 && strain(auc[i]) < 4) { const l = st.info[seat].len[strain(auc[i])]; l[0] = Math.max(l[0], Math.min(4, l[1])); }
      if (rule.gf) st.gf[seat % 2] = true;
      st.hist.push({ seat, call: auc[i], rule, rules });
    }
    return st;
  }
  function rulesFor(st, auc, dealer) {
    const me = (dealer + auc.length) % 4, side = me % 2, H0 = st.hist;
    const i0 = auc.findIndex(c => c >= 0);
    if (i0 < 0) return openRules(auc.length);
    const opener = (dealer + i0) % 4, hiI = E.lastBid(auc), high = auc[hiI], highSide = (dealer + hiI) % 2;
    const ours = H0.filter(x => x.seat % 2 === side && x.call !== PASS), theirs = H0.filter(x => x.seat % 2 !== side && x.call !== PASS);
    const pHist = H0.filter(x => x.seat === (me ^ 2)), pLast = pHist[pHist.length - 1], rho = H0[H0.length - 1];
    const oppSuits = [...new Set(theirs.filter(x => x.call >= 0 && strain(x.call) < 4 && !x.rule.art).map(x => strain(x.call)))];
    const mineH = H0.filter(x => x.seat === me && x.call !== PASS);
    const legal = rs => rs.filter(r => E.legalCall(auc, r.call));
    const lastOwn = mineH.filter(x => x.call >= 0 && !x.rule.art).map(x => strain(x.call));
    const ctx = { me, side, info: st.info, high, highSide, oppSuits, lastOwn, gf: st.gf[side], dblOn: auc.slice(hiI + 1).includes(DBL),
      force: !!(pLast && pLast.rule.force && rho && rho.call === PASS), strongX: mineH.some(x => x.rule.takeout) };
    const quiet = rho && rho.call === PASS;
    // Assfrage und ihre Fortsetzung haben Vorrang
    if (pLast && pLast.rule.rkcb != null && quiet) return legal(rkcbAnswer(pLast.rule.rkcb));
    if (pLast && pLast.rule.kc && quiet) return legal(rkcbFollow(pLast.rule, high));
    if (mineH.length && mineH[mineH.length - 1].rule.kc) return [R(PASS, 'Der Assfrager entscheidet')];
    if (pLast && pLast.rule.quant && quiet) return legal([R(bid(6, NT), 'Einladung zum Schlemm angenommen', { flp: [pLast.rule.quant, INF] }), R(PASS, 'Einladung abgelehnt', { flp: [0, pLast.rule.quant - 1] })]);
    if (high >= bid(6, C)) return [R(PASS, 'Endkontrakt erreicht')];

    if (opener % 2 === side && !theirs.length) {     // ungestörte eigene Reizung
      const oc = H0[i0].call, n = ours.length;
      if (n === 1 && me !== opener) {
        if (oc === bid(1, NT)) return legal(ntRules(1, 15, 17)); if (oc === bid(2, NT)) return legal(ntRules(2, 20, 21));
        if (level(oc) === 1) { const passed = H0.some(x => x.seat === me && x.call === PASS); const rr = respRules(strain(oc)); if (passed) rr.forEach(r => { if (r.force) r.passed = 1; }); return legal(rr); }
        if (oc === bid(2, C) || oc === bid(2, D)) return legal(strongResp(oc));
        return legal(preResp(oc));
      }
      if (n === 2 && me === opener) {
        const a = ours[1];
        if (oc === bid(1, NT) || oc === bid(2, NT)) { const r = ntOpenerRebid(a.rule, level(oc), oc === bid(1, NT) ? [15, 17] : [20, 21]); if (r) return legal(r); }
        else if (level(oc) === 1) { if (a.rule.text !== 'Außerhalb des Systems') return legal(rebidRules(strain(oc), a.call)); }
        else if (oc === bid(2, C)) return legal(strongRebid(true));
        else if (oc === bid(2, D) && a.call === bid(2, H)) return legal(strongRebid(false));
        else if (oc === bid(3, NT) && a.call === bid(4, C)) return legal([R(bid(4, D), 'Die lange Farbe ist Karo', { len: { [D]: [7, 13] } }), R(PASS, 'Die lange Farbe ist Treff', { len: { [C]: [7, 13] } })]);
        else if (level(oc) === 2 && strain(oc) >= H && a.call === bid(2, NT)) { const s = strain(oc), rr = [R(bid(3, s), 'Minimum', { fp: [0, 8] }, {})];
          for (const x of [S, H, D, C]) if (x !== s) rr.push(R(x > s ? bid(3, x) : bid(3, x), `Maximum mit Ass oder König in ${SNAME[x]}`, { fp: [9, INF], f: [[h => h.has(x, 12) || h.has(x, 11), `Ass oder König in ${SNAME[x]}`]] }, { art: 1, force: 1 }));
          rr.push(R(bid(3, NT), 'Maximum ohne Nebenwerte', { fp: [9, INF] })); return legal(rr); }
        else if (level(oc) >= 2 && oc !== bid(2, D)) return legal([R(PASS, 'Die Hand ist vollständig beschrieben')]);
      }
      if (n >= 3) {
        const pn = ours[n - 1], first = ours[0], sec = ours[1];
        const ntL = oc === bid(1, NT) ? 1 : oc === bid(2, NT) ? 2 : 0, w = oc === bid(1, NT) ? [15, 17] : [20, 21];
        if (ntL && n === 3 && me !== opener) { const r = ntResponder2(sec.rule, pn, ntL, w); if (r) return legal(r); }
        if (ntL && n === 4 && me === opener) { const r = ntOpener3(sec.rule, ours, w); if (r) return legal(r); }
        if ((oc === bid(2, C) || oc === bid(2, D)) && n === 3 && me !== opener && pn.rule.nt) return legal(ntRules(2, pn.rule.nt[0], pn.rule.nt[1]));
        if ((oc === bid(2, C) || oc === bid(2, D)) && ours[2].rule.nt && n === 4 && me === opener) { const r = ntOpenerRebid(ours[3].rule, 2, ours[2].rule.nt); if (r) return legal(r); }
        if ((oc === bid(2, C) || oc === bid(2, D)) && ours[2].rule.nt && n === 5 && me !== opener) { const r = ntResponder2(ours[3].rule, pn, 2, ours[2].rule.nt); if (r) return legal(r); }
        if ((oc === bid(2, C) || oc === bid(2, D)) && ours[2].rule.nt && n === 6 && me === opener) { const r = ntOpener3(ours[3].rule, ours.slice(2), ours[2].rule.nt); if (r) return legal(r); }
        if (oc === bid(2, C) && n === 3 && me !== opener && strain(pn.call) < 4) {
          const s = strain(pn.call), g = s >= H ? bid(4, s) : bid(5, s), rr = [];
          rr.push(R(PASS, 'Ganz schwach: Teilkontrakt', { fp: [0, 3] }));
          if (s >= H) { rr.push(R(bid(3, s), 'Fit mit Schlemminteresse', { fvp: [10, INF], len: { [s]: [3, 13] } }, { gf: 1 })); rr.push(R(g, 'Fit, Abschluss', { fvp: [4, 9], len: { [s]: [3, 13] } })); }
          for (const x of [S, H]) if (x !== s && bid(level(pn.call), x) > pn.call) rr.push(R(bid(level(pn.call), x), 'Eigene gute 5er-Länge', { fp: [4, INF], len: { [x]: [5, 13] }, f: [[h => h.sp[x] >= 3, 'mindestens K10xxx']] }, { gf: 1 }));
          rr.push(R(level(pn.call) === 2 ? bid(2, NT) : bid(3, NT), 'Etwas Stärke, kein Fit', { fp: [4, INF] }, { gf: 1 })); return legal(rr);
        }
      }
    }
    if (opener % 2 !== side && !ours.length) {
      const bids = theirs.filter(x => x.call >= 0);
      const balancing = bids.length === 1 && H0.length >= 2 && H0[H0.length - 1].call === PASS && H0[H0.length - 2].call === PASS && H0.length - 1 - i0 === 2;
      if (H0[i0].rule.art && level(high) === 2) return [R(PASS, 'Gegen eine starke Eröffnung lieber schweigen')];
      if (H0.slice(i0).some(x => x.seat === me)) return [R(PASS, 'Schon beim ersten Mal gepasst')];
      if (level(high) <= 3 && !(bids.length > 1 && level(high) > 2)) return legal(overcallRules({ high, oppSuits: oppSuits.length ? oppSuits : [strain(high)].filter(s => s < 4), balancing }));
    }
    if (opener % 2 !== side && ours.length === 1 && ours[0].seat === (me ^ 2)) {
      const o = ours[0];
      if (o.rule.takeout && level(high) <= 3 && strain(high) < 4) return legal(advanceDouble({ high, oppSuits, free: !quiet }));
      if (o.rule.nt && quiet) return legal(ntRules(1, 16, 18));
      if (o.call >= 0 && strain(o.call) < 4 && level(o.call) <= 2 && level(high) <= 3 && !/Sperr/.test(o.rule.text)) return legal(advanceOvercall({ high, oppSuits, pLevel: level(o.call) }, strain(o.call)));
      if (/Sperr/.test(o.rule.text)) return legal(preResp(o.call).filter(r => r.call === PASS || strain(r.call) === strain(o.call)));
    }
    if (opener % 2 !== side && ours.length >= 2 && ours[0].rule.nt && ours[0].call === bid(1, NT) && theirs.length === 1) {
      const r = ours.length === 2 && me === ours[0].seat ? ntOpenerRebid(ours[1].rule, 1, [16, 18]) : ours.length === 3 && me !== ours[0].seat ? ntResponder2(ours[1].rule, ours[2], 1, [16, 18]) : ours.length === 4 && me === ours[0].seat ? ntOpener3(ours[1].rule, ours, [16, 18]) : null;
      if (r) return legal(r);
    }
    if (opener === (me ^ 2) && ours.length === 1 && theirs.length === 1 && level(ours[0].call) === 1 && strain(ours[0].call) < 4 && (strain(high) < 4 || theirs[0].call === DBL) && level(high) <= 3)
      return legal(respOverOvercall(strain(ours[0].call), { high, oppSuits, oppDbl: theirs[0].call === DBL }));
    if (pLast && pLast.rule.negX && quiet) for (const s of pLast.rule.negX) ctx.info = ctx.info.map((x, i) => i === (me ^ 2) ? { fp: x.fp, pts: x.pts, len: x.len.map((l, k) => k === s && pLast.rule.negX.length === 1 ? [Math.max(4, l[0]), l[1]] : l) } : x);
    if (pLast && pLast.rule.negX && quiet && !ctx.lastOwn.some(s => s === undefined)) {
      const rr = []; for (const s of pLast.rule.negX) { let b = bid(level(high), s); if (b <= high) b += 5; if (level(b + 5) <= 4) rr.push(R(b + 5, 'Fit für Partners Oberfarbe, stark', { fvp: [16, 19], len: { [s]: [4, 13] } })); rr.push(R(b, 'Fit für Partners Oberfarbe', { fvp: [12, 15], len: { [s]: [4, 13] } })); }
      return legal(rr.concat(genericRules({ ...ctx, highSide: side }, null)));
    }
    return legal(genericRules(ctx, null));
  }
  function ntOpenerRebid(a, L, [lo, hi]) {
    if (a.stayman) return [R(bid(L + 1, H), '4er-Coeur (eventuell auch Pik)', { len: { [H]: [4, 5] } }), R(bid(L + 1, S), '4er-Pik, kein 4er-Coeur', { len: { [S]: [4, 5], [H]: [0, 3] } }), R(bid(L + 1, D), 'Keine 4er-Oberfarbe', { len: { [H]: [0, 3], [S]: [0, 3] } }, { art: 1 })];
    if (a.transfer != null) { const s = a.transfer, r = [];
      if (L === 1) r.push(R(bid(3, s), 'Super-Transfer: Maximum mit 4er-Fit', { flp: [hi, INF], len: { [s]: [4, 5] } }));
      r.push(R(bid(L + 1, s), 'Transfer ausgeführt', {}, { art: 1 })); return r; }
    if (a.call === bid(2, NT) && L === 1) return [R(bid(3, NT), 'Maximum: Einladung angenommen', { flp: [lo + 1, INF] }), R(PASS, 'Minimum: Einladung abgelehnt', { flp: [0, lo] })];
    return [R(PASS, 'Partner hat den Endkontrakt festgelegt')];
  }
  function ntResponder2(a, o, L, [lo, hi]) {
    const g = 25 - lo, inv = L === 1 ? 25 - hi + 1 : g, r = [], sl = 33 - lo;
    if (a.stayman) {
      const f = strain(o.call);
      if (f >= H) {
        r.push(R(bid(4, NT), `Assfrage (RKCB) mit ${SNAME[f]}fit`, { fvp: [sl, INF], len: { [f]: [4, 13] } }, { art: 1, force: 1, rkcb: f }));
        r.push(R(bid(4, f), 'Fit gefunden: Vollspiel', { fvp: [g + 1, INF], len: { [f]: [4, 13] } }));
        if (L === 1) r.push(R(bid(3, f), 'Fit gefunden: Einladung', { fvp: [0, g], len: { [f]: [4, 13] } }));
      }
      r.push(R(bid(6, NT), 'Kleinschlemm', { flp: [sl, INF] })); r.push(R(bid(4, NT), 'Quantitativ: Einladung zum Schlemm', { flp: [33 - hi, sl - 1] }, { quant: hi }));
      r.push(R(bid(3, NT), 'Kein Oberfarbfit: Vollspiel in SA', { flp: [g, INF] }, { other: 1 }));
      if (L === 1) r.push(R(bid(2, NT), 'Kein Oberfarbfit: Einladung', { flp: [0, g - 1] }));
      return r;
    }
    if (a.transfer != null) { const s = a.transfer, big = o.call === bid(3, s) && L === 1;
      r.push(R(bid(4, NT), `Assfrage (RKCB), Trumpf ${SNAME[s]}`, { fvp: [sl, INF], len: { [s]: [6, 13] } }, { art: 1, force: 1, rkcb: s }));
      r.push(R(bid(4, s), big ? 'Vollspiel nach dem Super-Transfer' : 'Vollspiel mit 6er-Länge', { fvp: [big ? 7 : g, INF], len: { [s]: [big ? 5 : 6, 13] } }));
      if (big) { r.push(R(PASS, 'Zu schwach fürs Vollspiel', {})); return r; }
      r.push(R(bid(6, NT), 'Kleinschlemm', { flp: [sl, INF] }));
      r.push(R(bid(3, NT), 'Vollspiel zur Wahl: Partner bessert mit 3er-Fit aus', { flp: [g, INF], len: { [s]: [5, 5] } }));
      if (L === 1) { r.push(R(bid(3, s), 'Einladung mit 6er-Länge', { fvp: [inv, g - 1], len: { [s]: [6, 13] } })); r.push(R(bid(2, NT), 'Einladung mit 5er-Länge', { flp: [inv, g - 1], len: { [s]: [5, 5] } })); }
      r.push(R(PASS, 'Teilkontrakt in der langen Farbe', { flp: [0, g - 1] })); return r;
    }
    return [R(PASS, 'Endkontrakt erreicht')];
  }
  function ntOpener3(a, ours, [lo, hi]) {
    const l = ours[3], b = l.call, r = [];
    if (l.rule.quant) return null;
    if (a.transfer != null) { const s = a.transfer;
      if (b === bid(3, NT)) return [R(bid(4, s), '3er-Fit: lieber im Farbkontrakt', { len: { [s]: [3, 5] } }), R(PASS, 'Nur Double in Partners Farbe', { len: { [s]: [0, 2] } })];
      if (b === bid(2, NT)) return [R(bid(4, s), 'Maximum mit Fit', { flp: [lo + 1, INF], len: { [s]: [3, 5] } }), R(bid(3, NT), 'Maximum ohne Fit', { flp: [lo + 1, INF] }), R(bid(3, s), 'Minimum mit Fit', { len: { [s]: [3, 5] } }), R(PASS, 'Minimum ohne Fit')];
      if (b === bid(3, s)) return [R(bid(4, s), 'Einladung angenommen', { flp: [lo + 1, INF] }), R(PASS, 'Minimum', { flp: [0, lo] })];
    }
    if (a.stayman) { const f = ours[2].call, s = strain(f);
      if (s === H && (b === bid(3, NT) || b === bid(2, NT))) {
        if (b === bid(3, NT)) return [R(bid(4, S), 'Partner muss 4er-Pik haben: Fit gefunden', { len: { [S]: [4, 5] } }), R(PASS, 'Kein 4er-Pik')];
        return [R(bid(4, S), 'Pikfit und Maximum', { flp: [lo + 1, INF], len: { [S]: [4, 5] } }), R(bid(3, S), 'Pikfit, Minimum', { len: { [S]: [4, 5] } }), R(bid(3, NT), 'Maximum', { flp: [lo + 1, INF] }), R(PASS, 'Minimum')];
      }
      if (b === bid(2, NT)) return [R(bid(3, NT), 'Maximum', { flp: [lo + 1, INF] }), R(PASS, 'Minimum')];
      if (s >= H && b === bid(3, s)) return [R(bid(4, s), 'Einladung angenommen', { fvp: [lo + 2, INF] }), R(PASS, 'Minimum')];
    }
    return [R(PASS, 'Endkontrakt erreicht')];
  }

  function chooseRule(rules, cards) {
    const h = evalHand(cards), r = rules.find(x => ok(h, x));
    return r || rules.find(x => x.call === PASS) || rules[rules.length - 1] || R(PASS, 'Passe');
  }
  function bidFor(auc, dealer, cards) { const st = analyse(auc, dealer); return chooseRule(rulesFor(st, auc, dealer), cards); }
  // Vollständige Reizung durch den Computer (fortschreitend, ohne Neuberechnung)
  function autoAuction(hands, dealer, start) {
    const auc = (start || []).slice(); const st = analyse(auc, dealer);
    while (!E.auctionOver(auc) && auc.length < 60) {
      const seat = (dealer + auc.length) % 4, rules = rulesFor(st, auc, dealer), rule = chooseRule(rules, hands[seat]);
      applyInfo(st.info[seat], rule.call, rules); if (rule.gf) st.gf[seat % 2] = true;
      st.hist.push({ seat, call: rule.call, rule, rules }); auc.push(rule.call);
    }
    return { auc, hist: st.hist, info: st.info };
  }
  return { evalHand, fails, ok, describe, analyse, rulesFor, chooseRule, bidFor, autoAuction, HCP };
}
if (typeof module !== 'undefined') module.exports = BridgeBidding;
