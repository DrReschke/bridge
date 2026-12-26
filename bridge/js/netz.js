/* Läuft nur in der Fassung für den normalen Browser (Netlify). Stellt der Seite dieselben Bausteine bereit
   wie claude.ai: db (Meldungen, Korrekturen, Meister-Schlüssel) und sample (Antworten, nur für den Meister).
   Ohne Server, etwa beim Öffnen von der Festplatte, sind beide einfach nicht da. */
(function (G) {
  'use strict';
  G.NETZ = true;
  var nachweis = null, dbP = null; // der Nachweis bleibt nur im Arbeitsspeicher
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
    abmelden: function () { nachweis = null; }
  };
  function alsBase64(blob) {
    return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok({ typ: blob.type || 'image/jpeg', daten: String(r.result).split(',')[1] }); }; r.onerror = no; r.readAsDataURL(blob); });
  }
  function sample(eingabe, o) {
    o = o || {};
    return Promise.all((o.images || []).map(alsBase64)).then(function (bilder) {
      return fetch('/api/antwort', { method: 'POST', headers: kopf(), body: JSON.stringify({ gespraech: typeof eingabe === 'string' ? [{ role: 'user', content: eingabe }] : eingabe, bilder: bilder }) });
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
