const E=require('../js/engine.js')();
function brute(hands,trump,seat,trick,left){ // NS-Stiche, reine Vollsuche mit Memo
  const memo=new Map();
  function rec(h,seat,trick){ if(!trick.length&&!h[seat].length) return 0;
    const key=trick.length?null:seat+'|'+h.map(x=>x.join(',')).join('|'); if(key&&memo.has(key)) return memo.get(key);
    let best=seat&1?99:-1;
    for(const c of E.legalCards(h[seat],trick.length?E.suitOf(trick[0].card):null)){
      const h2=h.slice(); h2[seat]=h[seat].filter(x=>x!==c); const t=[...trick,{seat,card:c}]; let v;
      if(t.length===4){const w=E.trickWinner(t,trump); v=(w&1?0:1)+rec(h2,w,[]);} else v=rec(h2,(seat+1)%4,t);
      best=seat&1?Math.min(best,v):Math.max(best,v);} if(key)memo.set(key,best); return best;}
  return rec(hands,seat,trick);}
let bad=0,n=+process.argv[2]||0;const n0=n; const t0=Date.now();
while(Date.now()-t0<15000){ const r=E.rng(n+7), sz=3+n%3; const d=E.shuffle([...Array(52).keys()].filter(c=>n%2||E.rankOf(c)>12-sz-2),r); if(d.length<sz*4){n++;continue;}
  const hs=[0,1,2,3].map(i=>E.sortHand(d.slice(i*sz,i*sz+sz))), tr=n%5, seat=(n>>2)%4;
  const a=E.Solver(hs.map(E.masks),tr).value(seat), b=brute(hs,tr,seat,[]);
  let c=a,x=b; if(n%4===0){ const card=hs[seat][0], h2=hs.slice(); h2[seat]=hs[seat].slice(1); const t=[{seat,card}]; c=E.Solver(h2.map(E.masks),tr,t).value((seat+1)%4); x=brute(h2,tr,(seat+1)%4,t);}
  if(a!==b||c!==x){bad++; if(bad<4)console.log('FEHLER',n,hs.map(E.handStr),tr,seat,a,b,c,x);} n++;}
console.log('Vergleich mit Vollsuche:',n-n0,'Stellungen, Fehler:',bad);
const T=[]; const t1=Date.now(); for(let i=0;i<30&&Date.now()-t1<15000;i++){const t=Date.now(); E.ddTricks(E.deal(1000+i),i%5,i%4); T.push(Date.now()-t);}
T.sort((a,b)=>a-b); console.log('13-Karten-Lösung ms: n',T.length,'median',T[T.length>>1],'p90',T[T.length*.9|0],'max',T.at(-1));
const s=(l,st,d,t,v)=>E.score({level:l,strain:st,dbl:d},t,v);
console.log('Abrechnung ok:',s(4,3,0,11,true)===650,s(3,4,0,9,false)===400,s(2,3,1,8,false)===470,s(6,4,0,12,true)===1440,s(3,4,1,6,true)===-800,s(1,4,0,7,false)===90,s(7,3,2,13,true)===2940,s(4,2,1,6,false)===-800);
