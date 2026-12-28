/* Kartenbilder und Tischbilder f\u00fcr die Lektionen.
   Lektionstext: Schritte durch eine Zeile "---" getrennt, erste Zeile "## Titel".
   Bilder als eigene Abs\u00e4tze:
   @karten \u2660A \u2665K | 4 Punkte, 3 Punkte | Unterschrift
   @blatt AKT85.KB93.72.64 | Unterschrift | fl      (f = Figurenpunkte anzeigen, l = L\u00e4ngenkarten markieren)
   @tisch \u2665 | N:A D 4 | S:7 5 2 | W:K* 9 | O:? ? | Unterschrift     (* = hervorheben, ? = verdeckt, ohne Farbe: Karten mit Farbsymbol)
   @tisch W:\u2660K N:\u26603 O:\u26607 S:\u2660A* | Unterschrift     (ein Stich: Pl\u00e4tze auch ohne Striche; du:S = Tisch und Du statt Nord und S\u00fcd; \u2665\u2013 = keine Karte der Farbe)
   @formel 11 + 5 + 4 = 20 | Figurenpunkte, Pik, Herz, | Unterschrift
   @gebote Partner:1SA Du:2\u2663 Partner:2\u2665 | Unterschrift */
(function (G) {
  'use strict';
  var B = G.B, App = G.App, esc = App.esc, SU = '\u2660\u2665\u2666\u2663';
  var RD = { A: 12, K: 11, D: 10, B: 9, T: 8, '10': 8 };
  function rankOf(t) { if (t in RD) return RD[t]; var n = parseInt(t, 10); return n >= 2 && n <= 9 ? n - 2 : -1; }
  function pc(s, label, o) {
    o = o || {};
    if (label === '?') return '<span class="pc back"></span>';
    return '<span class="pc s' + s + (o.hi ? ' hi' : '') + (label === 'x' ? ' xc' : '') + '">' + (o.pt ? '<u>' + o.pt + '</u>' : '') + '<b' + (label.length > 1 ? ' class="ten"' : '') + '>' + esc(label) + '</b><i>' + SU[s] + '</i></span>';
  }
  B.pc = function (s, r, o) { return pc(s, B.RANK_DE[r], o); };
  B.pcRow = function (s, ranks) {
    var rs = ranks.slice().sort(function (a, b) { return b - a; });
    return '<span class="pcrow">' + (rs.length ? rs.map(function (r) { return pc(s, B.RANK_DE[r]); }).join('') : '<span class="pcnone">keine Karte</span>') + '</span>';
  };
  B.fanHTML = function (hand, o) {
    o = o || {}; var cards = [];
    hand.forEach(function (m, s) {
      B.ranksOf(m).forEach(function (r, i) {
        var pt = o.f && r >= 9 ? String(r - 8) : (o.l && i >= 4 ? '+1' : '');
        cards.push('<span class="fw' + (i === 0 && cards.length ? ' gap' : '') + '">' + pc(s, B.RANK_DE[r], { pt: pt, hi: o.l && i >= 4 }) + '</span>');
      });
    });
    return '<div class="fanrow' + (o.f || o.l ? ' pts' : '') + '">' + cards.join('') + '</div>';
  };
  B.parseHandSpec = function (spec) {
    var parts = String(spec).trim().split('.'); if (parts.length !== 4) return null;
    return parts.map(function (p) { var m = 0; p.split('').forEach(function (ch) { var r = rankOf(ch); if (r >= 0) m |= 1 << r; }); return m; });
  };
  function cap(t) { return t ? '<p class="vcap">' + inl(t) + '</p>' : ''; }
  function inl(t) { return App.txt(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function tok(t, suit) { // Karte aus Text: optional Farbsymbol, Rang, optional *
    var hi = /\*$/.test(t); t = t.replace(/\*$/, '');
    var s = SU.indexOf(t[0]); if (s >= 0) t = t.slice(1); else s = suit;
    if (t === '\u2013') return '<span class="pcnone">' + 'kein ' + B.SUIT_NAMES_DE(s) + '</span>';
    return pc(s < 0 ? 0 : s, t, { hi: hi });
  }
  var V = {
    karten: function (f) {
      var labels = (f[1] || '').split(',').map(function (x) { return x.trim(); });
      return '<div class="vrow">' + f[0].split(/\s+/).map(function (t, i) { return '<span class="vc">' + tok(t, 0) + (labels[i] ? '<em>' + inl(labels[i]) + '</em>' : '') + '</span>'; }).join('') + '</div>' + cap(f[2]);
    },
    blatt: function (f) {
      var h = B.parseHandSpec(f[0]), fl = f[2] || ''; if (!h) return '';
      var sum = fl.indexOf('f') >= 0 ? '<span class="vsum">' + B.hcp(h) + ' F</span>' : '';
      return B.fanHTML(h, { f: fl.indexOf('f') >= 0, l: fl.indexOf('l') >= 0 }) + (f[1] || sum ? '<p class="vcap">' + sum + inl(f[1] || '') + '</p>' : '');
    },
    tisch: function (f) {
      var suit = -1, seats = {}, text = '', combo = false, du = '';
      // Pl\u00e4tze d\u00fcrfen auch nur durch Leerzeichen getrennt sein: W:\u2660K N:\u26603 O:\u26607 S:\u2660A
      f = f.reduce(function (a, x) { return a.concat(/^[NSWO]:/.test(x) ? x.split(/\s+(?=[NSWO]:)/) : x); }, []);
      f.forEach(function (x) {
        var m = x.match(/^([NSWO]):\s*(.*)$/);
        if (m) seats[m[1]] = m[2].trim();
        else if (x.length === 1 && SU.indexOf(x) >= 0) { suit = SU.indexOf(x); combo = true; }
        else if (/^du:[WOS]$/.test(x)) du = x.slice(3);
        else text = x;
      });
      var names = combo ? { N: 'Tisch', S: 'Du', W: 'West', O: 'Ost' } : { N: 'Nord', S: 'S\u00fcd', W: 'West', O: 'Ost' };
      if (du === 'S') names = { N: 'Tisch', S: 'Du', W: 'West', O: 'Ost' };
      else if (du) names = { N: 'Tisch', S: 'Alleinspieler', W: du === 'W' ? 'Du' : 'Partner', O: du === 'O' ? 'Du' : 'Partner' };
      function seat(k) { if (seats[k] == null) return '<div class="ts seat-' + k.toLowerCase() + '"></div>'; return '<div class="ts seat-' + k.toLowerCase() + '"><small>' + names[k] + '</small><span class="pcrow">' + (seats[k] && seats[k] !== '\u2013' ? seats[k].split(/\s+/).map(function (t) { return tok(t, suit); }).join('') : '<span class="pcnone">\u2013</span>') + '</span></div>'; }
      return '<div class="tgrid">' + seat('N') + seat('W') + seat('O') + seat('S') + '</div>' + cap(text);
    },
    formel: function (f) {
      var labels = (f[1] || '').split(',').map(function (x) { return x.trim(); }), k = 0;
      return '<div class="vrow formel">' + f[0].split(/\s+/).map(function (t) { if (/^[+=\u2212\-\u00d7<>\u2265]$/.test(t)) return '<span class="fop">' + esc(t) + '</span>'; var l = labels[k++]; return '<span class="vc"><span class="fnum">' + inl(t) + '</span>' + (l ? '<em>' + inl(l) + '</em>' : '') + '</span>'; }).join('') + '</div>' + cap(f[2]);
    },
    gebote: function (f) {
      return '<div class="vrow">' + f[0].split(/\s+/).map(function (t) { var p = t.split(':'), who = p.length > 1 ? p[0] : '', bid = p[p.length - 1]; return '<span class="vc">' + (who ? '<em class="top">' + esc(who) + '</em>' : '') + '<span class="bidc' + (bid === 'Passe' ? ' pass' : bid === 'X' ? ' dbl' : '') + '">' + App.txt(bid) + '</span></span>'; }).join('') + '</div>' + cap(f[1]);
    }
  };
  function viz(block) {
    return block.split('\n').map(function (line) {
      var m = line.match(/^@(\w+)\s+(.*)$/); if (!m || !V[m[1]]) return '';
      return '<figure class="viz v-' + m[1] + '">' + V[m[1]](m[2].split('|').map(function (x) { return x.trim(); })) + '</figure>';
    }).join('');
  }
  // Lektionstext -> Schritte [{title, html}]
  App.lessonSteps = function (text) {
    return String(text).split(/\n---\n/).map(function (st) {
      st = st.trim(); var title = '', m = st.match(/^##\s*(.+)\n?/);
      if (m) { title = m[1].trim(); st = st.slice(m[0].length); }
      var html = st.split(/\n\n+/).map(function (b) { b = b.trim(); return b[0] === '@' ? viz(b) : App.md(b); }).join('');
      return { title: title, html: html };
    });
  };
})(window);
