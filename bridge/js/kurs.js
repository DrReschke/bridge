/* Der Kurs: ein durchgehender Weg. Hier wird festgelegt, in welcher Reihenfolge die Themen kommen
   und was zusammengeh\u00f6rt. Jedes Thema erscheint genau einmal:
   [Kennung, Titel, Vertiefungen (weitere Lektionen zum selben Thema), Karten\u00fcbungen (minispiel.js)] */
(function (G) {
  'use strict';
  var L = G.Learn;
  var K = [
    ['mini', 'Mini-Bridge', 'Stiche machen und gleich mitspielen, noch ohne Reizung.', [
      ['mini-stich', 'Stiche, Bedienen, Trumpf'], ['mini-punkte', 'Punkte z\u00e4hlen'], ['mini-ablauf', 'So l\u00e4uft Mini-Bridge'], ['mini-kontrakt', 'Den Kontrakt w\u00e4hlen']]],
    ['grund', 'Grundlagen', 'Was ein Kontrakt ist und was dein Blatt wert ist.', [
      ['gr-kontrakt', 'Kontrakte und Stufen'], ['gr-bewertung', 'Was ist mein Blatt wert?', ['b01']]]],
    ['reiz1', 'Reizung: 1er-Er\u00f6ffnungen', 'Er\u00f6ffnen, antworten und das zweite Gebot.', [
      ['rz-eroeffnung', 'Die Er\u00f6ffnung mit 1 in Farbe', ['b02']], ['rz-antwort', 'Antworten auf 1 in Farbe', ['b03', 'b04']],
      ['rz-wiedergebot', 'Das zweite Gebot des Er\u00f6ffners', ['b09', 'b10', 'b11', 'b12']], ['rz-sa', '1SA: Stayman und Transfer', ['b05', 'b06']]]],
    ['reiz2', 'Reizung: 2er-Er\u00f6ffnungen und Schlemm', 'Sehr starke und sehr schwache Bl\u00e4tter.', [
      ['rz-stark', 'Stark: 2\u2663, 2\u2666 und 2SA'], ['rz-schwach', 'Schwach: Weak Two und Sperren', ['r11', 'r12']], ['rz-schlemm', 'Schlemm und Key Card', ['r08']]]],
    ['gegenreiz', 'Gegenreizung', 'Mitreizen, wenn der Gegner er\u00f6ffnet oder st\u00f6rt.', [
      ['rz-gegen', 'Einmischen und Kontra', ['b07', 'b08']], ['rz-wettbewerb', 'Der Gegner st\u00f6rt: Negativkontra', ['r03', 'r04']]]],
    ['sa', 'Alleinspiel im Sans Atout', 'Einen Plan machen: Gewinner z\u00e4hlen und Stiche entwickeln.', [
      ['sa-plan', 'Der Plan: Gewinner z\u00e4hlen', ['s10']], ['sa-entwickeln', 'Stiche entwickeln', [], ['hoch', 'kurz', 'laenge']],
      ['sa-ducken', 'Ducken', ['s09'], ['ducken']], ['sa-gefahr', 'Der gef\u00e4hrliche Gegner']]],
    ['farb', 'Alleinspiel im Farbspiel', 'Einen Plan machen: Verlierer z\u00e4hlen und loswerden.', [
      ['farb-plan', 'Der Plan: Verlierer z\u00e4hlen', ['s03']], ['farb-trumpf', 'Trumpf ziehen, ja oder nein?', ['s01'], ['trumpf']],
      ['farb-kurz', 'Schnappen in der kurzen Hand', [], ['schnapp']], ['farb-abwurf', 'Verlierer abwerfen', ['s04', 's05'], ['abwurf']],
      ['farb-neben', 'Nebenfarbe hochspielen', ['s06']], ['farb-kreuz', 'Cross-Ruff'], ['s02', 'Ducken im Farbspiel']]],
    ['gsa', 'Gegenspiel im Sans Atout', 'Zusammenarbeiten, um den Kontrakt zu schlagen.', [
      ['gs-dritte', 'Die dritte Hand'], ['gs-elfer', 'Die 11er-Regel', ['m02']], ['gs-ducken', 'Das Ass zur\u00fcckhalten']]],
    ['gfarb', 'Gegenspiel im Farbspiel', 'Decken, angreifen, schnappen.', [
      ['gf-regeln', 'Zweite Hand klein, Figur auf Figur'], ['gf-aktiv', 'Angreifen oder abwarten?'], ['gf-schnapper', 'Schnapper und Trumpfpromotion']]],
    ['ausspiel', 'Ausspiele', 'Die erste Karte: welche Farbe, welche H\u00f6he?', [
      ['as-karte', 'Welche Karte?'], ['gs-ausspiel', 'Ausspiel gegen SA', ['m01']], ['gf-ausspiel', 'Ausspiel gegen Farbkontrakte'], ['as-farbe', 'Welche Farbe?']]],
    ['lesen', 'Reizung lesen und z\u00e4hlen', 'Aus Geboten und Karten auf die verdeckten Bl\u00e4tter schlie\u00dfen.', [
      ['ls-gebote', 'Was jedes Gebot verr\u00e4t'], ['ls-punkte', 'Punkte ausrechnen'], ['ls-verteilung', 'Verteilung ausz\u00e4hlen', ['s12']]]],
    ['mark', 'Markierungen', 'Mit Partner \u00fcber die Karten sprechen.', [
      ['mk-posneg', 'Positiv und negativ', ['m03']], ['mk-laenge', 'L\u00e4ngenmarke', ['m07']], ['mk-lavinthal', 'Lavinthal', ['m04', 'm05', 'm06']], ['mk-welche', 'Welches Signal gilt wann?', ['m08']]]],
    ['tech', 'Weitere Techniken', 'Schnitt, Expass, \u00dcberg\u00e4nge und Endspiele.', [
      ['tech-schnitt', 'Der Schnitt', [], ['schnitt']], ['tech-expass', 'Der Expass'], ['tech-doppel', 'Doppelschnitt', [], ['doppel']], ['tech-achtneun', 'Schneiden oder von oben spielen?', ['s07']],
      ['tech-uebergang', '\u00dcberg\u00e4nge und Blockaden'], ['s11', 'Chancen kombinieren'], ['tech-endspiel', 'Endspiel', ['s08'], ['einwurf']], ['tech-doppelchicane', 'Doppelchicane']]],
    ['plus', 'Reizung f\u00fcr Fortgeschrittene', 'Konventionen f\u00fcr Paare, die mehr verabreden wollen.', [
      ['r01', 'Neue Unterfarbe forcierend'], ['r02', 'Vierte Farbe forcierend'], ['r05', 'Unterfarbtransfer nach 1SA'], ['r06', 'Unterfarbtransfer nach 2SA'], ['r07', 'Puppet Stayman'], ['r09', 'Inverted Minor'], ['r10', 'Stopper fragen und zeigen']]]
  ];
  var seen = {}, order = [];
  L.kurs = K.map(function (c, i) {
    return { id: c[0], nr: i + 1, t: c[1], d: c[2], L: c[3].map(function (x) {
      var l = L.map[x[0]]; if (!l) throw new Error('Kurs: Lektion fehlt: ' + x[0]);
      l.t = x[1]; l.kap = c[0]; l.mehr = (x[2] || []).map(function (id) { var m = L.map[id]; m.teilVon = l.id; seen[id] = 1; return m; }); l.karten = x[3] || [];
      seen[l.id] = 1; order.push(l); return l;
    }) };
  });
  L.order = order;
  L.nichtImKurs = Object.keys(L.map).filter(function (id) { return !seen[id]; });
  // \u201eIch m\u00f6chte \u2026 lernen\u201c: Einstieg nach Wunsch
  L.ziele = [['Bridge von Anfang an', 'mini-stich'], ['er\u00f6ffnen', 'rz-eroeffnung'], ['Stayman und Transfer', 'rz-sa'], ['mitreizen', 'rz-gegen'], ['einen Spielplan machen', 'sa-plan'], ['schneiden', 'tech-schnitt'], ['ausspielen', 'as-farbe'], ['markieren', 'mk-posneg'], ['die Reizung lesen', 'ls-gebote'], ['Endspiele', 'tech-endspiel']];
})(window);
