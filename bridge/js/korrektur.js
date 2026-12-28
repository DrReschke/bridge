/* Korrekturen am Programm, die im Bridge-Mate mit dem Meister-Passwort freigegeben wurden.
   Speicher: db "korrekturen" (f\u00fcr alle lesbar). Jede Korrektur ist mit einem Schl\u00fcssel unterschrieben,
   den nur das Meister-Passwort \u00f6ffnet; nicht unterschriebene Eintr\u00e4ge ignoriert die Seite.
   Arten:
   text        {ziel:'lektion:<id>'|'wissen:<id>', suche, ersetze}
   wissen      {titel, bereich, text}                       neuer Wissenseintrag
   einstellung {gruppe:'bid'|'sig', schluessel, wert}       Voreinstellung f\u00fcr alle
   reizregel   {reizung:[...], bedingung:{fMin,fMax,laenge:{S:[min,max]},ausgeglichen}, gebot, erklaerung}
   seitentext  {suche, ersetze}                              Beschriftung irgendwo auf der Seite
   stil        {css, was}                                    Gestaltung (abgesichert, gilt nie im Admin-Bereich)
   film        {film, von, bis, hinweis}                     Berichtigung, die im Film eingeblendet wird (ort.js)
   untertitel  {film, suche, ersetze}                        Untertitel eines Films
   zurueck     {id}                                         nimmt eine Korrektur zur\u00fcck */
