/* Bridge Double-Dummy-Solver (eigene Implementierung, Partition Search)
   H\u00e4nde: 0=N,1=O,2=S,3=W; Farben: 0=\u2660,1=\u2665,2=\u2666,3=\u2663, 4=SA; Rang-Bit 0=2 ... 12=A */
(function (G) {
  'use strict';
  var H = new Int32Array(16), LEN = new Int32Array(16);
  var trump = 4;
  var remaining = 13;
  var tt = new Map();
  var ttCount = 0;
  var nodes = 0;
  var tSuit = new Int32Array(4), tRank = new Int32Array(4), tPlayer = new Int32Array(4);
  var moveBuf = [], scoreBuf = [];
  for (var i = 0; i < 64; i++) { moveBuf.push(new Int32Array(16)); scoreBuf.push(new Float64Array(16)); }
  // Relevanz (Partition Search): zuletzt zur\u00fcckgegebene relevante R\u00e4nge je Farbe
  var R0 = 0, R1 = 0, R2 = 0, R3 = 0;
  var QR = new Int32Array(4);
  var cutMove = -1;
  var HIST = new Float64Array(256), HW = (typeof G.DDS_HW === 'number') ? G.DDS_HW : 0;

  function popcnt(x) { x = x - ((x >> 1) & 0x55555555); x = (x & 0x33333333) + ((x >> 2) & 0x33333333); return (((x + (x >> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; }
  function hib(x) { return 31 - Math.clz32(x); }
  function allOf(s) { return H[s] | H[4 + s] | H[8 + s] | H[12 + s]; }

  // Schnelle Stiche des Ausspielers L; markiert verwendete Topkarten in QR (oder-verkn\u00fcpft)
  function quickTricks(L, mark) {
    var o1 = (L + 1) & 3, o2 = (L + 3) & 3, qt = 0;
    var t1 = trump < 4 ? H[o1 * 4 + trump] : 0, t2 = trump < 4 ? H[o2 * 4 + trump] : 0;
    for (var s = 0; s < 4; s++) {
      var mine = H[L * 4 + s]; if (!mine) continue;
      var a = allOf(s), cnt = 0, used = 0;
      while (a) { var b = hib(a); if (mine & (1 << b)) { cnt++; a ^= (1 << b); used |= (1 << b); } else break; }
      if (!cnt) continue;
      if (trump < 4 && s !== trump) {
        if (t1) cnt = Math.min(cnt, popcnt(H[o1 * 4 + s]));
        if (t2) cnt = Math.min(cnt, popcnt(H[o2 * 4 + s]));
        if (t1 || t2) QR[trump] |= (t1 | t2) ? allOf(trump) : 0; // Trumpflage relevant (konservativ)
      }
      if (cnt && mark) QR[s] |= used;
      qt += cnt;
    }
    return qt;
  }

  // SA: sichere Stiche einer Hand X, wenn sie am Ausspiel ist (Topkarten; l\u00e4uft die Farbe, z\u00e4hlt die ganze L\u00e4nge)
  function qtNT(X) {
    var qt = 0;
    for (var s = 0; s < 4; s++) {
      var mine = H[X * 4 + s]; if (!mine) continue;
      var a = allOf(s), cnt = 0, used = 0;
      while (a) { var b = hib(a); if (mine & (1 << b)) { cnt++; a ^= (1 << b); used |= (1 << b); } else break; }
      if (!cnt) continue;
      var mx = 0, l;
      for (var q = 1; q < 4; q++) { l = LEN[((X + q) & 3) * 4 + s]; if (l > mx) mx = l; }
      QR[s] |= used;
      qt += (mx <= cnt) ? LEN[X * 4 + s] : cnt;
    }
    return qt;
  }
  function winnerIdx() {
    var w = 0;
    for (var i = 1; i < 4; i++) {
      if (tSuit[i] === tSuit[w]) { if (tRank[i] > tRank[w]) w = i; }
      else if (tSuit[i] === trump) w = i;
    }
    return w;
  }
  function curWinner(k) {
    var w = 0;
    for (var i = 1; i < k; i++) {
      if (tSuit[i] === tSuit[w]) { if (tRank[i] > tRank[w]) w = i; }
      else if (tSuit[i] === trump) w = i;
    }
    return w;
  }

  var nMv = 0, curBuf = null, curSc = null;
  var curP = 0;
  function push(s, b, sc) { var h = HIST[curP * 64 + s * 16 + b]; curBuf[nMv] = s * 16 + b; curSc[nMv] = h > 0 ? sc + HW * Math.log2(1 + h) : sc; nMv++; }
  function reps(p, k, s, m) {
    var other = 0;
    for (var q = 0; q < 4; q++) if (q !== p) other |= H[q * 4 + s];
    for (var j = 0; j < k; j++) if (tSuit[j] === s) other |= (1 << tRank[j]);
    var out = 0, mm = m, prev = -1;
    while (mm) {
      var b = hib(mm); mm ^= (1 << b);
      if (prev < 0 || (other & ((1 << prev) - (2 << b)))) out |= (1 << b);
      prev = b;
    }
    return out;
  }
  function genMoves(p, k, buf, sc, best) {
    nMv = 0; curBuf = buf; curSc = sc; curP = p;
    var s, m, r, b, x;
    if (k === 0) {
      var pd = (p + 2) & 3, o1 = (p + 1) & 3, o2 = (p + 3) & 3;
      for (s = 0; s < 4; s++) {
        m = H[p * 4 + s]; if (!m) continue;
        r = reps(p, 0, s, m);
        var all = allOf(s);
        var top = hib(all);
        var pdm = H[pd * 4 + s], om1 = H[o1 * 4 + s], om2 = H[o2 * 4 + s];
        var base = popcnt(m) * 2;
        if (trump < 4) {
          if (s === trump) base += (H[o1 * 4 + trump] | H[o2 * 4 + trump]) ? 8 : -20;
          else {
            if (!pdm && H[pd * 4 + trump]) base += 20;
            if ((!om1 && H[o1 * 4 + trump]) || (!om2 && H[o2 * 4 + trump])) base -= 25;
          }
        }
        var pdTop = pdm && hib(pdm) === top;
        while (r) {
          b = hib(r); r ^= (1 << b);
          x = base;
          if (b === top) x += 45;
          else if (pdTop) x += 30 - b;
          else if (pdm && hib(pdm) > hib(om2 | 0) && hib(pdm) < top && (om1 & (1 << top))) x += 22 - b;
          else x -= b;
          if (s * 16 + b === best) x += 1000;
          push(s, b, x);
        }
      }
    } else {
      var led = tSuit[0];
      m = H[p * 4 + led];
      var w = curWinner(k);
      var pdWin = ((tPlayer[w] & 1) === (p & 1));
      var wS = tSuit[w], wR = tRank[w];
      if (m) {
        r = reps(p, k, led, m);
        while (r) {
          b = hib(r); r ^= (1 << b);
          var beats = (wS === led && b > wR);
          if (pdWin) x = (k === 2 && beats) ? 5 - b : -b;
          else if (beats) x = (k === 1 ? 20 : 50) - b;
          else x = 30 - b;
          push(led, b, x);
        }
      } else {
        for (s = 0; s < 4; s++) {
          m = H[p * 4 + s]; if (!m) continue;
          r = reps(p, k, s, m);
          var len = popcnt(m);
          while (r) {
            b = hib(r); r ^= (1 << b);
            if (s === trump) {
              if (pdWin) x = -10 - b; else if (wS === trump && b < wR) x = -20 - b; else x = 60 - b;
            } else x = 10 + len - b;
            push(s, b, x);
          }
        }
      }
    }
    var n = nMv;
    for (var i = 1; i < n; i++) {
      var mv = buf[i], scv = sc[i], j = i - 1;
      while (j >= 0 && sc[j] < scv) { buf[j + 1] = buf[j]; sc[j + 1] = sc[j]; j--; }
      buf[j + 1] = mv; sc[j + 1] = scv;
    }
    return n;
  }

  // ---- Transpositionstabelle mit Partition-Eintr\u00e4gen ----
  var KA = 0, KB = 0, CAP = G.DDS_CAP || 256;
  var TBITS = 20, TSIZE = 1 << TBITS, TMASK = TSIZE - 1, TAB = new Array(TSIZE);
  function ttClear() { TAB = new Array(TSIZE); ttCount = 0; }
  function primaryKey(L) {
    KA = (LEN[0] | (LEN[1] << 4) | (LEN[2] << 8) | (LEN[3] << 12) | (LEN[4] << 16) | (LEN[5] << 20) | (LEN[6] << 24) | (L << 28)) | 0;
    KB = (LEN[7] | (LEN[8] << 4) | (LEN[9] << 8) | (LEN[10] << 12) | (LEN[11] << 16) | (LEN[12] << 20) | (LEN[13] << 24) | (LEN[14] << 28)) | 0;
    var h = Math.imul(KA, 0x9E3779B1) ^ Math.imul(KB, 0x85EBCA6B);
    h ^= h >>> 15;
    return h & TMASK;
  }
  function ownersTop(s, k) {
    var a = allOf(s), code = 0;
    for (var i = 0; i < k; i++) {
      var bb = hib(a), bit = 1 << bb; a ^= bit;
      code = code * 4 + ((H[s] & bit) ? 0 : (H[4 + s] & bit) ? 1 : (H[8 + s] & bit) ? 2 : 3);
    }
    return code;
  }
  var FO = [0, 0, 0, 0], FN = [0, 0, 0, 0];
  function fullOwners() {
    for (var s = 0; s < 4; s++) {
      var a = allOf(s), code = 0, n = 0, h0 = H[s], h1 = H[4 + s], h2 = H[8 + s];
      while (a) { var bb = hib(a), bit = 1 << bb; a ^= bit; code = code * 4 + ((h0 & bit) ? 0 : (h1 & bit) ? 1 : (h2 & bit) ? 2 : 3); n++; }
      FO[s] = code; FN[s] = n;
    }
  }
  function topMask(s, k) {
    var a = allOf(s), m = 0;
    for (var i = 0; i < k; i++) { var bb = hib(a); a ^= (1 << bb); m |= (1 << bb); }
    return m;
  }
  var EXACT = !!G.DDS_EXACT;
  function kFromRel(s, rel) {
    if (EXACT) return popcnt(allOf(s));
    rel &= allOf(s);
    if (!rel) return 0;
    var low = rel & -rel;
    return popcnt(allOf(s) & ~(low - 1));
  }
  function setR(k0, k1, k2, k3) { R0 = topMask(0, k0); R1 = topMask(1, k1); R2 = topMask(2, k2); R3 = topMask(3, k3); }

  function trickStart(L, target) {
    if (target <= 0) { R0 = R1 = R2 = R3 = 0; return true; }
    if (target > remaining) { R0 = R1 = R2 = R3 = 0; return false; }
    nodes++;
    var pk = primaryKey(L);
    var list, ka = KA, kb = KB;
    var i, en, hint = -1, n;
    fullOwners();
    var t0 = FN[0] ? FO[0] >>> ((FN[0] - 1) * 2) : 4, t1 = FN[1] ? (FO[1] >>> ((FN[1] - 1) * 2)) * 5 : 20, t2 = FN[2] ? (FO[2] >>> ((FN[2] - 1) * 2)) * 25 : 100, t3 = FN[3] ? (FO[3] >>> ((FN[3] - 1) * 2)) * 125 : 500;
    for (var wm = 0; wm < 16; wm++) {
      if (((wm & 1) && t0 === 4) || ((wm & 2) && t1 === 20) || ((wm & 4) && t2 === 100) || ((wm & 8) && t3 === 500)) continue;
      var pat = ((wm & 1) ? 4 : t0) + ((wm & 2) ? 20 : t1) + ((wm & 4) ? 100 : t2) + ((wm & 8) ? 500 : t3);
      list = TAB[(pk ^ Math.imul(pat + 1, 0x27D4EB2F)) & TMASK];
      if (list === undefined) continue;
      for (i = list.length - 1; i >= 0; i--) {
        en = list[i];
        if (en.ka !== ka || en.kb !== kb || en.pat !== pat) continue;
        if (en.lb < target && en.ub >= target) { if (hint < 0 && en.bm >= 0 && (H[L * 4 + (en.bm >> 4)] & (1 << (en.bm & 15)))) hint = en.bm; continue; }
        if (FO[0] >>> ((FN[0] - en.k0) * 2) !== en.o0 || FO[1] >>> ((FN[1] - en.k1) * 2) !== en.o1 || FO[2] >>> ((FN[2] - en.k2) * 2) !== en.o2 || FO[3] >>> ((FN[3] - en.k3) * 2) !== en.o3) continue;
        setR(en.k0, en.k1, en.k2, en.k3);
        return en.lb >= target;
      }
    }
    // Schnelle Stiche
    QR[0] = QR[1] = QR[2] = QR[3] = 0;
    var qt, q0, q1, q2, q3, pd = (L + 2) & 3, opp = 0, oppMask = 0, oq0 = 0, oq1 = 0, oq2 = 0, oq3 = 0;
    if (trump === 4) {
      qt = qtNT(L);
      var cross = false, oppMin = 99;
      for (var xs = 0; xs < 4; xs++) {
        if (!H[L * 4 + xs]) continue;
        var tb0 = 1 << hib(allOf(xs));
        if (H[pd * 4 + xs] & tb0) { cross = true; oppMin = 0; }
        else if (!(H[L * 4 + xs] & tb0)) {
          if (oppMin > 0) {
            var X = (H[((L + 1) & 3) * 4 + xs] & tb0) ? (L + 1) & 3 : (L + 3) & 3;
            var sv0 = QR[0], sv1 = QR[1], sv2 = QR[2], sv3 = QR[3];
            QR[0] = QR[1] = QR[2] = QR[3] = 0;
            var oqt = qtNT(X);
            if (oqt < oppMin) oppMin = oqt;
            oq0 |= QR[0]; oq1 |= QR[1]; oq2 |= QR[2]; oq3 |= QR[3];
            if (xs === 0) oq0 |= tb0; else if (xs === 1) oq1 |= tb0; else if (xs === 2) oq2 |= tb0; else oq3 |= tb0;
            QR[0] = sv0; QR[1] = sv1; QR[2] = sv2; QR[3] = sv3;
          }
        } else oppMin = 0;
      }
      if (cross) qt += qtNT(pd);
      if (qt > remaining) qt = remaining;
      q0 = QR[0]; q1 = QR[1]; q2 = QR[2]; q3 = QR[3];
      if (oppMin < 99 && oppMin > 0) opp = oppMin > remaining ? remaining : oppMin;
    } else {
    qt = quickTricks(L, true);
    q0 = QR[0]; q1 = QR[1]; q2 = QR[2]; q3 = QR[3];
    for (var cs = 0; cs < 4; cs++) {
      var pm = H[pd * 4 + cs];
      if (!H[L * 4 + cs] || !pm) continue;
      var al = allOf(cs);
      if (hib(pm) !== hib(al)) continue;
      if (trump < 4 && cs !== trump) {
        var a1 = (L + 1) & 3, a2 = (L + 3) & 3;
        if ((H[a1 * 4 + trump] && !H[a1 * 4 + cs]) || (H[a2 * 4 + trump] && !H[a2 * 4 + cs])) continue;
      }
      QR[0] = QR[1] = QR[2] = QR[3] = 0;
      var qq = quickTricks(pd, true);
      if (qq > qt) {
        qt = qq; q0 = QR[0]; q1 = QR[1]; q2 = QR[2]; q3 = QR[3];
        // \u00dcbergangsfarbe: L\u00e4nge des Ausspielers z\u00e4hlt \u00fcber Prim\u00e4rschl\u00fcssel, Topkarte schon markiert
      }
      break;
    }
    }
    if (trump < 4) {
      var at = allOf(trump);
      if (at) {
        var tb = hib(at), holder = (H[trump] & (1 << tb)) ? 0 : (H[4 + trump] & (1 << tb)) ? 1 : (H[8 + trump] & (1 << tb)) ? 2 : 3;
        if ((holder & 1) !== (L & 1)) {
          var hm = H[holder * 4 + trump], a2t = at;
          while (a2t && (hm & (1 << hib(a2t)))) { opp++; oppMask |= (1 << hib(a2t)); a2t ^= (1 << hib(a2t)); }
        }
      }
    }
    var nsLead = (L & 1) === 0;
    // L\u00e4ngen-Obergrenzen: eine Partei gewinnt in Farbe s h\u00f6chstens max(L\u00e4ngen) Stiche, jeder Trumpf h\u00f6chstens einen
    var maxNS = 0, maxEW = 0;
    for (var us = 0; us < 4; us++) {
      var ln = LEN[us], ls = LEN[8 + us], le = LEN[4 + us], lw = LEN[12 + us];
      if (us === trump) { maxNS += ln + ls; maxEW += le + lw; }
      else { maxNS += ln > ls ? ln : ls; maxEW += le > lw ? le : lw; }
    }
    if (maxNS < target) { R0 = R1 = R2 = R3 = 0; store(pk, ka, kb, 0, maxNS, -1); return false; }
    if (remaining - maxEW >= target) { R0 = R1 = R2 = R3 = 0; store(pk, ka, kb, remaining - maxEW, remaining, -1); return true; }
    if (nsLead ? qt >= target : remaining - qt < target) {
      R0 = q0; R1 = q1; R2 = q2; R3 = q3;
      store(pk, ka, kb, nsLead ? qt : 0, nsLead ? remaining : remaining - qt, -1);
      return nsLead;
    }
    if (nsLead ? remaining - opp < target : opp >= target) {
      R0 = R1 = R2 = R3 = 0;
      if (trump === 4) { R0 = oq0; R1 = oq1; R2 = oq2; R3 = oq3; }
      else if (trump === 0) R0 = oppMask; else if (trump === 1) R1 = oppMask; else if (trump === 2) R2 = oppMask; else R3 = oppMask;
      store(pk, ka, kb, nsLead ? 0 : opp, nsLead ? remaining - opp : remaining, -1);
      return !nsLead;
    }
    cutMove = -1;
    var res = playPos(0, L, target, hint);
    store(pk, ka, kb, res ? target : 0, res ? remaining : target - 1, cutMove);
    return res;
  }
  function store(pk, ka, kb, lb, ub, best) {
    // R* in k-Werte umrechnen; R auf volle Top-Gruppe erweitern
    var k0 = kFromRel(0, R0), k1 = kFromRel(1, R1), k2 = kFromRel(2, R2), k3 = kFromRel(3, R3);
    setR(k0, k1, k2, k3);
    var o0 = ownersTop(0, k0), o1 = ownersTop(1, k1), o2 = ownersTop(2, k2), o3 = ownersTop(3, k3);
    var pat = (k0 ? o0 >>> ((k0 - 1) * 2) : 4) + (k1 ? o1 >>> ((k1 - 1) * 2) : 4) * 5 + (k2 ? o2 >>> ((k2 - 1) * 2) : 4) * 25 + (k3 ? o3 >>> ((k3 - 1) * 2) : 4) * 125;
    pk = (pk ^ Math.imul(pat + 1, 0x27D4EB2F)) & TMASK;
    var list = TAB[pk];
    if (list === undefined) { list = []; TAB[pk] = list; }
    for (var i = 0; i < list.length; i++) {
      var en = list[i];
      if (en.ka === ka && en.kb === kb && en.pat === pat && en.k0 === k0 && en.k1 === k1 && en.k2 === k2 && en.k3 === k3 && en.o0 === o0 && en.o1 === o1 && en.o2 === o2 && en.o3 === o3) {
        if (lb > en.lb) en.lb = lb;
        if (ub < en.ub) en.ub = ub;
        if (best >= 0) en.bm = best;
        return;
      }
    }
    if (list.length >= CAP) list.shift();
    list.push({ ka: ka, kb: kb, pat: pat, k0: k0, k1: k1, k2: k2, k3: k3, o0: o0, o1: o1, o2: o2, o3: o3, lb: lb, ub: ub, bm: best });
    ttCount++;
  }

  function playPos(k, p, target, best) {
    var idx = (13 - remaining) * 4 + k;
    var buf = moveBuf[idx];
    var n = genMoves(p, k, buf, scoreBuf[idx], best);
    var ns = (p & 1) === 0;
    var a0 = 0, a1 = 0, a2 = 0, a3 = 0;
    for (var i = 0; i < n; i++) {
      var mv = buf[i], s = mv >> 4, r = mv & 15, bit = 1 << r;
      H[p * 4 + s] ^= bit; LEN[p * 4 + s]--;
      tSuit[k] = s; tRank[k] = r; tPlayer[k] = p;
      var res;
      if (k < 3) res = playPos(k + 1, (p + 1) & 3, target, -1);
      else {
        var wi = winnerIdx(), w = tPlayer[wi];
        var s0 = tSuit[0], s1 = tSuit[1], s2 = tSuit[2], s3 = tSuit[3], r0 = tRank[0], r1 = tRank[1], r2 = tRank[2], r3 = tRank[3], p0 = tPlayer[0], p1 = tPlayer[1], p2 = tPlayer[2];
        remaining--;
        res = trickStart(w, target - ((w & 1) === 0 ? 1 : 0));
        remaining++;
        tSuit[0] = s0; tSuit[1] = s1; tSuit[2] = s2; tSuit[3] = s3; tRank[0] = r0; tRank[1] = r1; tRank[2] = r2; tRank[3] = r3; tPlayer[0] = p0; tPlayer[1] = p1; tPlayer[2] = p2; tPlayer[3] = p;
        // Relevanz des Stichs: Gewinnerkarte, wenn sie andere Karten derselben Farbe schlug
        var ws = tSuit[wi], wr = tRank[wi], same = 0;
        for (var j = 0; j < 4; j++) if (j !== wi && tSuit[j] === ws) same = 1;
        if (same) {
          // alle Karten derselben Farbe im Stich, die >= Gewinner-Rang? nur Gewinner n\u00f6tig
          var wb = 1 << wr;
          // Gleichwertige tiefere Karten des Gewinners (wurden beim Zuggenerieren zusammengefasst) z\u00e4hlen mit
          var oth = 0, wown = H[w * 4 + ws];
          for (var q2 = 0; q2 < 4; q2++) if (q2 !== w) oth |= H[q2 * 4 + ws];
          for (j = 0; j < 4; j++) if (j !== wi && tSuit[j] === ws) oth |= (1 << tRank[j]);
          for (var lb2 = wr - 1; lb2 >= 0; lb2--) { var lbit = 1 << lb2; if (oth & lbit) break; if (wown & lbit) wb |= lbit; }
          if (ws === 0) R0 |= wb; else if (ws === 1) R1 |= wb; else if (ws === 2) R2 |= wb; else R3 |= wb;
        }
      }
      H[p * 4 + s] ^= bit; LEN[p * 4 + s]++;
      if ((ns && res) || (!ns && !res)) { if (k === 0) cutMove = mv; HIST[p * 64 + mv] += remaining; return res; }
      a0 |= R0; a1 |= R1; a2 |= R2; a3 |= R3;
    }
    R0 = a0; R1 = a1; R2 = a2; R3 = a3;
    return !ns;
  }

  // ---- \u00d6ffentliche API ----
  function setup(hands, tr) {
    var changed = (tr !== trump);
    trump = tr;
    var tot = 0;
    for (var p = 0; p < 4; p++) for (var s = 0; s < 4; s++) { H[p * 4 + s] = hands[p][s]; LEN[p * 4 + s] = popcnt(hands[p][s]); tot += LEN[p * 4 + s]; }
    if (changed || ttCount > 1500000) { ttClear(); HIST.fill(0); }
    return tot;
  }
  function solveNS(hands, tr, leader, trick, guess) {
    trick = trick || [];
    var tot = setup(hands, tr);
    var k = trick.length, j;
    remaining = Math.ceil((tot + k) / 4);
    var p = (leader + k) & 3;
    var lo = 0, hi = remaining, first = true;
    if (typeof guess !== 'number' || guess < 0) guess = -1; else guess = Math.min(guess, remaining);
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      if (first && guess >= 0) mid = Math.max(lo + 1, Math.min(hi, guess));
      else if (!first && guess >= 0 && lo === guess) mid = guess + 1;
      else if (!first && guess >= 0 && hi === guess - 1 && guess - 1 > lo) mid = guess - 1;
      first = false;
      for (j = 0; j < k; j++) { tSuit[j] = trick[j].s; tRank[j] = trick[j].r; tPlayer[j] = trick[j].p; }
      var ok = (k === 0) ? trickStart(leader, mid) : playPos(k, p, mid, -1);
      if (ok) lo = mid; else hi = mid - 1;
    }
    return lo;
  }
  // Kann NS ab hier mindestens target Stiche (inkl. laufendem Stich) erreichen? (ein Nullfenster-Test)
  function nsAtLeast(hands, tr, leader, trick, target) {
    trick = trick || [];
    if (target <= 0) return true;
    var tot = setup(hands, tr), k = trick.length, j;
    remaining = Math.ceil((tot + k) / 4);
    if (target > remaining) return false;
    for (j = 0; j < k; j++) { tSuit[j] = trick[j].s; tRank[j] = trick[j].r; tPlayer[j] = trick[j].p; }
    return k === 0 ? trickStart(leader, target) : playPos(k, p0(leader, k), target, -1);
  }
  function p0(leader, k) { return (leader + k) & 3; }
  // Beste Karten (ohne genaue Werte f\u00fcr schlechtere): {v, best:[{s,r}]}
  function bestMoves(hands, tr, leader, trick) {
    trick = trick || [];
    var k = trick.length, p = (leader + k) & 3, nsSide = (p & 1) === 0;
    var V = solveNS(hands, tr, leader, trick);
    var led = k ? trick[0].s : -1, hasLed = led >= 0 && hands[p][led], best = [];
    for (var s = 0; s < 4; s++) {
      if (hasLed && s !== led) continue;
      var m = hands[p][s], prevR = -1, prevOk = false;
      for (var r = 12; r >= 0; r--) {
        if (!(m & (1 << r))) continue;
        if (prevR >= 0 && !((((1 << prevR) - 1) & ~((1 << (r + 1)) - 1)) & allCardsMask(hands, trick, s))) { if (prevOk) best.push({ s: s, r: r }); prevR = r; continue; }
        var h2 = copyHands(hands); h2[p][s] ^= (1 << r);
        var t2 = trick.concat([{ p: p, s: s, r: r }]), target = nsSide ? V : V + 1, ok;
        if (t2.length === 4) {
          var w = 0;
          for (var i = 1; i < 4; i++) { if (t2[i].s === t2[w].s) { if (t2[i].r > t2[w].r) w = i; } else if (t2[i].s === tr) w = i; }
          var wp = t2[w].p, add = (wp & 1) === 0 ? 1 : 0;
          var rest = 0; for (var q = 0; q < 4; q++) for (var ss = 0; ss < 4; ss++) rest += popcnt(h2[q][ss]);
          ok = rest ? nsAtLeast(h2, tr, wp, [], target - add) : add >= target;
        } else ok = nsAtLeast(h2, tr, leader, t2, target);
        if (!nsSide) ok = !ok;
        prevR = r; prevOk = ok;
        if (ok) best.push({ s: s, r: r });
      }
    }
    return { v: V, best: best };
  }
  function allCardsMask(hands, trick, s) { var m = 0; for (var q = 0; q < 4; q++) m |= hands[q][s]; for (var t = 0; t < trick.length; t++) if (trick[t].s === s) m |= 1 << trick[t].r; return m; }
  function copyHands(h) { return [h[0].slice(), h[1].slice(), h[2].slice(), h[3].slice()]; }
  function analyseMoves(hands, tr, leader, trick) {
    trick = trick || [];
    var k = trick.length, p = (leader + k) & 3, res = [];
    var led = k ? trick[0].s : -1;
    var hasLed = led >= 0 && hands[p][led];
    var guess = -1;
    var gone = [0, 0, 0, 0];
    for (var q0 = 0; q0 < 4; q0++) for (var s0 = 0; s0 < 4; s0++) gone[s0] |= hands[q0][s0];
    for (var t0 = 0; t0 < k; t0++) gone[trick[t0].s] |= 1 << trick[t0].r;
    for (s0 = 0; s0 < 4; s0++) gone[s0] = (~gone[s0]) & 0x1FFF; // gespielte Karten (nicht im Stich)
    for (var s = 0; s < 4; s++) {
      if (hasLed && s !== led) continue;
      var m = hands[p][s], prevR = -1, prevV = 0;
      for (var r = 12; r >= 0; r--) {
        if (!(m & (1 << r))) continue;
        if (prevR >= 0) {
          // gleichwertig, wenn alle Karten zwischen prevR und r schon gespielt sind
          var between = ((1 << prevR) - 1) & ~((1 << (r + 1)) - 1);
          if ((between & ~gone[s]) === 0) { res.push({ s: s, r: r, ns: prevV }); prevR = r; continue; }
        }
        var h2 = copyHands(hands); h2[p][s] ^= (1 << r);
        var t2 = trick.concat([{ p: p, s: s, r: r }]);
        var v;
        if (t2.length === 4) {
          var w = 0;
          for (var i = 1; i < 4; i++) { if (t2[i].s === t2[w].s) { if (t2[i].r > t2[w].r) w = i; } else if (t2[i].s === tr) w = i; }
          var wp = t2[w].p, add = (wp & 1) === 0 ? 1 : 0;
          var rest = 0; for (var q = 0; q < 4; q++) for (var ss = 0; ss < 4; ss++) rest += popcnt(h2[q][ss]);
          v = add + (rest ? solveNS(h2, tr, wp, [], guess >= 0 ? guess - add : -1) : 0);
        } else v = solveNS(h2, tr, leader, t2, guess);
        guess = v; prevR = r; prevV = v;
        res.push({ s: s, r: r, ns: v });
      }
    }
    return res;
  }
  function ddTable(hands, progress, strains) {
    var tab = [[], [], [], [], []];
    var order = strains || [4, 0, 1, 2, 3];
    for (var oi = 0; oi < order.length; oi++) {
      var st = order[oi];
      var prevNS = -1;
      for (var d = 0; d < 4; d++) {
        var L = (d + 1) & 3;
        var ns = solveNS(hands, st, L, [], prevNS);
        prevNS = ns;
        tab[st][d] = (d & 1) === 0 ? ns : 13 - ns;
        if (progress) progress(st, d, tab[st][d]);
      }
    }
    return tab;
  }
  var api = { solveNS: solveNS, analyseMoves: analyseMoves, bestMoves: bestMoves, ddTable: ddTable, nodes: function () { return nodes; }, clear: function () { ttClear(); } };
  G.DDS = api;
  if (typeof WorkerGlobalScope !== 'undefined' && G instanceof WorkerGlobalScope) {
    G.onmessage = function (ev) {
      var d = ev.data, out;
      try {
        if (d.cmd === 'table') out = ddTable(d.hands, function (st, dec, v) { G.postMessage({ id: d.id, partial: true, st: st, d: dec, v: v }); }, d.strains);
        else if (d.cmd === 'moves') out = analyseMoves(d.hands, d.trump, d.leader, d.trick);
        else if (d.cmd === 'best') out = bestMoves(d.hands, d.trump, d.leader, d.trick);
        else if (d.cmd === 'solve') out = solveNS(d.hands, d.trump, d.leader, d.trick);
        G.postMessage({ id: d.id, result: out });
      } catch (e) { G.postMessage({ id: d.id, error: String(e && e.message || e) }); }
    };
  }
})(typeof self !== 'undefined' ? self : globalThis);
