// Próba w symulacji (poza grą) trzech wież stu, kog, olb i łączeń wul, faj, arm, met. Treść wkleić w pole js narzędzi lbd_symulacja.js i lbd_ile_bije.js.
window.PDMG={stu:[46,69,100,108,165],kog:[26,38,55,54,78],olb:[42,63,91,90,136],wul:[33,49,70,100],faj:[62,93,133,190],arm:[38,57,81,115],met:[125,185,265,380]};
(()=>{ const T=(n,cost,up,o)=>({n,d:'',s:'',lvMax:4,cost,up:[[up[0],0],[up[1],0],[up[2],TD_MASTER_EN]],way:['A','B'],lv4:'',lv4b:'',...o});
const P=Object.assign({stu:[30,45,66,72,110],kog:[24,35,51,50,72],olb:[52,78,114,112,170],wul:[42,62,90,128],faj:[80,120,172,245],arm:[48,71,102,146],met:[150,220,320,455]},window.PDMG||{});
Object.assign(TD_TOWERS,{
 stu:T('Studnia',90,[65,110,160],{dmg:P.stu,rng:[118,123,128,135,135],rate:[2.2,2.1,2,1.9,1.9],cel:[1,1,1,2,1]}),
 kog:T('Kogucik',95,[70,115,165],{dmg:P.kog,rng:[160,167,174,184,184],rate:[1.8,1.7,1.6,1.5,1.5],cel:[1,1,1,2,1],pan:[2,2,2,2,3]}),
 olb:T('Olbrzym',100,[70,120,170],{dmg:P.olb,rng:[95,99,103,108,108],rate:[2.8,2.7,2.6,2.5,2.5],area:[38,40,42,44,54],cel:[1,1,1,2,1]})});
Object.assign(ZY_W,{stu:'woda',kog:'wiatr',olb:'ziemia'});
Object.assign(TD_OBIE,{cel:1,pan:1});
Object.assign(TD_MOCE,{
 stu:{2:['roz',0.3,'Rozchlapanie',''],3:['dop',0.5,'Do dna',''],5:mocDob(),6:mocLam(),7:mocObie()},
 kog:{2:mocZdz(),3:['wyl',0.6,'Na wylot',''],5:mocDob(),6:['pog',1.35,'',''],7:mocObie()},
 olb:{2:mocKryt(4,2),3:['trz',0.75,'Trzęsienie',''],5:mocWyb(),6:mocLam(),7:mocObie()}});
const base=l=>l.sort((a,b)=>b.d-b.route.len-(a.d-a.route.len)), sil=l=>l.sort((a,b)=>b.hp-a.hp), arm=e=>TD_EN[e.t].armor||0;
Object.assign(OGN_FIRE,{
 stu(w,inR){const L=base(TD.enemies.filter(inR));if(!L.length)return false;const byl=new Set(),D=tdStat(w,'dmg'),roz=tdMoc(w,'roz'),dop=tdMoc(w,'dop')||0;
  for(let c=0;c<tdStat(w,'cel');c++){let e=L.find(q=>q.hp>0&&!byl.has(q));if(!e)break;let d=D;
   for(let i=0;e&&i<8;i++){byl.add(e);const h=e.hp+(e.kubS||0),m=zyMn(zyMocL(zyWM(w),e.zy1||zyStwora(e.t)))*(w.bD||1),ef=Math.max(.01,d*m-(tdMoc(w,'lam')?0:arm(e))),x=e.x,y=e.y;tdHit(e,d,false,false,w);
    if(!i&&roz)for(const o of tdNear(x,y,34))if(o!==e)tdWtor(o,roz*D,w);
    if(e.hp>0)break;d=Math.max(d*(1-h/ef),dop*d);if(d<D*.08)break;
    e=tdNear(x,y,90).filter(q=>!byl.has(q)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];}}
  return true},
 kog(w,inR){const L=base(TD.enemies.filter(inR)).sort((a,b)=>!!arm(b)-!!arm(a));if(!L.length)return false;const D=tdStat(w,'dmg'),p=tdStat(w,'pan'),wyl=tdMoc(w,'wyl'),pog=tdMoc(w,'pog')||1,k=o=>D*(arm(o)?p:1)*(TD_EN[o.t].boss?pog:1);
  for(const e of L.slice(0,tdStat(w,'cel'))){const x=e.x,y=e.y;tdHit(e,k(e),true,false,w);if(wyl){const o=tdNear(x,y,70).filter(q=>q!==e)[0];if(o)tdHit(o,wyl*k(o),true,false,w);}}return true},
 olb(w,inR){const L=sil(TD.enemies.filter(inR));if(!L.length)return false;const D=tdStat(w,'dmg')*tdKrytTeraz(w),cz=tdMoc(w,'trz')||.5;
  for(const e of L.slice(0,tdStat(w,'cel'))){const n=tdNear(e.x,e.y,tdStat(w,'area'));tdHit(e,D,false,false,w);for(const o of n)if(o!==e)tdHit(o,D*cz,false,false,w);}return true},
 wul(w,inR){const L=TD.enemies.filter(inR);if(!L.length)return false;const r=tdStat(w,'area');let b=null,n=0;for(const e of L){const l=tdNear(e.x,e.y,r);if(l.length>n)n=l.length,b=l;}for(const o of b)tdHit(o,tdStat(w,'dmg'),false,false,w);return true},
 faj(w,inR){const e=sil(TD.enemies.filter(inR))[0];if(!e)return false;const D=tdStat(w,'dmg'),n=tdNear(e.x,e.y,80).filter(o=>o!==e).slice(0,tdStat(w,'isk'));tdHit(e,D,false,false,w);for(const o of n)tdHit(o,D*.4,false,false,w);return true},
 arm(w,inR,tx,ty){const L=base(TD.enemies.filter(inR));if(!L.length)return false;const s=akwLinia(L,tx,ty,420,new Set());for(const o of s.l)tdHit(o,tdStat(w,'dmg'),!!tdStat(w,'pierce'),false,w);return true},
 met(w,inR){const e=sil(TD.enemies.filter(inR))[0];if(!e)return false;const D=tdStat(w,'dmg'),n=tdNear(e.x,e.y,tdStat(w,'area'));tdHit(e,D,false,false,w);for(const o of n)if(o!==e)tdHit(o,D*.5,false,false,w);return true}});
const U=[[95,0],[150,0],[235,TD_MASTER_EN]];
Object.assign(TD_TOWERS,{
 wul:{n:'Wulkan',up:U,dmg:P.wul,rng:[125,131,137,147],rate:[2.2,2.1,2,1.8],area:[46,49,52,60]},
 faj:{n:'Fajerwerki',up:U,dmg:P.faj,rng:[130,136,142,152],rate:[2.2,2.1,2,1.9],isk:[5,5,6,8]},
 arm:{n:'Wodna armata',up:U,dmg:P.arm,rng:[150,156,162,172],rate:[2.2,2.1,2,1.8],pierce:[1,1,1,1]},
 met:{n:'Meteoryt',up:U,dmg:P.met,rng:Array(4).fill(TD_ALL),rate:[5,4.8,4.6,4.2],area:[50,53,56,64]}});
const OG=['pie','soc','lam','jaj'],WO=[...TD_WOD,'stu'],ZI=[...TD_ZIE,'olb'],GR=['grom','mag','slo','cew'],PW=['ste','dzw','kog','wia','pod'],mx=(a,b,m)=>a.forEach(q=>b.forEach(r=>TD_MIX[[q,r].sort().join('+')]=m));
TD_MIX['kry+stu']='fon';TD_MIX['grom+stu']='chb';TD_MIX['olb+pod']='pia';TD_MIX['alt+olb']='ogr';TD_MIX['kog+kry']='bal';TD_MIX['alt+kog']='krz';
if(window.PMIX!==0){mx(OG,ZI,'wul');mx(OG,GR,'faj');mx(WO,PW,'arm');mx(ZI,GR,'met');
for(const k of ['wul','faj','arm','met']){Object.assign(TD_TOWERS[k],{mut:1,lvMax:4,lv4:'',d:'',s:'',cost:180});TD_MIXORD.push(k);}}
Object.assign(TD_MOCE,{wul:{2:mocKryt(4,2),3:mocWyb(),5:mocDob(),6:mocLam(),7:mocKryt(3,3)},faj:{2:mocKryt(4,2),3:mocWyb(),5:mocDob(),6:mocLam(),7:mocKryt(3,3)},arm:{2:mocZdz(),3:mocKryt(4,2),5:mocDob(),6:mocLam(),7:mocWyb()},met:{2:mocKryt(4,2),3:mocWyb(),5:mocDob(),6:mocLam(),7:mocKryt(3,3)}});
})();
