/* Eigene Kartenübungen für den Kurs. Hände N, O, S, W als Pik.Coeur.Karo.Treff; goal = Stiche für N/S (nachgerechnet mit tools/check-ex.js). */
const BRIDGE_EX = {
  hoch:   { trump: 4, leader: 2, goal: 4, hands: ['QJT.A.2.', '864.J.7.', 'K5.32.A.', 'A97.KQ..'] },
  kurz:   { trump: 4, leader: 2, goal: 4, hands: ['KQ32.4..', 'T96.K9..', 'AJ.765..', '875.AQ..'] },
  schnitt:{ trump: 4, leader: 2, goal: 3, hands: ['AQ2.4..', '963.9..', '754.A..', 'KT8.K..'] },
  doppel: { trump: 4, leader: 2, goal: 4, hands: ['AJT.32..', 'K63.T9..', '542.AK..', 'Q98.QJ..'] },
  laenge: { trump: 4, leader: 2, goal: 4, hands: ['AK432...', 'QT9.KQ..', '65.A32..', 'J87.JT..'] },
  trumpf: { trump: 3, leader: 2, goal: 5, hands: ['J2.AKQ..', '976.4..K', 'AKQ.32..', 'T8.J98..'] },
  schnapp:{ trump: 3, leader: 2, goal: 6, hands: ['J2.4.765.', '976.K9.A.', 'AKQ.A32..', 'T8.QJT.K.'] },
  abwurf: { trump: 3, leader: 2, goal: 4, hands: ['T9..AK.4', 'A3..97.K', 'KQJ..4.2', '54..86.Q'] },
  ducken: { trump: 4, leader: 3, lead: 'SK', goal: 4, hands: ['42..KQJT9.', '965.8.A85.', 'A73.A.432.', 'KQJT8.K.7.'] },
  einwurf:{ trump: 3, leader: 2, goal: 3, hands: ['A.3.AQ.', '.A.K54.', 'K.4.32.', '.2.T9.5'] }
};
if (typeof module !== 'undefined') module.exports = BRIDGE_EX;
