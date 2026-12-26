/* Weiterf\u00fchrende Pfade nach dem DBV-Unterrichtsmaterial: Registrierung der Kurse und feste \u00dcbungsfragen.
   Die Texte sind eigene Zusammenfassungen; jede Lektion verlinkt das Original-PDF des DBV. */
(function (G) {
  'use strict';
  var L = G.Learn, App = G.App;
  var BASE = 'https://www.bridge-verband.de/files/Bridge-verbessern/BBO-Unterricht/';
  var PDF = {
    basis: 'Kurs-59-Basiskurs-Reizung/59-Basiskurs-Reizung-L-',
    mark: 'Kurs-60-Markierung/60-Markierung-L-',
    reizen: 'Kurs-58-alles-ueber-reizen/58-Alles-ueber-Reizen-L-',
    spiel: 'Kurs-57-spielplan-360-grad/57-Spielplan-360-L-'
  };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function vizHTML(directive) { return App.lessonSteps(directive)[0].html.replace(/class="viz /g, 'class="viz lite '); }
  // Feste Fragen einer Lektion: der Reihe nach in zuf\u00e4lliger Folge, ohne direkte Wiederholung
  function quizGen(lesson) {
    var order = [], last = -1;
    return function () {
      if (!order.length) { order = shuffle(lesson.quiz.map(function (x, i) { return i; })); if (order.length > 1 && order[0] === last) order.push(order.shift()); }
      var i = order.shift(), it = lesson.quiz[i], boards = []; last = i;
      if (it.a) boards.push({ label: 'Die Reizung', html: vizHTML('@gebote ' + it.a) });
      if (it.t) boards.push({ label: 'Der Tisch', html: G.B.handHTML(G.B.parseHandSpec(it.t), {}) });
      if (it.h) boards.push({ label: it.t ? 'Deine Hand' : 'Dein Blatt', html: G.B.handHTML(G.B.parseHandSpec(it.h), {}) });
      if (it.v) boards.push({ label: it.vl || 'Die Lage', html: vizHTML(it.v) });
      var opts = shuffle([it.r].concat(it.w));
      return { kind: 'mc', q: it.q, opts: opts, correct: opts.indexOf(it.r), why: it.y, boards: boards, note: it.o ? 'Beispiel aus der DBV-Lektion.' : '' };
    };
  }
  G.DBV = {
    courses: [],
    add: function (c) {
      c.path = 'dbv';
      c.L.forEach(function (l, i) {
        l.ch = c.id; l.src = BASE + PDF[c.kurs] + (i < 9 ? '0' : '') + (i + 1) + '.pdf'; l.nr = i + 1;
        l.tasks = l.tasks || [];
        if (l.quiz && l.quiz.length) { L.gen['q-' + l.id] = quizGen(l); l.tasks.unshift('q-' + l.id); }
        L.map[l.id] = l;
      });
      L.chapters.push(c); G.DBV.courses.push(c);
    }
  };
})(window);
