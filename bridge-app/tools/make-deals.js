// Sucht je Kapitel 24 Blätter: Reizung im System, Kontrakt von N/S bei bestem Spiel erfüllbar.
const E=require('../js/engine.js')(),B=require('../js/bidding.js')(E),P=require('../js/play.js')(E,B),CH=require('../js/chapters.js')(E);
const only=process.argv[2]; const out={}, weakText=/Billigstes Gebot$|Notgebot|Keine bessere|Außerhalb|Kein sinnvolles|Zurück in Partners/;
for(const ch of CH){ if(only&&!only.split(',').includes(ch.id))continue; const got=[],cnt={}; let seed=CH.indexOf(ch)*10000000+1; const t0=Date.now(); let cap=ch.cap;
 while(got.length<24&&Date.now()-t0<38000){ if(Date.now()-t0>22000)cap=ch.cap*3; const dealer=ch.dealers[seed%ch.dealers.length],h=E.deal(seed),s=seed++;
  if(ch.id==='schlemm'){const f=[0,2].map(p=>B.evalHand(h[p]).fp); if(f[0]+f[1]<27)continue;}
  const r=B.autoAuction(h,dealer),c=E.contractOf(r.auc,dealer); if(!c)continue; const S=r.hist.map((x,i)=>({...x,i})).filter(x=>x.seat===2); const x={hist:r.hist,S,c}; if(!S.length)continue;
  if(ch.lead&&c.declarer===1){const a=P.leadAdvice(h[2],c,r.hist,2)[0]; x.why=a.why;}
  let ok=false; try{ok=ch.test(x)}catch(e){ok=false} if(!ok||r.hist.some(q=>weakText.test(q.rule.text)))continue; let k; try{k=ch.key(x)}catch(e){continue} if((cnt[k]||0)>=(k%100===-1?Math.max(cap,3):cap))continue;
  let dd=null; if(ch.lead){const m=E.Solver(h.map(E.masks),c.strain).evalMoves(2),best=Math.max(...m.map(q=>q.tricks)),card=P.leadAdvice(h[2],c,r.hist,2)[0].card; if(m.find(q=>q.cards.includes(card)).tricks<best)continue; dd=13-best;}
  else { dd=E.ddTricks(h,c.strain,c.declarer); if(c.declarer%2===0&&dd<c.level+6)continue; if(c.declarer%2===0&&c.level<4&&c.strain!==4&&dd>=c.level+9)continue; if(c.declarer%2===0&&c.level<6&&dd>=12&&B.evalHand(h[0]).fp+B.evalHand(h[2]).fp>=30)continue; if(ch.slam&&c.level===5&&dd>11)continue; }
  cnt[k]=(cnt[k]||0)+1; got.push([s,dealer,dd]); }
 // leichte Blätter zuerst: kurze Reizungen vorn
 got.sort((a,b)=>B.autoAuction(E.deal(a[0]),a[1]).auc.length-B.autoAuction(E.deal(b[0]),b[1]).auc.length); out[ch.id]=got; console.error(ch.id,got.length,'gesucht',seed%10000000,((Date.now()-t0)/1000).toFixed(0)+'s',Object.keys(cnt).length,'Typen'); }
console.log(JSON.stringify(out));
