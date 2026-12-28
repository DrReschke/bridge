/* Router, Startseite und Einstellungen; startet die Seite (als letztes Skript laden) */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, Bidder = G.Bidder, Play = G.Play, $ = App.$, esc = App.esc;

  // ---------------- Router ----------------
  // Alte Adressen (Lesezeichen, Verweise in der Wissensdatenbank) f\u00fchren weiter an die passende Stelle
  var ALT = { analysieren: 'analyse', einstellungen: 'optionen', reizung: 'ueben/reizen', konventionen: 'ueben/reizen', gegenspiel: 'ueben/ausspiel', 'schule/kurs': 'lernen', 'schule/trainer': 'ueben/reizen', 'schule/spiel': 'ueben/frei', 'schule/wissen': 'wissen', schule: 'lernen', 'lernen/quellen': 'wissen/quellen', 'lernen/mix': 'ueben/mix' };
  App.render = function () {
    var hash = (location.hash || '#start').slice(1), keys = Object.keys(ALT);
    for (var i = 0; i < keys.length; i++) if (hash === keys[i] || hash.indexOf(keys[i] + '/') === 0) { hash = ALT[keys[i]]; break; }
    var parts = hash.split('/'), name = parts[0] || 'start'; if (!App.views[name]) name = 'start';
    if (App.leave) { try { App.leave(); } catch (e) { } App.leave = null; }
    App.route = name; App.fbContext = null; document.documentElement.setAttribute('data-bereich', name); G.Korrektur.bereich(name);
    var nav = { spiel: 'ueben' }[name] || name;
    if (name !== 'spiel' && name !== 'lernen') App.playReturn = null;
    App.$$('#tabs a').forEach(function (a) { var on = a.getAttribute('data-v') === nav; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('#adminLink').classList.toggle('on', name === 'admin');
    $('#kidsLink').classList.toggle('on', name === 'kids');
    document.documentElement.classList.toggle('kids', name === 'kids');
    var el = $('#view'); el.className = name === 'kids' ? 'kidsview' : 'gut'; el.innerHTML = '';
    try { App.views[name](el, parts.slice(1).map(decodeURIComponent)); }
    catch (e) { el.innerHTML = '<h1>Hier ging etwas schief</h1><p>Lade die Seite neu. Wenn es wieder passiert, sag bitte Bescheid.</p>'; if (G.console) console.error(e); }
    if (!App._noScroll) window.scrollTo(0, 0); App._noScroll = false;
  };
  App.go = function (hash) { if (location.hash === '#' + hash) App.render(); else location.hash = hash; };
  window.addEventListener('hashchange', App.render);

  // ---------------- Startseite ----------------
  App.views.start = function (el) {
    var c = [[1, 12], [0, 11], [2, 10], [3, 9], [1, 8], [0, 12]], n = App.weiter();
    var fan = c.map(function (k, i) { var red = k[0] === 1 || k[0] === 2; return '<div class="fc' + (red ? ' r' : '') + '" style="--a:' + (i * 15 - 38) + 'deg">' + B.RANK_DE[k[1]] + '<i>' + B.SUITS[k[0]] + '</i>' + (i === c.length - 1 ? '<b>' + B.SUITS[k[0]] + '</b>' : '') + '</div>'; }).join('');
    function a(h, s, t, p) { return '<a href="#' + h + '"><span class="su s' + s + '">' + B.SUITS[s] + '</span><h2>' + t + '</h2><p>' + p + '</p></a>'; }
    el.innerHTML = '<section class="hero bleed"><div class="in"><div class="txt"><h1>Bridge</h1><p>Lernen, \u00fcben und jedes Blatt verstehen.</p>' +
      '<a class="btn pri big" href="#lernen/' + n.l.id + '">' + (n.neu ? 'Von vorn anfangen' : 'Weiterlernen') + '</a> <a class="alt" href="#analyse">Blatt analysieren</a></div><div class="fan" aria-hidden="true">' + fan + '</div></div></section>' +
      '<div class="areas">' + a('analyse', 0, 'Analyse', 'Was war drin? Reizung und Spiel, erkl\u00e4rt.') + a('lernen', 1, 'Lernen', 'Schritt f\u00fcr Schritt von Mini-Bridge bis zum Endspiel.') + a('ueben', 2, '\u00dcben', 'Reizen, spielen, ausspielen. Immer neue Bl\u00e4tter.') + a('wissen', 3, 'Wissen', 'Regeln, Konventionen und Technik zum Nachschlagen.') + '</div>' +
      '<a class="vband" href="#videos"><h2>Lernvideos</h2><p>Grundlagen, Reizung und Spieltechniken: in kurzen Filmen erkl\u00e4rt, mit Fragen zum Mitdenken.</p><span class="btn">Zu den Videos</span></a>' +
      '<a class="kidsband" href="#kids"><div><h2>Bridge for Kids</h2><p>Brunton der B\u00e4r und seine Freunde zeigen Kindern ab 7, wie Bridge geht. Mit Videos und Spielen.</p><span class="btn pri">Zum Kinderkurs</span></div><img src="kids/img/gruppe.webp" alt="B\u00e4r, Biber, F\u00fcchsin und Eichh\u00f6rnchen am Bridgetisch" loading="lazy"></a>';
  };

  // ---------------- Einstellungen ----------------
  App.views.optionen = function (el) {
    var S = App.settings;
    function sel(group, key, opts, label, note) {
      return '<label class="f" for="o-' + key + '">' + label + '<select id="o-' + key + '" data-g="' + group + '" data-k="' + key + '">' + opts.map(function (o) { return '<option value="' + esc(String(o[0])) + '"' + (String(S[group][key]) === String(o[0]) ? ' selected' : '') + '>' + App.txt(o[1]) + '</option>'; }).join('') + '</select>' + (note ? '<span class="small muted" style="font-weight:400">' + App.txt(note) + '</span>' : '') + '</label>';
    }
    function grp(key, t, h, open) { return App.fold('opt-' + key, t, '<div class="grid3" style="gap:18px 26px">' + h + '</div>', open); }
    el.innerHTML = '<div class="lesson"><h1>Einstellungen</h1><p class="lead">Sie gelten nur auf diesem Ger\u00e4t. Voreingestellt ist alles so, wie der Club spielt.</p>' +
      grp('ui', 'Darstellung und Computergegner',
        sel('ui', 'theme', [['auto', 'wie das Ger\u00e4t'], ['light', 'hell'], ['dark', 'dunkel']], 'Farbschema') +
        sel('ui', 'four', [['false', 'zwei Farben'], ['true', 'vier Farben (\u2666 orange, \u2663 gr\u00fcn)']], 'Kartenfarben') +
        sel('ui', 'robot', [['dd', 'stark: spielt immer perfekt'], ['regel', 'nach Regeln, wie ein Clubspieler']], 'Computergegner') +
        sel('ui', 'speed', [['schnell', 'schnell'], ['normal', 'normal'], ['langsam', 'langsam']], 'Tempo der Gegner') +
        sel('ui', 'showDD', [['true', 'ja'], ['false', 'nein, erst am Ende']], 'Stichzahlen auf den Karten zeigen'), true) +
      grp('bid', 'Reizung',
        sel('bid', 'rkcb', [['0314', '0314 (Club)'], ['1430', '1430']], 'Antworten auf Key Card') +
        sel('bid', 'weak2', [['feature', 'Feature'], ['ogust', 'Ogust']], 'Weak Two, dann 2SA', 'Im Club noch offen.') +
        sel('bid', 'vs1NT', [['natural', 'nat\u00fcrlich'], ['multilandy', 'Multi-Landy']], 'Gegen die 1SA-Er\u00f6ffnung', 'Im Club noch offen.') +
        sel('bid', 'michaels', [['true', 'ja'], ['false', 'nein']], 'Michaels-Cuebid', 'Im Club noch offen.') +
        sel('bid', 'unusual', [['true', 'ja'], ['false', 'nein']], 'Unusual 2SA', 'Im Club noch offen.') +
        sel('bid', 'weakJumpOvercall', [['true', 'schwach, Sechserfarbe'], ['false', 'nicht schwach']], 'Einmischung im Sprung') +
        sel('bid', 'nt2Invite', [['9', 'genau 9 FL (Club)'], ['8-9', '8 bis 9 FL']], '1SA, dann 2SA als Einladung')) +
      grp('sig', 'Ausspiel und Markierung',
        sel('sig', 'akLead', [['A', 'Ass (Club)'], ['K', 'K\u00f6nig']], 'Ausspiel von A K') +
        sel('sig', 'leadSmall', [['35', '3./5. Karte (Club)'], ['figur', 'klein verspricht eine Figur']], 'Kleine Karte im Farbspiel') +
        sel('sig', 'att', [['hoch', 'hoch hei\u00dft positiv (Club)'], ['tief', 'tief hei\u00dft positiv']], 'Positiv und negativ') +
        sel('sig', 'count', [['hochtief', 'hoch, dann tief: gerade (Club)'], ['tiefhoch', 'tief, dann hoch: gerade']], 'L\u00e4ngenmarke') +
        sel('sig', 'discard', [['lavinthal', 'Lavinthal (Club)'], ['oddeven', 'Odd-Even'], ['revolving', 'Revolving'], ['direkt', 'direkt']], 'Abw\u00fcrfe')) +
      '<p style="margin-top:26px"><button class="btn" id="reset">Alles zur\u00fccksetzen</button></p></div>';
    App.$$('select[data-g]', el).forEach(function (s) {
      s.onchange = function () {
        var g = s.getAttribute('data-g'), k = s.getAttribute('data-k'), v = s.value;
        if (v === 'true') v = true; else if (v === 'false') v = false;
        S[g][k] = v; App.saveSettings(); App.toast('Gespeichert');
      };
    });
    $('#reset', el).onclick = function () { var st = (G.Korrektur && G.Korrektur.std) || {}; App.store.set('bid', {}); App.store.set('sig', {}); S.bid = Object.assign({}, Bidder.DEFAULTS, st.bid); S.sig = Object.assign({}, Play.SIG_DEFAULTS, st.sig); S.ui = Object.assign({}, App.DISPLAY_DEFAULTS); App.store.set('ui', S.ui); App.applyUI(); App.render(); App.toast('Zur\u00fcckgesetzt'); };
  };

  App.applyUI();
  function boot() {
    App.loadKB().catch(function () { }); App.render(); App.DD.init();
    G.Korrektur.lade().then(function (neu) { if (neu && /^(lernen|wissen|optionen|admin)$/.test(App.route)) { App._noScroll = true; App.render(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
})(window);
