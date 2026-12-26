/* Spieltechnik erkennen: aus einem gespielten Verlauf ablesen, was gemacht wurde (Schnitt, Expass, Ducken, Schnapper \u2026) */
(function (G) {
  'use strict';
  var B = G.B;
  function has(m, r) { return !!(m & (1 << r)); }
  function top(m) { return m ? 31 - Math.clz32(m) : -1; }
  function low(m) { return m ? 31 - Math.clz32(m & -m) : -1; }
  function ct(s, r) { return B.SUITS[s] + B.RANK_DE[r]; }
  function above(m, r) { return m & ~((1 << (r + 1)) - 1); }   // Karten h\u00f6her als r
  function between(m, lo, hi) { return above(m, lo) & ((1 << hi) - 1); }

  // Erkl\u00e4rtexte je Technik: Name, kurze Erkl\u00e4rung, Lektion
  var INFO = {
    schnitt: ['Schnitt (Impass)', 'Du spielst von der anderen Hand zu einer Gabel (zum Beispiel A D) und setzt die niedrigere Figur ein. Das gewinnt, wenn die fehlende Figur vor der Gabel sitzt, also bei dem Gegner, der vor der Gabel spielen muss.', 'tech-schnitt'],
    vorlegen: ['Schnitt durch Vorlegen einer Figur', 'Du legst eine Figur vor (zum Beispiel die Dame von D B 10) und l\u00e4sst sie laufen, wenn der Gegner nicht deckt. Das lohnt nur, wenn du auch die Karten darunter hast.', 'tech-schnitt'],
    doppelschnitt: ['Doppelschnitt', 'Es fehlen zwei Figuren. Du spielst zweimal zur Gabel und setzt zuerst die kleinere Karte ein. Nur wenn beide fehlenden Figuren hinter der Gabel sitzen, verlierst du zwei Stiche.', 'tech-doppel'],
    expass: ['Expass', 'Du spielst klein zu einer einzelnen Figur hin (zum Beispiel zum K\u00f6nig, wenn das Ass fehlt). Das gewinnt, wenn die h\u00f6here Karte des Gegners vor deiner Figur sitzt. Wichtig: zur Figur hin spielen, nie von ihr weg.', 'tech-expass'],
    ducken: ['Ducken (Hold-up)', 'Du nimmst einen Stich absichtlich nicht, obwohl du k\u00f6nntest. So geht dem Partner des Ausspielers die Farbe aus, und er kann sie sp\u00e4ter nicht mehr zur\u00fcckspielen.', 'sa-ducken'],
    abgeben: ['Stich abgeben, Farbe entwickeln', 'Du gibst einen Stich fr\u00fch ab, solange du in den anderen Farben noch alles h\u00e4ltst. Danach sind die restlichen Karten der Farbe hoch.', 'sa-entwickeln'],
    laenge: ['L\u00e4ngenstich', 'Eine kleine Karte macht einen Stich, weil die Gegner in dieser Farbe keine Karte mehr haben. Lange Farben sind die wichtigste Stichquelle.', 'sa-entwickeln'],
    trumpf: ['Trumpf ziehen', 'Du spielst Trumpf, bis die Gegner keinen mehr haben. Dann k\u00f6nnen sie deine hohen Karten nicht mehr schnappen.', 'farb-trumpf'],
    kurz: ['Schnappen in der kurzen Trumpfhand', 'Ein Schnapper in der Hand mit den wenigeren Tr\u00fcmpfen bringt einen zus\u00e4tzlichen Stich. Deshalb kommt er vor dem Trumpfziehen, wenn die Tr\u00fcmpfe sonst nicht reichen.', 'farb-kurz'],
    lang: ['Schnappen in der langen Trumpfhand', 'Ein Schnapper in der langen Trumpfhand bringt meist keinen zus\u00e4tzlichen Stich. Er dient als \u00dcbergang oder um eine Nebenfarbe hochzuspielen.', 'farb-neben'],
    kreuz: ['Kreuzschnapper (Cross-Ruff)', 'Du schnappst abwechselnd in beiden H\u00e4nden und ziehst vorher die hohen Karten der Nebenfarben ab. So machen die Tr\u00fcmpfe einzeln Stiche.', 'farb-kreuz'],
    abwurf: ['Verlierer abwerfen', 'Auf eine hohe Karte, die die andere Hand nicht bedienen kann, wirfst du einen Verlierer ab. Oft muss das schnell gehen, bevor die Gegner an den Stich kommen.', 'farb-abwurf'],
    vav: ['Verlierer auf Verlierer', 'Du wirfst einen Verlierer auf einen Stich ab, den ohnehin die Gegner machen. Damit sparst du einen Trumpf, vermeidest einen \u00dcberschnapper oder bringst den richtigen Gegner ans Spiel.', 'tech-endspiel'],
    doppelchicane: ['Doppelchicane (Schnitt und Abwurf)', 'Ein Gegner spielt eine Farbe, die weder Hand noch Tisch haben. Du schnappst in der einen Hand und wirfst in der anderen einen Verlierer ab. F\u00fcr die Gegner ist das fast immer ein Geschenk.', 'tech-doppelchicane'],
    einspielung: ['Einspielung (Endspiel)', 'Du bringst einen Gegner ans Spiel, wenn er nur noch g\u00fcnstig f\u00fcr dich ausspielen kann: in eine Gabel hinein oder in die Doppelchicane.', 'tech-endspiel'],
    uebergang: ['\u00dcbergang', 'Ein Stich, der vor allem dazu dient, in die andere Hand zu kommen, damit du von dort den n\u00e4chsten Schritt spielen kannst.', 'tech-uebergang'],
    entblock: ['Entblockieren', 'Zuerst die hohen Karten der kurzen Hand spielen, damit die Farbe nicht blockiert und du die L\u00e4ngenstiche erreichst.', 'tech-uebergang'],
    gschnapper: ['Schnapper der Gegenspieler', 'Ein Gegenspieler schnappt, weil er die Farbe nicht mehr hat. Dagegen hilft fr\u00fches Trumpfziehen.', 'gf-schnapper'],
    decken: ['Figur auf Figur', 'Ein Gegenspieler deckt eine vorgelegte Figur mit einer h\u00f6heren Figur. Das lohnt, wenn dadurch beim Partner oder in der eigenen Hand eine kleinere Karte hoch wird.', 'gf-regeln'],
    gducken: ['Ducken der Gegenspieler', 'Ein Gegenspieler h\u00e4lt sein Ass zur\u00fcck, damit der Alleinspieler die lange Farbe am Tisch nicht mehr erreicht.', 'gs-ducken']
  };

  function analyse(start, contract, tricks) {
    var h = B.cloneHands(start), d = contract.declarer, dm = (d + 2) & 3, tr = contract.strain;
    var isD = function (p) { return (p & 1) === (d & 1); };
    var shortHand = tr < 4 ? (B.popcnt(start[d][tr]) < B.popcnt(start[dm][tr]) ? d : B.popcnt(start[dm][tr]) < B.popcnt(start[d][tr]) ? dm : -1) : -1;
    var out = [], ruffs = [0, 0, 0, 0], trumpNoted = false, used = {};
    var SN = B.SEAT_NAMES;
    function hn(p) { return p === dm ? 'Tisch (' + SN[p] + ')' : p === d ? 'Hand (' + SN[p] + ')' : SN[p]; }
    tricks.forEach(function (t, i) {
      var c = t.cards; if (c.length < 4) return;
      var notes = [], L = c[0].s, p0 = c[0].p, win = t.winner;
      var declM = h[d][L] | h[dm][L], defM = h[(d + 1) & 3][L] | h[(d + 3) & 3][L];
      function who(r) { for (var p = 0; p < 4; p++) if (has(h[p][L], r)) return p; return -1; }
      function add(k, txt) { notes.push({ k: k, txt: txt }); used[k] = (used[k] || 0) + 1; }
      var anyRuff = c.some(function (x) { return x.s === tr && L !== tr; });
      var c1 = c[1], c2 = c[2], c3 = c[3];
      if (isD(p0)) {
        var third = c2.p, tm = h[third][L];
        if (L === tr && defM && !trumpNoted) { trumpNoted = true; add('trumpf', 'Trumpf ziehen: die Gegner haben noch ' + B.popcnt(defM) + ' Tr\u00fcmpfe.'); }
        if (c2.s === L && !anyRuff && defM) {
          var x = c2.r, hiDef = above(defM, x);
          var beat1 = c1.s !== L || x > c1.r;
          if (hiDef && x > c0r(c) && beat1 && x >= 7) {
            var mLow = low(hiDef), y = top(tm), m = mLow, holder = who(m);
            var won = win === third, before = holder === c1.p;
            var sitz = before ? ct(L, m) + ' sitzt bei ' + SN[holder] + ' vor der Figur' : ct(L, m) + ' sitzt bei ' + SN[holder] + ' dahinter';
            if (y > mLow && has(tm, y)) {
              var nMiss = B.popcnt(between(defM, x, y));
              if (nMiss >= 2) add('doppelschnitt', 'Doppelschnitt: klein zur Gabel in ' + hn(third) + ', ' + ct(L, x) + ' eingesetzt. Es fehlen ' + listCards(L, between(defM, x, y)) + '. ' + (won ? 'Der Stich bleibt, eine fehlende Figur sitzt davor.' : 'Der Stich geht verloren, beim n\u00e4chsten Mal folgt der zweite Schnitt.'));
              else add('schnitt', 'Schnitt: klein zur Gabel ' + ct(L, y) + ' ' + B.RANK_DE[x] + ' in ' + hn(third) + ', ' + ct(L, x) + ' eingesetzt. ' + (won ? (before ? 'Der Schnitt gelingt, ' + sitz + '.' : 'Der Stich bleibt, obwohl ' + sitz + ': ' + SN[holder] + ' hat nicht genommen.') : 'Der Schnitt verliert, ' + sitz + '.'));
            } else if (x >= 9 && !(has(tm, x - 1) && has(tm, x - 2))) {
              // keine Gabel in der dritten Hand: Spiel zur Figur hin
              var over = above(h[p0][L] | (1 << c[0].r), x);
              add('expass', 'Expass: klein zur Figur ' + ct(L, x) + ' in ' + hn(third) + ' gespielt' + (over ? ' (die andere Hand h\u00e4lt ' + listCards(L, over) + ')' : '') + '. ' + (won ? (before ? 'Er gelingt, ' + sitz + '.' : 'Die Figur gewinnt, obwohl ' + sitz + ': ' + SN[holder] + ' hat nicht genommen.') : 'Er misslingt, ' + sitz + '.'));
            }
          } else if (c[0].r >= 9 && c2.r < c[0].r) {
            // Figur vorgelegt
            var up = above(tm | (1 << c2.r), c[0].r), md = between(defM, c[0].r, up ? top(up) : 0);
            if (up && md) {
              var m2 = low(md), h2 = who(m2);
              if (c1.s === L && c1.r > c[0].r) { /* gedeckt, siehe unten */ }
              else add('vorlegen', 'Schnitt durch Vorlegen: ' + ct(L, c[0].r) + ' von ' + hn(p0) + ' l\u00e4uft. ' + (win === p0 ? 'Gelingt, ' + ct(L, m2) + ' sitzt bei ' + SN[h2] + ' davor.' : 'Verliert an ' + ct(L, m2) + ' bei ' + SN[h2] + '.'));
            }
          }
        }
        if (c1.s === L && c[0].r >= 9 && c1.r > c[0].r && c1.r >= 9 && !anyRuff) add('decken', SN[c1.p] + ' deckt die Figur: ' + ct(L, c1.r) + ' auf ' + ct(L, c[0].r) + '.');
        // Stich abgeben / ducken
        if (!isD(win) && !anyRuff) {
          var couldWin = top(declM) > top(defM);
          var rest = B.popcnt(declM) - 2;
          if (couldWin) add('abgeben', 'Bewusst geduckt: der Stich geht an ' + SN[win] + ', die Verbindung in ' + B.SUIT_NAMES_DE(L) + ' bleibt erhalten.');
          else { var wr = t.cards.filter(function (q) { return q.p === win; })[0].r; var afterM = declM & ~(1 << c[0].r) & ~(1 << c2.r);
            if (wr >= 10 && B.popcnt(afterM) >= 2 && top(afterM) > top(defM & ~(1 << wr) & ~(1 << c1.r) & ~(1 << c3.r)) && !notes.some(function (n) { return /schnitt|expass|vorlegen/.test(n.k); })) add('abgeben', ct(L, wr) + ' herausgetrieben: danach sind die restlichen ' + B.SUIT_NAMES_DE(L) + '-Karten hoch.'); }
        }
        if (isD(win) && !defM && L !== tr && c.filter(function (q) { return q.p === win; })[0].r < 9 && c.filter(function (q) { return q.p === win; })[0].s === L) add('laenge', 'L\u00e4ngenstich: ' + ct(L, c.filter(function (q) { return q.p === win; })[0].r) + ' gewinnt, weil die Gegner kein ' + B.SUIT_NAMES_DE(L) + ' mehr haben.');
        // Gegner duckt
        if (isD(win) && !anyRuff && defM && top(defM) > c.filter(function (q) { return q.p === win; })[0].r && c.filter(function (q) { return q.p === win; })[0].s === L) {
          var hp = who(top(defM)); if (c.some(function (q) { return q.p === hp && q.s === L; }) && i < 9 && top(defM) === 12 && tr === 4) add('gducken', SN[hp] + ' h\u00e4lt ' + ct(L, top(defM)) + ' zur\u00fcck (duckt).');
        }
      } else {
        // Gegner spielt aus
        if (tr < 4 && L !== tr && !h[d][L] && !h[dm][L] && (h[d][tr] || h[dm][tr])) add('doppelchicane', SN[p0] + ' spielt ' + B.SUIT_NAMES_DE(L) + ' in die Doppelchicane: weder Hand noch Tisch haben die Farbe.');
        if (!isD(win) && !anyRuff) {
          var wc = c.filter(function (q) { return q.p === win; })[0];
          var canD = [d, dm].some(function (p) { return above(h[p][L], wc.r); }) && top(declM) > top(defM);
          if (canD && wc.s === L) add('ducken', 'Geduckt: ' + (has(h[d][L] | h[dm][L], 12) ? 'das Ass' : 'die h\u00f6here Karte') + ' in ' + B.SUIT_NAMES_DE(L) + ' wird zur\u00fcckgehalten' + (tr === 4 ? ', damit dem Partner des Ausspielers die Farbe ausgeht.' : '.'));
        }
      }
      // Schnapper und Abw\u00fcrfe
      c.forEach(function (q, k) {
        if (k === 0 || q.s === L) return;
        if (isD(q.p)) {
          if (q.s === tr) {
            ruffs[q.p]++;
            if (q.p === shortHand) add('kurz', 'Schnapper in der kurzen Trumpfhand (' + SN[q.p] + '): ein zus\u00e4tzlicher Stich.');
            else add('lang', 'Geschnappt in ' + hn(q.p) + '.');
          } else if (isD(win)) { if (tr < 4 && i <= 10 && h[q.p][q.s] && q.r < top(h[0][q.s] | h[1][q.s] | h[2][q.s] | h[3][q.s])) add('abwurf', 'Abwurf: ' + ct(q.s, q.r) + ' aus ' + hn(q.p) + ' verschwindet auf dem Stich von ' + SN[win] + '.'); }
          else if (tr < 4 && h[q.p][tr] && i <= 10) add('vav', 'Verlierer auf Verlierer: ' + ct(q.s, q.r) + ' wird auf den Stich der Gegner abgeworfen.');
        } else if (q.s === tr && tr < 4) add('gschnapper', SN[q.p] + ' schnappt mit ' + ct(q.s, q.r) + '.');
      });
      out.push({ i: i, notes: notes, win: win, leader: p0 });
      c.forEach(function (q) { h[q.p][q.s] &= ~(1 << q.r); });
    });
    // zweiter Durchgang: \u00dcbergang, Einspielung, Kreuzschnapper
    for (var i = 0; i + 1 < out.length; i++) {
      var a = out[i], b = out[i + 1], ta = tricks[i], tb = tricks[i + 1];
      if (isD(a.win) && isD(a.leader) && a.win !== a.leader && b.leader === a.win && b.notes.some(function (n) { return /^(schnitt|doppelschnitt|expass|vorlegen|abwurf)$/.test(n.k); }) && !a.notes.length) { a.notes.push({ k: 'uebergang', txt: '\u00dcbergang ' + (a.win === dm ? 'zum Tisch' : 'in die Hand') + ' (' + SN[a.win] + '), um von dort weiterzuspielen.' }); used.uebergang = (used.uebergang || 0) + 1; }
      if (!isD(a.win) && i >= 5) {
        var gift = b.notes.some(function (n) { return n.k === 'doppelchicane'; });
        var wcb = tb.cards.filter(function (q) { return q.p === tb.winner; })[0];
        if (!gift && isD(tb.winner) && wcb.s === tb.cards[0].s && isD(ta.leader)) {
          // gewinnt der Alleinspieler mit einer Karte, die nicht die h\u00f6chste der Farbe war?
          var hh = B.cloneHands(start); for (var k = 0; k <= i; k++) tricks[k].cards.forEach(function (q) { hh[q.p][q.s] &= ~(1 << q.r); });
          var defHold = hh[(d + 1) & 3][wcb.s] | hh[(d + 3) & 3][wcb.s];
          if (above(defHold, wcb.r)) gift = true;
        }
        if (gift && isD(ta.leader)) { a.notes.push({ k: 'einspielung', txt: 'Einspielung: ' + SN[a.win] + ' kommt ans Spiel und muss g\u00fcnstig ausspielen.' }); used.einspielung = (used.einspielung || 0) + 1; }
      }
    }
    if (tr < 4 && ruffs[d] >= 2 && ruffs[dm] >= 2) used.kreuz = 1;
    var summary = Object.keys(used).filter(function (k) { return INFO[k]; }).map(function (k) { return { k: k, n: used[k], name: INFO[k][0], text: INFO[k][1], lesson: INFO[k][2] }; });
    var order = ['trumpf', 'kurz', 'kreuz', 'schnitt', 'vorlegen', 'doppelschnitt', 'expass', 'ducken', 'abgeben', 'laenge', 'abwurf', 'vav', 'uebergang', 'einspielung', 'doppelchicane', 'lang', 'decken', 'gducken', 'gschnapper'];
    summary.sort(function (x, y) { return order.indexOf(x.k) - order.indexOf(y.k); });
    return { tricks: out, summary: summary };
  }
  function c0r(c) { return c[0].r; }
  function listCards(s, m) { return B.ranksOf(m).map(function (r) { return ct(s, r); }).join(' und '); }
  if (!B.SUIT_NAMES_DE) B.SUIT_NAMES_DE = function (s) { return ['Pik', 'Herz', 'Karo', 'Treff', 'SA'][s]; };

  function noteHTML(x) {
    var name = INFO[x.k] ? INFO[x.k][0] : '', txt = x.txt, w = name.split(/[ (]/)[0];
    if (w && txt.indexOf(w) === 0) txt = txt.replace(/^[^:.]{0,40}:\s*/, function (m0) { return ''; });
    txt = txt.charAt(0).toUpperCase() + txt.slice(1);
    return '<div class="tnote"><span class="tk">' + B.esc(name) + '</span> ' + G.App.txt(txt) + '</div>';
  }
  // HTML: Stich f\u00fcr Stich mit Anmerkungen
  function reportHTML(start, contract, tricks, opts) {
    opts = opts || {};
    var A = analyse(start, contract, tricks), App = G.App;
    var rows = tricks.map(function (t, i) {
      var n = A.tricks[i] ? A.tricks[i].notes : [];
      return '<div class="item"><b>Stich ' + (i + 1) + ':</b> ' + t.cards.map(function (c) { return B.SEAT_PBN[c.p] + ' ' + B.cardHTML(c.s, c.r); }).join(' \u00b7 ') + ' \u2192 ' + B.SEAT_NAMES[t.winner] +
        n.map(noteHTML).join('') + '</div>';
    }).join('');
    var sum = A.summary.length ? A.summary.map(function (s) { return '<details class="fold techcard"><summary><span class="ft">' + B.esc(s.name) + (s.n > 1 ? ' <span class="badge">' + s.n + '\u00d7</span>' : '') + '</span></summary><div class="foldb"><p style="margin:0 0 .6em">' + App.txt(s.text) + '</p><a class="btn sm" href="#lernen/' + s.lesson + '">Das \u00fcben</a></div></details>'; }).join('') : '<p class="small muted">Keine besondere Technik: die Stiche wurden von oben abgezogen.</p>';
    return { summaryHTML: sum, tricksHTML: rows, data: A };
  }
  G.Tech = { analyse: analyse, reportHTML: reportHTML, noteHTML: noteHTML, INFO: INFO };
})(typeof window !== 'undefined' ? window : globalThis);
