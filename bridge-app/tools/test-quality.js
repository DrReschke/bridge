const E=require('../js/engine.js')(),B=require('../js/bidding.js')(E); const [a,k,mode]=[+process.argv[2],+process.argv[3],process.argv[4]];
const cat={}; const bad=[]; const t0=Date.now(); let i=a,n=0;
while(n<k&&Date.now()-t0<45000){const h=E.deal(i),d=i%4,r=B.autoAuction(h,d),c=E.contractOf(r.auc,d);const s=i++; if(!c)continue;
 const comp=[0,1].every(q=>r.hist.some(x=>x.seat%2===q&&x.call!==E.PASS));
 const game=c.level>=6?'Schlemm':(c.strain===4&&c.level>=3)||(c.strain>1&&c.strain<4&&c.level>=4)||c.level===5?'Vollspiel':'Teil'; const key=game+(comp?' Wettb.':' ruhig'); if(mode==='s'&&game!=='Schlemm')continue; if(mode==='q'&&comp)continue; if(mode==='c'&&!comp)continue;
 n++; const tr=E.ddTricks(h,c.strain,c.declarer),dd=tr-c.level-6; const q=cat[key]=cat[key]||{n:0,ok:0,m1:0,m2:0,ueber3:0}; q.n++; dd>=0?q.ok++:dd===-1?q.m1++:q.m2++; if(dd>2)q.ueber3++;
 if(dd<=-3||(mode==='s'&&dd<-1)||(game==='Teil'&&dd>=4-(c.strain<2)*0)) bad.push(`#${s} T=${'NOSW'[d]} ${r.auc.map(E.callName).join(' ')} => ${E.contractName(c)} ${'NOSW'[c.declarer]} DD ${tr}\n   ${h.map(E.handStr).join('  ')}`);}
console.log(JSON.stringify(cat)); console.log(bad.slice(0,9).join('\n'));
