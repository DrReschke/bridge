const E=require('../js/engine.js')(),B=require('../js/bidding.js')(E),X=require('../js/exercises.js'),{BRIDGE_LESSONS:L}=require('../js/content.js');let bad=0,n=0;
const call=t=>t==='–'||t==='Passe'?-1:t==='Kontra'?-2:E.bid(+t[0],E.SYM.indexOf(t.slice(1)));
for(const l of L)l.steps.forEach((s,i)=>{if(s.ex&&!X[s.ex]){bad++;console.log('Übung fehlt',s.ex)} if(s.bid){n++;const h=E.parseHand(s.bid.hand),a=s.bid.auc.map(call),d=s.bid.dealer??((2-a.length)%4+4)%4;const r=B.bidFor(a,d,h),ok=h.length===13&&s.o.includes(E.callName(r.call))&&(d+a.length)%4===2;if(!ok)bad++;console.log(ok?'✓':'✗',l.id,i,s.bid.hand,s.bid.auc.join(' '),'→',E.callName(r.call),r.text,h.length)}});
console.log(n,'Bietfragen,',bad,'Fehler');process.exitCode=bad?1:0;
