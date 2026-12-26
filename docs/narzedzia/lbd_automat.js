// Gracz-automat Little Bean Defense: ten kod działa w stronie gry (wkleja go lbd_symulacja.js). Daje window.run(o) – jedną całą grę – i window.cov – ile drogi obejmuje krąg.
module.exports = OPT=>{ window.OPT=OPT;
   window.tdFx=()=>{};window.tdText=()=>{};window.tdSfx=()=>{};window.tdCoinFly=()=>{};window.tdMsg=()=>{TD.msg={s:'',t:0,max:1}};
   const bld=tdBuild;window.tdBuild=(x,y,k)=>{if(typeof tdChmPad!=='undefined'&&tdChmPad(x,y)){TD.coins-=TD_CHM;tdChmZniknij();}bld(x,y,k)}; // krąg pod chmurą: najpierw ją rozwiewa
   window.rnd=s=>{let l=s>>>0||1;return()=>{l=(l+0x6D2B79F5)|0;let t=Math.imul(l^l>>>15,1|l);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
   // długość trasy w zasięgu kręgu
   window.cov=(p,r,R)=>{let s=0;for(let d=0;d<r.len;d+=3){const e={t:'lat',route:r,d,seg:0};tdPosAt(e);if(Math.hypot(e.x-p.x,e.y-p.y+12)<=R)s+=3/(({"+":1.6,"-":.6,b:2,s:.85})[e.k]||1);}return s};
   if(OPT.kubX!==undefined)window.tdKubD=(L,r)=>{for(let i=1;i<r.pts.length;i++){const a=r.pts[i-1],b=r.pts[i];if(Math.abs(a.y-304)<3&&Math.abs(b.y-304)<3&&a.x<=OPT.kubX&&b.x>=OPT.kubX)return a.d+OPT.kubX-a.x;}return null};
   const PLAN={ // kolejka typów wg numeru wieży
     gk:i=>['kry','grom'][i%2], g:()=>'grom', k:()=>'kry', o:()=>'pie', os:()=>'soc', ol:()=>'lam', oj:()=>'jaj', og:i=>['pie','lam','soc','jaj'][i%4], // same wieże ognia
     wd:()=>'des', wm:()=>'mus', wa:()=>'akw', wb:()=>'ban', wo:i=>['akw','ban','mus','des'][i%4], // same wieże wody
     zr:()=>'roz', zm:()=>'moz', zc:()=>'muc', zk:()=>'kre', zi:i=>['roz','moz','muc','kre'][i%4], // same wieże ziemi
     lk:()=>'kul', lg:()=>'gal', lb:()=>'blw', ld:i=>['kry','blw','kul','gal'][i%4], // same wieże lodu
     ps:()=>'ste', pd:()=>'dzw', pw:i=>['ste','dzw','wia','pod'][i%4], // same wieże powietrza
     st:()=>'stu', kg:()=>'kog', ob:()=>'olb', w5:i=>['stu','akw','ban','mus','des'][i%5], p5:i=>['kog','ste','dzw','wia','pod'][i%5], z5:i=>['olb','roz','moz','muc','kre'][i%5], // wieże bijące 24pb: same, a potem pięć wież jednego żywiołu
     m5:i=>['kry','stu','grom','kog','lam','olb','alt','ste','moz','cew','kry'][i%11], d5:i=>['lam','olb','grom','stu','kog','roz','cew','pie','akw','ste','kry'][i%11], // mieszane z nimi i z łączeniami pod obrażenia (24s)
     gm:()=>'mag', gs:i=>['grom','grom','slo'][i%3], gc:()=>'cew', gr:i=>['grom','cew','slo','mag'][i%4], // same wieże gromu (gs – słoik z sąsiadkami)
     nw:i=>['blw','ste','cew','dzw','gal','slo','moz','kul','akw','mag','lam'][i%11], // mieszana z nowych wież
     nm:i=>['blw','ste','cew','kry','dzw','gal','alt','slo','moz','pod','kul','akw','mag','lam','kry'][i%15], // nw i kilka dawnych wież, z którymi nowe się łączą
     nl:i=>['cew','kry','blw','pod','ste','kry','gal','alt','slo','pod','dzw','alt'][i%12], // nowe wieże z partnerami: powstaje wszystkie sześć połączeń z 24r
     pl:i=>['blw','pod'][i%2], pz:i=>['akw','lam','kul','alt','soc','akw'][i%6], pb:i=>['ste','kry'][i%2], pk:i=>['akw','lam','dzw','alt','soc','akw'][i%6], pp:i=>['cew','kry'][i%2], pt:i=>['mag','pod'][i%2], // po jednym połączeniu: lawina, zimowa altana, balon, karuzela, plazma, latawiec
     wsz:i=>['kry','akw','grom','moz','wia','lam','alt','muc','des','kre','soc'][i%11], // po trochu z każdego żywiołu, z nowymi wieżami wody i ziemi
     now:i=>['kry','lam','grom','soc','wia','jaj','alt','grom','pod','pie','kry'][i%11], // roz z nowymi wieżami ognia
     roz:i=>['kry','pie','grom','wia','pie','kry','alt','grom','pod','pie','kry'][i%11], // różnorodna obrona ze wszystkich żywiołów
     mad:i=>{const z=zyFala(TD.L,TD.wave+1)[0]||zyFala(TD.L,TD.wave+2)[0];const n=TD.towers.length;if(n%5===3)return 'wia';if(n%5===4)return 'alt';return ({ogien:'kry',woda:'grom',ziemia:'grom',lod:'pie'})[z]||['kry','pie','grom'][i%3];}, // patrzy na zapowiedź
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
        if(wantB||(!up&&n<P.length)){let k=PLAN[o.plan](NB++);if(OPT.odk)for(let g=0;g<30&&odkOd(k)>TD.wave;g++)k=PLAN[o.plan](NB++);const p=P.find(q=>!tdTowerAt(q.x,q.y));if(TD.coins<TD_TOWERS[k].cost)return void NB--;tdBuild(p.x,p.y,k);continue;}
        if(!up)return; const u=TD_TOWERS[up.k].up[up.lv];
        if(TD.coins<u[0])return; if(TD.en<u[1]){ if(o.skill>0&&TD.coins>=tdSwapCost()+u[0]&&n===P.length){TD.coins-=tdSwapCost();TD.swapN++;tdAddEn(1);continue;} 
           const u2=TD.towers.filter(w=>TD_TOWERS[w.k].up[w.lv]&&!TD_TOWERS[w.k].up[w.lv][1]&&TD.coins>=TD_TOWERS[w.k].up[w.lv][0])[0]; if(u2){tdUpgrade(u2);continue;} if(n<P.length){const k=PLAN[o.plan](NB),p=P.find(q=>!tdTowerAt(q.x,q.y));if(TD.coins>=TD_TOWERS[k].cost){NB++;tdBuild(p.x,p.y,k);continue;}} return;}
        tdUpgrade(up,OPT.br); } };
     // poziomy 5–7 (33): najpierw najniższa ranga, przy równych – lepszy krąg; brak ◆ dokupuje (oprócz początkującego)
     const rk=()=>{ if(TD.inf)for(let g=0;g<40;g++){ const w=TD.towers.filter(w=>tdRkUp(w)).sort((a,b)=>(a.rk||0)-(b.rk||0)||ix(a)-ix(b))[0]; if(!w)return; const [c,e]=tdRkUp(w); if(TD.coins<c)return;
        if(TD.en<e){ if(o.skill>0&&TD.coins>=c+tdSwapCost()){TD.coins-=tdSwapCost();TD.swapN++;tdAddEn(1);continue;} return; } tdRkBuy(w); } };
     const hist=[],log=[],wt=[],ob=[]; let UZ=0; let tot=0,stall=false;
     const ix=w=>P.findIndex(p=>p.x===w.x&&p.y===w.y);
     const mix=()=>{ if(OPT.merge)for(const w of TD.towers.slice()) if(TD.towers.includes(w)&&w.lv>=1&&TD.en>=TD_MERGE){const q=tdMergeNear(w)[0]; if(q){ix(w)<ix(q)?tdMerge(w,q):tdMerge(q,w);window.NM=(window.NM||0)+1;}} };
     // wędrowny kupiec (38), opcja kup: 1 – kupuje losowy towar, na który go stać, zanim ulepszy wieże; 2 – dopiero z tego, co zostało po ulepszeniach
     const kupuj=()=>{ if(typeof kupWizyta==='undefined'||!kupWizyta()||kupKupione())return; kupBot=true; const K=kupOferta(),l=K.l.filter(q=>TD.coins>=kupCena(q)&&(!OPT.kupT||OPT.kupT===q)); if(!l.length)return;
       const id=l[Math.floor(rr()*l.length)],moc=z=>TD.towers.reduce((s,w)=>s+zyMocL(zyWM(w),z)*(w.obrW||1),0);
       const p=id==='drog'?K.zz.slice().sort((a,b)=>moc(b)-moc(a))[0]:id==='far'?TD.towers.filter(kupMaluj).sort((a,b)=>(b.obrF||0)-(a.obrF||0))[0]:0; // żywioł, na który ma najwięcej wież; maluje najmocniejszą
       if(kupBierz(id,p)){window.KU=window.KU||{};KU[id]=(KU[id]||0)+1;} };
     while(TD.mode==='build'){ while(typeof kartCzeka!=="undefined"&&kartCzeka()){const O=kartOferta();kartBierz(O[Math.floor(rr()*O.length)]);} if(OPT.kup===1)kupuj(); buy(); mix(); buy(); rk(); if(OPT.kup)kupuj(); tdStartWave(); if(OPT.log&&TD.wave%10===0)log.push(`${TD.wave}: ${TD.lives}ż ${TD.coins}m ${TD.en}◆ wież ${TD.towers.length} rangi ${TD.towers.map(w=>w.rk||0).join('')} stworów ${TD.queue.length}`); let t=0; const l0=TD.lives;
       while(TD.mode==='wave'){ tdSim(1/60); TD.rings=[]; t+=1/60; if(t>500){stall=true;TD.mode='stall';break;}
         if(((t*60)|0)%15===0){ 
           for(const w of TD.towers)if(w.wel>0&&w.welMax-w.wel>=[3,1.5,.8][o.skill])tdUntie(w); // rozplątuje wieżę po chwili (Kot Kłębuś)
           // wiatr (35b, opcja wiatr:1): dobry gracz wybiera najlepszy z 8 kierunków, przeciętny łapie co drugi i czasem się myli, początkujący nie łapie
           if(OPT.wiatr&&o.skill>0&&typeof wiMozna!=='undefined'&&wiMozna()&&TD.zja.p>-3.5&&TD.zja.bot!==TD.zja.n){ TD.zja.bot=TD.zja.n; if(o.skill===2||rr()<.5){ let b=null,bs=-1e9;
             for(let i=0;i<8;i++){const k=[Math.cos(i*.7854),Math.sin(i*.7854)];let s=o.skill===1?rr()*6:0;for(const e of TD.enemies)s-=wiRuch(e,k)*(e.d/e.route.len>.5?2:1);if(s>bs)bs=s,b=k;} window.WN=(window.WN||0)+1; wiDmuchnij(b); } }
           // obłok (34d): dobry gracz celuje w najgęstsze miejsce (blisko bazy ważniejsze), przeciętny pudłuje o kilkadziesiąt px i czeka, początkujący nie używa
           if(TD.obl>=1&&!TD.spad&&o.skill>0&&!OPT.bezObl&&(o.skill===2||rr()<.12)){ let b=null,bs=0;
             for(const e of TD.enemies){ if(e.d<60)continue; let s=0; for(const q of oblCele(e.x,e.y))s+=(TD_EN[q.t].boss?3:1)*(q.route.len-q.d<150?2:1); if(s>bs)bs=s,b=e; }
             const m=o.skill===2?0:45; if(b&&bs>=(o.skill===2?6:4))UZ++,oblUderz(b.x+m*(rr()-.5)*2,b.y+m*(rr()-.5)*2); } } }
       tot+=t; wt.push(t); ob.push(UZ); UZ=0; hist.push(l0-TD.lives); if(OPT.inf&&TD.mode==='win'&&TD.wave<TD_FAR)tdInfGo(); if(OPT.inf&&TD.wave>=(OPT.max||100)&&TD.mode!=='win'||TD.wave>140)break; }
     const r={win:TD.mode==='win',w:TD.wave,lives:TD.lives,hist,wt,ob,tot:Math.round(tot),lk:window.LK&&JSON.stringify(LK),coins:TD.coins,stall,log};
     Object.assign(L,sav); for(const k in sav) if(sav[k]===undefined) delete L[k]; TD={mode:'select'}; return r; };
};
