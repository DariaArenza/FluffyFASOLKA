// Balans Little Bean Defense: gracz-automat (Playwright, bez rysowania). Użycie: node docs/narzedzia/lbd_symulacja.js '<json>'
// np. '{"N":6,"cases":[{"n":"M2","q":"","lv":1,"sw":["A","B","smart"],"mods":[{"hpMul":1.6}]}]}'; plany wież: gk, g, k, mix, sup; mods.tw – statystyki wież, np. {"tw":{"grom":{"dmg":[16,24,35,50]}},"kb":1.4} (kb – Kryształowa na bossy); merge:1 – łączy wieże, br:1 – druga droga 4. poziomu, inf:1 – gra dalej bez końca (w wyniku średnia fala przegranej); skills: 0 początkujący, 1 przeciętny, 2 dobry.
const { chromium } = require('playwright'), path=require('path').join(__dirname,'../../td/index.html');
const O = JSON.parse(process.argv[2]||'{}');
(async()=>{
 const b=await chromium.launch(); 
 const pageFor=async q=>{const p=await b.newPage(); p.on('pageerror',e=>console.log('ERR',e.message));
  await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;}); await p.goto('file://'+path+q);
  await p.evaluate(OPT=>{ window.OPT=OPT;
   window.tdFx=()=>{};window.tdText=()=>{};window.tdSfx=()=>{};window.tdCoinFly=()=>{};window.tdMsg=()=>{};
   window.rnd=s=>{let l=s>>>0||1;return()=>{l=(l+0x6D2B79F5)|0;let t=Math.imul(l^l>>>15,1|l);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
   // długość trasy w zasięgu kręgu
   window.cov=(p,r,R)=>{let s=0;for(let d=0;d<r.len;d+=3){const e={t:'lat',route:r,d,seg:0};tdPosAt(e);if(Math.hypot(e.x-p.x,e.y-p.y+12)<=R)s+=3/(({"+":1.6,"-":.6,b:2,s:.85})[e.k]||1);}return s};
   const PLAN={ // kolejka typów wg numeru wieży
     gk:i=>['kry','grom'][i%2], g:()=>'grom', k:()=>'kry',
     mix:i=>['kry','grom','wia','grom','kry','alt','grom','pod','kry','grom','kry'][i%11],
     sup:i=>['kry','wia','grom','alt','kry','pod','grom','wia','kry','grom','pod'][i%11] };
   window.run=(o)=>{ // o: lv, plan, sw, skill 0..2, seed, mod
     Math.random=rnd(o.seed*7919+13); const rr=rnd(o.seed*31+5);
     const L=TD_LEVELS[o.lv]; const sav={}; if(o.mod&&o.mod.tw){for(const t in o.mod.tw)Object.assign(TD_TOWERS[t],o.mod.tw[t]);if(o.mod.kb)TD_KRY_BOSS=o.mod.kb;delete o.mod.tw;delete o.mod.kb;} for(const k in o.mod||{}){sav[k]=L[k];L[k]=o.mod[k];}
     tdStart(o.lv); const P=tdPads().map(p=>({...p,c:cov(p,TD.routeA,95)+(TD.routeB?cov(p,TD.routeB,95):0),z:rr()}));
     // 2: najlepsze kręgi; 1: lekko pomylona kolejność; 0: przypadkowe kręgi
     const mx=Math.max(...P.map(p=>p.c)); P.forEach(p=>p.s=o.skill===2?p.c:o.skill===1?p.c+p.z*.6*mx:p.z*mx); P.sort((a,b)=>b.s-a.s);
     let NB=0; const buy=()=>{ for(let g=0;g<60;g++){
        const n=TD.towers.length, avgLv=n?TD.towers.reduce((s,w)=>s+w.lv,0)/n:9;
        const up=TD.towers.filter(w=>TD_TOWERS[w.k].up[w.lv]).sort((a,b)=>a.lv-b.lv||P.findIndex(p=>p.x===a.x&&p.y===a.y)-P.findIndex(p=>p.x===b.x&&p.y===b.y))[0];
        const wantB=n<P.length&&(n<3||avgLv>=(n<6?.5:.9));
        if(wantB||(!up&&n<P.length)){const k=PLAN[o.plan](NB++);const p=P.find(q=>!tdTowerAt(q.x,q.y));if(TD.coins<TD_TOWERS[k].cost)return void NB--;tdBuild(p.x,p.y,k);continue;}
        if(!up)return; const u=TD_TOWERS[up.k].up[up.lv];
        if(TD.coins<u[0])return; if(TD.en<u[1]){ if(o.skill>0&&TD.coins>=tdSwapCost()+u[0]&&n===P.length){TD.coins-=tdSwapCost();TD.swapN++;tdAddEn(1);continue;} 
           const u2=TD.towers.filter(w=>TD_TOWERS[w.k].up[w.lv]&&!TD_TOWERS[w.k].up[w.lv][1]&&TD.coins>=TD_TOWERS[w.k].up[w.lv][0])[0]; if(u2){tdUpgrade(u2);continue;} if(n<P.length){const k=PLAN[o.plan](NB),p=P.find(q=>!tdTowerAt(q.x,q.y));if(TD.coins>=TD_TOWERS[k].cost){NB++;tdBuild(p.x,p.y,k);continue;}} return;}
        tdUpgrade(up,OPT.br); } };
     const hist=[]; let tSw=0,tot=0,stall=false;
     const ix=w=>P.findIndex(p=>p.x===w.x&&p.y===w.y);
     const mix=()=>{ if(OPT.merge)for(const w of TD.towers.slice()) if(TD.towers.includes(w)&&w.lv>=1&&TD.en>=TD_MERGE){const q=tdMergeNear(w)[0]; if(q){ix(w)<ix(q)?tdMerge(w,q):tdMerge(q,w);window.NM=(window.NM||0)+1;}} };
     while(TD.mode==='build'){ buy(); mix(); buy(); if(o.sw==='B'&&!TD.sw)tdSwitch(); tdStartWave(); let t=0; const l0=TD.lives;
       while(TD.mode==='wave'){ tdSim(1/60); TD.rings=[]; t+=1/60; if(t>400){stall=true;TD.mode='stall';break;}
         if(((t*60)|0)%15===0){ 
           if(TD.power&&o.skill>0){const near=TD.enemies.reduce((s,e)=>s+(e.route.len-e.d<110?TD_EN[e.t].lives:0),0);if(near>=(o.skill===2?4:8))tdMousePower();}
           if(TD.routeB&&TD.swCd<=0){ if(o.sw==='t'&&t-tSw>8){tdSwitch();tSw=t;}
             if(o.sw==='smart'){const load=[0,0];for(const e of TD.enemies)if(e.d>TD.forkD)load[e.route===TD.routeB?1:0]+=e.hp; const cur=TD.sw,oth=1-cur;
               const near=TD.enemies.some(e=>e.d<TD.forkD); if(near&&load[cur]>load[oth]*1.3+20)tdSwitch();}
             tSw=TD.sw===undefined?0:tSw; } } }
       tSw=0; tot+=t; hist.push(l0-TD.lives); if(OPT.inf&&TD.mode==='win')tdInfGo(); if(TD.wave>70)break; }
     const r={win:TD.mode==='win',w:TD.wave,lives:TD.lives,hist,tot:Math.round(tot),coins:TD.coins,stall};
     Object.assign(L,sav); for(const k in sav) if(sav[k]===undefined) delete L[k]; TD={mode:'select'}; return r; };
  },{br:O.br||0,merge:O.merge||0,inf:O.inf||0,keep:O.keep||0}); return p;};
 for(const c of O.cases){ const p=await pageFor(c.q);
  if(O.geo){console.log(c.n,await p.evaluate(lv=>{tdStart(lv);const f=r=>r&&Math.round(r.len),T=r=>r?Math.round(r.pts.reduce((s,q,i)=>i?s+(q.d-r.pts[i-1].d)/({"+":1.6,"-":.6,b:2,s:.85}[q.k]||1):0,0)):0;const cs=r=>r?tdPads().map(p=>Math.round(cov(p,r,95))):null;const a=cs(TD.routeA),b=cs(TD.routeB);return JSON.stringify({len:[f(TD.routeA),f(TD.routeB)],czas:[T(TD.routeA),T(TD.routeB)],a,sumA:a.reduce((x,y)=>x+y),b,sumB:b&&b.reduce((x,y)=>x+y)})},c.lv));}
  for(const mod of c.mods||[{}]) for(const sw of c.sw||['A']) { let line=[];
   for(const plan of O.plans||['gk','g','k','mix','sup']) for(const skill of O.skills||[0,1,2]) {
    const R=await p.evaluate(({c,mod,sw,plan,skill,N})=>Array.from({length:N},(_,s)=>run({lv:c.lv,plan,sw,skill,seed:s+1,mod})),{c,mod,sw,plan,skill,N:O.N||6});
    const w=R.filter(r=>r.win); line.push(`${plan}${skill}:${Math.round(100*w.length/R.length)}%`+(w.length?`(${Math.round(w.reduce((s,r)=>s+r.lives,0)/w.length)}ż)`:'')+(w.length<R.length?`[f${(R.filter(r=>!r.win).reduce((s,r)=>s+r.w,0)/(R.length-w.length)).toFixed(0)}]`:'')+(R.some(r=>r.stall)?'STALL':''));
    if(O.hist)console.log(plan,skill,sw,R.map(r=>r.hist.join(' ')+' |'+r.tot+'s').join('\n   '));
   } console.log(c.n,JSON.stringify(mod),sw,O.merge?'łączeń: '+await p.evaluate(()=>window.NM||0):'','\n   ',line.join('  ')); }
  await p.close(); }
 await b.close();
})();
