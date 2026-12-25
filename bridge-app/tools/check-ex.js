const E=require('../js/engine.js')(),X=require('../js/exercises.js');let bad=0;
for(const k in X){const x=X[k],h=x.hands.map(E.parseHand),n=h.map(q=>q.length),dup=new Set(h.flat()).size!==h.flat().length;
 if(new Set(n).size>1||dup){console.log('✗',k,'Kartenzahl',n,'doppelt',dup);bad++;continue;}
 let tr=[],seat=2; if(x.lead){const c='CDHS'.indexOf(x.lead[0])*13+E.RANKS.indexOf(x.lead[1]);h[3]=h[3].filter(q=>q!==c);tr=[{seat:3,card:c}];seat=2;for(const s of [0,1]){}
  const V=E.Solver(h.map(E.masks),x.trump,tr).value(0); console.log(V===x.goal?'✓':'✗',k,'möglich',V,'Ziel',x.goal); if(V!==x.goal)bad++; continue;}
 const S=E.Solver(h.map(E.masks),x.trump),m=S.evalMoves(2),v=Math.max(...m.map(q=>q.tricks)); if(v!==x.goal)bad++;
 console.log(v===x.goal?'✓':'✗',k,'Karten',n[0],'möglich',v,'Ziel',x.goal,'| 1. Karte:',m.map(q=>E.cardName(q.cards[0])+'='+q.tricks).join(' '));}
process.exitCode=bad?1:0;
