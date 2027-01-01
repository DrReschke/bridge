/* Wissen: gro\u00dfe Wissensdatenbank zum Nachschlagen, nach Bereichen und mit Suche */
(function (G) {
  'use strict';
  var App = G.App, B = G.B, Z = G.WissenZeig, $ = App.$, esc = App.esc;
  var AREAS = [['01-grundlagen', 'Grundlagen'], ['02-reizung', 'Reizung'], ['03-konventionen', 'Konventionen'], ['04-alleinspiel', 'Alleinspiel'], ['05-gegenspiel', 'Gegenspiel'], ['06-ausspiel-markierung', 'Ausspiel und Markierung'], ['07-turnierregeln', 'Turnierregeln'], ['08-glossar', 'Begriffe von A bis Z']];
  var NAME = {}; AREAS.forEach(function (a) { NAME[a[0]] = a[1]; });
  function offen(e) { return !!e.offen || /Offen/.test(e.status || ''); }
  function kurz(t) { return String(t || '').replace(/^Konventions-Katalog$/, 'Alle Konventionen').replace(/^(Reizung|Alleinspiel): /, ''); }
  function norm(t) { return String(t).toLowerCase().replace(/\u00e4/g, 'ae').replace(/\u00f6/g, 'oe').replace(/\u00fc/g, 'ue').replace(/\u00df/g, 'ss').replace(/sans[ -]atout/g, 'sa').replace(/coeur/g, 'herz').replace(/kreuz/g, 'treff'); }
  // Kurze Verweiseintr\u00e4ge (Konvention oder Begriff) geh\u00f6ren zu einem ausf\u00fchrlichen Eintrag
  function ziel(e) { return (/^(KV|GL)-/.test(e.id) || !eigen(e)) && e.siehe && e.siehe.length ? App.kbMap[e.siehe[0]] : null; }
  function wurzel(e) { var n = 0, z; while ((z = ziel(e)) && n++ < 3) e = z; return e; }
  function eigen(e) { return sauber(e.b).replace(/\s*\u2192\s*[A-Z]{2}-[A-Z0-9-]+(,\s*[A-Z]{2}-[A-Z0-9-]+)*\s*$/, '').trim(); }
  // Suche mit Gewichtung; auch der Bridge-Mate benutzt sie
  App.sucheWissen = function (q, max) {
    var da = {}, ws = norm(q).split(/[^a-z0-9\u2660\u2665\u2666\u2663]+/).filter(function (w) { return w.length > 1; }); if (!ws.length || !App.kb) return [];
    return App.kb.entries.map(function (e) {
      var t = norm(e.t), b = norm(e.b + ' ' + satz(e)), s = 0, all = true;
      ws.forEach(function (w) { var x = t === w ? 30 : t.indexOf(w) === 0 ? 14 : t.indexOf(w) >= 0 ? 9 : b.indexOf(w) >= 0 ? 2 : 0; if (!x) all = false; s += x; });
      return { e: e, s: s, all: all };
    }).filter(function (x) { return x.s; }).sort(function (a, b) { return b.all - a.all || b.s - a.s || a.e.t.length - b.e.t.length; }).filter(function (x) { var w = wurzel(x.e).id; if (da[w]) return false; return da[w] = true; }).slice(0, max || 60);
  };
  // ---------- Bausteine der Seite ----------
  var KURZ = {
    '01-grundlagen': ['Regeln, Punkte und Abrechnung', '\u2660A'], '02-reizung': ['Er\u00f6ffnen, antworten, gegenreizen', '\u2665K'], '03-konventionen': ['Stayman, Transfer, Splinter und mehr', '\u2666D'], '04-alleinspiel': ['Plan, Schnitt, Trumpf, Endspiel', '\u2663B'],
    '05-gegenspiel': ['Zusammen den Kontrakt schlagen', '\u266010'], '06-ausspiel-markierung': ['Die erste Karte und geheime Zeichen', '\u26659'], '07-turnierregeln': ['Was am Tisch erlaubt ist', '\u26668'], '08-glossar': ['Alle Fachw\u00f6rter kurz erkl\u00e4rt', '\u26637']
  };
  var EINSTIEG = [['GR-SPIEL-01', 'Wer spielt mit wem?'], ['GR-SPIEL-04', 'Wie geht ein Stich?'], ['GR-BEW-01', 'Wie gut ist mein Blatt?'], ['GR-SPIEL-03', 'Wie reizt man?'], ['RZ-ER-01', 'Wann er\u00f6ffne ich?'], ['AS-FARB-01', 'Was ist ein Schnitt?']];
  var SPIELEREI = ['GR-ABR-01', 'GR-BEW-01', 'RZ-ER-02', 'GR-WAHR-01', 'GS-ZAEHL-01', 'AM-AUS-05', 'GR-TURN-03'];
  function satz(e) { if (G.WissenKurz[e.id]) return G.WissenKurz[e.id]; var x = Z.fuer(e); return x ? x.k : ''; }
  function karte(c) { return B.pc('\u2660\u2665\u2666\u2663'.indexOf(c[0]), { A: 12, K: 11, D: 10, B: 9 }[c[1]] || parseInt(c.slice(1), 10) - 2); }
  function zeile(e) {
    var x = Z.fuer(e), k = satz(e);
    return '<a class="wk" href="#wissen/' + esc(e.id) + '"><b>' + App.txt(e.t) + '</b>' + (k ? '<span>' + App.txt(k) + '</span>' : '') +
      (x && (x.f || x.lab || x.mini) || offen(e) || G.WissenFilm[e.id] ? '<small>' + (x && x.f ? '<i>Stiche ansehen</i>' : '') + (x && (x.lab || x.mini) ? '<i>Ausprobieren</i>' : '') + (G.WissenFilm[e.id] ? '<i>Film</i>' : '') + (offen(e) ? '<i class="o">Club offen</i>' : '') + '</small>' : '') + '</a>';
  }
  // Beispiel, \u00dcbung und Frage in vorhandene K\u00e4sten f\u00fcllen
  function fuelle(el, x) {
    var k; if (!x) return;
    if ((k = $('[data-film]', el))) Z.film(k, x.f);
    if ((k = $('[data-lab]', el))) Z.lab(k, x.lab);
    if ((k = $('[data-frage]', el))) Z.frage(k, x.q);
    if ((k = $('[data-mini]', el))) { var r = k; $('button', r).onclick = function () { App.miniSpiel(r, x.mini); }; }
  }
  function bloecke(x) {
    var o = { zeig: '', tun: '' }; if (!x) return o;
    var film = x.f ? '<div data-film></div>' : '', bild = x.v ? Z.bild(x.v) : '';
    var lab = x.lab ? '<section class="wbox"><h2>' + Z.labTitel(x.lab) + '</h2><div data-lab></div></section>' : '';
    var mini = x.mini ? '<section class="wbox" data-mini><h2>Spiel es selbst</h2><p>Ein paar Karten, ein Ziel. Du spielst deine Hand und den Tisch, der Computer verteidigt.</p><button type="button" class="btn pri">Karten auf den Tisch</button></section>' : '';
    var frage = x.q ? '<section class="wbox"><h2>Und du?</h2><div data-frage></div></section>' : '';
    if (film || bild) { o.zeig = '<h2 class="wh">So sieht das aus</h2>' + bild + film; o.tun = lab + mini + frage; }
    else if (lab) { o.zeig = lab; o.tun = mini + frage; }
    else if (mini) { o.zeig = mini; o.tun = frage; }
    else o.zeig = frage;
    return o;
  }

  App.views.wissen = function (el, args) {
    el.innerHTML = '<h1>Wissen</h1><p class="muted"><span class="spin"></span> l\u00e4dt \u2026</p>';
    var live = true; App.leave = function () { live = false; };
    App.loadKB().then(function (kb) {
      if (!live) return;
      var a = args[0], e = a && App.kbMap[a];
      if (e) entry(e); else if (App.wissenSeiten[a]) App.wissenSeiten[a](el); else if (a === 'quellen') quellen(); else if (NAME[a]) area(a); else home();

      function home() {
        var st = App.wissenState || (App.wissenState = { q: '' });
        el.innerHTML = '<div class="wtop"><div><h1>Wissen</h1><p class="lead">Such dir etwas aus. Zu jedem Thema gibt es ein Beispiel und etwas zum Mitmachen.</p></div><div class="kbsearch"><input type="search" id="kq" autocomplete="off" aria-label="Wissen durchsuchen" placeholder="Suchen: Stayman, Schnitt, Trumpf \u2026" value="' + esc(st.q) + '"></div></div><div id="kout"></div>';
        function draw() {
          var out = $('#kout', el);
          if (st.q.trim().length < 2) { uebersicht(out); return; }
          var r = App.sucheWissen(st.q), alle = r.filter(function (x) { return x.all; }); if (alle.length) r = alle;
          out.innerHTML = r.length ? '<div class="wks">' + r.map(function (x) { return zeile(x.e); }).join('') + '</div>' : '<p>Dazu gibt es noch keinen Eintrag. <button class="linkbtn" id="kask">Frag den Bridge-Mate</button></p>';
          var k = $('#kask', out); if (k) k.onclick = function () { App.mate.open(st.q); };
        }
        $('#kq', el).oninput = function (ev) { st.q = ev.target.value; draw(); }; draw();
        App.fbContext = function () { return 'Wissen, \u00dcbersicht' + (st.q ? ', Suche: ' + st.q : ''); };
      }
      function uebersicht(out) {
        function da(id) { return App.kbMap[id]; }
        out.innerHTML = '<div class="wber">' + AREAS.map(function (x) { return '<a href="#wissen/' + x[0] + '">' + karte(KURZ[x[0]][1]) + '<span><b>' + x[1] + '</b><small>' + KURZ[x[0]][0] + '</small></span></a>'; }).join('') + '</div>' +
          '<div class="wzwei"><section class="wbox"><h2>Frage f\u00fcr zwischendurch</h2><div id="wtag"></div></section><section><h2>Neu beim Bridge?</h2><ol class="wweg">' + EINSTIEG.filter(function (x) { return da(x[0]); }).map(function (x) { return '<li><a href="#wissen/' + x[0] + '">' + x[1] + '</a></li>'; }).join('') + '<li><a href="#wissen/clubabend">Mein erster Clubabend</a></li></ol><p><a class="btn" href="#wissen/spickzettel">Spickzettel zum Drucken</a></p></section></div>' +
          '<h2 class="sech">Zum Ausprobieren</h2><div class="wtun">' + SPIELEREI.filter(da).map(function (id) { return '<a href="#wissen/' + id + '"><b>' + Z.labTitel(G.WissenBsp[id].lab) + '</b><small>' + App.txt(da(id).t) + '</small></a>'; }).join('') + '</div>' +
          '<p class="muted" style="margin-top:30px">Grundlage ist Forum D 2015. Wo der Club etwas anders spielt, steht die Club-Regel. <a href="#wissen/quellen">Quellen</a></p>';
        // Nur einfache Themen; jeden Tag beginnt es mit einer anderen Frage
        var ids = Object.keys(G.WissenBsp).filter(function (id) { return G.WissenBsp[id].q && /^(GR|RZ-ER|RZ-ANT|AS-FARB|AM-AUS)-/.test(id) && da(id); }), n = Math.floor(Date.now() / 864e5) * 7 % ids.length, box = $('#wtag', out);
        (function stelle() {
          var id = ids[n], f = document.createElement('div'), p = document.createElement('p'); box.innerHTML = ''; box.appendChild(f); box.appendChild(p);
          p.className = 'small'; p.innerHTML = 'Geh\u00f6rt zu <a href="#wissen/' + id + '">' + App.txt(da(id).t) + '</a>';
          Z.frage(f, G.WissenBsp[id].q, { t: 'N\u00e4chste Frage', f: function () { n = (n + 1 + Math.floor(Math.random() * (ids.length - 1))) % ids.length; stelle(); } });
        })();
      }
      function area(k) {
        if (k === '08-glossar') { glossar(k); return; }
        var g = {}, o = []; kb.entries.forEach(function (e) { if (e.bereich !== k) return; var t = kurz(e.ft); if (!g[t]) { g[t] = []; o.push(t); } g[t].push(e); });
        el.innerHTML = '<p class="crumb"><a href="#wissen">Wissen</a></p><h1>' + NAME[k] + '</h1><p class="lead">' + KURZ[k][0] + '.</p>' +
          (o.length > 1 ? '<div class="wspr">' + o.map(function (t, i) { return '<button type="button" class="btn sm" data-zu="' + i + '">' + App.txt(t) + '</button>'; }).join('') + '</div>' : '') +
          o.map(function (t, i) { return (o.length > 1 ? '<h2 class="sech" id="wg' + i + '">' + App.txt(t) + '</h2>' : '') + '<div class="wks">' + g[t].map(zeile).join('') + '</div>'; }).join('');
        App.$$('[data-zu]', el).forEach(function (b) { b.onclick = function () { $('#wg' + b.getAttribute('data-zu'), el).scrollIntoView({ block: 'start' }); }; });
        App.fbContext = function () { return 'Wissen, Bereich ' + NAME[k]; };
      }
      function glossar(k) {
        var l = kb.entries.filter(function (e) { return e.bereich === k; }).sort(function (a, b) { return a.t.localeCompare(b.t, 'de'); });
        el.innerHTML = '<div class="kb-detail"><p class="crumb"><a href="#wissen">Wissen</a></p><h1>' + NAME[k] + '</h1><div class="kbsearch"><input type="search" id="gq" autocomplete="off" aria-label="Begriff suchen" placeholder="Begriff suchen"></div>' + l.map(function (e) {
          var x = Z.fuer(e), z = wurzel(e), d = satz(e) || eigen(e).replace(/^= /, '');
          return '<div class="wdef" data-n="' + esc(norm(e.t)) + '"><b>' + App.txt(e.t) + '</b><div><p>' + App.txt(d) + '</p><span class="wdl">' + (x && (x.v || x.f) ? '<button type="button" class="linkbtn" data-bsp="' + esc(e.id) + '" aria-expanded="false">Beispiel zeigen</button>' : '') + (z !== e ? '<a href="#wissen/' + z.id + '">Mehr dazu</a>' : '') + '</span></div></div>';
        }).join('') + '<p class="muted" id="gleer" hidden>Diesen Begriff gibt es hier nicht. <a href="#wissen">Im ganzen Wissen suchen</a></p></div>';
        $('#gq', el).oninput = function (ev) { var q = norm(ev.target.value.trim()), n = 0; App.$$('.wdef', el).forEach(function (d) { var ja = d.getAttribute('data-n').indexOf(q) >= 0; d.hidden = !ja; if (ja) n++; }); $('#gleer', el).hidden = n > 0; };
        App.$$('[data-bsp]', el).forEach(function (b) { b.onclick = function () {
          var d = b.closest('.wdef'), auf = d.querySelector('.wauf'); b.setAttribute('aria-expanded', String(!auf)); b.textContent = auf ? 'Beispiel zeigen' : 'Beispiel schlie\u00dfen'; if (auf) { auf.remove(); return; }
          var x = Z.fuer(App.kbMap[b.getAttribute('data-bsp')]); auf = document.createElement('div'); auf.className = 'wauf'; auf.innerHTML = x.v ? Z.bild(x.v) : '<div data-film></div>'; d.appendChild(auf); if (!x.v) fuelle(auf, x);
        }; });
        App.fbContext = function () { return 'Wissen, Bereich ' + NAME[k]; };
      }
      function entry(e) {
        var same = kb.entries.filter(function (x) { return x.ft === e.ft && x.bereich === e.bereich; }), i = same.indexOf(e), p = same[i - 1], n = same[i + 1];
        var ls = (G.Learn.order || []).filter(function (l) { return (App.lektionZu[e.id] || []).indexOf(l.id) >= 0; });
        var z = wurzel(e), eig = eigen(e), club = /Club: nicht gespielt/.test(e.status || '') ? 'Im Club nicht gespielt.' : '', x = Z.fuer(e), bl = bloecke(x);
        if (z === e) z = null; if (z && !ls.length) ls = (G.Learn.order || []).filter(function (l) { return (App.lektionZu[z.id] || []).indexOf(l.id) >= 0; });
        var auch = (e.siehe || []).concat(z ? z.siehe || [] : []).filter(function (i, n, a) { var k = App.kbMap[i]; return k && k !== e && k !== z && wurzel(k) !== e && wurzel(k) !== (z || e) && a.indexOf(i) === n; }).map(function (i) { return App.kbMap[i]; });
        var ueben = x && x.l ? '<a class="btn" href="#' + x.l + '">Mehr davon \u00fcben</a>' : '';
        var filme = (G.WissenFilm[e.id] || z && G.WissenFilm[z.id] || []).map(function (id) { return (App.filme || []).filter(function (f) { return f.id === id; })[0]; }).filter(Boolean);
        ueben = filme.map(function (f) { return '<a class="btn" href="#videos/' + f.id + '">\u25b6 Film: ' + esc(f.t) + '</a>'; }).join(' ') + ueben;
        el.innerHTML = '<div class="kb-detail"><p class="crumb"><a href="#wissen">Wissen</a> / <a href="#wissen/' + e.bereich + '">' + (NAME[e.bereich] || '') + '</a></p><h1>' + App.txt(e.t).replace(/([^\s<])\/(?=[^\s>])/g, '$1/<wbr>') + '</h1>' +
          (x ? '<p class="wkurz">' + App.txt(satz(e)) + '</p>' : '') + (offen(e) ? '<p><span class="badge open">Der Club hat hier noch nicht entschieden</span></p>' : '') + (club ? '<p class="muted">' + club + '</p>' : '') + bl.zeig +
          (x ? '<h2 class="wh">Genau erkl\u00e4rt</h2>' : '') + '<div class="md">' + App.md(z ? eig : sauber(e.b)) + (z ? App.md(sauber(z.b)) : '') + '</div>' + bl.tun +
          (auch.length ? '<p class="muted" style="margin-top:20px">Siehe auch: ' + auch.map(function (x) { return '<a href="#wissen/' + x.id + '">' + App.txt(x.t) + '</a>'; }).join(', ') + '</p>' : '') +
          (ls.length || ueben ? '<p class="row" style="margin-top:22px">' + ls.map(function (l) { return '<a class="btn" href="#lernen/' + l.id + '">Lernen: ' + App.txt(l.t) + '</a>'; }).join(' ') + ueben + '</p>' : '') +
          '<div class="row lnav">' + (p ? '<a href="#wissen/' + p.id + '"><small>Zur\u00fcck</small>' + App.txt(p.t) + '</a>' : '<span></span>') + (n ? '<a href="#wissen/' + n.id + '" style="text-align:right"><small>Weiter</small>' + App.txt(n.t) + '</a>' : '') + '</div></div>';
        fuelle(el, x);
        App.fbContext = function () { return 'Wissenseintrag [wissen:' + e.id + '] ' + e.t + '\n' + e.b + (x ? '\n\nDazu zeigt die Seite (steht nicht im Eintrag, Fehler hier bitte melden): ' + satz(e) + (x.q ? ' Frage: ' + x.q[0] + ' Richtig: ' + x.q[1] + '. ' + x.q[3] : '') : ''); };
      }
      function quellen() {
        el.innerHTML = '<div class="kb-detail"><p class="crumb"><a href="#wissen">Wissen</a></p><h1>Quellen</h1><p class="lead">Worauf sich Lektionen und Eintr\u00e4ge st\u00fctzen. Die Texte hier sind eigene Zusammenfassungen.</p><div class="kb-list" style="grid-template-columns:minmax(0,1fr)">' +
          G.Learn.quellen.map(function (q) { return '<a class="kb-item" target="_blank" rel="noopener" href="' + esc(q[1]) + '"><span>' + esc(q[0]) + '<br><span class="small muted">' + esc(q[2]) + '</span></span></a>'; }).join('') + '</div></div>';
      }
    }).catch(function (e) { if (live) el.innerHTML = '<h1>Wissen</h1><p class="err">Die Eintr\u00e4ge konnten nicht geladen werden. Bitte lade die Seite neu.</p>'; if (G.console) console.error(e); });
  };
  // interne Statuszeilen geh\u00f6ren nicht in die Anzeige
  function sauber(b) { return String(b).replace(/^- \*\*(Status|Quelle|Siehe):\*\*.*(\n+|$)/gm, ''); }
  App.kbSauber = sauber;
  // Verweise im Text \u00f6ffnen den Eintrag als Fenster, auch dort mit einfachem Satz und Bild
  var openRef = App.openRef;
  App.openRef = function (id) {
    App.loadKB().then(function () {
      var e = App.kbMap[id], x = e && Z.fuer(e); if (!x) return openRef(id); var z = wurzel(e);
      App.modal('<div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><h2 style="margin:0">' + App.txt(e.t) + '</h2><button type="button" class="btn sm" data-close>Schlie\u00dfen</button></div><p class="wkurz">' + App.txt(satz(e)) + '</p>' + (x.v ? Z.bild(x.v) : '') +
        '<div class="md">' + App.md(z === e ? sauber(e.b) : eigen(e)) + (z === e ? '' : App.md(sauber(z.b))) + '</div><p><a href="#wissen/' + esc(e.id) + '" data-close>Im Wissen \u00f6ffnen</a></p>', { plain: true });
    });
  };
  // Welche Lektion passt zu welchem Eintrag?
  App.lektionZu = { 'KV-STAYMAN': ['rz-sa'], 'RZ-1SA-01': ['rz-sa'], 'RZ-1SA-02': ['rz-sa'], 'RZ-1SA-03': ['rz-sa'], 'KV-JACOBY': ['rz-sa'], 'KV-BENJAMIN': ['rz-stark'], 'RZ-ER-08': ['rz-stark'], 'RZ-ER-09': ['rz-stark'], 'KV-WEAKTWO': ['rz-schwach'], 'RZ-ER-10': ['rz-schwach'], 'RZ-ER-11': ['rz-schwach'], 'RZ-ER-01': ['rz-eroeffnung'], 'RZ-ER-02': ['rz-eroeffnung', 'rz-stark'], 'RZ-ER-04': ['rz-eroeffnung'], 'RZ-ER-05': ['rz-eroeffnung'], 'RZ-ANT-01': ['rz-antwort'], 'RZ-ANT-OF-01': ['rz-antwort'], 'RZ-ANT-OF-02': ['rz-antwort'], 'RZ-ANT-UF-01': ['rz-antwort'], 'RZ-ANT-UF-02': ['rz-antwort'], 'RZ-WG-01': ['rz-wiedergebot'], 'RZ-WG-05': ['rz-wiedergebot'], 'RZ-SL-03': ['rz-schlemm'], 'KV-RKCB': ['rz-schlemm'], 'RZ-GEG-01': ['rz-gegen'], 'RZ-GEG-02': ['rz-gegen'], 'RZ-GEG-05': ['rz-gegen'], 'RZ-GEG-06': ['rz-gegen'], 'RZ-WB-01': ['rz-wettbewerb'], 'KV-NEGX': ['rz-wettbewerb'], 'KV-PUPPET': ['r07'], 'KV-INVMIN': ['r09'], 'KV-UFTRANSFER': ['r05', 'r06'], 'KV-4FARBE': ['r02'], 'RZ-FOLGE-02': ['r02'], 'KV-NMF': ['r01'], 'RZ-FOLGE-03': ['r01'],
    'AS-PLAN-02': ['sa-plan'], 'AS-PLAN-03': ['farb-plan'], 'AS-FARB-01': ['tech-schnitt'], 'AS-FARB-02': ['tech-expass'], 'AS-FARB-04': ['tech-doppel'], 'AS-FARB-05': ['tech-achtneun'], 'AS-FARB-08': ['tech-uebergang'], 'AS-FARB-09': ['tech-uebergang'], 'AS-FARB-11': ['s11'], 'AS-SA-01': ['sa-entwickeln'], 'AS-SA-02': ['sa-entwickeln'], 'AS-SA-03': ['sa-ducken'], 'AS-SA-05': ['sa-gefahr'], 'AS-FS-01': ['farb-trumpf'], 'AS-FS-02': ['farb-kurz'], 'AS-FS-03': ['farb-abwurf'], 'AS-FS-04': ['farb-neben'], 'AS-FS-05': ['farb-kreuz'], 'AS-FS-09': ['farb-abwurf'], 'AS-FORT-01': ['tech-endspiel'],
    'GS-POS-01': ['gf-regeln'], 'GS-POS-02': ['gf-regeln'], 'GS-POS-03': ['gs-dritte'], 'GS-ZAEHL-01': ['gs-elfer'], 'GS-ZAEHL-02': ['ls-punkte'], 'GS-ZAEHL-03': ['ls-verteilung'], 'GS-SA-04': ['gs-ducken'], 'GS-FB-01': ['gf-aktiv'], 'GS-FB-02': ['gf-schnapper'], 'GS-FB-05': ['gf-schnapper'], 'GS-FB-06': ['tech-doppelchicane'], 'AM-WAHL-01': ['gs-ausspiel'], 'AM-WAHL-02': ['gf-ausspiel'], 'AM-WAHL-03': ['as-farbe'], 'AM-AUS-01': ['as-karte'], 'AM-AUS-02': ['gs-ausspiel', 'gs-elfer'], 'AM-AUS-05': ['gf-ausspiel'], 'AM-MARK-01': ['mk-welche'], 'AM-MARK-02': ['mk-posneg'], 'AM-MARK-03': ['mk-laenge'], 'AM-MARK-04': ['mk-lavinthal'], 'GR-BEW-01': ['mini-punkte', 'gr-bewertung'], 'GR-BEW-02': ['gr-bewertung'], 'GR-BEW-03': ['gr-bewertung'], 'GR-SPIEL-04': ['mini-stich'] };
})(window);
