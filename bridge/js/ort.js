/* Wo steckt der Fehler? Der Bridge-Mate erkennt, was gerade offen ist (Film mit Stelle, Wissenseintrag, Lektion, \u00dcbung),
   und bekommt dazu die passenden Daten. Die Person kann den Ort auch selbst w\u00e4hlen.
   Au\u00dferdem hier: Berichtigungen, die sofort in einem Film erscheinen (Korrekturen der Art "film" und "untertitel"). */
(function (G) {
  'use strict';
  var App = G.App, K = G.Korrektur, $ = App.$, esc = App.esc;
  var SEITEN = { start: 'Startseite', analyse: 'Analyse', lernen: 'Lernen, \u00dcbersicht', ueben: '\u00dcben, \u00dcbersicht', spiel: 'Spieltisch', videos: 'Lernvideos, \u00dcbersicht', wissen: 'Wissen, \u00dcbersicht', kids: 'Bridge for Kids', optionen: 'Einstellungen', admin: 'Admin' };
  function zeit(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function glatt(t) { return String(t).replace(/\s+/g, ' ').trim(); }
  function norm(t) { return glatt(t).toLowerCase(); }
  function film(id) { return (App.filme || []).filter(function (f) { return f.id === id; })[0]; }
  function kapitel(f, s) { var n = ''; f.k.forEach(function (k) { if (s >= k[0] - 0.3) n = k[1]; }); return n; }
  function kinderfilm() { var w = $('#view'), v = null; Array.prototype.forEach.call(w ? w.children : [], function (x) { if (x.shadowRoot) v = x.shadowRoot.querySelector('video'); }); return v && v.getClientRects().length ? v : null; }
  function offenerFilm() { return App.route === 'videos' ? $('#vF') : App.route === 'kids' ? kinderfilm() : null; }

  // ---------- Untertitel als Text zum Suchen ----------
  var texte = {};
  function sek(t) { return t.split(':').reduce(function (a, x) { return a * 60 + parseFloat(x); }, 0); }
  function filmText(id) {
    if (texte[id]) return Promise.resolve(texte[id]);
    return fetch('film/' + id + '.vtt').then(function (r) { if (!r.ok) throw new Error('vtt'); return r.text(); }).then(function (t) {
      return texte[id] = t.replace(/\r/g, '').split(/\n\n+/).map(function (b) { var z = b.split('\n'), i = z.findIndex(function (x) { return x.indexOf('-->') > 0; }); return i < 0 ? null : { von: sek(z[i].split('-->')[0].trim()), t: glatt(z.slice(i + 1).join(' ')) }; }).filter(Boolean);
    }).catch(function () { return []; });
  }

  // ---------- Was ist gerade offen? ----------
  function hier() {
    var p = (location.hash || '').slice(1).split('/'), id = decodeURIComponent(p[1] || ''), v = offenerFilm(), h1 = $('#view h1'), o = { art: App.route, id: '', name: SEITEN[App.route] || 'Startseite', link: location.hash || '#start' };
    if (App.route === 'videos' && film(id)) { o = { art: 'film', id: id, stelle: v ? Math.floor(v.currentTime) : 0 }; benenne(o); }
    else if (App.route === 'wissen' && App.kbMap && App.kbMap[id]) { o.id = id; o.name = 'Wissen \u201e' + App.kbMap[id].t + '\u201c'; }
    else if (App.route === 'wissen' && App.wissenSeiten[id] && h1) o.name = 'Wissen \u201e' + glatt(h1.textContent) + '\u201c';
    else if (App.route === 'lernen' && G.Learn.map[id]) { o.id = id; o.name = 'Lektion \u201e' + G.Learn.map[id].t + '\u201c'; }
    else if (App.route === 'ueben' && id && h1) o.name = '\u00dcbung \u201e' + glatt(h1.textContent) + '\u201c';
    else if (App.route === 'kids') { var n = /^lektion-(\d+)$/.exec(id); if (n) o.name += ', Lektion ' + n[1]; if (v && v.currentTime > 0) { o.stelle = Math.floor(v.currentTime); o.name += ', Video bei ' + zeit(o.stelle); } }
    return o;
  }
  function benenne(o) { var f = film(o.id); o.name = 'Film \u201e' + f.t + '\u201c' + (o.stelle != null ? ', ' + zeit(o.stelle) : ''); o.link = '#videos/' + o.id + (o.stelle ? '/' + o.stelle : ''); return o; }
  // Genannte Stelle: \u201ebei 4:31\u201c, \u201eMinute 4\u201c
  function genannt(t, f) { var m = /(\d{1,2}):([0-5]\d)(?!\d)/.exec(t), s = m ? +m[1] * 60 + +m[2] : (m = /minute\s+(\d{1,2})\b|(\d{1,2})\.\s*minute/i.exec(t)) ? +(m[1] || m[2]) * 60 : null; return s != null && s <= f.s ? s : null; }
  function ausWahl(wahl, text) {
    var m = /^film:(.+)$/.exec(wahl), o = hier(), f, s;
    if (m && film(m[1])) { o = { art: 'film', id: m[1], stelle: genannt(text, film(m[1])) }; return benenne(o); }
    if (wahl && wahl !== 'hier') return { art: wahl, id: '', gewaehlt: true, name: { wissen: 'Wissen', lernen: 'Lernen', ueben: '\u00dcben', kids: 'Bridge for Kids', suche: 'Ort unbekannt' }[wahl], link: wahl === 'suche' ? '' : '#' + wahl };
    if (o.art === 'film') { s = genannt(text, film(o.id)); if (s != null) { o.stelle = s; benenne(o); } return o; }
    // Von einer anderen Seite aus \u00fcber einen Film gesprochen
    if (/\b(lern|lehr)?(film|video)s?\b/i.test(text) && o.art !== 'kids') {
      f = (App.filme || []).filter(function (x) { return norm(text).indexOf(norm(x.t)) >= 0; })[0];
      return f ? benenne({ art: 'film', id: f.id, stelle: genannt(text, f) }) : { art: 'suche', id: '', name: 'Ein Lernvideo', link: '#videos' };
    }
    return o;
  }

  // ---------- Daten zum Ort f\u00fcr den Bridge-Mate ----------
  function worte(t) { return norm(t).split(/[^a-z\u00e4\u00f6\u00fc\u00df0-9\u2660\u2665\u2666\u2663]+/).filter(function (w) { return w.length > 3 && !/^(film|video|lernvideo|lehrfilm|falsch|fehler|richtig|stimmt|nicht|wird|wurde|erkl\u00e4rt|gesagt|steht|minute|eine[rmns]?|dass|aber|auch|sind|hier|dort|beim)s?$/.test(w); }); }
  function punkte(t, ws) { t = norm(t); return ws.reduce(function (n, w) { return n + (t.indexOf(w) >= 0 ? (w.length > 6 ? 2 : 1) : 0); }, 0); }
  function lektionen(text, max) {
    var ws = worte(text), m = G.Learn.map;
    return Object.keys(m).map(function (id) { return { id: id, s: punkte(m[id].t, ws) * 4 + punkte(m[id].th || '', ws) }; }).filter(function (x) { return x.s > 1; }).sort(function (a, b) { return b.s - a.s; }).slice(0, max)
      .map(function (x) { return '[lektion:' + x.id + '] ' + m[x.id].t + '\n' + String(m[x.id].th || '').slice(0, 3000); }).join('\n\n');
  }
  function filmDaten(o) {
    var f = film(o.id);
    return filmText(f.id).then(function (l) {
      var gesagt = false, h = K.filme.filter(function (d) { return d.film === f.id && d.art === 'film'; });
      return 'Film-Kennung: ' + f.id + ', Titel: ' + f.t + ', L\u00e4nge ' + f.s + ' Sekunden\nKapitel: ' + f.k.map(function (k) { return zeit(k[0]) + ' ' + k[1]; }).join(', ') + '\n' +
        (o.stelle != null ? 'Angehalten bei ' + zeit(o.stelle) + ' (Sekunde ' + o.stelle + '), Kapitel ' + kapitel(f, o.stelle) : 'Eine Stelle im Film ist nicht genannt.') +
        (h.length ? '\nSchon eingeblendete Berichtigungen: ' + h.map(function (d) { return zeit(d.von) + ' ' + d.hinweis; }).join(' | ') : '') +
        '\nGesprochener Text (Sekunde: Text):\n' + l.map(function (c, i) { var da = !gesagt && o.stelle != null && (i + 1 === l.length || l[i + 1].von > o.stelle); if (da) gesagt = true; return (da ? '>>> hier angehalten >>> ' : '') + Math.floor(c.von) + ': ' + c.t; }).join('\n');
    });
  }
  function filmSuche(text) {
    var ws = worte(text); if (!G.NETZ || !ws.length) return Promise.resolve('');
    return Promise.all((App.filme || []).map(function (f) { return filmText(f.id).then(function (l) { return l.map(function (c, i) { var t = l.slice(i, i + 3).map(function (x) { return x.t; }).join(' '); return { f: f, von: c.von, t: t, s: punkte(t, ws) + punkte(f.t, ws) }; }); }); })).then(function (l) {
      var alle = [].concat.apply([], l).filter(function (x) { return x.s > 1; }).sort(function (a, b) { return b.s - a.s; }), aus = [];
      alle.forEach(function (x) { if (aus.length < 12 && !aus.some(function (y) { return y.f === x.f && Math.abs(y.von - x.von) < 15; })) aus.push(x); });
      return 'Alle Filme (Kennung: Titel): ' + App.filme.map(function (f) { return f.id + ': ' + f.t; }).join(', ') + '\nStellen in Filmen, die passen k\u00f6nnten:\n' + aus.map(function (x) { return x.f.id + ', Sekunde ' + Math.floor(x.von) + ': ' + x.t; }).join('\n');
    });
  }
  function daten(o, text) {
    if (o.art === 'film') return filmDaten(o);
    if (o.art === 'suche') return filmSuche(text).then(function (t) { return [t, lektionen(text, 3)].filter(Boolean).join('\n\n'); });
    if (o.art === 'lernen' && !o.id) return Promise.resolve(lektionen(text, 4));
    return Promise.resolve('');
  }
  // Das angehaltene Bild, damit der Bridge-Mate sieht, was im Film gerade steht
  function standbild(o) {
    var v = offenerFilm(); if (!G.NETZ || o.stelle == null || !v || v.readyState < 2 || Math.abs(v.currentTime - o.stelle) > 2) return Promise.resolve([]);
    if (o.art === 'film' && (location.hash || '').split('/')[1] !== o.id) return Promise.resolve([]);
    return new Promise(function (res) {
      try { var c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * v.videoHeight / v.videoWidth); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); c.toBlob(function (b) { res(b ? [b] : []); }, 'image/jpeg', 0.85); } catch (e) { res([]); }
    });
  }
  function auswahl() {
    return '<option value="hier"></option><optgroup label="Woanders"><option value="wissen">im Wissen</option><option value="lernen">in einer Lektion</option><option value="ueben">in einer \u00dcbung</option><option value="kids">in Bridge for Kids</option><option value="suche">wei\u00df ich nicht genau</option></optgroup><optgroup label="In einem Lernvideo">' +
      (App.filme || []).map(function (f) { return '<option value="film:' + esc(f.id) + '">' + esc(f.t) + '</option>'; }).join('') + '</optgroup>';
  }
  App.ort = { hier: hier, wahl: ausWahl, daten: daten, bild: standbild, auswahl: auswahl, zeit: zeit, film: film, halt: function () { var v = offenerFilm(); if (v && !v.paused) v.pause(); } };

  // ---------- Berichtigungen ----------
  K.pruefeFilm = function (d) {
    var f = film(d.film); if (!f) return 'Den Film gibt es nicht';
    if (d.art === 'film') return typeof d.hinweis === 'string' && d.hinweis.trim() && d.hinweis.length <= 220 && d.von >= 0 && d.bis >= d.von + 3 && d.bis <= f.s + 1 && d.bis - d.von <= 90 ? '' : 'Stelle oder Hinweis unklar';
    if (typeof d.suche !== 'string' || !d.suche.trim() || typeof d.ersetze !== 'string' || !d.ersetze.trim() || d.ersetze.length > 300) return 'Text fehlt';
    return (texte[f.id] || []).filter(function (c) { return c.t.indexOf(glatt(d.suche)) >= 0; }).length === 1 ? '' : 'Diese Stelle steht nicht eindeutig in den Untertiteln';
  };
  // Berichtigungen laufen als eigene Untertitelspur, so sind sie auch im Vollbild zu sehen
  App.filmKorrektur = function (v, f, box) {
    var spur = null, tr = $('track', v);
    function untertitel() {
      var l = K.filme.filter(function (d) { return d.film === f.id && d.art === 'untertitel'; });
      Array.prototype.forEach.call((tr.track && tr.track.cues) || [], function (c) { if (c._alt == null) c._alt = c.text; var t = c._alt; l.forEach(function (d) { var g = glatt(t); if (g.indexOf(glatt(d.suche)) >= 0) t = g.split(glatt(d.suche)).join(glatt(d.ersetze)); }); if (c.text !== t) c.text = t; });
    }
    function neu() {
      if (!v.isConnected) return;
      var l = K.filme.filter(function (d) { return d.film === f.id && d.art === 'film'; }).sort(function (a, b) { return a.von - b.von; });
      if (l.length && !spur) spur = v.addTextTrack('captions', 'Berichtigungen', 'de');
      if (spur) {
        spur.mode = 'showing'; while (spur.cues && spur.cues.length) spur.removeCue(spur.cues[0]);
        l.forEach(function (d) { var c = new G.VTTCue(d.von, d.bis, 'Berichtigung: ' + d.hinweis.replace(/&/g, '&amp;').replace(/</g, '&lt;')); c.line = 0; spur.addCue(c); });
      }
      box.innerHTML = l.length ? '<h2>Berichtigt</h2><ul>' + l.map(function (d) { return '<li><button type="button" class="linkbtn" data-s="' + (+d.von) + '">' + zeit(d.von) + '</button><span>' + App.txt(d.hinweis) + '</span></li>'; }).join('') + '</ul>' : '';
      App.$$('[data-s]', box).forEach(function (b) { b.onclick = function () { v.currentTime = +b.getAttribute('data-s'); }; });
      untertitel();
    }
    tr.addEventListener('load', untertitel); App.filmNeu = neu; neu();
  };
})(window);
