/* \u00dcben / Zu zweit reizen: zwei Personen an zwei Ger\u00e4ten reizen dasselbe Blatt.
   Austeilen, Gegner und Vergleich mit dem System macht der Server (netlify/functions/raum.mts);
   hier wird nur gezeigt und geklickt. Der Schl\u00fcssel zum eigenen Platz bleibt in diesem Browser. */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, $ = App.$, esc = App.esc;
  var SEITE = 'https://bridge-reschke.netlify.app/';
  var THEMEN = [['alle', 'Alle Bl\u00e4tter'], ['punkte', 'Wir haben die Punkte'], ['partie', 'Vollspiel oder nicht?'], ['sa', '1SA und 2SA er\u00f6ffnet'], ['fit', 'Fit in Oberfarbe'], ['schwach', 'Weak Two und Sperren'], ['stark', 'Stark: 2\u2663 und 2\u2666'], ['schlemm', 'Schlemmn\u00e4he'], ['gegen', 'Die Gegner er\u00f6ffnen']];
  var PAUSE = 40 * 60000; // so lange ohne \u00c4nderung, dann wird nicht mehr nachgefragt

  function online() { return G.NETZ && /^https?:$/.test(location.protocol); }
  function raeume() { return App.store.get('raeume', {}); }
  function merke(code, geheim) { var r = raeume(); if (geheim) r[code] = geheim; else delete r[code]; App.store.set('raeume', r); App.store.set('raum', geheim ? code : null); }
  function ruf(daten, geheim, lesen) {
    var h = geheim ? { authorization: 'Bearer ' + geheim } : {};
    return fetch('/api/raum' + (lesen || ''), lesen ? { headers: h, cache: 'no-store' } : { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, h), body: JSON.stringify(daten) }).then(function (r) {
      if (r.status === 204) return null;
      return r.json().catch(function () { return {}; }).then(function (d) { if (r.ok) return d; var e = new Error(d.fehler || 'Das hat nicht geklappt'); e.status = r.status; throw e; });
    }, function () { throw new Error('Keine Verbindung. Bist du online?'); });
  }
  function kopf(t) { return '<p class="crumb"><a href="#ueben">\u00dcben</a></p><h1>' + t + '</h1>'; }
  function wahlHTML(w) {
    return '<label class="f" for="pT">Welche Bl\u00e4tter?<select id="pT">' + THEMEN.map(function (t) { return '<option value="' + t[0] + '"' + (t[0] === w.thema ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="ck"><input type="checkbox" id="pG"' + (w.gegner ? ' checked' : '') + (w.thema === 'gegen' ? ' disabled' : '') + '> Die Gegner reizen mit</label>';
  }
  function bindWahl(el, fn) {
    var t = $('#pT', el), g = $('#pG', el), frei = g.checked;
    t.onchange = function () { var m = t.value === 'gegen'; if (!g.disabled) frei = g.checked; g.disabled = m; g.checked = m || frei; if (fn) fn(); };
    g.onchange = function () { if (fn) fn(); };
  }
  function wahl(el) { return { thema: $('#pT', el).value, gegner: $('#pG', el).checked }; }

  App.partner = function (el, arg) {
    if (!online()) {
      el.innerHTML = kopf('Zu zweit reizen') + '<div class="lesson" style="margin-left:0"><p class="lead">Daf\u00fcr m\u00fcssen zwei Ger\u00e4te miteinander verbunden sein. Das geht auf der \u00f6ffentlichen Bridge-Seite.</p><p><a class="btn pri big" href="' + SEITE + '#ueben/partner" target="_blank" rel="noopener">\u00d6ffentliche Seite \u00f6ffnen</a></p></div>'; return;
    }
    var code = String(arg || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), letzter = App.store.get('raum', null), meine = raeume();
    if (code && meine[code]) return raum(el, code, meine[code]);
    anmelden(el, code, !code && letzter && meine[letzter] ? letzter : null);
  };

  // ---------- Raum er\u00f6ffnen oder dazukommen ----------
  function anmelden(el, code, letzter) {
    var name = App.store.get('name', '');
    var nameF = '<label class="f" for="pN">Dein Name<input type="text" id="pN" maxlength="24" autocomplete="given-name" value="' + esc(name) + '"></label>';
    var neu = '<form class="panel pform" id="pNeu"><h2>Raum er\u00f6ffnen</h2>' + wahlHTML(App.store.get('partnerwahl', { thema: 'alle', gegner: false })) + '<button class="btn pri big">Raum er\u00f6ffnen</button></form>';
    var dazu = '<form class="panel pform" id="pDazu"><h2>' + (code ? 'Du bist eingeladen' : 'Dazukommen') + '</h2><label class="f" for="pC">Code deines Partners<input type="text" id="pC" class="pcode" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(code) + '"></label><button class="btn pri big">Mitmachen</button></form>';
    el.innerHTML = kopf('Zu zweit reizen') + '<p class="lead">Einer er\u00f6ffnet einen Raum und schickt dem anderen den Link. Danach reizt ihr dasselbe Blatt, jeder sieht nur seine Karten.</p>' +
      (letzter ? '<p><a class="btn big" href="#ueben/partner/' + letzter + '">Weiter in Raum ' + letzter + '</a></p>' : '') +
      '<div class="pname">' + nameF + '</div><p class="err" id="pE" role="alert"></p><div class="grid3">' + (code ? dazu + neu : neu + dazu) + '</div>';
    bindWahl($('#pNeu', el));
    function los(e, daten) {
      e.preventDefault(); var n = $('#pN', el).value.trim(), er = $('#pE', el), k = $('button', e.target); er.textContent = '';
      if (!n) { er.textContent = 'Trag bitte zuerst deinen Namen ein.'; $('#pN', el).focus(); return; }
      if (daten.was === 'beitreten' && daten.code.replace(/[^a-z0-9]/gi, '').length !== 6) { er.textContent = 'Der Code hat sechs Zeichen.'; $('#pC', el).focus(); return; }
      App.store.set('name', n); k.disabled = true;
      ruf(Object.assign({ name: n }, daten)).then(function (d) { merke(d.raum.code, d.geheim); if (el.isConnected) App.go('ueben/partner/' + d.raum.code); }, function (x) { k.disabled = false; er.textContent = x.message; });
    }
    $('#pNeu', el).onsubmit = function (e) { var w = wahl(el); App.store.set('partnerwahl', w); los(e, { was: 'neu', wahl: w, system: App.settings.bid }); };
    $('#pDazu', el).onsubmit = function (e) { los(e, { was: 'beitreten', code: $('#pC', el).value }); };
  }

  // ---------- Im Raum ----------
  function raum(el, code, geheim) {
    var da = true, R = null, uhr = null, seit = Date.now(), laeuft = false, stoerung = false, titel = document.title, rechnet = 0;
    var link = location.href.split('#')[0] + '#ueben/partner/' + code;
    App.leave = function () { da = false; clearTimeout(uhr); document.removeEventListener('visibilitychange', wach); document.title = titel; };
    document.addEventListener('visibilitychange', wach);
    el.innerHTML = kopf('Zu zweit reizen') + '<p class="muted"><span class="spin"></span> Raum ' + esc(code) + ' wird ge\u00f6ffnet \u2026</p>';
    frag();

    function wach() { if (!document.hidden && da) { if (Date.now() - seit > PAUSE) seit = Date.now(); frag(); } }
    // Nachfragen, was der Partner getan hat: erst schnell, bei langer Stille seltener
    function plane() {
      clearTimeout(uhr); if (!da) return; var still = Date.now() - seit;
      if (still > PAUSE) { var s = $('#pS', el); if (s) { s.innerHTML = 'Pause. <button type="button" class="linkbtn" id="pW">Weiter</button>'; $('#pW', el).onclick = function () { seit = Date.now(); s.textContent = ''; frag(); }; } return; }
      var warten = R && R.blatt && R.blatt.dran === R.ich ? 6000 : 2000;
      uhr = setTimeout(frag, document.hidden ? 15000 : still > 600000 ? 10000 : still > 180000 ? Math.max(5000, warten) : warten);
    }
    function frag() {
      if (laeuft || !da) return; laeuft = true; clearTimeout(uhr);
      ruf(null, geheim, '?code=' + code + '&v=' + (R ? R.v : 0)).then(function (d) { laeuft = false; if (!da) return; netz(true); if (d) nimm(d); plane(); }, function (e) {
        laeuft = false; if (!da) return;
        if (e.status === 404 || e.status === 403) { merke(code, null); raus(e.status === 404 ? 'Diesen Raum gibt es nicht mehr.' : 'Dein Platz in diesem Raum wurde freigegeben. Mit dem Code kannst du wieder dazukommen.', e.status === 403); return; }
        netz(false); plane();
      });
    }
    function netz(ok) { if (stoerung === !ok) return; stoerung = !ok; var s = $('#pS', el); if (s) s.textContent = ok ? '' : 'Verbindung unterbrochen, ich versuche es weiter \u2026'; }
    function raus(t, wieder) { App.leave(); App.leave = null; el.innerHTML = kopf('Zu zweit reizen') + '<p class="lead">' + t + '</p><p><button type="button" class="btn pri big" id="pR">' + (wieder ? 'Wieder dazukommen' : 'Neuer Raum') + '</button></p>'; $('#pR', el).onclick = function () { App.go('ueben/partner' + (wieder ? '/' + code : '')); }; }
    function nimm(d) { if (R && d.v <= R.v) return; var a = R && R.blatt, n = d.blatt; R = d; seit = Date.now(); draw(); if (n && (!a || a.nr !== n.nr || a.vorbei !== n.vorbei)) G.scrollTo(0, 0); }
    function tu(daten) {
      App.$$('button', el).forEach(function (b) { if (b.closest('.bidbox') || b.hasAttribute('data-tu')) b.disabled = true; });
      return ruf(Object.assign({ code: code }, daten), geheim).then(function (d) { if (!da) return; var v = R.v; if (d.raum) nimm(d.raum); if (R.v === v) draw(); plane(); }, function (e) { if (!da) return; App.toast(e.message); draw(); if (e.status === 403 || e.status === 404) frag(); });
    }

    function draw() {
      var b = R.blatt, partner = R.namen[R.ich ? 0 : 1], P = partner ? esc(partner) : 'Dein Partner', dran = b && b.dran === R.ich && partner;
      document.title = dran ? '\u25cf Du bist dran' : titel;
      var s = R.stand;
      el.innerHTML = '<p class="crumb"><a href="#ueben">\u00dcben</a></p><div class="row between" style="margin-bottom:10px"><h1 style="margin:0">Zu zweit reizen</h1></div>' +
        '<p class="muted pinfo"><span>Raum <b>' + code + '</b></span>' + (partner ? '<span>mit <b>' + P + '</b></span>' : '') + (s.blaetter ? '<span>' + (s.blaetter === 1 ? '1 Blatt' : s.blaetter + ' Bl\u00e4tter') + ', ' + s.passend + ' von ' + s.gebote + ' Geboten ohne Tipp nach System</span>' : '') + '<span id="pS" role="status"></span></p>' +
        (partner ? '' : einladung(b)) + (b ? (b.vorbei ? ergebnis(b, P, partner) : tisch(b, P, partner)) : '') +
        '<div style="margin-top:30px">' + App.fold('pRaum', 'Raum und Bl\u00e4tter einstellen', '<div class="grid3">' + '<div class="pform">' + wahlHTML(R.wahl) + '<p class="small muted" style="margin:0">Gilt f\u00fcr euch beide ab dem n\u00e4chsten Blatt.</p></div><div class="pform">' +
          (partner ? '<button type="button" class="btn" id="pFrei" data-tu>Platz von ' + P + ' freigeben</button><p class="small muted" style="margin:0">Wenn dein Partner das Ger\u00e4t wechselt oder jemand anders mitmacht.</p>' : '') +
          '<button type="button" class="btn" id="pGeh" data-tu>Raum verlassen</button></div></div>', false) + '</div>';
      stoerung = false; bind(b, P);
    }
    function einladung(b) {
      return '<div class="panel pein"><h2>' + (b ? 'Der andere Platz ist frei' : 'Lade deinen Partner ein') + '</h2><p>Schick den Link oder sag den Code durch. Sobald dein Partner da ist, ' + (b ? 'geht es weiter.' : 'werden die Karten ausgeteilt.') + '</p><div class="pgross">' + code + '</div>' +
        '<div class="row"><button type="button" class="btn pri" id="pTeil">Link schicken</button><button type="button" class="btn" id="pKop">Link kopieren</button></div><p class="small muted" style="overflow-wrap:anywhere">' + esc(link) + '</p></div>';
    }
    function sitzname(s) { return s === R.ich ? 'Du' : (s & 1) ? B.SEAT_NAMES[s] : esc(R.namen[s ? 1 : 0] || 'Partner'); }
    function info(b) { return 'Teiler ' + B.SEAT_NAMES[b.teiler] + ' \u00b7 Gefahr ' + B.VUL_DE[b.gefahr]; }
    function tisch(b, P, partner) {
      var dran = b.dran === R.ich, t = b.tipp;
      return '<div class="grid2"><div>' + B.handHTML(b.hand, { title: 'Dein Blatt (' + B.SEAT_NAMES[R.ich] + ')' }) + '<p class="small muted">' + info(b) + '</p></div><div>' +
        B.auctionHTML(b.reizung, b.teiler, { next: 1 }) +
        (!partner ? '' : dran ? '<p class="quiz-q" style="margin-top:16px">Was reizt du?</p>' + App.bidboxHTML(b.reizung, b.teiler) +
          (t ? App.explBox('Nach System: ' + B.bidHTML(t.bid), t.expl, t.refs) : '<p><button type="button" class="linkbtn" id="pTipp" data-tu>Tipp</button></p>')
          : '<p class="quiz-q" style="margin-top:16px"><span class="spin"></span> ' + P + ' \u00fcberlegt \u2026</p>') +
        (b.zurueck ? '<p><button type="button" class="linkbtn" id="pZur" data-tu>Mein letztes Gebot zur\u00fccknehmen</button></p>' : '') + '</div></div>';
    }
    function ergebnis(b, P, partner) {
      var c = B.finalContract(b.reizung, b.teiler), sc = B.finalContract(b.system, b.teiler), ich = b.bereit[R.ich ? 1 : 0], er = b.bereit[R.ich ? 0 : 1], alle = true;
      var zeilen = b.reizung.map(function (x, i) {
        var s = (b.teiler + i) & 3, n = b.noten[i], h = '<div class="item"><b>' + sitzname(s) + ':</b> ' + B.bidHTML(x) + ' ';
        if ((s & 1) && !b.gegner) return ''; // passen immer
        if (s & 1) return h + '<span class="small muted">' + App.txt(n.expl) + '</span></div>';
        if (n.bid === x) h += '<span class="okc small">\u2713 passt</span>'; else { alle = false; h += '<span class="err small">System:</span> ' + B.bidHTML(n.bid); }
        return h + (n.tipp ? ' <span class="badge">mit Tipp</span>' : '') + ' <span class="small">' + App.txt(n.expl) + '</span>' + (n.bid === x ? '' : App.refChips(n.refs)) + '</div>';
      }).join('');
      var gleich = c && sc && B.contractText(c) === B.contractText(sc) || !c && !sc;
      return '<div class="result"><span class="k">' + (c ? B.contractHTML(c) : 'Alle passen') + '</span></div>' +
        '<p style="margin-top:0">' + (gleich ? '<span class="okc">\u2713 Da kommt auch das System hin.</span>' : 'Nach System: ' + (sc ? B.contractHTML(sc) : 'alle passen')) + '</p>' +
        '<div class="row" style="margin-bottom:22px">' + (ich ? '<span class="muted"><span class="spin"></span> ' + (partner ? P + ' schaut noch \u2026' : 'Es geht weiter, sobald jemand dazukommt.') + '</span>' : '<button type="button" class="btn pri" id="pNext" data-tu>N\u00e4chstes Blatt</button>' + (er ? '<span class="muted">' + P + ' ist bereit.</span>' : '')) + App.anaBtn + '</div>' +
        '<div class="grid2"><div>' + B.dealHTML(b.haende, { dealer: b.teiler }) + '<p class="small muted">' + info(b) + '. Ihr sitzt Nord und S\u00fcd.</p><div class="panel" id="pDD"><p class="muted" style="margin:0"><span class="spin"></span> Rechnet aus, was drin war \u2026</p></div></div><div>' +
        B.auctionHTML(b.reizung, b.teiler, { notes: b.noten.map(function (n) { return 'System: ' + B.bidText(n.bid) + '. ' + n.expl; }), highlight: function (i) { return !((b.teiler + i) & 1) && b.noten[i].bid !== b.reizung[i]; } }) +
        '<h3 style="margin-top:22px">' + (alle ? 'Jedes Gebot nach System' : 'Gebot f\u00fcr Gebot') + '</h3><div class="log" style="max-height:none">' + zeilen + '</div></div></div>';
    }
    function brett(b) { return App.newBoard(b.haende, { board: (b.nr - 1) % 16 + 1, dealer: b.teiler, vul: b.gefahr, source: 'Zu zweit gereizt', auction: b.reizung.slice(), contract: B.finalContract(b.reizung, b.teiler), notes: b.noten.map(function (n, i) { return { bid: b.reizung[i], expl: (n.bid === b.reizung[i] ? '' : 'System: ' + B.bidText(n.bid) + '. ') + n.expl, refs: n.refs }; }) }); }

    // Was war mit offenen Karten drin?
    function rechne(b) {
      var ziel = $('#pDD', el), nr = ++rechnet, vul = B.isVul(b.gefahr, 0);
      App.DD.table(b.haende).then(function (tab) {
        if (!da || nr !== rechnet || !ziel.isConnected) return;
        if (!tab.every(function (r) { return r.length === 4 && r.every(function (x) { return x != null; }); })) throw new Error('unvollst\u00e4ndig');
        var c = B.finalContract(b.reizung, b.teiler), best = null, h = '<h3>Mit offenen Karten</h3>';
        for (var st = 0; st < 5; st++) [0, 2].forEach(function (d) { for (var l = 1; l <= tab[st][d] - 6; l++) { var x = { level: l, strain: st, declarer: d, dbl: '' }, p = B.score(x, tab[st][d], vul); if (!best || p > best.p) best = { c: x, p: p }; } });
        if (c) { var t = tab[c.strain][c.declarer], ns = !(c.declarer & 1), pu = B.score(c, t, ns ? vul : B.isVul(b.gefahr, 1)) * (ns ? 1 : -1), d = t - c.level - 6; h += '<p>' + B.contractHTML(c) + ': ' + t + ' Stiche, ' + (d < 0 ? -d + ' zu wenig' : d ? d + ' mehr als n\u00f6tig' : 'genau erf\u00fcllt') + '. F\u00fcr euch ' + (pu > 0 ? '+' : pu < 0 ? '\u2212' : '') + Math.abs(pu) + '.</p>'; }
        h += best ? '<p>Bester Kontrakt f\u00fcr euch: ' + B.contractHTML(best.c) + ' (+' + best.p + ').</p>' : '<p>F\u00fcr euch war kein Kontrakt zu gewinnen.</p>';
        ziel.innerHTML = h;
      }).catch(function () { if (da && nr === rechnet && ziel.isConnected) ziel.innerHTML = '<p class="muted" style="margin:0">Dieses Blatt ist zum Ausrechnen zu aufwendig.</p>'; });
    }
    function kopiere() { (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () { App.toast('Link kopiert'); }, function () { App.toast('Markiere den Link und kopiere ihn von Hand'); }); }
    function bind(b, P) {
      function k(id, fn) { var x = $(id, el); if (x) x.onclick = fn; }
      k('#pKop', kopiere);
      k('#pTeil', function () { if (navigator.share) navigator.share({ title: 'Bridge zu zweit', text: 'Lass uns zusammen reizen \u00fcben. Code: ' + code, url: link }).catch(function (e) { if (e.name !== 'AbortError') kopiere(); }); else kopiere(); });
      k('#pTipp', function () { tu({ was: 'tipp', nr: b.nr }); });
      k('#pZur', function () { tu({ was: 'zurueck', nr: b.nr }); });
      k('#pNext', function () { tu({ was: 'weiter', nr: b.nr }); });
      k('#pFrei', function () { tu({ was: 'platzfrei' }); });
      k('#pGeh', function () { ruf({ code: code, was: 'gehen' }, geheim).catch(function (e) { if (!e.status) throw e; }).then(function () { merke(code, null); if (da) App.go('ueben/partner'); }, function (e) { App.toast(e.message); }); });
      bindWahl(el, function () { tu({ was: 'wahl', wahl: wahl(el) }); });
      App.$$('.bidbox [data-bid]', el).forEach(function (x) { x.onclick = function () { tu({ was: 'gebot', nr: b.nr, i: b.reizung.length, gebot: x.getAttribute('data-bid') }); }; });
      if (b && b.vorbei) { App.bindAna(el, function () { return brett(b); }); rechne(b); }
      App.fbContext = function () { return 'Zu zweit reizen' + (b ? ', ' + info(b) + '\n' + (b.vorbei ? 'Blatt: ' + B.dealToPBN(b.haende) : 'Eigenes Blatt: ' + B.handToText(b.hand)) + '\nReizung: ' + b.reizung.map(B.bidText).join(' ') : ''); };
    }
  }
})(window);
