(() => {
'use strict';
const E = BridgeEngine(), B = BridgeBidding(E), P = BridgePlay(E, B), CH = BridgeChapters(E);
const { suitOf, rankOf, SYM, SEAT, RG } = E, $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LET = { T: '10', J: 'B', Q: 'D' };
const miniHand = h => { const c = E.parseHand(h); return '<span class="minihand">' + [3, 2, 1, 0].map(s => `<span><b class="s${s}">${SYM[s]}</b> ${c.filter(x => suitOf(x) === s).map(x => RG[rankOf(x)]).join(' ') || '–'}</span>`).join('') + '</span>'; };
const fmt = t => t.replace(/\[\[(.+?)\]\]/g, (_, h) => '<br>' + miniHand(h)).replace(/[♣♦♥♠]/g, c => `<span class="sy s${'♣♦♥♠'.indexOf(c)}">${c}</span>`);
const sg = n => (n > 0 ? '+' : '') + n;
const callH = c => c >= 0 ? fmt(E.callName(c)) : E.callName(c);

/* ---------- Speicher ---------- */
const KEY = 'bridge-schule.v1', DEF = { cfg: { click: '1', auto: '1', level: '900', sound: '0', checkBid: '1', compare: '1' }, train: {}, lesson: {}, free: [], next: 1 };
let store; try { store = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); store.cfg = Object.assign({}, DEF.cfg, store.cfg); } catch (e) { store = JSON.parse(JSON.stringify(DEF)); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { toast('Der Lernstand konnte nicht gespeichert werden.'); } };
const cfg = store.cfg;
let toastT; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2600); }
function speak(html) {
  if (cfg.sound !== '1' || !window.speechSynthesis) return;
  const d = document.createElement('div'); d.innerHTML = html.replace(/<\/(p|li|div)>/g, '. ');
  let t = d.textContent.replace(/♣/g, ' Treff ').replace(/♦/g, ' Karo ').replace(/♥/g, ' Kör ').replace(/♠/g, ' Piek ').replace(/\bSA\b/g, ' Sanz Attu ').replace(/(\d)SA/g, '$1 Sanz Attu ').replace(/FLP|FVP|FP/g, 'Punkte').replace(/–/g, ' bis ');
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = .97; speechSynthesis.speak(u);
}

/* ---------- Rechenarbeit im Hintergrund ---------- */
const FN = {
  simulate: (v, b, s, n) => P.simulate(v, b, s, n),
  dd: (h, st, d) => E.ddTricks(h, st, d),
  evalMoves: (h, st, tr, seat) => E.Solver(h.map(E.masks), st, tr).evalMoves(seat),
  compare: (h, d, b, n) => { const r = B.autoAuction(h, d), c = E.contractOf(r.auc, d); return { c, auc: r.auc, tricks: c ? P.playOut(h, c, r.info, r.hist, b, n).tricks : 0 }; }
};
const strip = v => v && v.hist ? Object.assign({}, v, { hist: null }) : v;
const pool = []; let jobId = 0; const jobs = new Map();
try {
  const src = `${BridgeEngine};${BridgeBidding};${BridgePlay};const E=BridgeEngine(),B=BridgeBidding(E),P=BridgePlay(E,B);const FN={simulate:${FN.simulate},dd:${FN.dd},evalMoves:${FN.evalMoves},compare:${FN.compare}};onmessage=e=>{const[i,f,a]=e.data;try{postMessage([i,FN[f](...a)])}catch(x){postMessage([i,null,String(x)])}}`;
  const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  for (let i = 0; i < Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)); i++) {
    const w = new Worker(url), o = { w, busy: 0 };
    w.onmessage = e => { const j = jobs.get(e.data[0]); if (!j) return; jobs.delete(e.data[0]); o.busy--; e.data[2] ? j.no(new Error(e.data[2])) : j.ok(e.data[1]); };
    w.onerror = e => { e.preventDefault && e.preventDefault(); const i = pool.indexOf(o); if (i >= 0) pool.splice(i, 1);      // Hintergrundrechner fällt aus: im Hauptprogramm weiterrechnen
      for (const [id, j] of jobs) if (j.o === o) { jobs.delete(id); sleep(10).then(() => FN[j.fn](...j.args)).then(j.ok, j.no); } };
    pool.push(o);
  }
} catch (e) { pool.length = 0; }
function run(fn, ...args) {
  if (!pool.length) return sleep(10).then(() => FN[fn](...args));
  const o = pool.reduce((a, b) => b.busy < a.busy ? b : a); o.busy++;
  return new Promise((ok, no) => { const id = ++jobId; jobs.set(id, { ok, no, o, fn, args }); o.w.postMessage([id, fn, args]); });
}
async function think(v) {
  const n = Math.max(1, pool.length), b = +cfg.level;
  try { return P.merge(await Promise.all([...Array(n).keys()].map(i => run('simulate', strip(v), b, 7919 * i + v.history.length * 53 + v.trick.length + 1, 40)))); }
  catch (e) { return { n: 0, moves: [] }; }
}

/* ---------- Spieltisch ---------- */
let G = null, gid = 0;
function newGame(o) {
  G = Object.assign({ id: ++gid, vul: [false, false], auc: [], st: null, phase: 'start', history: [], trick: [], won: [0, 0], undo: [], open: false, msg: null, sel: null, tries: 0, pts: 0, max: 0, helped: false, wrong: 0 }, o);
  G.orig = o.hands.map(h => h.slice()); G.hands = o.hands.map(h => h.slice());
  G.st = B.analyse([], G.dealer); return G;
}
const alive = id => G && G.id === id && location.hash.startsWith(G.route);
const dummy = () => (G.contract.declarer + 2) % 4;
const turn = () => G.phase === 'bid' ? (G.dealer + G.auc.length) % 4 : G.seat;
const human = s => G.ex ? s % 2 === 0 : s === 2 || (G.contract && G.contract.declarer % 2 === 0 && s === 0);
const say = (html, cls) => { G.msg = { html, cls: cls || '' }; speak(html); };

