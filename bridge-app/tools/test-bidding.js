const E=require('../js/engine.js')(),B=require('../js/bidding.js')(E);
const N=+process.argv[2]||20000; let t=Date.now(),lv={},long=0,odd=0,ex=[];
for(let i=0;i<N;i++){const h=E.deal(i),d=i%4,r=B.autoAuction(h,d);const c=E.contractOf(r.auc,d);
 if(!E.auctionOver(r.auc)||r.auc.length>28){long++;if(ex.length<4)ex.push(r.auc.map(E.callName).join(' '));}
 lv[c?c.level+(c.strain===4?'N':c.strain>1?'M':'m'):'-']=(lv[c?c.level+(c.strain===4?'N':c.strain>1?'M':'m'):'-']||0)+1;}
console.log(N,'Reizungen',Date.now()-t,'ms; zu lang:',long,ex,JSON.stringify(lv));
// Qualität gegen Double Dummy
const K=60,st=[0,0,0,0]; let par=0; const bad=[];
for(let i=0;i<K;i++){const s=5000+i,h=E.deal(s),d=i%4,r=B.autoAuction(h,d),c=E.contractOf(r.auc,d); if(!c){st[0]++;continue;}
 const tr=E.ddTricks(h,c.strain,c.declarer),dd=tr-c.level-6; if(dd>=0)st[1]++; else if(dd===-1)st[2]++; else st[3]++;
 if(dd<=-2||dd>=4) bad.push(`#${s} T=${'NOSW'[d]} ${r.auc.map(E.callName).join(' ')} => ${E.contractName(c)} ${'NOSW'[c.declarer]} DD ${tr}\n   ${h.map(E.handStr).join('  ')}`);}
console.log('rund/erfüllt/-1/schlechter',st); console.log(bad.slice(0,14).join('\n'));
