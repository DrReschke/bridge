/* Läuft nur in der Fassung für den normalen Browser (Netlify). Stellt der Seite dieselben Bausteine bereit
   wie claude.ai: db (Meldungen, Korrekturen, Meister-Schlüssel) und sample (Antworten, nur für den Meister).
   Ohne Server, etwa beim Öffnen von der Festplatte, sind beide einfach nicht da. */
(function (G) {
  'use strict';
  G.NETZ = true;
  var nachweis = null, dbP = null;
  document.documentElement.setAttribute('data-rolle', 'schueler'); // wird Admin, sobald die Anmeldung geprüft ist (admin.js)
  // Die Admin-Anmeldung bleibt 30 Tage in diesem Browser: ein nicht auslesbarer Schlüssel, der Nachweis und der Name
  function speicher(tu) {
    return new Promise(function (ok, no) {
      var o = indexedDB.open('bridge-admin', 1); o.onupgradeneeded = function () { o.result.createObjectStore('a'); }; o.onerror = no;
      o.onsuccess = function () { var t = o.result.transaction('a', 'readwrite'), r = tu(t.objectStore('a')); t.oncomplete = function () { o.result.close(); ok(r && r.result); }; t.onerror = no; };
    });
  }
  function kopf() { var h = { 'content-type': 'application/json' }; if (nachweis) h.authorization = 'Bearer ' + nachweis; return h; }
  function ruf(weg, daten) {
    return fetch('/api/' + weg, daten === undefined ? { headers: kopf() } : { method: 'POST', headers: kopf(), body: JSON.stringify(daten) }).then(function (r) {
      if (!r.ok) { var e = new Error(r.status === 401 ? 'falsch' : 'HTTP ' + r.status); e.status = r.status; throw e; }
      return r.json();
    });
  }
  function neueId() { return 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  var db = {
    doc: function (pfad) {
      return { get: function () { return ruf(pfad === 'meister/schluessel' ? 'meister' : pfad).then(function (d) { return { exists: !!d, data: function () { return d; } }; }); } };
    },
    collection: function (name) {
      return {
        get: function () { return ruf(name).then(function (l) { return { docs: l.map(function (x) { return { id: x.id, data: function () { return x.doc; } }; }) }; }); },
        add: function (doc) { var id = neueId(); return ruf(name === 'feedback' ? 'melden' : name, { id: id, doc: doc }).then(function () { return { id: id }; }); },
        doc: function (id) { return { set: function (doc) { return ruf(name, { id: id, doc: doc }); } }; }
      };
    },
    einrichten: function (doc, n, code) { return ruf('einrichten', { doc: doc, nachweis: n, code: code || '' }).then(function () { nachweis = n; }); },
    anmelden: function (n) { return ruf('anmelden', { nachweis: n }).then(function (g) { nachweis = n; return g; }); },
    merken: function (k, name) { return speicher(function (s) { s.put({ schluessel: k, nachweis: nachweis, name: name, bis: Date.now() + 30 * 864e5 }, 'ich'); }).catch(function () { }); },
    gemerkt: function () { return speicher(function (s) { return s.get('ich'); }).then(function (x) { if (!x || x.bis < Date.now()) return null; nachweis = x.nachweis; return x; }).catch(function () { return null; }); },
    vergessen: function () { nachweis = null; return speicher(function (s) { s.clear(); }).catch(function () { }); },
    abmelden: function () { return db.vergessen().then(function () { return fetch('/api/tuer', { method: 'DELETE' }); }).then(function () { location.hash = ''; location.reload(); }); }
  };
  function alsBase64(blob) {
    return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok({ typ: blob.type || 'image/jpeg', daten: String(r.result).split(',')[1] }); }; r.onerror = no; r.readAsDataURL(blob); });
  }
  function sample(eingabe, o) {
    o = o || {};
    return Promise.all((o.images || []).map(alsBase64)).then(function (bilder) {
      var o = { method: 'POST', headers: kopf(), body: JSON.stringify({ gespraech: typeof eingabe === 'string' ? [{ role: 'user', content: eingabe }] : eingabe, bilder: bilder }) };
      // Direkt nach einer Auslieferung antwortet der Dienst manchmal erst beim zweiten Mal
      return fetch('/api/antwort', o).then(function (r) { return r.status < 502 ? r : new Promise(function (ok) { setTimeout(ok, 2000); }).then(function () { return fetch('/api/antwort', o); }); });
    }).then(function (r) {
      if (!r.ok) { var e = new Error('HTTP ' + r.status); e.code = r.status === 429 ? 'rate_limited' : 'fehler'; throw e; }
      var leser = r.body.getReader(), dec = new TextDecoder(), text = '';
      function weiter() {
        return leser.read().then(function (x) {
          if (x.done) { if (text.indexOf('\u0000') >= 0 || !text.trim()) throw new Error('abgebrochen'); return { text: text }; }
          text += dec.decode(x.value, { stream: true }); if (o.onText) o.onText({ text: text.split('\u0000')[0] }); return weiter();
        });
      }
      return weiter();
    });
  }
  G.claude = {
    use: function (was) {
      if (was === 'sample') return Promise.resolve(nachweis ? sample : null);
      if (was !== 'db' || !/^https?:$/.test(location.protocol)) return Promise.resolve(null);
      if (!dbP) dbP = ruf('meister').then(function () { return db; }, function () { return null; });
      return dbP;
    }
  };
})(window);