// Reizung
function pushCall(call, rule) {
  const seat = (G.dealer + G.auc.length) % 4;
  G.waitUser = false; G.auc.push(call); G.st = B.analyse(G.auc, G.dealer);
}
const curRules = () => B.rulesFor(G.st, G.auc, G.dealer);
async function bidLoop() {
  const id = G.id, tok = G.btok = (G.btok || 0) + 1; G.phase = 'bid'; draw();
  while (!E.auctionOver(G.auc)) {
    const s = turn(), rules = curRules();
    const r = B.chooseRule(rules, G.orig[s]);
    if (s === 2 && !G.lead) {
      const trivial = G.mode === 'train' && r.call === E.PASS && /Endkontrakt|Vollspiel erreicht|Assfrager|Hand ist vollst/.test(r.text);
      if (!trivial) { G.waitUser = true; G.tries = 0; G.solution = null; draw(); return; }
    }
    await sleep(s === 2 && !G.lead ? 250 : 420); if (!alive(id) || G.phase !== 'bid' || G.btok !== tok) return;
    pushCall(r.call); draw();
  }
  endAuction();
}
function endAuction() {
  G.contract = E.contractOf(G.auc, G.dealer);
  if (!G.contract) { G.phase = 'done'; say('<p><b>Rundpasse:</b> Niemand hat eröffnet. Das Blatt zählt 0 Punkte.</p>'); if (G.mode === 'free') finishFree(0); return draw(); }
  if (G.mode === 'train') { G.phase = G.lead ? 'lead' : 'sum'; if (!G.lead) recordTrain(); if (!G.lead) say(`<p>Kontrakt: <b>${fmt(E.contractName(G.contract))}</b> von ${SEAT[G.contract.declarer]}.${G.max ? ` Ihre Reizung: ${G.pts} von ${G.max} Punkten.` : ''}</p>`, 'ok'); if (G.lead) startPlay(true); return draw(); }
  startPlay();
}
function meaning(rules, call) {
  const m = rules.filter(r => r.call === call); return m;
}
function handInfo(cards) { const h = B.evalHand(cards); return `${h.fp} FP, ${h.flp} FLP${h.short ? `, ${h.fvp()} FVP mit Fit` : ''}, Verteilung ${[3, 2, 1, 0].map(s => h.len[s]).join('-')} (♠-♥-♦-♣)`; }
function userCall(call) {
  if (G.phase !== 'bid' || !G.waitUser || turn() !== 2 || !E.legalCall(G.auc, call)) return;
  if (cfg.click === '2' && G.sel !== 'b' + call) { G.sel = 'b' + call; return draw(); }
  G.sel = null; const rules = curRules(), best = B.chooseRule(rules, G.orig[2]), h = B.evalHand(G.orig[2]);
  const d = B.describe(best.c), good = call === best.call;
  if (G.mode === 'train') {
    if (G.tries === 0) G.max += 3;
    if (!good) {
      G.tries++; G.wrong++;
      const m = meaning(rules, call); let t = `<p><b>${callH(call)} passt hier nicht.</b></p>`;
      if (!m.length) t += '<p>Dieses Gebot hat an dieser Stelle keine vorgesehene Bedeutung.</p>';
      else { const r = m[0], f = B.fails(h, r.c); t += `<p>Es würde zeigen: ${fmt(esc(r.text))}${B.describe(r.c) ? ` (${fmt(esc(B.describe(r.c)))})` : ''}.</p>` + (f.length ? `<ul>${f.map(x => `<li>${fmt(esc(x))}</li>`).join('')}</ul>` : '<p>Das träfe zwar zu, aber ein anderes Gebot beschreibt Ihr Blatt genauer.</p>'); }
      say(t + '<p>Versuchen Sie es noch einmal.</p>', 'no'); return draw();
    }
    const p = G.solution != null ? 0 : Math.max(0, 3 - G.tries - (G.hinted ? 1 : 0)); G.pts += p; G.hinted = false;
    say(`<p><b>${G.tries ? 'Richtig.' : 'Richtig, sehr gut!'}</b> ${callH(call)}: ${fmt(esc(best.text))}${d ? ` (${fmt(esc(d))})` : ''}.</p>`, 'ok');
  } else if (cfg.checkBid === '1') {
    if (good) say(`<p>${callH(call)}: ${fmt(esc(best.text))}.</p>`, 'ok');
    else say(`<p>Im System wäre <b>${callH(best.call)}</b> das Gebot: ${fmt(esc(best.text))}${d ? ` (${fmt(esc(d))})` : ''}. Ihr Gebot ${callH(call)} gilt trotzdem.</p>`, 'no');
  } else G.msg = null;
  pushCall(call); bidLoop();
}
function bidHint(full) {
  const r = B.chooseRule(curRules(), G.orig[2]);
  if (full) { G.solution = r.call; G.helped = true; say(`<p>Lösung: <b>${callH(r.call)}</b> – ${fmt(esc(r.text))}${B.describe(r.c) ? ` (${fmt(esc(B.describe(r.c)))})` : ''}. Geben Sie das Gebot jetzt ab.</p>`); }
  else { G.hinted = true; const p = [...G.st.hist].reverse().find(x => x.seat === 0 && x.call !== E.PASS);
    say(`<p>Ihr Blatt: ${fmt(handInfo(G.orig[2]))}.</p>${p ? `<p>Partners ${callH(p.call)}: ${fmt(esc(p.rule.text))}${B.describe(p.rule.c) ? ` (${fmt(esc(B.describe(p.rule.c)))})` : ''}.</p>` : ''}<p>Gesucht ist: ${fmt(esc(r.text.replace(/\d[♣♦♥♠]|\dSA/g, '…')))}.</p>`); }
  draw();
}