(function (G) {
  'use strict';
  var App = G.App, B = G.B, C = G.crypto && G.crypto.subtle;
  var K = G.Korrektur = { liste: [], regeln: [], filme: [], geladen: false, meister: null, name: '', stand: 'l\u00e4dt', hoerer: [] };
  var orig = { lektion: {}, wissen: {} }, pub = null;
  var ERLAUBT = {
    bid: { rkcb: ['0314', '1430'], weak2: ['feature', 'ogust'], vs1NT: ['natural', 'multilandy'], michaels: [true, false], unusual: [true, false], weakJumpOvercall: [true, false], nt2Invite: ['8-9', '9'] },
    sig: { akLead: ['A', 'K'], leadSmall: ['35', 'figur'], att: ['hoch', 'tief'], count: ['hochtief', 'tiefhoch'], discard: ['lavinthal', 'oddeven', 'revolving', 'direkt'] }
  };
  K.ERLAUBT = ERLAUBT;
  var BEREICHE = ['01-grundlagen', '02-reizung', '03-konventionen', '04-alleinspiel', '05-gegenspiel', '06-ausspiel-markierung', '07-turnierregeln', '08-glossar'];
  function istText(x, max) { return typeof x === 'string' && x.trim().length > 0 && x.length <= max; }
  function istGebot(b) { return b === 'P' || b === 'X' || b === 'XX' || /^[1-7][SHDCN]$/.test(b); }

  // Pr\u00fcft eine Korrektur; liefert '' oder den Grund, warum sie nicht geht
  K.pruefe = function (d) {
    if (!d || typeof d !== 'object') return 'leer';
    if (d.art === 'text') {
      var m = /^(lektion|wissen):(.+)$/.exec(d.ziel || ''); if (!m) return 'Ziel unbekannt';
      if (!istText(d.suche, 3000) || typeof d.ersetze !== 'string' || d.ersetze.length > 4000) return 'Text fehlt';
      var t = K.text(d.ziel); if (t == null) return 'Eintrag ' + m[2] + ' gibt es nicht';
      if (t.split(d.suche).length !== 2) return 'Die Stelle wurde im Text nicht eindeutig gefunden';
      return '';
    }
    if (d.art === 'wissen') return istText(d.titel, 120) && istText(d.text, 6000) && BEREICHE.indexOf(d.bereich) >= 0 ? '' : 'Titel, Bereich oder Text fehlt';
    if (d.art === 'einstellung') { var e = ERLAUBT[d.gruppe] && ERLAUBT[d.gruppe][d.schluessel]; return e && e.indexOf(d.wert) >= 0 ? '' : 'Einstellung unbekannt'; }
    if (d.art === 'reizregel') {
      if (!Array.isArray(d.reizung) || d.reizung.length > 24 || !d.reizung.every(istGebot) || !istGebot(d.gebot) || !istText(d.erklaerung, 500)) return 'Reizung oder Gebot unklar';
      var b = d.bedingung || {}, l = b.laenge || {};
      if (['fMin', 'fMax'].some(function (k) { return b[k] != null && !(b[k] >= 0 && b[k] <= 37); })) return 'Punkte unklar';
      if (Object.keys(l).some(function (s) { return 'SHDC'.indexOf(s) < 0 || !Array.isArray(l[s]) || l[s].length !== 2 || !l[s].every(function (x) { return x >= 0 && x <= 13; }); })) return 'L\u00e4ngen unklar';
      if (b.fMin == null && b.fMax == null && !Object.keys(l).length && b.ausgeglichen == null) return 'Es fehlt, f\u00fcr welches Blatt die Regel gilt';
      var legal = B.legalBids(d.reizung, 0); if (legal.indexOf(d.gebot) < 0) return 'Das Gebot ist an dieser Stelle nicht erlaubt';
      return '';
    }
    if (d.art === 'seitentext') {
      if (!istText(d.suche, 300) || d.suche.trim().length < 3 || typeof d.ersetze !== 'string' || d.ersetze.length > 600) return 'Text fehlt';
      var da = false; textKnoten(document.body, function (n) { if (trifft(n.nodeValue, d.suche)) da = true; }); return da ? '' : 'Diese Beschriftung steht gerade nicht auf der Seite';
    }
    if (d.art === 'film' || d.art === 'untertitel') return K.pruefeFilm(d);
    if (d.art === 'stil') return pruefStil(d);
    if (d.art === 'zurueck') return istText(d.id, 80) ? '' : 'Eintrag fehlt';
    return 'Art unbekannt';
  };
  K.text = function (ziel) {
    var m = /^(lektion|wissen):(.+)$/.exec(ziel || ''); if (!m) return null;
    if (m[1] === 'lektion') { var l = G.Learn && G.Learn.map[m[2]]; return l ? l.th : null; }
    var e = App.kbMap[m[2]]; return e ? e.b : null;
  };
  K.gebot = function (auction, hand) { return G.Bidder.ausRegeln(K.regeln, auction, hand); };

  // ---------- Gestaltung und Beschriftungen ----------
  function pruefStil(d) {
    if (!istText(d.css, 2500) || !istText(d.was, 200)) return 'Gestaltung unklar';
    if (/[<\\]|@import|@font-face|@charset|url\s*\(|image-set|expression|javascript:/i.test(d.css)) return 'Diese Gestaltung ist nicht erlaubt';
    if (/mate|admin/i.test(d.css)) return 'Bridge-Mate und Admin-Bereich bleiben, wie sie sind';
    if (/(^|[},])\s*(html|body|:root|main|#view|header[^{,]*|\*)\s*(,[^{]*)?\{[^}]*(display\s*:\s*none|visibility|opacity|pointer-events)/i.test(d.css)) return 'Das w\u00fcrde die Seite unbenutzbar machen';
    var blatt = document.createElement('style'), n = 0; blatt.media = 'not all'; blatt.textContent = d.css; document.head.appendChild(blatt); try { n = blatt.sheet.cssRules.length; } catch (e) { } blatt.remove();
    return n && d.css.split('{').length === d.css.split('}').length ? '' : 'Gestaltung unklar';
  }
  // Kurze Beschriftungen m\u00fcssen ganz \u00fcbereinstimmen, damit \u201eStart\u201c nicht auch \u201eStartseite\u201c trifft
  function trifft(t, suche) { suche = suche.trim(); return t.trim() === suche || (suche.length >= 12 && t.indexOf(suche) >= 0); }
  function textKnoten(wurzel, fn) {
    if (wurzel.nodeType === 3) { if (wurzel.parentNode && !wurzel.parentNode.closest('#mate,.adminseite,script,style,textarea,option')) fn(wurzel); return; }
    if (wurzel.nodeType !== 1) return;
    var w = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT), n, l = []; while ((n = w.nextNode())) l.push(n);
    l.forEach(function (x) { if (x.nodeValue.trim()) textKnoten(x, fn); });
  }
  var texte = [], stilEl = null, waechter = null, vorher = new Map();
  function beschriften(wurzel) {
    textKnoten(wurzel, function (n) {
      var v = vorher.get(n); if (v && v.neu === n.nodeValue) return;
      var t = n.nodeValue; texte.forEach(function (d) { if (trifft(t, d.suche)) t = t.split(d.suche.trim()).join(d.ersetze); });
      if (t !== n.nodeValue) { vorher.set(n, { alt: n.nodeValue, neu: t }); n.nodeValue = t; }
    });
  }
  function oberflaeche(css, neu) {
    vorher.forEach(function (v, n) { if (n.nodeValue === v.neu) n.nodeValue = v.alt; }); vorher.clear(); texte = neu;
    if (css || stilEl) { if (!stilEl) { stilEl = document.createElement('style'); stilEl.id = 'korrStil'; document.head.appendChild(stilEl); } stilEl.textContent = css; K.bereich(App.route); }
    if (waechter) { waechter.disconnect(); waechter = null; }
    if (!texte.length) return;
    beschriften(document.body);
    waechter = new MutationObserver(function (l) {
      l.forEach(function (m) { if (m.type === 'characterData') beschriften(m.target); else m.addedNodes.forEach(beschriften); });
      if (vorher.size > 400) vorher.forEach(function (v, n) { if (!n.isConnected) vorher.delete(n); });
    });
    waechter.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  // Der Admin-Bereich bleibt ohne ge\u00e4nderte Gestaltung, damit sich dort immer alles zur\u00fccknehmen l\u00e4sst
  K.bereich = function (name) { if (stilEl) stilEl.disabled = name === 'admin'; };
  // Was gerade zu sehen ist, f\u00fcr den Bridge-Mate: Bauteil und Beschriftung
  K.umriss = function () {
    var l = [], da = {}, laenge = 0;
    ['header.top', '#view', 'footer.site'].forEach(function (s) {
      var w = document.querySelector(s); if (!w) return;
      textKnoten(w, function (n) {
        var p = n.parentNode; if (!p.getClientRects().length || laenge > 5000) return;
        var name = function (e) { return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : ''); };
        var z = (p === w ? s : s + ' ' + (p.parentNode !== w ? name(p.parentNode) + ' > ' : '') + name(p)) + ': ' + n.nodeValue.trim().slice(0, 90);
        if (!da[z]) { da[z] = 1; l.push(z); laenge += z.length; }
      });
    });
    return l.join('\n');
  };

  // ---------- anwenden ----------
  function anwenden() {
    var Lm = (G.Learn && G.Learn.map) || {};
    Object.keys(orig.lektion).forEach(function (id) { Lm[id].th = orig.lektion[id]; });
    Object.keys(orig.wissen).forEach(function (id) { if (App.kbMap[id]) App.kbMap[id].b = orig.wissen[id]; });
    if (App.kb) App.kb.entries = App.kb.entries.filter(function (e) { if (e.neu) delete App.kbMap[e.id]; return !e.neu; });
    K.regeln = []; K.filme = [];
    var css = '', neueTexte = [], weg = {}, std = { bid: {}, sig: {} };
    K.liste.forEach(function (x) { if (x.d.art === 'zurueck') weg[x.d.id] = 1; });
    (G.Eingebaut || []).forEach(function (id) { weg[id] = 1; }); // steht inzwischen fest im Programm (logbuch.js)
    K.liste.forEach(function (x) {
      x.zurueck = !!weg[x.id]; var d = x.d; if (x.zurueck || d.art === 'zurueck') return;
      if (d.art === 'reizregel') K.regeln.push(d);
      else if (d.art === 'film' || d.art === 'untertitel') K.filme.push(d);
      else if (d.art === 'stil') css += d.css + '\n';
      else if (d.art === 'seitentext') neueTexte.push(d);
      else if (d.art === 'einstellung') std[d.gruppe][d.schluessel] = d.wert;
      else if (d.art === 'text') {
        var id = d.ziel.split(':')[1], w = d.ziel.indexOf('wissen') === 0, o = w ? App.kbMap[id] : Lm[id]; if (!o) return;
        var store = w ? orig.wissen : orig.lektion, f = w ? 'b' : 'th';
        if (!(id in store)) store[id] = o[f];
        if (o[f].split(d.suche).length === 2) o[f] = o[f].split(d.suche).join(d.ersetze);
      } else if (d.art === 'wissen' && App.kb) { var e = { id: 'NEU-' + x.id, t: d.titel, b: d.text, bereich: d.bereich, ft: 'Vom Club erg\u00e4nzt', status: 'Club', neu: true }; App.kb.entries.push(e); App.kbMap[e.id] = e; }
    });
    // Club-Vorgaben gelten, solange die Person selbst nichts anderes eingestellt hat
    ['bid', 'sig'].forEach(function (g) { var own = App.store.get(g, {}); var base = g === 'bid' ? G.Bidder.DEFAULTS : G.Play.SIG_DEFAULTS; Object.assign(App.settings[g], base, std[g], App.eigene(g, own)); });
    K.std = std;
    oberflaeche(css, neueTexte);
    if (App.filmNeu) App.filmNeu();
  }
  K.anwenden = anwenden;

  // ---------- Schl\u00fcssel ----------
  var enc = new TextEncoder(), dec = new TextDecoder();
  function b64(buf) { var s = ''; new Uint8Array(buf).forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s); }
  function un64(t) { return Uint8Array.from(atob(t), function (c) { return c.charCodeAt(0); }); }
  function ausPasswort(pw, salt) {
    return C.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (k) { return C.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 310000, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); });
  }
  // Nachweis f\u00fcr den Netlify-Server: aus demselben Passwort, aber getrennt vom Schl\u00fcssel abgeleitet
  function nachweis(pw, salt) {
    var s = new Uint8Array(salt.length + 1); s.set(salt); s[salt.length] = 1;
    return C.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']).then(function (k) { return C.deriveBits({ name: 'PBKDF2', salt: s, iterations: 310000, hash: 'SHA-256' }, k, 256); }).then(b64);
  }
  var ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SIG = { name: 'ECDSA', hash: 'SHA-256' };
  function zuSchreiben(id, daten) { return enc.encode(id + '\n' + daten); }
  function pruefSig(doc, id) { return C.verify(SIG, pub, un64(doc.sig), zuSchreiben(id, doc.daten)).catch(function () { return false; }); }

  // Erstes Einrichten (nur die Person, der die Seite geh\u00f6rt; das sichert auch die Datenbankregel)
  K.einrichten = function (pw, code, name) {
    K.name = name;
    var salt = G.crypto.getRandomValues(new Uint8Array(16)), iv = G.crypto.getRandomValues(new Uint8Array(12)), paar;
    return C.generateKey(ALG, true, ['sign', 'verify']).then(function (p) { paar = p; return Promise.all([C.exportKey('jwk', p.publicKey), C.exportKey('pkcs8', p.privateKey), ausPasswort(pw, salt)]); })
      .then(function (x) { return C.encrypt({ name: 'AES-GCM', iv: iv }, x[2], x[1]).then(function (c) { return { pub: JSON.stringify(x[0]), geheim: b64(c), salt: b64(salt), iv: b64(iv), created: new Date().toISOString() }; }); })
      .then(function (doc) { return App.getDB().then(function (db) {
        if (!db) throw new Error('db');
        return db.einrichten ? nachweis(pw, salt).then(function (n) { return db.einrichten(doc, n, code); }) : db.doc('meister/schluessel').set(doc);
      }); })
      .then(function () { K.meister = paar.privateKey; pub = paar.publicKey; K.stand = 'bereit'; return App.getDB(); })
      .then(function (db) { // vorhandene, gepr\u00fcfte Korrekturen mit dem neuen Schl\u00fcssel unterschreiben
        return K.liste.reduce(function (p, x) {
          return p.then(function () { var daten = JSON.stringify(x.d); return C.sign(SIG, K.meister, zuSchreiben(x.id, daten)).then(function (s) { return db.collection('korrekturen').doc(x.id).set({ daten: daten, sig: b64(s), created: x.created, name: x.name || '', auftrag: x.auftrag || '' }); }); });
        }, Promise.resolve());
      }).then(merken).then(function () { K.melde(); });
  };
  K.melde = function () { K.rolle(); K.hoerer.forEach(function (f) { f(); }); };
  // Im Netz gibt es zwei Rollen: Sch\u00fcler, und Admin mit Bridge-Mate und Logbuch
  K.rolle = function () { if (G.NETZ) document.documentElement.setAttribute('data-rolle', K.meister ? 'admin' : 'schueler'); };
  function merken() { return App.getDB().then(function (db) { if (db && db.merken) return db.merken(K.meister, K.name); }); }
  // Der Name geh\u00f6rt zur Anmeldung und steht danach bei jeder \u00c4nderung im Logbuch
  K.anmelden = function (pw, name) {
    name = String(name || '').trim(); if (name.length < 2) return Promise.reject(new Error('name'));
    var db;
    return App.getDB().then(function (x) { if (!x) throw new Error('db'); db = x; return db.doc('meister/schluessel').get(); }).then(function (s) {
      if (!s.exists) throw new Error('fehlt'); var d = s.data();
      return db.anmelden ? nachweis(pw, un64(d.salt)).then(function (n) { return db.anmelden(n); }).then(function (g) { return Object.assign({}, d, g); }) : d;
    }).then(function (d) {
      return ausPasswort(pw, un64(d.salt)).then(function (k) { return C.decrypt({ name: 'AES-GCM', iv: un64(d.iv) }, k, un64(d.geheim)); }).then(function (raw) { return C.importKey('pkcs8', raw, ALG, false, ['sign']); }, function () { throw new Error('falsch'); });
    }).then(function (k) { K.meister = k; K.name = name.slice(0, 60); return merken(); }).then(function () { return K.lade(); }).then(function () { K.melde(); });
  };
  K.abmelden = function () { K.meister = null; K.name = ''; if (!G.NETZ) K.melde(); App.getDB().then(function (db) { if (db && db.abmelden) db.abmelden(); }); };
  // auftrag: was die Person dazu geschrieben hat
  K.speichere = function (d, auftrag) {
    var grund = K.pruefe(d); if (grund) return Promise.reject(new Error(grund));
    if (!K.meister || !K.name) return Promise.reject(new Error('Nicht angemeldet'));
    var id = 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), daten = JSON.stringify(d);
    return C.sign(SIG, K.meister, zuSchreiben(id, daten)).then(function (s) {
      var doc = { daten: daten, sig: b64(s), created: new Date().toISOString(), name: K.name, auftrag: String(auftrag || '').slice(0, 2000) };
      return App.getDB().then(function (db) { return db.collection('korrekturen').doc(id).set(doc); }).then(function () { K.liste.push({ id: id, d: d, created: doc.created, name: doc.name, auftrag: doc.auftrag }); anwenden(); return id; });
    });
  };
  K.lade = function () {
    var wieder = false;
    return App.getDB().then(function (db) {
      if (!db || !C) { K.stand = 'kein'; return; }
      return db.doc('meister/schluessel').get().then(function (s) {
        if (!s.exists) { K.stand = 'offen'; return; }
        return C.importKey('jwk', JSON.parse(s.data().pub), ALG, true, ['verify']).then(function (k) { pub = k; K.stand = 'bereit'; return !K.meister && db.gemerkt ? db.gemerkt() : null; }).then(function (x) {
          if (!x) return; var probe = enc.encode('probe'); // passt der gemerkte Schl\u00fcssel noch zum aktuellen Passwort?
          return C.sign(SIG, x.schluessel, probe).then(function (s) { return C.verify(SIG, pub, s, probe); }).catch(function () { return false; }).then(function (ok) { if (ok) { K.meister = x.schluessel; K.name = x.name; wieder = true; } else return db.vergessen(); });
        }).then(function () { return db.collection('korrekturen').get(); }).then(function (q) {
          return Promise.all(q.docs.map(function (x) { var d = x.data(); return pruefSig(d, x.id).then(function (ok) { if (!ok) return null; try { return { id: x.id, d: JSON.parse(d.daten), created: d.created, name: d.name, auftrag: d.auftrag }; } catch (e) { return null; } }); }));
        }).then(function (l) { return App.loadKB().catch(function () { }).then(function () { K.liste = l.filter(Boolean).sort(function (a, b) { return String(a.created) < String(b.created) ? -1 : 1; }); if (K.liste.length) { anwenden(); return true; } }); });
      });
    }).catch(function (e) { K.stand = 'kein'; if (G.console) console.warn(e); }).then(function (neu) { K.geladen = true; if (wieder) K.melde(); return neu; });
  };
  // Beschreibung f\u00fcr Menschen (nur Text; wird beim Anzeigen escaped)
  K.titel = function (d) {
    if (d.art === 'text') { var id = d.ziel.split(':')[1], w = d.ziel.indexOf('wissen') === 0, o = w ? App.kbMap[id] : G.Learn.map[id]; return 'Text ge\u00e4ndert: ' + (o ? o.t : id); }
    if (d.art === 'wissen') return 'Neuer Wissenseintrag: ' + d.titel;
    if (d.art === 'einstellung') return 'Voreinstellung: ' + d.schluessel + ' = ' + d.wert;
    if (d.art === 'reizregel') return 'Reizregel: ' + (d.reizung.length ? d.reizung.map(B.bidText).join(' \u2013 ') + ' \u2013 ' : 'Er\u00f6ffnung ') + B.bidText(d.gebot);
    if (d.art === 'seitentext') return 'Beschriftung ge\u00e4ndert';
    if (d.art === 'film' || d.art === 'untertitel') { var f = App.ort.film(d.film); return (d.art === 'film' ? 'Berichtigung im Film \u201e' : 'Untertitel ge\u00e4ndert im Film \u201e') + (f ? f.t : d.film) + '\u201c' + (d.art === 'film' ? ', ' + App.ort.zeit(d.von) : ''); }
    if (d.art === 'stil') return 'Gestaltung: ' + d.was;
    if (d.art === 'zurueck') { var z = K.liste.filter(function (x) { return x.id === d.id; })[0]; return 'Zur\u00fcckgenommen: ' + (z ? K.titel(z.d) : d.id); }
    return d.art;
  };
})(window);
