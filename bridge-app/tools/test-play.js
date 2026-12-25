const E=require('../js/engine.js')(),B=require('../js/bidding.js')(E),P=require('../js/play.js')(E,B);
const [a,bud]=[+process.argv[2],+process.argv[3]]; const t0=Date.now(); let n=0,diff=0,made=0; const byTrick=Array(13).fill(0).map(()=>[0,0]);
const sim=P.simulate;
for(let i=a;Date.now()-t0<40000;i++){const h=E.deal(i),d=i%4,r=B.autoAuction(h,d),c=E.contractOf(r.auc,d); if(!c)continue;
 const o=P.playOut(h,c,r.info,r.hist,bud), dd=E.ddTricks(h,c.strain,c.declarer); 
 const cards=o.history.flat().map(x=>x.card); if(new Set(cards).size!==52) console.log('FEHLER Karten');
 for(const t of o.history){const l=E.suitOf(t[0].card);}
 n++; diff+=o.tricks-dd; if(o.tricks>=c.level+6)made++;}
console.log('Budget',bud,'Spiele',n,'s/Spiel',((Date.now()-t0)/n/1000).toFixed(1),'Stiche ggü. Double Dummy',(diff/n).toFixed(2),'erfüllt',made);
// Stichproben im 1.-3. Stich
for(const k of [0,1,2]){ let N=0,C=0; for(let i=0;i<4;i++){const h=E.deal(a+500+i),d=i%4,r=B.autoAuction(h,d),c=E.contractOf(r.auc,d); if(!c)continue; const hs=h.map(x=>x.slice()); let seat=(c.declarer+1)%4; 
  const lead=P.leadAdvice(hs[seat],c,r.hist,seat)[0].card; hs[seat]=hs[seat].filter(x=>x!==lead); const res=P.simulate({seat:(seat+1)%4,brain:c.declarer,hands:hs,contract:c,trick:[{seat,card:lead}],history:[],info:r.info,won:[0,0],dummyOpen:true},[300,800,1500][k],1); N+=res.n;C++;} console.log('Stichproben 1. Stich bei',[300,800,1500][k],'ms:',(N/C).toFixed(1));}