// Spiel
function startPlay(leadOnly) {
  G.phase = 'play'; G.hands = G.orig.map(h => h.slice()); G.history = []; G.trick = []; G.won = [0, 0]; G.undo = []; G.dummyOpen = !!G.ex || !!G.mini; G.result = null; G.best = null;
  G.seat = (G.contract.declarer + 1) % 4; if (leadOnly) { G.askLead = true; G.solution = null; G.tries = 0; } else if (!G.ex && G.mode !== 'free') G.msg = null;
  if (leadOnly) say('<p>Sie spielen aus. Welche Karte wählen Sie?</p>'); draw(); playLoop();
}
const view = () => ({ seat: G.seat, brain: G.seat === dummy() ? G.contract.declarer : G.seat, hands: G.hands, contract: G.contract, trick: G.trick, history: G.history, info: G.st.info, hist: G.st.hist, won: G.won, dummyOpen: G.dummyOpen });
async function playLoop() {
  const id = G.id, tok = G.tok = (G.tok || 0) + 1, live = () => alive(id) && G.tok === tok && G.phase === 'play';
  while (live()) {
    if (G.trick.length === 4) {
      G.wait = true; draw();
      if (cfg.auto === '1') { await sleep(1150); if (!live()) return; closeTrick(); continue; } return;
    }
    if (!G.hands[G.seat].length) return endPlay();
    if (human(G.seat)) { G.thinking = false; draw(); return; }
    G.thinking = true; draw(); const t0 = Date.now(); let c;
    if (G.ex) {
      if (G.ex.lead && !G.history.length && !G.trick.length) c = 'CDHS'.indexOf(G.ex.lead[0]) * 13 + E.RANKS.indexOf(G.ex.lead[1]);
      else { const m = await run('evalMoves', G.hands, G.contract.strain, G.trick, G.seat), mx = Math.max(...m.map(x => x.tricks)); c = Math.min(...m.filter(x => x.tricks === mx).map(x => x.cards[x.cards.length - 1])); if (!G.trick.length) c = m.filter(x => x.tricks === mx)[0].cards[0]; }
    } else {
      const v = view(); c = !G.dummyOpen && !G.trick.length ? P.chooseCard(v) : P.forced(v);
      if (c == null) c = P.pick(v, await think(v));
    }
    await sleep(Math.max(0, 480 - (Date.now() - t0))); if (!live()) return;
    G.thinking = false; putCard(c);
  }
}
function putCard(c) {
  G.hands[G.seat] = G.hands[G.seat].filter(x => x !== c); G.trick = G.trick.concat([{ seat: G.seat, card: c }]); G.dummyOpen = true; G.seat = (G.seat + 1) % 4; G.sel = null; draw();
}
function closeTrick() {
  if (G.trick.length !== 4) return; const w = E.trickWinner(G.trick, G.contract.strain);
  G.wait = false; G.won = G.won.slice(); G.won[w % 2]++; G.history = G.history.concat([G.trick]); G.trick = []; G.seat = w; draw();
}
const snap = () => ({ hands: G.hands.slice(), history: G.history, trick: G.trick, won: G.won, seat: G.seat, dummyOpen: G.dummyOpen });
function userCard(c) {
  if (G.phase !== 'play' || G.wait || G.thinking || !human(G.seat)) return;
  if (!E.legalCards(G.hands[G.seat], G.trick.length ? suitOf(G.trick[0].card) : null).includes(c)) return;
  if (cfg.click === '2' && G.sel !== c) { G.sel = c; return draw(); }
  if (G.askLead) {
    const adv = P.leadAdvice(G.hands[2], G.contract, G.st.hist, 2), a = adv[0]; if (!G.max) G.max = 3;
    if (suitOf(c) !== a.suit || !P.sameCard(G.hands[2], c, a.card)) {
      G.tries++; G.wrong++; const mine = adv.find(x => x.suit === suitOf(c));
      say(suitOf(c) === a.suit ? `<p>Die Farbe stimmt, aber nicht die Karte. Welche Karte zeigt dem Partner am meisten?</p>` : `<p><b>${fmt(E.cardName(c))} ist nicht die beste Wahl.</b> ${mine && /ungünstig|Gegner gereizt|Trumpf/.test(mine.why) ? fmt(esc(mine.why.split(' – ')[0])) + '.' : 'Eine andere Farbe ist aussichtsreicher.'}</p><p>Denken Sie an ${G.contract.strain === 4 ? 'Länge, Sequenz und Partners Farbe' : 'Sequenzen, Kürze und Partners Farbe'}.</p>`, 'no'); G.sel = null; return draw();
    }
    G.pts = G.solution != null ? 0 : Math.max(0, 3 - G.tries); G.askLead = false; recordTrain(); say(`<p><b>Richtig:</b> ${fmt(E.cardName(c))}. ${fmt(esc(a.why))}.</p>`, 'ok');
  }
  G.undo.push(snap()); putCard(c); playLoop();
}
function undo() {
  const s = G.undo.pop(); if (!s) return; G.tok++; Object.assign(G, s, { phase: 'play', wait: false, thinking: false, sel: null, result: null }); draw(); playLoop();
}
async function claimDialog() {
  const left = G.hands[2].length + (G.trick.some(t => t.seat === 2) ? 1 : 0);
  ask(`<h2>Anspruch</h2><p>Wie viele der restlichen ${left} Stiche machen Sie noch? Das Programm prüft den Anspruch bei bestem Spiel aller vier Hände.</p><input type="number" id="cl" min="0" max="${left}" value="${left}" aria-label="Anzahl Stiche">`, 'Beanspruchen', async () => {
    const n = +$('#cl').value; if (!(n >= 0 && n <= left)) return; const id = G.id, m = await run('evalMoves', G.hands, G.contract.strain, G.trick, G.seat); if (!alive(id) || G.phase !== 'play') return;
    const v = Math.max(...m.map(x => x.tricks));
    if (n > v) { say(`<p>Der Anspruch auf ${n} Stiche geht nicht auf. Spielen Sie bitte weiter.</p>`, 'no'); return draw(); }
    G.won = [G.won[0] + n, G.won[1] + left - n]; G.claimed = n; G.trick = []; endPlay();
  });
}
async function playHint() {
  const id = G.id; if (G.askLead) { const a = P.leadAdvice(G.hands[2], G.contract, G.st.hist, 2)[0]; G.solution = 1; G.helped = true; say(`<p>Lösung: <b>${fmt(E.cardName(a.card))}</b>. ${fmt(esc(a.why))}.</p>`); return draw(); }
  say('<p>Ich rechne …</p>'); draw(); const tok = G.tok, v = view(); let c;
  if (G.ex) { const m = await run('evalMoves', G.hands, G.contract.strain, G.trick, G.seat), mx = Math.max(...m.map(x => x.tricks)); c = m.find(x => x.tricks === mx).cards.slice(-1)[0]; }
  else { c = P.forced(v); if (c == null) c = P.pick(v, await think(v)); }
  if (!alive(id) || G.tok !== tok) return; say(`<p>Vorschlag: <b>${fmt(E.cardName(c))}</b> ${G.seat === 0 ? 'vom Tisch' : 'aus der Hand'}.</p>`); draw();
}
async function endPlay() {
  G.phase = 'done'; G.wait = G.thinking = false; const id = G.id;
  if (G.ex) { const good = G.won[0] >= G.ex.goal; say(good ? `<p><b>Geschafft: ${G.won[0]} Stiche!</b> ${fmt(G.exWhy)}</p>` : `<p><b>${G.won[0]} von ${G.ex.goal} Stichen.</b> Da geht noch mehr. Nehmen Sie Karten zurück oder starten Sie neu.</p>`, good ? 'ok' : 'no'); if (good && G.onDone) G.onDone(); return draw(); }
  const c = G.contract, t = G.won[c.declarer % 2], d = t - c.level - 6; G.result = { tricks: t, diff: d, score: E.score(c, t, G.vul[c.declarer % 2]) * (c.declarer % 2 ? -1 : 1) };
  const txt = `${fmt(E.contractName(c))} von ${SEAT[c.declarer]}: ${d < 0 ? `${-d} Faller` : d ? `erfüllt mit ${d} Überstich${d > 1 ? 'en' : ''}` : 'genau erfüllt'}`;
  say(`<p><b>${txt}.</b> ${sg(G.result.score)} für Nord/Süd.</p>${G.replay && G.mode === 'free' ? '<p>Wiederholung: zählt nicht für die Ergebnisliste.</p>' : ''}`, (c.declarer % 2 === 0) === (d >= 0) ? 'ok' : 'no'); draw(); const m = G.msg;
  if (G.mode === 'train') { const s = trainRec(G.chap, G.idx); s.played = Math.max(s.played || 0, c.declarer % 2 === 0 ? (d >= 0 ? 2 : 1) : (d < 0 ? 2 : 1)); save(); } else if (!G.replay) finishFree(G.result.score);
  const best = await run('dd', G.orig, c.strain, c.declarer).catch(() => null); if (best == null || !alive(id)) return; G.best = best;
  m.html += `<p>Bei offenen Karten und bestem Spiel aller sind ${best} Stiche möglich, gespielt wurden ${t}.</p>`; if (G.phase === 'done') draw();
}
async function finishFree(score) {
  const g = G, id = G.id, rec = { b: G.label, c: G.contract ? E.contractName(G.contract) + ' ' + E.SEATL[G.contract.declarer] : 'Rundpasse', r: G.contract ? G.won[G.contract.declarer % 2] : null, s: score, cmp: null };
  store.free.unshift(rec); store.free = store.free.slice(0, 200); save(); G.rec = rec;
  if (cfg.compare !== '1' || G.mini) return;
  const m = G.msg, o = await run('compare', G.orig, G.dealer, 25, 10).catch(() => null); if (!o) return; const cs = o.c ? E.score(o.c, o.tricks, g.vul[o.c.declarer % 2]) * (o.c.declarer % 2 ? -1 : 1) : 0;
  rec.cmp = { c: o.c ? E.contractName(o.c) + ' ' + E.SEATL[o.c.declarer] : 'Rundpasse', r: o.c ? o.tricks : null, s: cs, i: E.imps(score - cs) }; save();
  if (alive(id) && m) { m.html += `<p>Vergleichstisch (Computer): ${fmt(rec.cmp.c)}, ${sg(cs)}. Das ergibt <b>${sg(rec.cmp.i)} IMP</b> für Sie.</p>`; if (G.phase === 'done') draw(); }
}
async function review() {
  const id = G.id; G.phase = 'review'; G.rv = { i: 0, loss: {} }; draw(); const hs = G.orig.map(h => h.slice()); let k = 0;
  for (const t of G.history) for (let j = 0; j < 4; j++) {
    const p = t[j], m = await run('evalMoves', hs.map(h => h.slice()), G.contract.strain, t.slice(0, j), p.seat); if (!alive(id) || G.phase !== 'review') return;
    const mx = Math.max(...m.map(x => x.tricks)), me = m.find(x => x.cards.includes(p.card)); if (me && me.tricks < mx) G.rv.loss[k] = { n: mx - me.tricks, best: m.filter(x => x.tricks === mx).map(x => x.cards[x.cards.length - 1]) };
    hs[p.seat] = hs[p.seat].filter(c => c !== p.card); k++; G.rv.done = k; if (k % 4 === 0) draw();
  }
}

