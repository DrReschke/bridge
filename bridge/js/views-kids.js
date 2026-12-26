/* Bridge for Kids: der Kinderkurs in seiner eigenen bunten Welt (Shadow DOM, damit sich die Gestaltung nicht vermischt),
   dazu Bruntons Lexikon. Adressen: #kids, #kids/lektion-3, #kids/ueben, #kids/ueben-4, #kids/lexikon */
(function (G) {
  'use strict';
  var App = G.App, wirt = null, route = null, laden = null;
  function sub() { return location.hash.replace(/^#kids\/?/, ''); }
  function holen(u) { return G.KidsCSS ? Promise.resolve(G.KidsCSS[u]) : fetch(u).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r.text(); }); }
  function skript(u) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function bauen() {
    if (laden) return laden;
    var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = G.NETZ ? 'schrift/kids.css' : 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;700;800&display=swap'; document.head.appendChild(f);
    laden = Promise.all([holen('kids/kurs.css'), holen('kids/kids.css'), skript('kids/kurs.js'), skript('kids/lexikon.js')]).then(function (x) {
      wirt = document.createElement('div'); wirt.className = 'kidswirt'; var R = wirt.attachShadow({ mode: 'open' });
      var st = document.createElement('style'); st.textContent = x[0] + x[1]; R.appendChild(st);
      var inh = document.createElement('div'); inh.innerHTML = G.KidsHTML; R.appendChild(inh);
      // Verweise des Kurses f\u00fchren in den Kinderbereich
      R.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); var h = a.getAttribute('href').slice(1); App.go('kids' + (h === 'start' || !h ? '' : '/' + h)); });
      wirt._start = function () {
        var doc = { querySelector: function (s) { return R.querySelector(s); }, querySelectorAll: function (s) { return R.querySelectorAll(s); }, getElementById: function (i) { return R.getElementById(i); }, createElement: function (t) { return document.createElement(t); }, elementFromPoint: function (a, b) { return R.elementFromPoint(a, b); }, body: { appendChild: function (n) { return inh.appendChild(n); } } };
        var ort = { get hash() { var s = sub(); return s ? '#' + s : ''; }, set hash(v) { v = String(v).replace(/^#/, ''); App.go('kids' + (v === 'start' || !v ? '' : '/' + v)); } };
        G.KidsKurs(doc, ort, function (t, fn) { if (t === 'hashchange') route = fn; else window.addEventListener.apply(window, arguments); });
      };
      return wirt;
    });
    laden.catch(function () { laden = null; });
    return laden;
  }
  function lexikon() {
    var R = wirt.shadowRoot, F = { S: 'pik', H: 'coeur', D: 'karo', C: 'treff' }, N = { 11: 'bube', 12: 'dame', 13: 'koenig', 14: 'ass' }, NM = { S: 'Pik', H: 'Coeur', D: 'Karo', C: 'Treff' };
    if (route) route(); // h\u00e4lt ein laufendes Spiel an
    ['navL', 'navU'].forEach(function (i) { R.getElementById(i).classList.remove('on'); });
    R.getElementById('app').innerHTML = '<div class="wrap lex"><h1>Bruntons Lexikon</h1><p>Du willst etwas wissen? Tipp auf die Frage.</p>' + G.KidsLexikon.map(function (g) {
      return '<section class="lexg" style="padding:0"><h2><img src="kids/img/tok-' + g[1] + '.webp" alt="">' + g[0] + '</h2><div class="lexl">' + g[2].map(function (e) {
        return '<details><summary>' + e[0] + '</summary><div class="in">' + (e[2] ? '<div class="kk">' + e[2].split(' ').map(function (c) { var r = +c.slice(1); return '<img src="kids/img/cards/' + F[c[0]] + '-' + (N[r] || r) + '.webp" alt="' + NM[c[0]] + ' ' + (N[r] || r) + '" loading="lazy">'; }).join('') + '</div>' : '') + '<p>' + e[1] + '</p><div class="go">' + (G.KidsTraining[e[4]] ? '<a href="#ueben-' + G.KidsTraining[e[4]] + '">Das \u00fcben</a>' : '') + '<a href="#lektion-' + e[3] + '">Lektion ' + e[3] + ' ansehen</a></div></div></details>';
      }).join('') + '</div></section>';
    }).join('') + '</div>';
    window.scrollTo(0, 0);
  }
  App.views.kids = function (el) {
    var live = true;
    App.leave = function () { live = false; if (wirt) App.$$('video', wirt.shadowRoot).forEach(function (v) { v.pause(); }); };
    if (!wirt) el.innerHTML = '<p class="muted" style="padding:40px 20px"><span class="spin"></span> Der Kinderkurs l\u00e4dt \u2026</p>';
    bauen().then(function () {
      if (!live) return;
      el.innerHTML = ''; el.appendChild(wirt); wirt.classList.toggle('dunkel', App.settings.ui.theme === 'dark'); wirt.classList.toggle('hell', App.settings.ui.theme === 'light');
      wirt.style.setProperty('--kopf', App.$('header.top').offsetHeight + 'px');
      if (wirt._start) { var s = wirt._start; wirt._start = null; s(); } else if (sub() !== 'lexikon') route();
      var lx = sub() === 'lexikon'; wirt.shadowRoot.getElementById('navX').classList.toggle('on', lx); if (lx) lexikon();
      App.fbContext = function () { return 'Bridge for Kids (Kinderkurs), Seite: ' + (sub() || 'Start') + '\n' + (wirt.shadowRoot.getElementById('app').innerText || '').slice(0, 1500); };
    }).catch(function (e) { if (live) el.innerHTML = '<p class="err" style="padding:40px 20px">Der Kinderkurs konnte nicht geladen werden. Bitte lade die Seite neu.</p>'; if (G.console) console.error(e); });
  };
})(window);
