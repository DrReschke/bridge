/* Wissen: gro\u00dfe Wissensdatenbank zum Nachschlagen, nach Bereichen und mit Suche */
(function (G) {
  'use strict';
  var App = G.App, $ = App.$, esc = App.esc;
  var AREAS = [['01-grundlagen', 'Grundlagen'], ['02-reizung', 'Reizung'], ['03-konventionen', 'Konventionen'], ['04-alleinspiel', 'Alleinspiel'], ['05-gegenspiel', 'Gegenspiel'], ['06-ausspiel-markierung', 'Ausspiel und Markierung'], ['07-turnierregeln', 'Turnierregeln'], ['08-glossar', 'Begriffe von A bis Z']];
  var NAME = {}; AREAS.forEach(function (a) { NAME[a[0]] = a[1]; });
  function offen(e) { return !!e.offen || /Offen/.test(e.status || ''); }
  function kurz(t) { return String(t || '').replace(/^Konventions-Katalog$/, 'Alle Konventionen').replace(/^(Reizung|Alleinspiel): /, ''); }
  function item(e) { return '<a class="kb-item" href="#wissen/' + esc(e.id) + '"><span>' + App.txt(e.t) + '</span>' + (offen(e) ? '<span class="badge open">Club offen</span>' : '') + '</a>'; }
  function norm(t) { return String(t).toLowerCase().replace(/\u00e4/g, 'ae').replace(/\u00f6/g, 'oe').replace(/\u00fc/g, 'ue').replace(/\u00df/g, 'ss').replace(/sans[ -]atout/g, 'sa').replace(/coeur/g, 'herz').replace(/kreuz/g, 'treff'); }
  // Kurze Verweiseintr\u00e4ge (Konvention oder Begriff) geh\u00f6ren zu einem ausf\u00fchrlichen Eintrag
  function ziel(e) { return /^(KV|GL)-/.test(e.id) && e.siehe && e.siehe.length ? App.kbMap[e.siehe[0]] : null; }
  function wurzel(e) { var n = 0, z; while ((z = ziel(e)) && n++ < 3) e = z; return e; }
  function eigen(e) { return sauber(e.b).replace(/\s*\u2192\s*[A-Z]{2}-[A-Z0-9-]+(,\s*[A-Z]{2}-[A-Z0-9-]+)*\s*$/, '').trim(); }
  // Suche mit Gewichtung; auch der Bridge-Mate benutzt sie
  App.sucheWissen = function (q, max) {
    var da = {}, ws = norm(q).split(/[^a-z0-9\u2660\u2665\u2666\u2663]+/).filter(function (w) { return w.length > 1; }); if (!ws.length || !App.kb) return [];
    return App.kb.entries.map(function (e) {
      var t = norm(e.t), b = norm(e.b), s = 0, all = true;
      ws.forEach(function (w) { var x = t === w ? 30 : t.indexOf(w) === 0 ? 14 : t.indexOf(w) >= 0 ? 9 : b.indexOf(w) >= 0 ? 2 : 0; if (!x) all = false; s += x; });
      return { e: e, s: s, all: all };
    }).filter(function (x) { return x.s; }).sort(function (a, b) { return b.all - a.all || b.s - a.s || a.e.t.length - b.e.t.length; }).filter(function (x) { var w = wurzel(x.e).id; if (da[w]) return false; return da[w] = true; }).slice(0, max || 60);
  };
  App.views.wissen = function (el, args) {
    el.innerHTML = '<h1>Wissen</h1><p class="muted"><span class="spin"></span> l\u00e4dt \u2026</p>';
    var live = true; App.leave = function () { live = false; };
    App.loadKB().then(function (kb) {
      if (!live) return;
      var a = args[0], e = a && App.kbMap[a];
      if (e) entry(e); else if (a === 'quellen') quellen(); else if (NAME[a]) area(a); else home();
      function home() {
        var st = App.wissenState || (App.wissenState = { q: '' });
        el.innerHTML = '<h1>Wissen</h1><div class="kbsearch"><input type="search" id="kq" autocomplete="off" aria-label="Wissen durchsuchen" placeholder="Suchen: Stayman, Lavinthal, Schnitt \u2026" value="' + esc(st.q) + '"></div><div id="kout"></div>';
        function draw() {
          var out = $('#kout', el);
          if (st.q.trim().length < 2) {
            out.innerHTML = '<div class="kbareas">' + AREAS.map(function (x) { return '<a href="#wissen/' + x[0] + '"><span>' + x[1] + '</span><small>' + kb.entries.filter(function (e) { return e.bereich === x[0]; }).length + '</small></a>'; }).join('') + '</div><p class="muted" style="margin-top:22px">Grundlage ist Forum D 2015. Wo der Club etwas anders spielt, steht die Club-Regel. <a href="#wissen/quellen">Quellen</a></p>';
            return;
          }
          var r = App.sucheWissen(st.q), alle = r.filter(function (x) { return x.all; }); if (alle.length) r = alle;
          out.innerHTML = r.length ? '<div class="kb-list">' + r.map(function (x) { return item(x.e); }).join('') + '</div>' : '<p>Dazu gibt es noch keinen Eintrag. <button class="linkbtn" id="kask">Frag den Bridge-Mate</button></p>';
          var k = $('#kask', out); if (k) k.onclick = function () { App.mate.open(st.q); };
        }
        $('#kq', el).oninput = function (ev) { st.q = ev.target.value; draw(); }; draw();
        App.fbContext = function () { return 'Wissen, \u00dcbersicht' + (st.q ? ', Suche: ' + st.q : ''); };
      }
      function area(k) {
        if (k === '08-glossar') {
          var l = kb.entries.filter(function (e) { return e.bereich === k; }).sort(function (a, b) { return a.t.localeCompare(b.t, 'de'); });
          el.innerHTML = '<div class="kb-detail"><p class="crumb"><a href="#wissen">Wissen</a></p><h1>' + NAME[k] + '</h1>' + l.map(function (e) {
            var d = eigen(e), z = wurzel(e); z = z === e ? null : z;
            return '<div class="wdef"><b>' + App.txt(e.t) + '</b><div>' + (d ? '<p>' + App.txt(d.replace(/^= /, '')) + '</p>' : '') + (z ? '<a href="#wissen/' + z.id + '">' + (d ? 'Mehr dazu' : App.txt(z.t)) + '</a>' : '') + '</div></div>';
          }).join('') + '</div>';
          return;
        }
        var g = {}, o = []; kb.entries.forEach(function (e) { if (e.bereich !== k) return; var t = kurz(e.ft); if (!g[t]) { g[t] = []; o.push(t); } g[t].push(e); });
        el.innerHTML = '<p class="crumb"><a href="#wissen">Wissen</a></p><h1>' + NAME[k] + '</h1>' + o.map(function (t) { return (o.length > 1 ? '<h2 class="sech">' + App.txt(t) + '</h2>' : '') + '<div class="kb-list">' + g[t].map(item).join('') + '</div>'; }).join('');
      }
      function entry(e) {
        var same = kb.entries.filter(function (x) { return x.ft === e.ft && x.bereich === e.bereich; }), i = same.indexOf(e), p = same[i - 1], n = same[i + 1];
        var ls = (G.Learn.order || []).filter(function (l) { return (App.lektionZu[e.id] || []).indexOf(l.id) >= 0; });
        var z = wurzel(e), eig = eigen(e), club = /Club: nicht gespielt/.test(e.status || '') ? 'Im Club nicht gespielt.' : '';
        if (z === e) z = null; if (z && !ls.length) ls = (G.Learn.order || []).filter(function (l) { return (App.lektionZu[z.id] || []).indexOf(l.id) >= 0; });
        var auch = (e.siehe || []).concat(z ? z.siehe || [] : []).filter(function (i, n, a) { var k = App.kbMap[i]; return k && k !== e && k !== z && wurzel(k) !== e && wurzel(k) !== (z || e) && a.indexOf(i) === n; }).map(function (i) { return App.kbMap[i]; });
        el.innerHTML = '<div class="kb-detail"><p class="crumb"><a href="#wissen">Wissen</a> / <a href="#wissen/' + e.bereich + '">' + (NAME[e.bereich] || '') + '</a></p><h1>' + App.txt(e.t) + '</h1>' +
          (offen(e) ? '<p><span class="badge open">Der Club hat hier noch nicht entschieden</span></p>' : '') + (club ? '<p class="muted">' + club + '</p>' : '') + '<div class="md">' + App.md(z ? eig : sauber(e.b)) + (z ? App.md(sauber(z.b)) : '') + '</div>' +
          (auch.length ? '<p class="muted" style="margin-top:20px">Siehe auch: ' + auch.map(function (x) { return '<a href="#wissen/' + x.id + '">' + App.txt(x.t) + '</a>'; }).join(', ') + '</p>' : '') +
          (ls.length ? '<p style="margin-top:22px">' + ls.map(function (l) { return '<a class="btn" href="#lernen/' + l.id + '">Lernen: ' + App.txt(l.t) + '</a>'; }).join(' ') + '</p>' : '') +
          '<div class="row lnav">' + (p ? '<a href="#wissen/' + p.id + '"><small>Zur\u00fcck</small>' + App.txt(p.t) + '</a>' : '<span></span>') + (n ? '<a href="#wissen/' + n.id + '" style="text-align:right"><small>Weiter</small>' + App.txt(n.t) + '</a>' : '') + '</div></div>';
        App.fbContext = function () { return 'Wissenseintrag [wissen:' + e.id + '] ' + e.t + '\n' + e.b; };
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
  // Welche Lektion passt zu welchem Eintrag?
  App.lektionZu = { 'KV-STAYMAN': ['rz-sa'], 'RZ-1SA-01': ['rz-sa'], 'RZ-1SA-02': ['rz-sa'], 'RZ-1SA-03': ['rz-sa'], 'KV-JACOBY': ['rz-sa'], 'KV-BENJAMIN': ['rz-stark'], 'RZ-ER-08': ['rz-stark'], 'RZ-ER-09': ['rz-stark'], 'KV-WEAKTWO': ['rz-schwach'], 'RZ-ER-10': ['rz-schwach'], 'RZ-ER-11': ['rz-schwach'], 'RZ-ER-01': ['rz-eroeffnung'], 'RZ-ER-02': ['rz-eroeffnung', 'rz-stark'], 'RZ-ER-04': ['rz-eroeffnung'], 'RZ-ER-05': ['rz-eroeffnung'], 'RZ-ANT-01': ['rz-antwort'], 'RZ-ANT-OF-01': ['rz-antwort'], 'RZ-ANT-OF-02': ['rz-antwort'], 'RZ-ANT-UF-01': ['rz-antwort'], 'RZ-ANT-UF-02': ['rz-antwort'], 'RZ-WG-01': ['rz-wiedergebot'], 'RZ-WG-05': ['rz-wiedergebot'], 'RZ-SL-03': ['rz-schlemm'], 'KV-RKCB': ['rz-schlemm'], 'RZ-GEG-01': ['rz-gegen'], 'RZ-GEG-02': ['rz-gegen'], 'RZ-GEG-05': ['rz-gegen'], 'RZ-GEG-06': ['rz-gegen'], 'RZ-WB-01': ['rz-wettbewerb'], 'KV-NEGX': ['rz-wettbewerb'], 'KV-PUPPET': ['r07'], 'KV-INVMIN': ['r09'], 'KV-UFTRANSFER': ['r05', 'r06'], 'KV-4FARBE': ['r02'], 'RZ-FOLGE-02': ['r02'], 'KV-NMF': ['r01'], 'RZ-FOLGE-03': ['r01'],
    'AS-PLAN-02': ['sa-plan'], 'AS-PLAN-03': ['farb-plan'], 'AS-FARB-01': ['tech-schnitt'], 'AS-FARB-02': ['tech-expass'], 'AS-FARB-04': ['tech-doppel'], 'AS-FARB-05': ['tech-achtneun'], 'AS-FARB-08': ['tech-uebergang'], 'AS-FARB-09': ['tech-uebergang'], 'AS-FARB-11': ['s11'], 'AS-SA-01': ['sa-entwickeln'], 'AS-SA-02': ['sa-entwickeln'], 'AS-SA-03': ['sa-ducken'], 'AS-SA-05': ['sa-gefahr'], 'AS-FS-01': ['farb-trumpf'], 'AS-FS-02': ['farb-kurz'], 'AS-FS-03': ['farb-abwurf'], 'AS-FS-04': ['farb-neben'], 'AS-FS-05': ['farb-kreuz'], 'AS-FS-09': ['farb-abwurf'], 'AS-FORT-01': ['tech-endspiel'],
    'GS-POS-01': ['gf-regeln'], 'GS-POS-02': ['gf-regeln'], 'GS-POS-03': ['gs-dritte'], 'GS-ZAEHL-01': ['gs-elfer'], 'GS-ZAEHL-02': ['ls-punkte'], 'GS-ZAEHL-03': ['ls-verteilung'], 'GS-SA-04': ['gs-ducken'], 'GS-FB-01': ['gf-aktiv'], 'GS-FB-02': ['gf-schnapper'], 'GS-FB-05': ['gf-schnapper'], 'GS-FB-06': ['tech-doppelchicane'], 'AM-WAHL-01': ['gs-ausspiel'], 'AM-WAHL-02': ['gf-ausspiel'], 'AM-WAHL-03': ['as-farbe'], 'AM-AUS-01': ['as-karte'], 'AM-AUS-02': ['gs-ausspiel', 'gs-elfer'], 'AM-AUS-05': ['gf-ausspiel'], 'AM-MARK-01': ['mk-welche'], 'AM-MARK-02': ['mk-posneg'], 'AM-MARK-03': ['mk-laenge'], 'AM-MARK-04': ['mk-lavinthal'], 'GR-BEW-01': ['mini-punkte', 'gr-bewertung'], 'GR-BEW-02': ['gr-bewertung'], 'GR-BEW-03': ['gr-bewertung'], 'GR-SPIEL-04': ['mini-stich'] };
})(window);