/* ---------- Darstellung des Tisches ---------- */
function cardH(c, o) { o = o || {}; const s = suitOf(c), n = `${RG[rankOf(c)]}<span>${SYM[s]}</span>`, lab = `${E.SNAME[s]} ${RG[rankOf(c)]}`; const cls = `card s${s} ${o.cls || ''}`; return o.act ? `<button class="${cls}" data-card="${c}" aria-label="${lab}">${n}</button>` : `<div class="${cls}" ${o.off ? 'aria-disabled="true"' : ''} aria-label="${lab}" role="img">${n}</div>`; }
function order(h) { const tr = G.contract && G.contract.strain < 4 ? G.contract.strain : -1, seq = [3, 2, 0, 1]; if (tr >= 0) { const alt = { 3: [3, 2, 0, 1], 2: [2, 3, 1, 0], 1: [1, 3, 2, 0], 0: [0, 2, 3, 1] }[tr]; return alt.flatMap(s => h.filter(c => suitOf(c) === s).sort((a, b) => b - a)); } return seq.flatMap(s => h.filter(c => suitOf(c) === s).sort((a, b) => b - a)); }
const txtHand = h => `<div class="txt">${[3, 2, 1, 0].map(s => `<div><b class="s${s}">${SYM[s]}</b> ${h.filter(c => suitOf(c) === s).sort((a, b) => b - a).map(c => RG[rankOf(c)]).join(' ') || '–'}</div>`).join('')}</div>`;
function seatH(s) {
  let h = G.hands[s], vis = s === 2 || G.open || G.phase === 'done' || G.phase === 'review' || G.phase === 'mini' && (s === G.miniD || G.miniPick && s === 0) || (G.phase === 'play' && G.dummyOpen && s === dummy()) || G.ex || (G.contract && G.phase === 'play' && G.contract.declarer === 0 && s === 0 && G.dummyOpen);
  if (G.contract && G.phase === 'play' && human(0) && s === 0 && !G.askLead && G.contract.declarer % 2 === 0 && G.dummyOpen) vis = true;
  if (G.phase === 'done') h = G.orig[s]; if (G.phase === 'review') { const pl = new Set(G.history.slice(0, G.rv.i).flat().map(p => p.card)); h = G.orig[s].filter(c => !pl.has(c)); }
  const on = (G.phase === 'bid' || G.phase === 'play' && !G.wait) && turn() === s, act = on && G.phase === 'play' && human(s) && !G.thinking;
  const nm = SEAT[s] + (s === 2 ? ' (Sie)' : '') + (G.contract && G.contract.declarer === s && !G.ex ? ' · Alleinspieler' : '');
  let inner;
  if (!vis) inner = `<div class="hand" aria-label="${h.length} verdeckte Karten">${s % 2 && h.length ? `<div class="card back"></div>` : h.map(() => '<div class="card back"></div>').join('')}</div>${s % 2 ? `<small>${h.length} Karten</small>` : ''}`;
  else if (s % 2) inner = txtHand(h);
  else { const leg = act ? E.legalCards(h, G.trick.length ? suitOf(G.trick[0].card) : null) : []; let prev = -1;
    inner = `<div class="hand ${act ? 'act' : ''}">${order(h).map(c => { const ns = suitOf(c) !== prev; prev = suitOf(c); const l = leg.includes(c); return cardH(c, { act: l, off: act && !l, cls: `${ns ? 'ns' : ''} ${G.sel === c ? 'sel' : ''} ${act && !l ? 'off' : ''}` }); }).join('')}</div>`; }
  const n = `<span class="nm">${nm}</span>`; return `<div class="seat ${s % 2 ? 'side' : ''} ${on ? 'turn' : ''}">${s === 2 ? inner + n : n + inner}</div>`;
}
function trickH(tr) { const w = tr.length === 4 ? E.trickWinner(tr, G.contract.strain) : -1; return `<div class="trick">${tr.map(p => cardH(p.card, { cls: `t${p.seat} ${p.seat === w ? 'win' : ''}` })).join('')}</div>`; }
function aucH() {
  const start = 3, off = (G.dealer - start + 4) % 4, cells = [...Array(off).fill(null), ...G.auc.map((c, i) => i)]; if (G.phase === 'bid') cells.push('?');
  let r = ''; for (let i = 0; i < cells.length; i += 4) r += '<tr>' + [0, 1, 2, 3].map(j => { const x = cells[i + j]; return `<td>${x == null ? '' : x === '?' ? '<span class="q">?</span>' : `<button data-call="${x}" class="${G.auc[x] === -1 ? 'p' : ''}">${callH(G.auc[x])}</button>`}</td>`; }).join('') + '</tr>';
  return `<table class="auc"><thead><tr>${[3, 0, 1, 2].map(s => `<th class="${G.vul[s % 2] ? 'v' : ''}">${SEAT[s]}</th>`).join('')}</tr></thead><tbody>${r}</tbody></table>`;
}
function boxH(mini) {
  const leg = c => mini ? true : E.legalCall(G.auc, c); let h = '<div class="box" role="group" aria-label="Bietbox">';
  for (let b = 0; b < 35; b++) h += `<button data-bid="${b}" ${leg(b) ? '' : 'disabled'} class="${G.sel === 'b' + b ? 'sel' : ''} ${G.solution === b ? 'sol' : ''}">${callH(b)}</button>`; h += '</div>';
  if (!mini) h += `<div class="box3 box" style="grid-template-columns:2fr 1fr 1fr">${[[-1, 'Passe', ''], [-2, 'Kontra', 'x'], [-3, 'Rekontra', 'x']].map(([c, t, k]) => `<button data-bid="${c}" class="${k} ${G.sel === 'b' + c ? 'sel' : ''} ${G.solution === c ? 'sol' : ''}" ${leg(c) ? '' : 'disabled'}>${t}</button>`).join('')}</div>`;
  return h;
}
const B_ = (id, t, pri, dis) => `<button class="btn ${pri ? 'pri' : ''}" data-act="${id}" ${dis ? 'disabled' : ''}>${t}</button>`;
function toolsH() {
  const p = G.phase, t = []; const mine = p === 'play' && human(G.seat) && !G.wait && !G.thinking;
  if (G.ex) { if (p === 'play') t.push(B_('hint', 'Hinweis', 0, !mine)); t.push(B_('undo', 'Rücknahme', 0, !G.undo.length), B_('replay', 'Neu starten')); return t.join(''); }
  if (p === 'start') { t.push(B_('bid', G.lead ? 'Reizung ansehen' : 'Start Bieten', 1)); if (!G.lead) t.push(B_('only', 'Nur Spiel')); }
  if (p === 'bid' && turn() === 2 && G.waitUser) { t.push(B_('bhint', 'Hinweis')); if (G.mode === 'train' && G.tries || G.mode === 'free') t.push(B_('bsol', 'Lösung')); }
  if (p === 'sum') t.push(B_('play', G.contract.declarer % 2 ? 'Gegenspiel starten' : 'Start Spiel', 1));
  if (p === 'play') { if (G.wait && cfg.auto !== '1') t.push(B_('cont', 'Weiter', 1)); t.push(B_('hint', G.askLead ? 'Lösung' : 'Hinweis', 0, !mine), B_('undo', 'Rücknahme', 0, !G.undo.length), B_('claim', 'Anspruch', 0, !mine || !G.dummyOpen)); }
  if (p === 'review') { t.push(B_('rp', '← Stich', 0, !G.rv.i), B_('rn', 'Stich →', 1, G.rv.i >= G.history.length), B_('rx', 'Analyse beenden')); }
  if (p === 'done' && G.contract && G.history.length) t.push(B_('review', 'Spiel analysieren'));
  if (p === 'done' && G.contract) t.push(B_('again', 'Spiel wiederholen'));
  if (p !== 'start' && p !== 'mini') t.push(B_('redo', 'Blatt wiederholen'));
  if (p === 'done' && G.mode === 'free') t.push(B_('variant', 'Variante'));
  if (p !== 'review' && (p !== 'start' || G.mode === 'train')) t.push(B_('next', 'Nächstes Blatt', p === 'done'));
  if (p !== 'start' && p !== 'done' && p !== 'review' && p !== 'bid' && !G.askLead) t.push(B_('open', G.open ? 'Karten verdecken' : 'Karten öffnen'));
  t.push(B_('print', 'Drucken')); if (G.mode === 'train') t.push(B_('toc', 'Inhalt'));
  return t.join('');
}
function draw() {
  const el = $('#table'); if (!el || !G) return; const p = G.phase, c = G.contract, focus = document.activeElement && document.activeElement.dataset ? { ...document.activeElement.dataset } : {};
  let mid = '';
  if (p === 'start') mid = `<div class="midtxt">${fmt(G.intro || '<p>Bereit?</p>')}</div>`;
  else if (p === 'play') mid = trickH(G.trick) ; else if (p === 'review') mid = G.rv.i < G.history.length ? trickH(G.history[G.rv.i]) : '<div class="midtxt">Ende des Spiels</div>';
  else if (p === 'done' && G.result) mid = `<div class="midtxt"><b>${fmt(E.contractName(c))}</b><br>${G.result.tricks} Stiche · ${sg(G.result.score)}</div>`;
  else if (p === 'mini') mid = `<div class="midtxt">${fmt(G.miniTxt)}</div>`;
  const vt = ['Niemand in Gefahr', 'N/S in Gefahr', 'O/W in Gefahr', 'Alle in Gefahr'][(G.vul[0] ? 1 : 0) + (G.vul[1] ? 2 : 0)];
  const wonTxt = c && (p === 'play' || p === 'done') ? `Stiche N/S <b>${G.won[0]}</b><br>Stiche O/W <b>${G.won[1]}</b>` : '';
  el.innerHTML = `<div class="felt ph-${p}"><div class="corner"><b>${G.title || ''}</b><br>${G.label || ''}</div>${seatH(0)}<div class="corner c-ne">${G.ex ? '' : `Teiler ${SEAT[G.dealer]}<br>${vt}`}</div>${seatH(3)}<div class="mid" ${G.wait ? 'data-act="cont"' : ''}>${mid}</div>${seatH(1)}<div class="corner c-sw">${c && p !== 'bid' ? (G.ex ? `Trumpf<br><b>${c.strain === 4 ? 'keiner (SA)' : fmt(SYM[c.strain]) + ' ' + E.SNAME[c.strain]}</b>` : `Kontrakt<br><b>${E.contractName(c)}</b>`) : ''}</div>${seatH(2)}<div class="corner c-se">${wonTxt}${G.thinking ? '<br>überlegt …' : ''}</div></div><div class="tools">${toolsH()}</div>`;
  let sp = ''; if (!G.ex && !G.mini) sp += `<section class="panel" aria-label="Reizung">${aucH()}</section>`;
  if (p === 'bid' && turn() === 2 && G.waitUser) sp += `<section class="panel">${boxH()}</section>`; if (p === 'mini' && G.miniPick) sp += `<section class="panel">${boxH(true)}</section>`;
  if (G.msg && p !== 'review') sp += `<section class="msg ${G.msg.cls}" aria-live="polite">${G.msg.html}</section>`;
  if (p === 'sum') sp += `<section class="panel"><h2>Die Reizung im Überblick</h2><ol class="sum">${G.st.hist.filter(x => x.call !== E.PASS || x.seat % 2 === 0).map(x => `<li><b>${SEAT[x.seat]}: ${callH(x.call)}</b> ${fmt(esc(x.rule.text))}<small>${fmt(esc(B.describe(x.rule.c)))}</small></li>`).join('')}</ol></section>`;
  if (p === 'review') { const rows = []; let k = 0; G.history.forEach((t, i) => t.forEach(q => { const l = G.rv.loss[k++]; if (l) rows.push(`<li><b>Stich ${i + 1}, ${SEAT[q.seat]}: ${fmt(E.cardName(q.card))}</b> kostet ${l.n} Stich${l.n > 1 ? 'e' : ''}<small>Besser: ${l.best.map(x => fmt(E.cardName(x))).join(', ')}</small></li>`); }));
    sp += `<section class="panel"><h2>Stichanalyse</h2><p>Stich ${Math.min(G.rv.i + 1, G.history.length)} von ${G.history.length}. ${(G.rv.done || 0) < G.history.length * 4 ? 'Berechnung läuft …' : 'Gemessen am besten Spiel bei offenen Karten:'}</p><ol class="sum">${rows.join('') || ((G.rv.done || 0) < G.history.length * 4 ? '' : '<li>Kein Stich wurde verschenkt.</li>')}</ol></section>`; }
  $('#side').innerHTML = sp;
  for (const k of ['bid', 'act', 'card']) if (focus[k] != null) { const q = document.querySelector(`[data-${k}="${focus[k]}"]:not(:disabled)`); if (q) q.focus({ preventScroll: true }); }
}
function tablePage(head) { app.innerHTML = `${head || ''}<div class="game"><div id="table"></div><aside class="sidep" id="side"></aside></div>`; draw(); }

