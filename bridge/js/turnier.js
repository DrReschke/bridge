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

  // box: Platz f\u00fcr die Auswahl; uebernimm(gruppe, name) l\u00e4dt Boards, Paare und Ergebnisse in die Analyse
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
        if (d.gruppen.length === 1) { uebernimm(d.gruppen[0], titel); return; }
        msg(''); var g = $('#tGruppen', box);
        g.innerHTML = '<p><b>' + esc(titel) + '</b>: Welche Boards?</p><div class="chips">' + d.gruppen.map(function (x, i) { return '<button type="button" class="chip" data-g="' + i + '">' + esc(x.name) + ' <span class="muted">' + x.boards.length + '</span></button>'; }).join('') + '</div>';
        App.$$('[data-g]', g).forEach(function (b) { b.onclick = function () { var x = d.gruppen[+b.getAttribute('data-g')]; uebernimm(x, titel + ', ' + x.name); }; });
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

  // ---------- Ein Board, wie es im Turnier war ----------
  // T: { titel, paare, ich }, t: Board aus dbv.mts { nr, dealer, vul, tische }
  var B = G.B;
  function paarName(T, id) { var p = T.paare.filter(function (x) { return x.id === id; })[0]; return p ? p.name : 'Paar'; }
  function meinTisch(T, t) { return T.ich ? t.tische.filter(function (x) { return x.ns === T.ich || x.ow === T.ich; })[0] || null : null; }
  function ergebnis(k) { if (!k || k.stiche == null) return ''; var d = k.stiche - k.level - 6; return d === 0 ? 'genau erf\u00fcllt' : d > 0 ? d + ' \u00dcberstich' + (d > 1 ? 'e' : '') : -d + ' Faller'; }
  function kHTML(k) { return !k ? 'kein Ergebnis' : k.passe ? 'Alle passen' : B.contractHTML(k); }
  function vorz(n) { return n > 0 ? '+' + n : n < 0 ? '\u2212' + -n : '0'; }
  function prozent(n) { return String(n).replace('.', ',') + ' %'; }
  function karte(k) { return k ? B.cardHTML('SHDC'.indexOf(k[0]), B.RANK_PBN.indexOf(k[1])) : ''; }
  App.turnierTisch = meinTisch;
  // Wer auf welchem Platz sa\u00df: { namen: [N, O, S, W], cls, tausch: Seiten, deren Pl\u00e4tze der DBV nicht kennt }
  // Gemerkt wird ein Tausch nur f\u00fcr das eigene Paar (dbvplatz), f\u00fcr die anderen gilt er, solange das Turnier offen ist.
  App.turnierPlaetze = function (T, t) {
    var m = meinTisch(T, t); if (!m) return null;
    var namen = [], cls = [], tausch = [];
    [m.ns, m.ow].forEach(function (id, a) {
      var p = T.paare.filter(function (x) { return x.id === id; })[0], fest = m.leute && m.leute[a] && m.leute[a + 2] ? [m.leute[a], m.leute[a + 2]] : null, n = fest || (p && p.spieler) || [paarName(T, id), paarName(T, id)];
      if (!fest && p && p.spieler) { tausch.push(a); if (getauscht(T, id, a)) n = [n[1], n[0]]; }
      namen[a] = n[0]; namen[a + 2] = n[1]; cls[a] = cls[a + 2] = id === T.ich ? 'wir' : 'die';
    });
    return { namen: namen, cls: cls, tausch: tausch };
  };
  function getauscht(T, id, a) { var k = a + paarName(T, id); return T.dreh && k in T.dreh ? T.dreh[k] : id === T.ich && !!App.store.get('dbvplatz', {})[k]; }
  App.turnierTausch = function (T, t, a) {
    var m = meinTisch(T, t), id = a ? m.ow : m.ns, k = a + paarName(T, id), neu = !getauscht(T, id, a);
    (T.dreh = T.dreh || {})[k] = neu;
    if (id === T.ich) { var g = App.store.get('dbvplatz', {}); g[k] = neu; App.store.set('dbvplatz', g); }
  };
  App.turnierTauschHTML = function (pl) {
    return !pl || !pl.tausch.length ? '' : '<div class="tplatz"><p class="small muted">Beim DBV steht nur, welches Paar hier sa\u00df, nicht wer auf welchem Platz. Stimmt es nicht, tausche:</p><div class="row">' + pl.tausch.map(function (a) { return '<button type="button" class="btn sm" data-platz="' + a + '">' + (a ? 'Ost und West' : 'Nord und S\u00fcd') + ' tauschen</button>'; }).join('') + '</div></div>';
  };
  // Eigenes Paar: zuerst \u00fcber die DBV-Anmeldung, sonst die zuletzt gew\u00e4hlten Namen
  App.turnierPaar = function (g) {
    if (g.ich) return g.ich;
    var n = App.store.get('dbvpaar', null), p = n && g.paare.filter(function (x) { return x.name === n; })[0]; return p ? p.id : null;
  };
  App.turnierKopf = function (T, t, stand) {
    var m = meinTisch(T, t), seite = m && (m.ns === T.ich ? 0 : 1), h = '<section class="tkarte" aria-label="Turnier"><div class="tk1"><h2>Board ' + t.nr + '</h2><span>' + esc(T.titel) + '</span></div>';
    h += '<label class="f" for="tIch">Euer Paar<select id="tIch"' + (m ? ' class="wir"' : '') + '><option value="">Bitte w\u00e4hlen</option>' + T.paare.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === T.ich ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></label>';
    h += '<p>Teiler ' + B.SEAT_NAMES[t.dealer] + ', Gefahr ' + ({ None: 'keiner', NS: 'Nord/S\u00fcd', EW: 'Ost/West', All: 'alle' })[t.vul] + '. ' +
      (m ? 'Ihr wart ' + (seite ? 'Ost/West' : 'Nord/S\u00fcd') + ': <b>' + kHTML(m.kontrakt) + '</b>' + (ergebnis(m.kontrakt) ? ', ' + ergebnis(m.kontrakt) : '') + (m.prozent != null ? ', ' + prozent(seite ? Math.round(1000 - m.prozent * 10) / 10 : m.prozent) + ' f\u00fcr euch' : '') + '.' : T.ich ? 'Euer Paar hat dieses Board nicht gespielt.' : 'W\u00e4hle dein Paar, dann siehst du euer Ergebnis.') + '</p>';
    return h + '<button type="button" class="btn' + (stand ? '' : ' pri') + '" id="tStand">Wie im Turnier</button></section>';
  };
  App.turnierTafel = function (T, t) {
    var m = meinTisch(T, t), h = '';
    if (m) {
      var k = m.kontrakt, wir = function (id) { return esc(paarName(T, id)) + (id === T.ich ? ' <span class="badge open">ihr</span>' : ''); };
      h += '<h2 style="margin-top:0">An eurem Tisch</h2><div class="result"><span class="k">' + (k && !k.passe ? B.bidHTML(B.bidFrom(k.level, k.strain)) + (k.dbl ? ' ' + k.dbl : '') : k ? 'Passe' : '\u2013') + '</span><span>' + (k && !k.passe ? 'gespielt von ' + B.SEAT_NAMES[k.declarer] + (ergebnis(k) ? ', ' + ergebnis(k) : '') : k ? 'Alle vier haben gepasst.' : 'Hier ist kein Kontrakt hinterlegt.') + '</span></div>' +
        '<dl class="tdaten"><dt>Nord/S\u00fcd</dt><dd>' + wir(m.ns) + '</dd><dt>Ost/West</dt><dd>' + wir(m.ow) + '</dd>' + (m.ausspiel ? '<dt>Ausspiel</dt><dd>' + karte(m.ausspiel) + '</dd>' : '') + (m.punkte != null ? '<dt>Punkte</dt><dd>' + vorz(m.punkte) + ' f\u00fcr Nord/S\u00fcd</dd>' : '') + '</dl>' +
        (m.reizung ? '<h3>So habt ihr gereizt</h3>' + B.auctionHTML(m.reizung, t.dealer, {}) : '<p class="small muted">Eure Reizung ist beim DBV nicht hinterlegt. Der Reiter \u201eReizung\u201c zeigt, was das System vorschl\u00e4gt.</p>');
    } else h += '<p>' + (T.ich ? 'Euer Paar hat dieses Board nicht gespielt.' : 'W\u00e4hle oben dein Paar, dann steht hier euer Tisch.') + '</p>';
    var alle = t.tische.slice().sort(function (a, b) { return (b.punkte == null ? -1e9 : b.punkte) - (a.punkte == null ? -1e9 : a.punkte); });
    if (alle.length) h += '<h2>Alle Tische</h2><div class="scroll"><table class="tturnier"><tr><th>Nord/S\u00fcd und Ost/West</th><th>Kontrakt</th><th>Punkte N/S</th></tr>' + alle.map(function (x) {
      var k = x.kontrakt, d = k && k.stiche != null ? k.stiche - k.level - 6 : null;
      return '<tr' + (x === m ? ' class="ich"' : '') + '><td>' + esc(paarName(T, x.ns)) + '<br><span class="muted">' + esc(paarName(T, x.ow)) + '</span></td><td>' + kHTML(k) + (d == null ? '' : ' ' + (d ? vorz(d) : '=')) + (x.ausspiel ? '<br><span class="muted">Ausspiel ' + karte(x.ausspiel) + '</span>' : '') + '</td><td>' + (x.punkte == null ? '\u2013' : vorz(x.punkte)) + (x.prozent != null ? '<br><span class="muted">' + prozent(x.prozent) + '</span>' : '') + '</td></tr>';
    }).join('') + '</table></div>';
    return h;
  };
})(window);
