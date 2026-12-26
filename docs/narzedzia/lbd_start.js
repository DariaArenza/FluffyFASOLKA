// Little Bean Defense: siła wież na starcie – jedna wieża na 1. poziomie w falach 1–8 (pomiar do docs/td/balans.md, „Siła na starcie”).
// Użycie: node docs/narzedzia/lbd_start.js '<json>', np. '{"N":10,"k":["stu","kry"],"tw":{"stu":{"dmg":[28,42,60,65,98]}}}'
// N – ile losowych ustawień na mapę, k – które wieże (bez pola wszystkie, ok. 2 min), ile – ile takich samych wież, tw – zmienione statystyki.
// Wynik: jaką część zdrowia fali zabrała wieża, średnio z czterech map, i to samo na 100 monet. window.fala jak w lbd_ile_bije.js.
const { chromium } = require('playwright'), os = require('os'), path = require('path').join(__dirname, '../../td/index.html');
const O = JSON.parse(process.argv[2] || '{}'), N = O.N || 6;
const wStronie = () => {
  window.tdFx = window.tdText = window.tdSfx = window.tdCoinFly = () => {};
  window.tdMsg = () => { TD.msg = { s: '', t: 0, max: 1 }; };
  const rnd = (s) => { let l = s >>> 0 || 1; return () => { l = (l + 0x6d2b79f5) | 0; let t = Math.imul(l ^ (l >>> 15), 1 | l); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const cov = (p, r, R) => { let s = 0; for (let d = 0; d < r.len; d += 3) { const e = { t: 'lat', route: r, d, seg: 0 }; tdPosAt(e); if (Math.hypot(e.x - p.x, e.y - p.y + 12) <= R) s += 3; } return s; };
  let L = null;
  const traf0 = prTraf;
  window.prTraf = (e, src, d) => { traf0(e, src, d); if (L && d > 0) { const b = TD_EN[e.t].boss ? 'b' : 'z'; L[b] += d; if (src && src.bad) L['x' + b] += d; } };
  // wieze: [[rodzaj, poziom, badana]], fala, ziarno; zwraca zadane obrażenia: z – zwykłym stworom, b – bossom, x… – tylko badane wieże; H, B – zdrowie fali
  window.fala = (lv, wieze, nr, ziarno, K) => {
    Math.random = rnd(ziarno * 7919 + 13);
    const rr = rnd(ziarno * 31 + 5 + lv), M = TD_LEVELS[lv], hp = M.hpMul;
    M.hpMul = hp * K;
    tdStart(lv);
    TD.chm = 0; TD.wave = nr - 1; TD.kartN = 99; TD.lives = 1e6; TD.obl = 0;
    tdForkTurn();
    const r = tdCurRoute(), P = tdPads().map((p) => ({ ...p, c: cov(p, r, 105) })).sort((a, b) => b.c - a.c).slice(0, Math.max(8, wieze.length));
    for (let i = P.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
    wieze.forEach(([k, l, bad], i) => TD.towers.push({ k, x: P[i].x, y: P[i].y, lv: l, rk: 0, cd: 0.2, stun: 0, aim: -1.57, anim: 0, spent: 0, bad }));
    for (const w of TD.towers) if (w.k === 'lam') w.zap = tdStat(w, 'zap'); // zapas z przerwy
    L = { z: 0, b: 0, xz: 0, xb: 0 };
    tdStartWave();
    let H = 0, B = 0;
    for (const [t, , m] of TD.queue) { const h = TD_EN[t].hp * tdHpMul(M, t, nr - 1) * (m || 1); TD_EN[t].boss ? (B += h) : (H += h); }
    for (let i = 0; TD.mode === 'wave' && i < 60 * 300; i++) { tdSim(1 / 60); TD.rings = []; }
    M.hpMul = hp;
    const o = { ...L, H, B }; L = null; TD = { mode: 'select' };
    return o;
  };
};

(async()=>{
 const FAL=[1,2,3,4,5,6,7,8], jobs=[],W={};
 const strona=async b=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});await p.goto('file://'+path);if(O.tw)await p.evaluate(tw=>{for(const t in tw)Object.assign(TD_TOWERS[t],tw[t])},O.tw);await p.evaluate(wStronie);return p};
 const b0=await chromium.launch(),p0=await strona(b0);
 const T=await p0.evaluate(()=>Object.fromEntries(TD_TORD.map(k=>[k,{n:TD_TOWERS[k].n,c:TD_TOWERS[k].cost,d:TD_TOWERS[k].dmg[0],r:TD_TOWERS[k].rate[0]}])));await b0.close();
 for(const k of O.k||Object.keys(T))for(let lv=0;lv<4;lv++)jobs.push([k,lv]);
 await Promise.all(Array.from({length:os.cpus().length},async()=>{const b=await chromium.launch(),p=await strona(b);for(let j;(j=jobs.shift());){const[k,lv]=j;
  const r=await p.evaluate(({k,lv,N,FAL,ile})=>FAL.map(f=>{let z=0,H=0;for(let s=1;s<=N;s++){const x=fala(lv,Array(ile).fill([k,0,1]),f,s,1);z+=x.z;H+=x.H}return z/H}),{k,lv,N,FAL,ile:O.ile||1});
  (W[k]=W[k]||[]).push(r)}await b.close()}));
 const out=Object.keys(W).map(k=>{const a=FAL.map((_,i)=>W[k].reduce((s,r)=>s+r[i],0)/W[k].length);return{k,...T[k],a,m:a.reduce((x,y)=>x+y)/a.length}}).sort((a,b)=>b.m-a.m);
 console.log('wieza koszt dmg rate dmg/s | fale 1..8 % zdrowia | srednia | na 100 monet');
 for(const o of out)console.log(o.n.padEnd(20),String(o.c).padStart(4),String(o.d).padStart(4),String(o.r).padStart(5),(o.d/o.r).toFixed(1).padStart(6),'|',o.a.map(x=>String(Math.round(100*x)).padStart(3)).join(' '),'|',(100*o.m).toFixed(0).padStart(3),'|',(1e4*o.m/o.c).toFixed(0));
})();