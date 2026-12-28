/* Admin-Bereich (#admin): Anmeldung mit Name und Passwort, dasselbe Passwort wie beim Bridge-Mate, eine Anmeldung \u00f6ffnet beides.
   Zeigt das Logbuch: \u00c4nderungen aus dem Bridge-Mate (korrekturen), offene W\u00fcnsche (feedback) und Umbauten am Programm (logbuch.js). */
(function (G) {
  'use strict';
  var App = G.App, K = G.Korrektur, $ = App.$, esc = App.esc, filter = 'alle', nr = 0;

  // ---------- Anmeldung, auch f\u00fcr den Bridge-Mate ----------
  App.meisterForm = function (box, text) {
    if (!K.geladen) { box.innerHTML = '<p class="muted"><span class="spin"></span> Einen Moment \u2026</p>'; setTimeout(function () { if (box.isConnected && !K.meister) App.meisterForm(box, text); }, 300); return; }
    if (K.stand === 'kein') { box.innerHTML = '<p>Das geht nur auf der Bridge-Seite im Netz: <a href="https://bridge-reschke.netlify.app/" target="_blank" rel="noopener">bridge-reschke.netlify.app</a></p>'; return; }
    if (K.stand === 'offen') { box.innerHTML = '<p>Es gibt noch kein Passwort. ' + (App.route === 'admin' ? 'Leg es hier fest.' : 'Leg es im <a href="#admin">Admin-Bereich</a> fest.') + '</p>'; return; }
    var i = ++nr;
    box.innerHTML = '<form class="aform"><p>' + esc(text) + '</p><label class="f" for="aN' + i + '">Dein Name<input type="text" id="aN' + i + '" name="name" maxlength="60" autocomplete="name" required></label><label class="f" for="aP' + i + '">Passwort<input type="password" id="aP' + i + '" autocomplete="current-password" autocapitalize="none" required></label><p class="err" role="alert"></p><button class="btn pri">Anmelden</button><p class="small muted">Dein Name steht im Logbuch bei allem, was du \u00e4nderst.</p></form>';
    var f = box.firstChild, n = f.querySelector('input'), p = f.querySelectorAll('input')[1], b = $('.btn', f), e = $('.err', f);
    f.onsubmit = function (ev) {
      ev.preventDefault(); e.textContent = '';
      if (n.value.trim().length < 2) { e.textContent = 'Trag bitte deinen Namen ein.'; n.focus(); return; }
      b.disabled = true;
      K.anmelden(p.value.trim(), n.value).catch(function (x) { b.disabled = false; e.textContent = x && x.message === 'falsch' ? 'Das Passwort stimmt nicht.' : x && x.status === 429 ? 'Zu viele Versuche. Warte bitte eine Minute.' : 'Anmelden ging nicht. Versuch es noch einmal.'; p.select(); });
    };
    if (App.wide()) n.focus();
  };

  // ---------- Passwort festlegen ----------
  function neuesPasswort(box) {
    function feld(id, t) { return '<label class="f" for="' + id + '">' + t + '<input type="password" id="' + id + '" autocomplete="new-password"></label>'; }
    box.innerHTML = '<form class="aform">' + (G.NETZ ? '<p>Daf\u00fcr brauchst du einen neuen Einrichtungscode von Netlify. Bisherige \u00c4nderungen bleiben erhalten.</p><label class="f" for="mpC">Einrichtungscode (gilt einmal)<input type="text" id="mpC" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' : '<p>Festlegen kann es nur, wem die Seite geh\u00f6rt. Bisherige \u00c4nderungen bleiben erhalten.</p>') +
      '<label class="f" for="mpW">Dein Name<input type="text" id="mpW" maxlength="60" autocomplete="name"></label>' + feld('mp1', 'Neues Passwort, mindestens 8 Zeichen') + feld('mp2', 'Noch einmal zur Sicherheit') + '<p class="err" id="mpF" role="alert"></p><button class="btn" id="mpN">Passwort festlegen</button></form>';
    box.firstChild.onsubmit = function (ev) {
      ev.preventDefault(); var a = $('#mp1', box).value, w = $('#mpW', box).value.trim(), m = $('#mpF', box), k = $('#mpN', box);
      if (w.length < 2) { m.textContent = 'Trag bitte deinen Namen ein.'; return; }
      if (a.length < 8) { m.textContent = 'Bitte mindestens 8 Zeichen.'; return; }
      if (a !== $('#mp2', box).value) { m.textContent = 'Die beiden Eingaben sind verschieden.'; return; }
      k.disabled = true; m.textContent = '';
      K.einrichten(a, G.NETZ ? $('#mpC', box).value.trim() : null, w).catch(function (x) { k.disabled = false; m.textContent = G.NETZ ? 'Das ging nicht. Bitte pr\u00fcf den Einrichtungscode, er gilt nur einmal.' : 'Das ging nicht. Ein Passwort festlegen kann nur, wem die Seite geh\u00f6rt.'; if (G.console) console.warn(x); });
    };
  }

  // ---------- Logbuch ----------
  function eintraege(meld) {
    var l = K.liste.map(function (x) { return { zeit: x.created, wer: x.name, art: 'aenderung', x: x }; });
    meld.forEach(function (m) { l.push({ zeit: m.d.created, wer: m.d.name, art: 'wunsch', m: m }); if (m.d.status === 'erledigt' && m.d.bearbeitetAm) l.push({ zeit: m.d.bearbeitetAm, wer: m.d.bearbeitetVon, art: 'haken', m: m }); });
    (G.Umbauten || []).forEach(function (u) { l.push({ zeit: u[0], wer: 'Claude', art: 'umbau', t: u[1] }); });
    return l.sort(function (a, b) { return new Date(b.zeit) - new Date(a.zeit); });
  }
  function mehr(t, h) { return h ? '<details class="lbd"><summary>' + t + '</summary>' + h + '</details>' : ''; }
  function zitat(t) { return '<blockquote>' + App.txt(t) + '</blockquote>'; }
  function zeile(e) {
    var h = '', k = '';
    if (e.art === 'umbau') h = '<b>' + App.txt(e.t) + '</b>';
    else if (e.art === 'haken') h = '<b>Wunsch erledigt</b><p>' + App.txt(e.m.d.text) + '</p>';
    else if (e.art === 'wunsch') {
      var d = e.m.d, offen = d.status !== 'erledigt';
      h = '<b>' + (offen ? 'Offen f\u00fcr den n\u00e4chsten Umbau' : 'Wunsch') + '</b><p>' + App.txt(d.text) + '</p>' + (d.ort ? '<p class="lbo">Wo: ' + (/^#/.test(d.link || '') ? '<a href="' + esc(d.link) + '">' + App.txt(d.ort) + '</a>' : App.txt(d.ort)) + '</p>' : '') + (d.antwort ? '<p>' + App.txt(d.antwort) + '</p>' : '') + mehr('Einzelheiten', '<p class="small">Aufgeschrieben auf: ' + esc(d.seite || 'Start') + '</p>' + (d.was ? zitat(d.was) : '') + (d.mate ? '<p class="small">Bridge-Mate:</p>' + zitat(d.mate) : ''));
      if (offen) k = '<button type="button" class="btn sm" data-ok="' + esc(e.m.id) + '">Erledigt</button>';
    } else {
      var x = e.x, z = x.d.art === 'zurueck';
      h = '<b>' + App.txt(K.titel(x.d)) + '</b>' + (x.zurueck ? '<p class="muted">' + ((G.Eingebaut || []).indexOf(x.id) >= 0 ? 'Ist jetzt fest eingebaut.' : 'Gilt nicht mehr, wurde zur\u00fcckgenommen.') + '</p>' : '') + (z ? '' : mehr('Was genau?', App.korrInhalt(x.d) + (x.d.art === 'stil' ? zitat(x.d.css) : '') + (x.auftrag ? '<p class="small">Auftrag an den Bridge-Mate:</p>' + zitat(x.auftrag) : '')));
      if (!z && !x.zurueck) k = '<button type="button" class="btn sm" data-z="' + esc(x.id) + '">R\u00fcckg\u00e4ngig machen</button>';
    }
    var t = new Date(e.zeit), uhr = String(e.zeit).length > 10 ? t.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr' : '';
    return '<li class="lbz ' + e.art + '"><div class="lbw"><span>' + esc(e.wer || 'ohne Namen') + '</span><time datetime="' + esc(e.zeit) + '">' + uhr + '</time></div><div class="lbt">' + h + '</div><div class="lbk">' + k + '</div></li>';
  }
  function logbuch(box) {
    var meld = [], fehlt = false;
    function passt(e) { return filter === 'alle' || (filter === 'offen' ? e.art === 'wunsch' && e.m.d.status !== 'erledigt' : filter === 'umbau' ? e.art === 'umbau' : e.art === 'aenderung'); }
    function zeichne() {
      if (!box.isConnected) return;
      var alle = eintraege(meld), l = alle.filter(passt), offen = meld.filter(function (m) { return m.d.status !== 'erledigt'; }).length, tag = '', h = '';
      l.forEach(function (e) { var t = new Date(e.zeit).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); if (t !== tag) { h += (tag ? '</ul>' : '') + '<h3>' + t + '</h3><ul class="lb">'; tag = t; } h += zeile(e); });
      box.innerHTML = '<div class="seg lbf">' + [['alle', 'Alles'], ['aenderung', '\u00c4nderungen'], ['offen', 'Offene W\u00fcnsche' + (offen ? ' (' + offen + ')' : '')], ['umbau', 'Umbauten']].map(function (f) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (f[0] === filter) + '"' + (f[0] === filter ? ' class="on"' : '') + '>' + f[1] + '</button>'; }).join('') + '</div>' +
        (fehlt ? '<p class="err">Die W\u00fcnsche lie\u00dfen sich gerade nicht laden.</p>' : '') + (h ? h + '</ul>' : '<p class="muted">Hier steht noch nichts.</p>');
      App.$$('[data-f]', box).forEach(function (b) { b.onclick = function () { filter = b.getAttribute('data-f'); zeichne(); $('[data-f="' + filter + '"]', box).focus(); }; });
      function tun(b, p) { b.disabled = true; p.then(zeichne, function () { b.disabled = false; App.toast('Das ging nicht. Versuch es bitte noch einmal.'); }); }
      App.$$('[data-z]', box).forEach(function (b) { b.onclick = function () { tun(b, K.speichere({ art: 'zurueck', id: b.getAttribute('data-z') }, '')); }; });
      App.$$('[data-ok]', box).forEach(function (b) { b.onclick = function () {
        var m = meld.filter(function (x) { return x.id === b.getAttribute('data-ok'); })[0], neu = Object.assign({}, m.d, { status: 'erledigt', bearbeitetVon: K.name, bearbeitetAm: new Date().toISOString() });
        tun(b, App.getDB().then(function (db) { return db.collection('feedback').doc(m.id).set(neu); }).then(function () { m.d = neu; }));
      }; });
    }
    zeichne();
    App.getDB().then(function (db) { return db.collection('feedback').get(); }).then(function (q) { meld = q.docs.map(function (x) { return { id: x.id, d: x.data() }; }); zeichne(); }, function () { fehlt = true; zeichne(); });
  }

  App.views.admin = function (el) {
    el.classList.add('adminseite');
    if (!K.meister) {
      el.innerHTML = '<h1>Admin</h1><div class="aein" id="aEin"></div><div class="aein" id="aNeu"></div>';
      App.meisterForm($('#aEin', el), 'Hier siehst du, was an der Seite ge\u00e4ndert wurde, wann und von wem. ' + (G.NETZ ? 'Daf\u00fcr brauchst du das Admin-Passwort.' : 'Das Passwort ist dasselbe wie beim Bridge-Mate.'));
      if (!K.geladen) { setTimeout(function () { if (App.route === 'admin' && el.isConnected && !K.meister && !$('#aNeu', el).innerHTML) App.render(); }, 700); return; }
      if (K.stand === 'offen') neuesPasswort($('#aNeu', el));
      else if (K.stand === 'bereit') { $('#aNeu', el).innerHTML = App.fold('mpv', 'Passwort vergessen oder \u00e4ndern', '<div></div>', false); neuesPasswort($('#aNeu .foldb > div', el)); }
      return;
    }
    el.innerHTML = '<div class="akopf"><div><h1>Logbuch</h1><p class="muted">Angemeldet als <b>' + esc(K.name) + '</b>' + (G.NETZ ? '' : ', bis du die Seite schlie\u00dft') + '.</p></div><div class="row"><button type="button" class="btn pri" id="aM">Etwas \u00e4ndern</button><button type="button" class="btn" id="aX">Abmelden</button></div></div><div id="aL"></div>';
    $('#aM', el).onclick = function () { App.mate.open(); };
    $('#aX', el).onclick = function () { K.abmelden(); };
    logbuch($('#aL', el));
    App.fbContext = function () { return 'Admin-Bereich mit Logbuch'; };
  };
  K.hoerer.push(function () { if (App.route === 'admin') App.render(); fuss(); });
  // Unten auf jeder Seite: als wer man angemeldet ist, und abmelden
  function fuss() {
    if (!G.NETZ || !/^https?:$/.test(location.protocol)) return;
    var s = $('#rolle'); s.innerHTML = 'Angemeldet als ' + (K.meister ? 'Admin (' + esc(K.name) + ')' : 'Sch\u00fcler') + '. <button type="button" class="linkbtn">Abmelden</button>';
    $('button', s).onclick = function () { this.disabled = true; K.abmelden(); };
  }
  fuss();
})(window);