/* ---------- Dialog ---------- */
function ask(html, okTxt, fn) {
  dlg.innerHTML = `<form method="dialog">${html}<div class="row" style="margin-top:8px"><button class="btn pri" value="ok">${okTxt}</button><button class="btn" value="no" formnovalidate>Abbrechen</button></div></form>`;
  dlg.onclose = () => { if (dlg.returnValue === 'ok') fn(); }; dlg.returnValue = ''; dlg.showModal();
}

/* ---------- Reiztrainer ---------- */
const trainRec = (c, i) => { const o = store.train[c] = store.train[c] || {}; return o[i] = o[i] || {}; };
function recordTrain() { if (G.noScore) return; const s = trainRec(G.chap, G.idx); s.n = (s.n || 0) + 1; if (s.pts == null || G.pts / G.max > s.pts / s.max) { s.pts = G.pts; s.max = G.max; } if (!G.helped && G.wrong <= 1) s.ok = 1; save(); }
let tsel = 0, tmode = 'chap', tset = 'all';
const chStat = c => { const o = Object.values(store.train[c.id] || {}).filter(s => s.n); return { seen: o.length, ok: o.filter(s => s.ok).length, pts: o.reduce((a, s) => a + (s.pts || 0), 0), max: o.reduce((a, s) => a + (s.max || 0), 0), made: o.filter(s => s.played === 2).length, played: o.filter(s => s.played).length }; };
function pageTrainer() {
  const c = CH[tsel];
  app.innerHTML = `<h1>Reiztrainer</h1><p class="lead">Elf Kapitel mit je 24 Blättern. Jedes Gebot wird sofort bewertet und erklärt, danach spielen Sie den Kontrakt.</p>
  <div class="toc"><ul class="list">${CH.map((x, i) => { const s = chStat(x); return `<li><button data-ch="${i}" class="${i === tsel ? 'on' : ''}" aria-pressed="${i === tsel}"><span>${x.title}</span><span class="r">${s.ok}/${BRIDGE_DEALS[x.id].length}</span></button></li>`; }).join('')}</ul>
  <section class="panel"><h2>${c.title}</h2><p>${fmt(c.intro)}</p><div class="boards">${BRIDGE_DEALS[c.id].map((_, i) => { const s = (store.train[c.id] || {})[i] || {}; return `<button data-board="${i}" class="${s.ok ? 'solved' : s.n ? 'seen' : ''}" aria-label="Blatt ${i + 1}${s.ok ? ', gelöst' : s.n ? ', noch nicht gelöst' : ''}">${i + 1}<small>${s.n ? `${s.pts}/${s.max}` : ''}</small></button>`; }).join('')}</div>
  <div class="row"><select id="tm" class="btn" aria-label="Reihenfolge"><option value="chap">Gewähltes Kapitel</option><option value="rand">Zufallsreihe über alle Kapitel</option></select><select id="ts" class="btn" aria-label="Blattauswahl"><option value="all">Alle Blätter</option><option value="open">Neue und nicht gelöste</option><option value="new">Nur neue</option></select><button class="btn pri" data-go="train">Training starten</button></div></section></div>
  <h2 style="margin-top:34px">Statistik</h2><div class="scroll"><table class="res"><tr><th>Kapitel</th><th>Gereizt</th><th>Gelöst</th><th>Reizpunkte</th><th>Spielziel erreicht</th></tr>${CH.map(x => { const s = chStat(x); return `<tr><td>${x.title}</td><td>${s.seen}</td><td>${s.ok}</td><td>${s.max ? `${s.pts} von ${s.max} (${Math.round(100 * s.pts / s.max)} %)` : '–'}</td><td>${s.played ? `${s.made} von ${s.played}` : '–'}</td></tr>`; }).join('')}</table></div>`;
  $('#tm').value = tmode; $('#ts').value = tset; $('#tm').onchange = e => tmode = e.target.value; $('#ts').onchange = e => tset = e.target.value;
}
const fits = (ci, i) => { const s = (store.train[CH[ci].id] || {})[i] || {}; return tset === 'all' || (tset === 'new' ? !s.n : !s.ok); };
function nextTrain(after) {
  let l = []; if (tmode === 'rand') { CH.forEach((c, ci) => BRIDGE_DEALS[c.id].forEach((_, i) => { if (fits(ci, i)) l.push([ci, i]); })); if (!l.length) return toast('Keine passenden Blätter mehr.'); const x = l[Math.random() * l.length | 0], h = `#blatt/${CH[x[0]].id}/${x[1] + 1}/z`; return location.hash === h ? route() : location.hash = h; }
  const n = BRIDGE_DEALS[CH[tsel].id].length; for (let k = 1; k <= n; k++) { const i = (after + k + n) % n; if (fits(tsel, i)) { const h = `#blatt/${CH[tsel].id}/${i + 1}`; return location.hash === h ? route() : location.hash = h; } } toast('Alle Blätter dieser Auswahl sind erledigt.'); if (location.hash !== '#trainer') location.hash = '#trainer';
}
function pageBoard(id, i, z) {
  const ci = CH.findIndex(c => c.id === id), c = CH[ci], d = c && BRIDGE_DEALS[id][i]; if (!d) return location.hash = '#trainer'; tsel = ci;
  newGame({ mode: 'train', route: location.hash, chap: id, idx: i, hands: E.deal(d[0]), dealer: d[1], vul: E.boardVul(i + 1), lead: c.lead, title: z ? 'Zufallsreihe' : c.title, label: z ? '' : `Blatt ${i + 1}`, intro: c.lead ? '<p>Verfolgen Sie die Reizung und wählen Sie dann Ihr Ausspiel.</p>' : '<p>Sie sind <b>Süd</b> und reizen Ihr Blatt.</p>' });
  tablePage();
}
function autoBid() { G.noScore = true; const r = B.autoAuction(G.orig, G.dealer); G.auc = r.auc; G.st = B.analyse(r.auc, G.dealer); endAuction(); }

