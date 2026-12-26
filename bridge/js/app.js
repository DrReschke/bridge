/* Bridge: App-Kern (Zustand, Einstellungen, Hilfen, Double-Dummy-Rechner). Router und Startseite: start.js */
(function (G) {
  'use strict';
  var B = G.B, Bidder = G.Bidder, Play = G.Play;
  var App = G.App = { views: {} };
  App.VERSION = '3.0';

  // ---------------- Hilfen ----------------
  var $ = App.$ = function (sel, root) { return (root || document).querySelector(sel); };
  App.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = App.esc = B.esc;
  App.suitText = function (t) {
    // \u2665 \u2666 \u2660 \u2663 in Text farbig darstellen (Text muss bereits escaped sein)
    return String(t).replace(/\u2660/g, '<span class="s0">\u2660</span>').replace(/\u2665/g, '<span class="s1">\u2665</span>').replace(/\u2666/g, '<span class="s2">\u2666</span>').replace(/\u2663/g, '<span class="s3">\u2663</span>');
  };
  App.txt = function (t) { return App.suitText(esc(t)); };
  App.store = {
    get: function (k, d) { try { var v = localStorage.getItem('bridge.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('bridge.' + k, JSON.stringify(v)); } catch (e) { } }
  };
  App.on = function (root, ev, sel, fn) {
    root.addEventListener(ev, function (e) { var t = e.target.closest(sel); if (t && root.contains(t)) fn(e, t); });
  };
  App.toast = function (msg) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 14px;border-radius:9px;z-index:70;font-weight:600;max-width:90vw';
    d.textContent = msg; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600);
  };

  // ---------------- Einstellungen ----------------
  var DISPLAY_DEFAULTS = { theme: 'auto', four: false, robot: 'dd', speed: 'normal', showDD: true };
  // Seit 26.12.2026 ist \u201egenau 9\u201c voreingestellt. Fr\u00fcher gespeicherte Einstellungen enthalten das alte 8-9 mit, ohne dass es jemand gew\u00e4hlt hat.
  if (!App.store.get('nt2neu', 0)) { var altBid = App.store.get('bid', {}); if (altBid.nt2Invite === '8-9') { delete altBid.nt2Invite; App.store.set('bid', altBid); } App.store.set('nt2neu', 1); }
  App.settings = {
    bid: Object.assign({}, Bidder.DEFAULTS, App.store.get('bid', {})),
    sig: Object.assign({}, Play.SIG_DEFAULTS, App.store.get('sig', {})),
    ui: Object.assign({}, DISPLAY_DEFAULTS, App.store.get('ui', {}))
  };
  // nur das, was die Person selbst abweichend von der Grundeinstellung gew\u00e4hlt hat
  App.eigene = function (g, own) { var d = g === 'bid' ? Bidder.DEFAULTS : Play.SIG_DEFAULTS, o = {}; Object.keys(own || {}).forEach(function (k) { if (k in d && own[k] !== d[k]) o[k] = own[k]; }); return o; };
  App.saveSettings = function () { App.store.set('bid', App.settings.bid); App.store.set('sig', App.settings.sig); App.store.set('ui', App.settings.ui); App.applyUI(); };
  App.applyUI = function () {
    var r = document.documentElement, ui = App.settings.ui;
    if (ui.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', ui.theme);
    r.classList.toggle('four', !!ui.four);
  };
  App.isDark = function () {
    var t = App.settings.ui.theme;
    if (t === 'dark') return true; if (t === 'light') return false;
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; }
  };
  App.delay = function () { return { schnell: 150, normal: 450, langsam: 900 }[App.settings.ui.speed] || 450; };

  // ---------------- aktuelles Blatt ----------------
  App.newBoard = function (hands, opts) {
    opts = opts || {};
    var num = opts.board || (1 + Math.floor(Math.random() * 16));
    var bd = { hands: hands, board: num, dealer: opts.dealer != null ? opts.dealer : B.dealerOf(num), vul: opts.vul || B.vulOf(num), auction: opts.auction || null, notes: opts.notes || null, contract: opts.contract || null, source: opts.source || 'Zufall' };
    return bd;
  };
  App.ensureAuction = function (bd) {
    if (!bd.auction || !bd.auction.length || !B.auctionOver(bd.auction)) {
      var r = Bidder.bidDeal(bd.hands, bd.dealer, App.settings.bid, bd.vul);
      bd.auction = r.auction; bd.notes = r.notes; bd.auctionBy = 'system';
    }
    if (!bd.contract) bd.contract = B.finalContract(bd.auction, bd.dealer);
    return bd;
  };
  App.setBoard = function (bd) {
    App.board = bd;
    App.store.set('board', { pbn: B.dealToPBN(bd.hands), board: bd.board, dealer: bd.dealer, vul: bd.vul, auction: bd.auction, contract: bd.contract, source: bd.source, auctionBy: bd.auctionBy });
    App.boardVersion = (App.boardVersion || 0) + 1;
  };
  (function restore() {
    var s = App.store.get('board', null);
    try {
      if (s && s.pbn) {
        var bd = App.newBoard(B.parseDealPBN(s.pbn), s);
        bd.auctionBy = s.auctionBy;
        if (!B.validateDeal(bd.hands).length) { App.board = bd; return; }
      }
    } catch (e) { }
    App.board = App.newBoard(B.randomDeal());
  })();
  App.boardToExport = function (bd) {
    bd = bd || App.board;
    var o = { hands: bd.hands, board: bd.board, dealer: bd.dealer, vul: bd.vul, auction: bd.auction || [], contract: bd.contract || null };
    var tab = App.DD.cached(bd.hands); if (tab) o.ddTable = tab;
    return o;
  };
  App.fbContext = null; // von der aktiven Seite gesetzt: function () -> string

  // ---------------- Markdown (Wissen) ----------------
  App.kb = null; App.kbMap = {};
  App.loadKB = function () {
    if (App._kbP) return App._kbP;
    App._kbP = (G.KB ? Promise.resolve(G.KB) : fetch('data/kb.json').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })).then(function (d) {
      App.kb = d; d.entries.forEach(function (e) { App.kbMap[e.id] = e; }); return d;
    }).catch(function (e) { App._kbP = null; throw e; });
    return App._kbP;
  };
  function inline(t) {
    t = esc(t);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    t = t.replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    t = t.replace(/\b([A-Z]{2}-[A-Z0-9\u00c4\u00d6\u00dc]+(?:-[A-Z0-9\u00c4\u00d6\u00dc]+)*)\b/g, function (m) { return App.kbMap[m] ? '<a href="#wissen/' + m + '" class="kblink" data-ref="' + m + '">' + esc(App.kbMap[m].t) + '</a>' : m; });
    return App.suitText(t);
  }
  App.md = function (src) {
    var lines = String(src || '').replace(/\r/g, '').split('\n'), out = [], i = 0, para = [];
    function flush() { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
    while (i < lines.length) {
      var l = lines[i];
      if (/^\s*$/.test(l)) { flush(); i++; continue; }
      var h = /^(#{1,4})\s+(.*)$/.exec(l);
      if (h) { flush(); var lv = Math.min(4, h[1].length + 2); out.push('<h' + lv + '>' + inline(h[2]) + '</h' + lv + '>'); i++; continue; }
      if (/^\s*\|/.test(l)) {
        flush(); var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        var html = '<div class="scroll"><table>';
        rows.forEach(function (r, k) {
          if (/^\s*\|[\s:|-]+\|\s*$/.test(r)) return;
          var cells = r.trim().replace(/^\||\|$/g, '').split('|');
          var tag = k === 0 ? 'th' : 'td';
          html += '<tr>' + cells.map(function (c) { return '<' + tag + '>' + inline(c.trim()) + '</' + tag + '>'; }).join('') + '</tr>';
        });
        out.push(html + '</table></div>'); continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        flush(); var ordered = /^\s*\d+\./.test(l), items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          var it = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''); i++;
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) { it += ' ' + lines[i].trim(); i++; }
          items.push('<li>' + inline(it) + '</li>');
        }
        out.push(ordered ? '<ol>' + items.join('') + '</ol>' : '<ul>' + items.join('') + '</ul>'); continue;
      }
      if (/^>\s?/.test(l)) { flush(); var q = []; while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, '')); i++; } out.push('<div class="expl">' + inline(q.join(' ')) + '</div>'); continue; }
      para.push(l.trim()); i++;
    }
    flush();
    return out.join('');
  };
  // Aufklappbarer Bereich: merkt sich, ob er offen ist
  App._fold = {};
  App.wide = function () { return G.innerWidth > 900; };
  App.fold = function (key, title, body, open, cls) {
    var o = key in App._fold ? App._fold[key] : !!open;
    return '<details class="fold' + (cls ? ' ' + cls : '') + '" data-fold="' + key + '"' + (o ? ' open' : '') + '><summary><span class="ft">' + title + '</span></summary><div class="foldb">' + body + '</div></details>';
  };
  document.addEventListener('toggle', function (e) { var k = e.target && e.target.getAttribute && e.target.getAttribute('data-fold'); if (k) App._fold[k] = e.target.open; }, true);
  // Tippen auf ein Gebot in der Reiztabelle zeigt die Begr\u00fcndung darunter
  document.addEventListener('click', function (e) {
    var td = e.target.closest && e.target.closest('table.auction td[title]'); if (!td) return;
    var wrap = td.closest('.scroll'), tip = wrap.nextElementSibling;
    if (!tip || !tip.classList.contains('bidtip')) { tip = document.createElement('div'); tip.className = 'bidtip'; wrap.parentNode.insertBefore(tip, wrap.nextSibling); }
    var same = td.classList.contains('sel');
    App.$$('td.sel', wrap).forEach(function (x) { x.classList.remove('sel'); });
    if (same) { tip.remove(); return; }
    td.classList.add('sel'); tip.innerHTML = '<b>' + td.innerHTML + '</b> ' + App.txt(td.getAttribute('title'));
  });
  App.refChips = function (refs) {
    if (!refs || !refs.length) return '';
    var u = refs.filter(function (x, i) { return x && refs.indexOf(x) === i; });
    return '<div class="refs">' + u.map(function (r) {
      var e = App.kbMap[r];
      return '<button class="ref" data-ref="' + esc(r) + '" title="' + esc(e ? e.t : r) + '">' + esc(e ? e.t : r) + '</button>';
    }).join('') + '</div>';
  };
  App.explBox = function (title, text, refs, cls) {
    return '<div class="expl ' + (cls || '') + '">' + (title ? '<div class="t">' + title + '</div>' : '') + '<div>' + App.txt(text || '') + '</div>' + App.refChips(refs) + '</div>';
  };
  // Klick auf Verweis -> Wissenseintrag als Fenster
  App.openRef = function (id) {
    App.loadKB().then(function () {
      var e = App.kbMap[id];
      if (!e) { App.toast('Eintrag ' + id + ' nicht gefunden'); return; }
      App.modal('<div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><h2 style="margin:0">' + App.txt(e.t) + '</h2><button type="button" class="btn sm" data-close>Schlie\u00dfen</button></div>' +
        '<div class="md">' + App.md(App.kbSauber(e.b)) + '</div><p><a href="#wissen/' + esc(e.id) + '" data-close>Im Wissen \u00f6ffnen</a></p>', { plain: true });
    });
  };
  document.addEventListener('click', function (e) {
    var r = e.target.closest('[data-ref]');
    if (r) { e.preventDefault(); App.openRef(r.getAttribute('data-ref')); }
  });

  // ---------------- Fenster ----------------
  App.modal = function (html, opts) {
    var root = $('#modalRoot');
    root.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><div class="box' + (opts && opts.plain ? ' plain' : '') + '">' + html + '</div></div>';
    var m = root.firstChild;
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-close]')) App.closeModal(); });
    document.addEventListener('keydown', escClose);
    return m;
  };
  function escClose(e) { if (e.key === 'Escape') App.closeModal(); }
  App.closeModal = function () { $('#modalRoot').innerHTML = ''; document.removeEventListener('keydown', escClose); };

  // ---------------- Double-Dummy-Rechner (Worker) ----------------
  App.DD = (function () {
    var mode = null, initP = null, blobURL = null;
    var pool = [], queue = [], playW = null, playJob = null, nextId = 1;
    var tabCache = {}, movesCache = new Map();
    var poolSize = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 2));
    function spawn() { return new Worker(blobURL || 'js/dds.js'); }
    function test(url) {
      return new Promise(function (res) {
        var w; try { w = new Worker(url); } catch (e) { res(false); return; }
        var to = setTimeout(function () { w.terminate(); res(false); }, 5000);
        w.onmessage = function (ev) { clearTimeout(to); w.terminate(); res(ev.data && ev.data.id === -1); };
        w.onerror = function () { clearTimeout(to); w.terminate(); res(false); };
        w.postMessage({ id: -1, cmd: 'ping' });
      });
    }
    function init() {
      if (initP) return initP;
      initP = test('js/dds.js').then(function (ok) {
        if (ok) return 'worker';
        return (G.DDSText ? Promise.resolve(G.DDSText) : fetch('js/dds.js').then(function (r) { return r.text(); })).then(function (txt) {
          blobURL = URL.createObjectURL(new Blob([txt], { type: 'text/javascript' }));
          return test(blobURL).then(function (ok2) { return ok2 ? 'blob' : 'main'; });
        }).catch(function () { return 'main'; });
      }).then(function (m) { mode = m; return m; });
      return initP;
    }
    function mkSlot() { var s = { w: spawn(), job: null }; s.w.onmessage = function (ev) { onMsg(s, ev.data); }; s.w.onerror = function (e) { if (s.job) { var j = s.job; s.job = null; j.reject(new Error('Rechenfehler')); } }; return s; }
    function onMsg(s, d) {
      var j = s.job; if (!j || d.id !== j.id) return;
      if (d.partial) { if (j.onPartial) j.onPartial(d); return; }
      s.job = null; clearTimeout(j.timer);
      if (d.error) j.reject(new Error(d.error)); else j.resolve(d.result);
      pump();
    }
    function pump() {
      while (queue.length) {
        var free = null;
        for (var i = 0; i < pool.length; i++) if (!pool[i].job) { free = pool[i]; break; }
        if (!free && pool.length < poolSize) { free = mkSlot(); pool.push(free); }
        if (!free) return;
        var j = queue.shift(); if (j.cancelled) continue;
        startOn(free, j);
      }
    }
    function startOn(slot, j) {
      slot.job = j;
      if (j.timeout) j.timer = setTimeout(function () { kill(slot, 'timeout'); }, j.timeout);
      slot.w.postMessage(Object.assign({ id: j.id, cmd: j.cmd }, j.data));
    }
    function kill(slot, why) {
      var j = slot.job; slot.job = null;
      try { slot.w.terminate(); } catch (e) { }
      var fresh = mkSlot(); slot.w = fresh.w; slot.w.onmessage = function (ev) { onMsg(slot, ev.data); };
      if (j) { clearTimeout(j.timer); j.reject(new Error(why)); }
      pump();
    }
    function mainRun(cmd, data, onPartial) {
      return new Promise(function (res, rej) {
        setTimeout(function () {
          try {
            var D = G.DDS, out;
            if (cmd === 'table') out = D.ddTable(data.hands, function (st, d, v) { if (onPartial) onPartial({ st: st, d: d, v: v }); }, data.strains);
            else if (cmd === 'moves') out = D.analyseMoves(data.hands, data.trump, data.leader, data.trick);
            else if (cmd === 'best') out = D.bestMoves(data.hands, data.trump, data.leader, data.trick);
            else out = D.solveNS(data.hands, data.trump, data.leader, data.trick);
            res(out);
          } catch (e) { rej(e); }
        }, 30);
      });
    }
    function run(cmd, data, onPartial, timeout) {
      return init().then(function (m) {
        if (m === 'main') return mainRun(cmd, data, onPartial);
        return new Promise(function (res, rej) { var j = { id: nextId++, cmd: cmd, data: data, onPartial: onPartial, resolve: res, reject: rej, timeout: timeout }; queue.push(j); pump(); });
      });
    }
    function key(h) { return B.dealToPBN(h); }
    // Vollst\u00e4ndige Tabelle, Fortschritt pro Zelle: onCell(strain, decl, tricks)
    function table(hands, onCell) {
      var k = key(hands);
      if (tabCache[k] && tabCache[k].done) { var t = tabCache[k].tab; for (var st = 0; st < 5; st++) for (var d = 0; d < 4; d++) onCell && onCell(st, d, t[st][d]); return Promise.resolve(t); }
      if (tabCache[k] && tabCache[k].p) { var e0 = tabCache[k]; e0.listeners.push(onCell); for (var st2 = 0; st2 < 5; st2++) for (var d2 = 0; d2 < 4; d2++) if (e0.tab[st2][d2] != null && onCell) onCell(st2, d2, e0.tab[st2][d2]); return e0.p; }
      var e = tabCache[k] = { tab: [[], [], [], [], []], done: false, listeners: [onCell] };
      function cell(st, d, v) { e.tab[st][d] = v; e.listeners.forEach(function (f) { if (f) f(st, d, v); }); }
      e.p = Promise.all([4, 0, 1, 2, 3].map(function (st) {
        return run('table', { hands: hands, strains: [st] }, function (p) { cell(p.st, p.d, p.v); }, 90000).then(function (res) { for (var d = 0; d < 4; d++) if (res[st][d] != null) cell(st, d, res[st][d]); }, function () { e.partial = true; for (var d = 0; d < 4; d++) if (e.tab[st][d] == null) cell(st, d, null); });
      })).then(function () { e.done = !e.partial; if (e.partial) delete tabCache[k]; return e.tab; }, function (err) { delete tabCache[k]; throw err; });
      return e.p;
    }
    function cached(hands) { var e = tabCache[key(hands)]; return e && e.done ? e.tab : null; }
    // Werte aller legalen Karten; nur ein Auftrag gleichzeitig (\u00e4ltere werden abgebrochen)
    function moves(hands, trump, leader, trick, timeout) { return playCmd('moves', hands, trump, leader, trick, timeout); }
    function best(hands, trump, leader, trick, timeout) { return playCmd('best', hands, trump, leader, trick, timeout); }
    function playCmd(cmd, hands, trump, leader, trick, timeout) {
      var k = cmd + '|' + key(hands) + '|' + trump + '|' + leader + '|' + JSON.stringify(trick);
      if (movesCache.has(k)) return Promise.resolve(movesCache.get(k));
      return init().then(function (m) {
        if (m === 'main') return mainRun(cmd, { hands: hands, trump: trump, leader: leader, trick: trick });
        if (!playW) { playW = { w: spawn(), job: null }; playW.w.onmessage = function (ev) { onPlayMsg(ev.data); }; }
        if (playW.job) killPlay('abgebrochen');
        return new Promise(function (res, rej) {
          var j = { id: nextId++, resolve: res, reject: rej };
          playW.job = j;
          if (timeout) j.timer = setTimeout(function () { killPlay('timeout'); }, timeout);
          playW.w.postMessage({ id: j.id, cmd: cmd, hands: hands, trump: trump, leader: leader, trick: trick });
        });
      }).then(function (r) { movesCache.set(k, r); if (movesCache.size > 400) movesCache.delete(movesCache.keys().next().value); return r; });
    }
    function onPlayMsg(d) {
      var j = playW && playW.job; if (!j || d.id !== j.id) return;
      playW.job = null; clearTimeout(j.timer);
      if (d.error) j.reject(new Error(d.error)); else j.resolve(d.result);
    }
    function killPlay(why) {
      var j = playW.job; playW.job = null;
      try { playW.w.terminate(); } catch (e) { }
      playW.w = spawn(); playW.w.onmessage = function (ev) { onPlayMsg(ev.data); };
      if (j) { clearTimeout(j.timer); j.reject(new Error(why)); }
    }
    function cancelPlay() { if (playW && playW.job) killPlay('abgebrochen'); }
    return { init: init, table: table, cached: cached, moves: moves, best: best, cancelPlay: cancelPlay, mode: function () { return mode; } };
  })();

  // DD-Tabelle als HTML (Zellen werden nach und nach gef\u00fcllt)
  App.ddTableHTML = function (id) {
    var cols = [0, 2, 1, 3];
    var h = '<div class="scroll"><table class="dd" id="' + id + '"><tr><th></th>' + cols.map(function (d) { return '<th>' + B.SEAT_NAMES[d] + '</th>'; }).join('') + '</tr>';
    [4, 0, 1, 2, 3].forEach(function (st) {
      h += '<tr><th>' + (st === 4 ? 'SA' : '<span class="s' + st + '">' + B.SUITS[st] + '</span>') + '</th>' + cols.map(function (d) { return '<td class="pending" data-st="' + st + '" data-d="' + d + '"><span class="spin"></span></td>'; }).join('') + '</tr>';
    });
    return h + '</table></div>';
  };
  App.ddFillCell = function (tbl, st, d, v) {
    if (!tbl) return;
    var td = tbl.querySelector('td[data-st="' + st + '"][data-d="' + d + '"]'); if (!td) return;
    td.classList.remove('pending');
    if (v == null) { td.innerHTML = '?'; td.title = 'Zu aufwendig, Berechnung abgebrochen'; return; }
    var lvl = v - 6;
    td.innerHTML = v + '<div class="small muted" style="font-size:11px;line-height:1">' + (lvl >= 1 ? lvl + (st === 4 ? 'SA' : B.SUITS[st]) : '\u2013') + '</div>';
    td.classList.toggle('make', lvl >= 1 && (st === 4 ? lvl >= 3 : st <= 1 ? lvl >= 4 : lvl >= 5));
    td.title = B.SEAT_NAMES[d] + ' als Alleinspieler in ' + B.STRAIN[st] + ': ' + v + ' Stiche';
  };
  // Zusammenfassung: was ist machbar
  App.ddSummary = function (tab, vul) {
    var lines = [];
    [0, 1].forEach(function (side) {
      var best = [];
      [4, 0, 1, 2, 3].forEach(function (st) {
        var a = tab[st][side], b = tab[st][side + 2];
        if (a == null || b == null) return;
        var t = Math.max(a, b), lvl = t - 6;
        if (lvl < 1) return;
        var who = a === b ? (side ? 'Ost/West' : 'Nord/S\u00fcd') + ' (beide)' : B.SEAT_NAMES[a > b ? side : side + 2];
        best.push({ st: st, lvl: lvl, who: who, t: t });
      });
      best.sort(function (x, y) { return (y.lvl * 5 + (y.st === 4 ? 4 : 3 - y.st)) - (x.lvl * 5 + (x.st === 4 ? 4 : 3 - x.st)); });
      var name = side ? 'Ost/West' : 'Nord/S\u00fcd';
      lines.push('<b>' + name + ':</b> ' + (best.length ? best.map(function (b) { return '<span class="bid">' + b.lvl + (b.st === 4 ? 'SA' : '<span class="s' + b.st + '">' + B.SUITS[b.st] + '</span>') + '</span> von ' + b.who; }).join(', ') : 'kein Kontrakt erf\u00fcllbar'));
    });
    var complete = tab.every(function (r) { return r.length === 4 && r.every(function (x) { return x != null; }); });
    if (complete) { var p = Play.par(tab, vul || 'None'); lines.push('<b>Par:</b> ' + App.txt(p.text)); }
    else lines.push('<span class="muted">Einzelne Werte waren zu aufwendig (Fragezeichen); Par wird deshalb nicht angezeigt.</span>');
    return lines.join('<br>');
  };

  // ---------------- Bietbox ----------------
  App.bidboxHTML = function (auction, dealer) {
    var legal = B.legalBids(auction, dealer), L = {}; legal.forEach(function (b) { L[b] = 1; });
    var h = '<div class="bidbox">';
    for (var l = 1; l <= 7; l++) [3, 2, 1, 0, 4].forEach(function (st) { var b = B.bidFrom(l, st); h += '<button data-bid="' + b + '"' + (L[b] ? '' : ' disabled') + '>' + B.bidHTML(b) + '</button>'; });
    h += '<div class="calls"><button data-bid="P">Passe</button><button data-bid="X"' + (L.X ? '' : ' disabled') + '>X</button><button data-bid="XX"' + (L.XX ? '' : ' disabled') + '>XX</button></div></div>';
    return h;
  };
  App.boardInfo = function (bd) {
    return 'Board ' + bd.board + ' \u00b7 Teiler ' + B.SEAT_NAMES[bd.dealer] + ' \u00b7 Gefahr ' + B.VUL_DE[bd.vul];
  };

  // ---------------- Datenbank ----------------
  var dbPromise = null;
  App.getDB = function () {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (res) {
      if (!G.claude || !G.claude.use) { res(null); return; }
      var t = setTimeout(function () { res(null); }, 20000);
      G.claude.use('db').then(function (db) { clearTimeout(t); res(db); }, function () { clearTimeout(t); res(null); });
    });
    return dbPromise;
  };
  App.DISPLAY_DEFAULTS = DISPLAY_DEFAULTS;
  App.inline = inline;

  // ---------------- Blatt weitergeben ----------------
  // jedes Blatt l\u00e4sst sich an die Analyse \u00fcbergeben; o.tab: blatt | reizung | spiel | tipps
  App.toAnalyse = function (bd, o) {
    var S = App.anaState || (App.anaState = {}), b = Object.assign({}, bd);
    S.boards = [{ bd: b, res: {} }]; S.cur = 0; S.tab = (o && o.tab) || 'reizung'; S.sicht = b.auction && (b.auctionBy === 'du' || b.auctionBy === 'import') ? 'tisch' : 'alle';
    App.setBoard(b); App.go('analyse');
  };
  App.anaBtn = '<button type="button" class="btn" data-analyse>Zur Analyse</button>';
  App.bindAna = function (root, fn) { App.$$('[data-analyse]', root).forEach(function (b) { b.onclick = function () { App.toAnalyse(fn()); }; }); };
})(window);
