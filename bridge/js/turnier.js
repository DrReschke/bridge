/* Analyse / Turnier: Boards von der Ergebnisseite des DBV holen (dort liegen auch die Clubturniere).
   Die Verbindung l\u00e4uft \u00fcber netlify/functions/dbv.mts und dbv-anmelden.mts; das Passwort wird nirgends gespeichert. */
(function (G) {
  'use strict';
  var App = G.App, $ = App.$, esc = App.esc;
  var SEITE = 'https://bridge-reschke.netlify.app/', DBV = 'https://ergebnisse.bridge-verband.de/';
  function online() { return G.NETZ && /^https?:$/.test(location.protocol); }
  function ruf(weg, daten) {
    return fetch('/api/dbv' + weg, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(daten) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.ok) return d;
        var e = new Error(d.fehler || (r.status === 429 ? 'Zu viele Versuche. Warte bitte eine Minute.' : 'Das hat nicht geklappt.')); e.status = r.status; throw e;
      });
    }, function () { throw new Error('Keine Verbindung. Bist du online?'); });
  }
  function tag(d) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ''); return m ? m[3] + '.' + m[2] + '.' + m[1] : d || ''; }
  // Link von der Ergebnisseite oder nur die Turniernummer
  function nummer(t) {
    t = t.trim(); if (/^\d{1,9}$/.test(t)) return +t;
    var m = /^(?:https?:\/\/)?ergebnisse\.bridge-verband\.de\/.*[?&]turid=(\d{1,9})(?:&|#|$)/i.exec(t); return m ? +m[1] : null;
  }

  // box: Platz f\u00fcr die Auswahl; uebernimm(pbn, name) l\u00e4dt die Bl\u00e4tter in die Analyse
  App.turnier = function (box, uebernimm) {
    if (!online()) {
      box.innerHTML = '<div class="picker"><p style="margin-top:0">Turniere direkt vom DBV holen geht auf der \u00f6ffentlichen Bridge-Seite.</p><a class="btn pri" href="' + SEITE + '#analyse" target="_blank" rel="noopener">\u00d6ffentliche Seite \u00f6ffnen</a></div>'; return;
    }
    var name = null, art = null, lauf = 0;
    box.innerHTML = '<div class="picker"><div id="tKonto"><span class="spin"></span></div>' +
      '<form id="tLink" class="tzeile"><label class="f" for="tUrl">Link oder Nummer eines Turniers<input type="text" id="tUrl" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + DBV + '?turid=\u2026"></label><button class="btn">Boards holen</button></form>' +
      '<p id="tMsg" class="small" role="status"></p><div id="tGruppen"></div><div id="tListe"></div></div>';
    function msg(t, fehler) { $('#tMsg', box).innerHTML = t ? (fehler ? '<span class="err">' + esc(t) + '</span>' : '<span class="spin"></span> ' + esc(t)) : ''; }
    function da() { return box.isConnected && $('#tKonto', box); }
    function abgelaufen(e) { if (e.status === 401 && name) { name = null; konto(); } }

    function konto() {
      var k = $('#tKonto', box);
      if (name) {
        k.innerHTML = '<div class="row" style="justify-content:space-between"><span>Angemeldet beim DBV: <b>' + esc(name) + '</b></span><button type="button" class="btn sm" id="tAb">Abmelden</button></div>';
        $('#tAb', k).onclick = function () { this.disabled = true; ruf('', { was: 'abmelden' }).then(function () { if (!da()) return; name = null; msg(''); $('#tGruppen', box).innerHTML = ''; konto(); }, function (e) { if (da()) { msg(e.message, true); konto(); } }); };
      } else {
        k.innerHTML = '<form id="tAn" class="tzeile"><label class="f" for="tNr">DBV-Nummer<input type="text" id="tNr" inputmode="numeric" autocomplete="username" required></label><label class="f" for="tPw">DBV-Passwort<input type="password" id="tPw" autocomplete="current-password" required></label><button class="btn pri">Anmelden</button></form>' +
          '<p class="small muted" style="margin:8px 0 0">Dieselben Zugangsdaten wie auf <a href="' + DBV + '" target="_blank" rel="noopener">ergebnisse.bridge-verband.de</a>. Sie gehen einmal verschl\u00fcsselt \u00fcber den Server dieser Seite an den DBV und werden hier nicht gespeichert.</p>';
        $('#tAn', k).onsubmit = function (e) {
          e.preventDefault(); var knopf = $('button', k), pw = $('#tPw', k); knopf.disabled = true; msg('melde an \u2026');
          ruf('/anmelden', { nr: $('#tNr', k).value, pw: pw.value }).then(function (d) { if (!da()) return; name = d.name || 'DBV'; msg(''); konto(); }, function (x) { if (!da()) return; knopf.disabled = false; pw.value = ''; msg(x.message, true); });
        };
      }
      liste(name ? 'club' : 'int');
    }
    function liste(a) {
      art = a; var ich = ++lauf, l = $('#tListe', box), arten = name ? [['club', 'Meine Clubs'], ['own', 'Eigene'], ['int', '\u00d6ffentlich']] : null;
      l.innerHTML = (arten ? '<div class="seg" role="group" aria-label="Welche Turniere">' + arten.map(function (x) { return '<button type="button" data-a="' + x[0] + '" aria-pressed="' + (x[0] === a) + '"' + (x[0] === a ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>' : '<h3 class="tkopf">\u00d6ffentliche Turniere</h3>') + '<div class="tliste"><span class="spin"></span></div>';
      App.$$('[data-a]', l).forEach(function (b) { b.onclick = function () { liste(b.getAttribute('data-a')); }; });
      ruf('', { was: 'liste', art: a }).then(function (t) {
        if (!da() || ich !== lauf) return; var p = $('.tliste', l);
        p.innerHTML = t.length ? t.map(function (x) { return '<button type="button" data-id="' + x.id + '"><span>' + esc(x.name || 'Turnier ' + x.id) + '</span><small>' + esc(tag(x.datum)) + '</small></button>'; }).join('') : '<p class="muted">Hier gibt es gerade keine Turniere.</p>';
        App.$$('[data-id]', p).forEach(function (b) { b.onclick = function () { hole(+b.getAttribute('data-id')); }; });
      }, function (e) { if (!da() || ich !== lauf) return; $('.tliste', l).innerHTML = '<p class="err">' + esc(e.message) + '</p>'; abgelaufen(e); });
    }
    var holt = 0;
    function hole(id) {
      var ich = ++holt; $('#tGruppen', box).innerHTML = ''; msg('hole die Boards \u2026');
      ruf('', { was: 'boards', id: id }).then(function (d) {
        if (!da() || ich !== holt) return;
        var titel = d.name + (d.datum ? ', ' + d.datum : '');
        if (!d.gruppen.length) { msg('Zu \u201e' + titel + '\u201c sind keine Verteilungen hinterlegt.', true); return; }
        if (d.gruppen.length === 1) { uebernimm(d.gruppen[0].pbn, titel); return; }
        msg(''); var g = $('#tGruppen', box);
        g.innerHTML = '<p><b>' + esc(titel) + '</b>: Welche Boards?</p><div class="chips">' + d.gruppen.map(function (x, i) { return '<button type="button" class="chip" data-g="' + i + '">' + esc(x.name) + ' <span class="muted">' + x.anzahl + '</span></button>'; }).join('') + '</div>';
        App.$$('[data-g]', g).forEach(function (b) { b.onclick = function () { var x = d.gruppen[+b.getAttribute('data-g')]; uebernimm(x.pbn, titel + ', ' + x.name); }; });
        g.scrollIntoView({ block: 'nearest' });
      }, function (e) { if (!da() || ich !== holt) return; msg(e.message, true); abgelaufen(e); $('#tMsg', box).scrollIntoView({ block: 'nearest' }); });
    }
    $('#tLink', box).onsubmit = function (e) {
      e.preventDefault(); var id = nummer($('#tUrl', box).value);
      if (!id) { msg('Das ist kein Turnier-Link. Er beginnt mit ergebnisse.bridge-verband.de und enth\u00e4lt \u201eturid=\u201c mit einer Nummer.', true); return; }
      hole(id);
    };
    ruf('', { was: 'stand' }).then(function (d) { if (da()) { name = d.name; konto(); } }, function () { if (da()) konto(); });
  };
})(window);