/* ---------- Freies Spiel ---------- */
let queue = [];
function freeDeal(o) {
  const n = o.n; newGame(Object.assign({ mode: 'free', route: '#tisch', title: 'Freies Spiel', dealer: 0 }, o)); if (location.hash !== '#tisch') location.hash = '#tisch'; else pageTisch();
}
function dealNo(n) { store.next = n + 1; save(); freeDeal({ n, hands: E.deal(n + 5e8), dealer: E.boardDealer(n), vul: E.boardVul(n), label: `Blatt ${n}`, mini: store.mini }); }
function nextFree() { if (queue.length) return freeDeal(queue.shift()); dealNo(store.next || 1); }
function pageTisch() { if (!G || G.mode !== 'free') return location.hash = '#spiel'; tablePage(); const p = G.phase; if (p === 'start') G.mini ? startMini() : bidLoop(); else if (p === 'bid') bidLoop(); else if (p === 'play') playLoop(); else if (p === 'mini') startMini(); else draw(); }
function startMini() {
  const p = G.orig.map(h => B.evalHand(h).fp), ns = p[0] + p[2]; if (ns === 20) { toast('20 zu 20 Punkte: Es wird neu gegeben.'); const n = G.n; return n ? dealNo(n + 1) : nextFree(); }
  const side = ns > 20 ? 0 : 1, a = side, b = side + 2, d = p[a] > p[b] || (p[a] === p[b] && Math.random() < .5) ? a : b; G.miniD = (d + 2) % 4; G.phase = 'mini'; G.miniPick = side === 0;
  G.miniTxt = `<p>${[0, 1, 2, 3].map(s => `${SEAT[s]} ${p[s]}`).join(' · ')} Punkte</p><p><b>${SEAT[d]} wird Alleinspieler</b> (${side ? 40 - ns : ns} gemeinsame Punkte).</p>${side === 0 ? '<p>Vergleichen Sie beide Hände und wählen Sie den Kontrakt.</p>' : ''}`; G.miniDecl = d; draw();
  if (side) { const c = P.miniContract(G.orig[d], G.orig[(d + 2) % 4]), id = G.id; setTimeout(() => { if (alive(id) && G.phase === 'mini') miniStart(c); }, 2200); }
}
function miniStart(c) { G.contract = { level: c.level, strain: c.strain, dbl: 0, declarer: G.miniDecl }; G.auc = []; G.sel = null; say(`<p>${SEAT[G.miniDecl]} spielt <b>${fmt(E.contractName(G.contract))}</b>.</p>`); startPlay(); }
function pageSpiel() {
  const f = store.free, sum = f.reduce((a, r) => a + (r.cmp ? r.cmp.i : 0), 0), nc = f.filter(r => r.cmp).length;
  app.innerHTML = `<h1>Freies Spiel</h1><p class="lead">Reizen und spielen Sie beliebige Blätter mit und gegen den Computer. Jede Blattnummer ergibt immer dieselbe Verteilung.</p>
  <div class="row" style="margin:18px 0"><button class="btn pri" data-go="free">Blatt ${store.next || 1} spielen</button><button class="btn" data-go="num">Blattnummer wählen</button><button class="btn" data-go="mini">MiniBridge spielen</button><button class="btn" data-go="own">Eigenes Blatt eingeben</button><button class="btn" data-go="pbn">Blätter laden (PBN)</button>${f.length ? '<button class="btn" data-go="clear">Ergebnisse löschen</button>' : ''}</div>
  <p>MiniBridge ist Bridge ohne Reizung: Die Punkte entscheiden, wer spielt. Ideal für den Einstieg ins Kartenspiel.</p>
  <h2 style="margin-top:28px">Ergebnisse${nc ? ` · ${sg(sum)} IMP in ${nc} Vergleichen` : ''}</h2>${f.length ? `<div class="scroll"><table class="res"><tr><th>Blatt</th><th>Ihr Kontrakt</th><th>Stiche</th><th>Punkte N/S</th><th>Computertisch</th><th>Punkte N/S</th><th>IMP</th></tr>${f.slice(0, 50).map(r => `<tr><td>${esc(r.b || '')}</td><td>${fmt(esc(r.c))}</td><td>${r.r ?? '–'}</td><td>${r.s}</td><td>${r.cmp ? fmt(esc(r.cmp.c)) : '–'}</td><td>${r.cmp ? r.cmp.s : '–'}</td><td class="${r.cmp && r.cmp.i > 0 ? 'pos' : r.cmp && r.cmp.i < 0 ? 'neg' : ''}">${r.cmp ? (r.cmp.i > 0 ? '+' : '') + r.cmp.i : '–'}</td></tr>`).join('')}</table></div>` : '<p>Noch keine Ergebnisse. Nach dem ersten Blatt erscheint hier Ihr Vergleich mit dem Computertisch.</p>'}`;
}
const deHand = t => t.toUpperCase().replace(/10/g, 'T').replace(/B/g, 'J').replace(/D/g, 'Q').replace(/[^2-9TJQKA]/g, '');
function ownDialog(vals, err) {
  vals = vals || Array(12).fill('');
  ask(`<h2>Eigenes Blatt eingeben</h2><p>Karten je Farbe, z. B. <b>AKB94</b>. West erhält die übrigen Karten.</p>${err ? `<p class="neg">${err}</p>` : ''}<div style="display:grid;grid-template-columns:60px 1fr 1fr 1fr;gap:0 10px;align-items:center"><span></span><b>Nord</b><b>Ost</b><b>Süd</b>${[3, 2, 1, 0].map((s, r) => `<b class="s${s}">${SYM[s]}</b>${[0, 1, 2].map(p => `<input type="text" id="o${r * 3 + p}" value="${esc(vals[r * 3 + p])}" aria-label="${SEAT[p]} ${E.SNAME[s]}">`).join('')}`).join('')}</div><label>Teiler <select id="od" class="btn">${SEAT.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select></label>`, 'Blatt spielen', () => {
    const v = vals.map((_, i) => $('#o' + i).value), dl = +$('#od').value, h = [0, 1, 2].map(p => E.parseHand([0, 1, 2, 3].map(r => deHand(v[r * 3 + p])).join('.'))), all = h.flat();
    if (h.some(x => x.length !== 13)) return setTimeout(() => ownDialog(v, `Jede Hand braucht 13 Karten. Nord ${h[0].length}, Ost ${h[1].length}, Süd ${h[2].length}.`)); if (new Set(all).size !== 39) return setTimeout(() => ownDialog(v, 'Mindestens eine Karte ist doppelt vergeben.'));
    const w = [...Array(52).keys()].filter(c => !all.includes(c)); freeDeal({ hands: [...h, w].map(E.sortHand), dealer: dl, label: 'Eigenes Blatt' });
  });
}
function parsePBN(t) {
  const out = []; let g = {}, last = null; const flush = () => { if (g.Deal) { const m = /^([NESW]):\s*(.+)$/i.exec(g.Deal.trim()); if (m) { const st = 'NESW'.indexOf(m[1].toUpperCase()), hs = []; m[2].trim().split(/\s+/).forEach((h, i) => { hs[(st + i) % 4] = E.parseHand(h.replace(/-/g, '')); }); if (hs.length === 4 && hs.every(h => h && h.length === 13) && new Set(hs.flat()).size === 52) { const v = (g.Vulnerable || '').toUpperCase(); const key = E.handStr(hs[0]) + E.handStr(hs[1]); if (key !== last) out.push({ hands: hs, dealer: Math.max(0, 'NESW'.indexOf((g.Dealer || 'N')[0].toUpperCase())), vul: [/^(NS|ALL|BOTH)$/.test(v), /^(EW|ALL|BOTH)$/.test(v)], label: `Board ${esc(g.Board || out.length + 1)}`, title: esc((g.Event || 'PBN').slice(0, 40)) }); last = key; } } } g = {}; };
  for (const l of t.split(/\r?\n/)) { const m = /^\[(\w+)\s+"(.*)"\]/.exec(l.trim()); if (m) { if (m[1] === 'Event' || (g[m[1]] !== undefined && (m[1] === 'Deal' || m[1] === 'Board'))) flush(); g[m[1]] = m[2]; } } flush(); return out;
}
const readText = async f => { const b = await f.arrayBuffer(); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { return new TextDecoder('windows-1252').decode(b); } };
function pbnDialog() { ask('<h2>Blätter laden</h2><p>PBN ist das übliche Austauschformat für Bridge-Blätter. Die Datei bleibt auf Ihrem Rechner.</p><input type="file" id="pf" accept=".pbn,.txt" aria-label="PBN-Datei"><p style="margin-top:12px">Oder Text einfügen:</p><textarea id="pt" rows="4" aria-label="PBN-Text"></textarea>', 'Laden', async () => { const f = $('#pf').files[0], t = f ? await readText(f) : $('#pt').value, l = parsePBN(t); if (!l.length) return toast('Keine vollständigen Blätter gefunden.'); queue = l; toast(`${l.length} Blätter geladen.`); nextFree(); }); }
function variantDialog() {
  ask(`<h2>Variante dieses Blatts</h2><label><input type="radio" name="v" value="ew" checked> Ost und West neu mischen</label><br><label><input type="radio" name="v" value="n3"> Nord, Ost und West neu mischen (Süd bleibt)</label><br><label><input type="radio" name="v" value="rot"> Seiten tauschen: Sie spielen das Blatt der Gegner</label>`, 'Spielen', () => {
    const v = dlg.querySelector('input[name=v]:checked').value, h = G.orig.map(x => x.slice()), o = { dealer: G.dealer, vul: G.vul, label: (G.label || '') + ' (Variante)', mini: G.mini }; if (v === 'rot') { o.hands = [h[3], h[0], h[1], h[2]]; o.dealer = (G.dealer + 1) % 4; o.vul = [G.vul[1], G.vul[0]]; } else { const ss = v === 'ew' ? [1, 3] : [0, 1, 3], d = E.shuffle(ss.flatMap(s => h[s]), Math.random); ss.forEach((s, i) => h[s] = E.sortHand(d.slice(i * 13, i * 13 + 13))); o.hands = h; } freeDeal(o);
  });
}

