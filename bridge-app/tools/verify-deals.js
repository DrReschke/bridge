// Prüft die gespeicherten Trainerblätter gegen die aktuellen Bietregeln (gleiche Kriterien wie make-deals.js).
const fs=require('fs');const E=require('../js/engine.js')(),B=require('../js/bidding.js')(E),P=require('../js/play.js')(E,B),CH=require('../js/chapters.js')(E);
const D=eval('('+fs.readFileSync(__dirname+'/../js/deals.js','utf8').replace(/^[\s\S]*?const BRIDGE_DEALS\s*=\s*/,'').replace(/;\s*(if\s*\(typeof module[\s\S]*)?$/,'')+')');
const only=process.argv[2], weakText=/Billigstes Gebot$|Notgebot|Keine bessere|Außerhalb|Kein sinnvolles|Zurück in Partners/; let bad=0,n=0;
for(const ch of CH){ if(only&&!only.split(',').includes(ch.id))continue; const l=D[ch.id]||[]; if(l.length!==24){console.log(ch.id,'Anzahl',l.length);bad++;}
 const seen=new Set();
 l.forEach(([s,dealer,dd0],i)=>{ n++; const h=E.deal(s),r=B.autoAuction(h,dealer),c=E.contractOf(r.auc,dealer); const err=m=>{bad++;console.log(`${ch.id} ${i+1} (#${s}): ${m} | ${r.auc.map(E.callName).join(' ')} | S ${E.handStr(h[2])}`);};
  if(seen.has(s))err('doppelt'); seen.add(s); if(!c)return err('Rundpasse'); const S=r.hist.map((x,i)=>({...x,i})).filter(x=>x.seat===2); const x={hist:r.hist,S,c};
  if(ch.lead&&c.declarer===1)x.why=P.leadAdvice(h[2],c,r.hist,2)[0].why;
  let ok=false;try{ok=ch.test(x)}catch(e){} if(!ok)return err('passt nicht mehr ins Kapitel');
  const w=r.hist.find(q=>weakText.test(q.rule.text)); if(w)return err('Verlegenheitsgebot: '+w.rule.text);
  if(ch.lead){const m=E.Solver(h.map(E.masks),c.strain).evalMoves(2),best=Math.max(...m.map(q=>q.tricks)),card=P.leadAdvice(h[2],c,r.hist,2)[0].card; if(m.find(q=>q.cards.includes(card)).tricks<best)return err('empfohlenes Ausspiel kostet einen Stich');}
  else{const dd=E.ddTricks(h,c.strain,c.declarer); if(c.declarer%2===0&&dd<c.level+6)return err(`Kontrakt ${E.contractName(c)} nicht erfüllbar (${dd})`); if(dd!==dd0)console.log(`${ch.id} ${i+1}: gespeicherte Stichzahl ${dd0}, jetzt ${dd}`);}
 });}
console.log(`${n} Blätter geprüft, ${bad} Beanstandungen`);