/* ---------- Kurs ---------- */
function pageKurs() {
  app.innerHTML = `<h1>Bridge-Kurs</h1><p class="lead">Zehn Lektionen von den Regeln bis zum Club. Mit Fragen und Kartenübungen, bei denen die Gegner fehlerlos verteidigen.</p><ul class="list" style="max-width:760px;margin-top:20px">${BRIDGE_LESSONS.map((l, i) => { const d = store.lesson[l.id] || 0; return `<li><a href="#lektion/${l.id}/${d >= l.steps.length ? 1 : d + 1}"><b>${i + 1}</b><span>${l.title}<small>${l.sub}</small></span><span class="r">${d >= l.steps.length ? 'Fertig ✓' : d ? `Schritt ${d} von ${l.steps.length}` : `${l.steps.length} Schritte`}</span></a></li>`; }).join('')}</ul>`;
}
function pageLektion(id, n) {
  const li = BRIDGE_LESSONS.findIndex(l => l.id === id), l = BRIDGE_LESSONS[li]; if (!l) return location.hash = '#kurs'; n = Math.max(1, Math.min(l.steps.length, n || 1)); const s = l.steps[n - 1];
  const done = () => { store.lesson[id] = Math.max(store.lesson[id] || 0, n); save(); };
  const nxt = n < l.steps.length ? `#lektion/${id}/${n + 1}` : li + 1 < BRIDGE_LESSONS.length ? `#lektion/${BRIDGE_LESSONS[li + 1].id}/1` : '#trainer';
  const nav = `<div class="row" style="margin-top:22px">${n > 1 ? `<a class="btn" style="text-decoration:none" href="#lektion/${id}/${n - 1}">Zurück</a>` : ''}<a class="btn pri" style="text-decoration:none;color:#fff" href="${nxt}">${n < l.steps.length ? 'Weiter' : li + 1 < BRIDGE_LESSONS.length ? 'Nächste Lektion' : 'Zum Reiztrainer'}</a></div>`;
  const head = `<p><a href="#kurs">Kurs</a> · Lektion ${li + 1}: ${l.title}</p><div class="dots" aria-label="Schritt ${n} von ${l.steps.length}">${l.steps.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
  if (s.ex) {
    const x = BRIDGE_EX[s.ex]; newGame({ mode: 'ex', ex: x, exWhy: s.w, route: location.hash, hands: x.hands.map(E.parseHand), dealer: 0, title: 'Übung', label: `Ziel: ${x.goal} Stiche`, onDone: done });
    G.contract = { level: 1, strain: x.trump, dbl: 0, declarer: (x.leader + 3) % 4 }; tablePage(`${head}<h1>${s.h}</h1><p>${fmt(s.t)} Sie spielen Nord und Süd.</p>`); app.insertAdjacentHTML('beforeend', nav); startPlay(); return;
  }
  if (s.h) { done(); app.innerHTML = `<div class="lesson">${head}<h1>${s.h}</h1>${fmt(s.t)}${nav}</div>`; speak(s.t); return; }
  let q = s.q, a = s.a, w = s.w, o = s.o;
  if (s.bid) { const auc = s.bid.auc.map(t => t === '–' ? -1 : t === 'Kontra' ? -2 : E.bid(+t[0], SYM.indexOf(t.slice(1)))), d = s.bid.dealer ?? (((2 - auc.length) % 4) + 4) % 4, r = B.bidFor(auc, d, E.parseHand(s.bid.hand)); a = o.indexOf(E.callName(r.call));
    q = `${auc.length ? `Bisherige Reizung: ${auc.map((c, i) => `${SEAT[(d + i) % 4]} <b>${E.callName(c)}</b>`).join(', ')}.` : 'Sie sind Teiler.'} Was reizen Sie? [[${s.bid.hand}]]`; w = `<b>${E.callName(r.call)}</b>: ${esc(r.text)}${B.describe(r.c) ? ` (${esc(B.describe(r.c))})` : ''}. Ihr Blatt: ${handInfo(E.parseHand(s.bid.hand))}.`; }
  app.innerHTML = `<div class="lesson">${head}<h1>Frage</h1><p style="font-size:1.1rem">${fmt(q)}</p><div class="opts">${o.map((t, i) => `<button data-o="${i}">${fmt(t)}</button>`).join('')}</div><div id="ans" aria-live="polite"></div>${nav}</div>`;
  app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const i = +b.dataset.o; if (i === a) { b.classList.add('good'); app.querySelectorAll('[data-o]').forEach(x => x.disabled = true); done(); $('#ans').innerHTML = `<div class="msg ok"><b>Richtig.</b> ${fmt(w)}</div>`; speak(w); } else { b.classList.add('bad'); b.disabled = true; $('#ans').innerHTML = '<div class="msg no">Leider nicht. Versuchen Sie es noch einmal.</div>'; } });
}

/* ---------- Übrige Seiten ---------- */
function pageStart() {
  const ld = BRIDGE_LESSONS.filter(l => (store.lesson[l.id] || 0) >= l.steps.length).length, tot = CH.reduce((a, c) => a + BRIDGE_DEALS[c.id].length, 0), ok = CH.reduce((a, c) => a + chStat(c).ok, 0);
  app.innerHTML = `<h1>Bridge lernen, üben und spielen</h1><p class="lead">Drei Wege zum sicheren Spiel. Neu dabei? Beginnen Sie mit dem Kurs.</p><div class="paths">
  <a href="#kurs"><h2>Kurs</h2><p>Regeln, Stichtechnik, Spielplan und Reizung Schritt für Schritt, mit Übungen am Tisch.</p><div class="bar"><i style="width:${100 * ld / BRIDGE_LESSONS.length}%"></i></div><small>${ld} von ${BRIDGE_LESSONS.length} Lektionen fertig</small><span class="go">Zum Kurs</span></a>
  <a href="#trainer"><h2>Reiztrainer</h2><p>${tot} Blätter in elf Kapiteln. Jedes Gebot wird bewertet und erklärt.</p><div class="bar"><i style="width:${100 * ok / tot}%"></i></div><small>${ok} von ${tot} Blättern gelöst</small><span class="go">Zum Trainer</span></a>
  <a href="#spiel"><h2>Freies Spiel</h2><p>Unbegrenzt viele Blätter gegen den Computer, mit Analyse und Vergleichstisch.</p><small>${store.free.length} Blätter gespielt</small><span class="go">An den Tisch</span></a></div>`;
}
function pageWissen() {
  app.innerHTML = `<h1>Nachschlagen</h1><div class="toc" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))"><section class="panel"><h2>Das Bietsystem</h2>${fmt(BRIDGE_REF.system)}</section><div><section class="panel"><h2>Punkte zählen</h2>${BRIDGE_REF.punkte}<h2>Wie sitzen die Karten?</h2>${BRIDGE_REF.verteilung}</section><section class="panel" style="margin-top:18px"><h2>IMP-Tabelle</h2><table><tr><th>Differenz ab</th><th>IMP</th></tr>${E.IMPT.map((v, i) => `<tr><td>${v}</td><td>${i + 1}</td></tr>`).join('')}</table></section></div><section class="panel"><h2>Glossar</h2><dl>${BRIDGE_REF.glossar.map(([a, b]) => `<dt><b>${a}</b></dt><dd style="margin:0 0 .7em">${b}</dd>`).join('')}</dl></section></div>`;
}
function pageOpt() {
  const o = [['click', 'Karten und Gebote', [['1', 'Einfacher Klick'], ['2', 'Zwei Klicks: erst wählen, dann bestätigen']]], ['auto', 'Nach jedem Stich', [['1', 'Automatisch weiter'], ['0', 'Auf „Weiter“ warten']]], ['level', 'Spielstärke des Computers', [['200', 'Schnell'], ['900', 'Normal'], ['2500', 'Stark, mit mehr Bedenkzeit']]], ['checkBid', 'Gebote im freien Spiel prüfen', [['1', 'Ja, mit Erklärung'], ['0', 'Nein']]], ['compare', 'Vergleichstisch im freien Spiel', [['1', 'Ja'], ['0', 'Nein']]], ['sound', 'Erklärungen vorlesen', [['0', 'Nein, nur Text'], ['1', 'Ja, mit Computerstimme']]]];
  app.innerHTML = `<h1>Einstellungen</h1><div class="opt">${o.map(([k, t, v]) => `<label for="c-${k}">${t}</label><select id="c-${k}" data-cfg="${k}">${v.map(([a, b]) => `<option value="${a}" ${cfg[k] === a ? 'selected' : ''}>${b}</option>`).join('')}</select>`).join('')}</div><h2 style="margin-top:34px">Lernstand</h2><p>Ihr Lernstand liegt nur in diesem Browser. Mit einer Sicherung können Sie ihn auf ein anderes Gerät mitnehmen.</p><div class="row"><button class="btn" data-go="export">Lernstand sichern</button><label class="btn">Sicherung laden<input type="file" id="imp" accept=".json" hidden></label><button class="btn" data-go="reset">Lernstand löschen</button></div>`;
  app.querySelectorAll('[data-cfg]').forEach(s => s.onchange = () => { cfg[s.dataset.cfg] = s.value; save(); toast('Gespeichert.'); if (s.dataset.cfg === 'sound') speak('Ich lese Ihnen die Erklärungen vor.'); });
  $('#imp').onchange = async e => { try { const j = JSON.parse(await e.target.files[0].text()); if (!j.cfg || !j.train || !Array.isArray(j.free)) throw 0; localStorage.setItem(KEY, JSON.stringify(j)); location.reload(); } catch (x) { toast('Diese Datei ist keine gültige Sicherung.'); } };
}
const GO = {
  train: () => nextTrain(-1), free: () => { store.mini = false; queue = []; nextFree(); }, mini: () => { store.mini = true; queue = []; nextFree(); }, own: () => ownDialog(), pbn: pbnDialog,
  num: () => ask(`<h2>Blattnummer</h2><input type="number" id="bn" min="1" max="99999999" value="${store.next || 1}" aria-label="Blattnummer">`, 'Spielen', () => { const n = Math.floor(+$('#bn').value); if (n >= 1 && n < 1e8) { store.mini = false; queue = []; dealNo(n); } else toast('Bitte eine Zahl zwischen 1 und 99999999 eingeben.'); }),
  clear: () => ask('<h2>Ergebnisse löschen?</h2><p>Die Liste der frei gespielten Blätter wird geleert.</p>', 'Löschen', () => { store.free = []; save(); route(); }),
  reset: () => ask('<h2>Lernstand löschen?</h2><p>Kursfortschritt, Trainerstatistik und Ergebnisse gehen verloren.</p>', 'Alles löschen', () => { localStorage.removeItem(KEY); location.reload(); }),
  export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(store)], { type: 'application/json' })); a.download = 'bridge-lernstand.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
};
const ACT = {
  bid: () => bidLoop(), only: autoBid, bhint: () => bidHint(false), bsol: () => bidHint(true), play: () => startPlay(), hint: playHint, undo, claim: claimDialog, cont: () => { if (G.wait) { closeTrick(); playLoop(); } }, review,
  rp: () => { G.rv.i--; draw(); }, rn: () => { G.rv.i++; draw(); }, rx: () => { G.phase = 'done'; draw(); }, open: () => { G.open = !G.open; draw(); }, print: () => window.print(), toc: () => location.hash = '#trainer', variant: variantDialog,
  again: () => { G.id = ++gid; G.askLead = false; G.msg = null; G.replay = true; startPlay(); }, replay: () => { G.id = ++gid; G.msg = null; startPlay(); },
  redo: () => { if (G.mode === 'train') return route(); freeDeal({ n: G.n, hands: G.orig, dealer: G.dealer, vul: G.vul, label: G.label, title: G.title, mini: G.mini }); },
  next: () => G.mode === 'train' ? nextTrain(G.idx) : nextFree()
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-card],[data-bid],[data-act],[data-call],[data-go],[data-ch],[data-board]'); if (!t || t.disabled) return; const d = t.dataset;
  if (d.card != null) userCard(+d.card); else if (d.bid != null) { if (G.phase === 'mini') miniStart({ level: E.level(+d.bid), strain: E.strain(+d.bid) }); else userCall(+d.bid); }
  else if (d.act) ACT[d.act](); else if (d.go) GO[d.go](); else if (d.ch != null) { tsel = +d.ch; pageTrainer(); } else if (d.board != null) { tmode = 'chap'; location.hash = `#blatt/${CH[tsel].id}/${+d.board + 1}`; }
  else if (d.call != null) { const x = G.st.hist[+d.call]; G.msg = { html: `<p><b>${SEAT[x.seat]}: ${callH(x.call)}</b> – ${fmt(esc(x.rule.text))}${B.describe(x.rule.c) ? ` (${fmt(esc(B.describe(x.rule.c)))})` : ''}</p>`, cls: '' }; draw(); }
});
function route() {
  const [p, a, b, c] = (location.hash.slice(1) || 'start').split('/'); if (window.speechSynthesis) speechSynthesis.cancel();
  const map = { start: pageStart, kurs: pageKurs, lektion: () => pageLektion(a, +b), trainer: pageTrainer, blatt: () => pageBoard(a, +b - 1, c), spiel: pageSpiel, tisch: pageTisch, wissen: pageWissen, optionen: pageOpt };
  const top = { lektion: 'kurs', blatt: 'trainer', tisch: 'spiel' }[p] || p; document.querySelectorAll('#nav a').forEach(x => { const on = x.hash === '#' + top; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
  (map[p] || pageStart)(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route); route();
window.__bridge = { get G() { return G; }, E, B, P, pool };
})();
