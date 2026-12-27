// Little Bean Defense: ile bije każda wieża z osobna i ile daje obronie (pomiar do docs/td/balans.md, „Ile bije każda wieża”).
// Użycie: node docs/narzedzia/lbd_ile_bije.js '<json>', np. '{"N":6,"k":["pie","soc"],"tw":{"pie":{"dmg":[8,12,17,24,28]}}}'
// N – ile losowych ustawień na mapę, k – które wieże (bez pola wszystkie), W – ile przeglądarek naraz, tw – zmienione statystyki wież, js – kod wykonany przed pomiarem, od – od którego losowania zacząć, bezZesp:1 – bez pomiaru zespołu, json:1 – wynik jako JSON.
// SAMA: pięć takich samych wież na losowych pięciu z ośmiu najlepszych kręgów, bez kart, ulepszeń i obłoku. W kolumnach część zdrowia zwykłych stworów, którą zabrały:
//   f6p1 – fala 6, poziom 1; f11p2; f14p3; f18p3; f20A, f20B – fala 20, poziom 4, obie drogi. BOSS – część zdrowia bossów w falach 19 i 20 (poziom 3, bossów jest wtedy 3–5 naraz).
// ZESPÓŁ: do pięciu wież (Kryształowa, Gromu, Akwarium, Różana, Lampiony, poziom 3) dochodzą dwie badane, fale 14, 17 i 20, stwory mają ×K zdrowia, żeby obrona nie zabijała wszystkiego.
//   Liczba: o ile procent więcej zdrowia zabrała cała obrona niż sama piątka. To uczciwa miara dla wież, które pomagają innym. „w tym sama” – ile z tego zadały badane wieże.
const { chromium } = require('playwright'), os = require('os'), path = require('path').join(__dirname, '../../td/index.html');
const O = JSON.parse(process.argv[2] || '{}'), N = O.N || 6, K = O.K || 1.6;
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
(async () => {
  const PR = [['f6p1', 6, 0], ['f11p2', 11, 1], ['f14p3', 14, 2], ['f18p3', 18, 2], ['f19p3', 19, 2], ['f20p3', 20, 2], ['f20A', 20, 3], ['f20B', 20, 4]], BAZA = ['kry', 'grom', 'akw', 'roz', 'lam'];
  const jobs = [], wyn = {};
  let lista;
  const strona = async (b) => {
    const p = await b.newPage();
    p.on('pageerror', (e) => console.log('ERR', e.message));
    await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    await p.goto('file://' + path);
    if (O.js) await p.evaluate((c) => (0, eval)(c), O.js);
    if (O.tw) await p.evaluate((tw) => { for (const t in tw) Object.assign(TD_TOWERS[t], tw[t]); }, O.tw);
    await p.evaluate(wStronie);
    return p;
  };
  const b0 = await chromium.launch(), p0 = await strona(b0);
  lista = O.k || (await p0.evaluate(() => TD_TORD));
  const nazwy = await p0.evaluate(() => Object.fromEntries(Object.entries(TD_TOWERS).map(([k, t]) => [k, [t.n, t.cost + ((t.up || []).slice(0, 2).reduce((s, u) => s + (u ? u[0] : 0), 0))]])));
  await b0.close();
  for (const k of [...lista, '-']) for (let lv = 0; lv < 4; lv++) jobs.push([k, lv]);
  await Promise.all(Array.from({ length: O.W || os.cpus().length }, async () => {
    const b = await chromium.launch(), p = await strona(b);
    for (let j; (j = jobs.shift()); ) {
      const [k, lv] = j;
      const r = await p.evaluate(({ k, lv, N, PR, BAZA, K, zesp, od }) => {
        const o = {};
        if (k !== '-') for (const [id, nr, l] of PR) o[id] = Array.from({ length: N }, (_, s) => fala(lv, Array(5).fill([k, l, 1]), nr, s + 1 + od, 1));
        const bz = BAZA.map((q) => [q, 2, 0]);
        // badane stoją zawsze na tych samych kręgach (6. i 7. w kolejności), piątka też
        if (zesp) for (const nr of [14, 17, 20]) o['z' + nr] = Array.from({ length: N }, (_, s) => fala(lv, k === '-' ? bz : [...bz, [k, 2, 1], [k, 2, 1]], nr, s + 1 + od, K));
        return o;
      }, { k, lv, N, PR, BAZA, K, zesp: !O.bezZesp, od: O.od || 0 });
      for (const id in r) ((wyn[k] = wyn[k] || {})[id] = wyn[k][id] || []).push(...r[id].map((x) => ({ ...x, lv })));
    }
    await b.close();
  }));
  const sr = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length, pr = (x) => String(Math.round(100 * x)).padStart(3) + '%';
  const out = lista.map((k) => {
    const w = wyn[k], z = Object.fromEntries(PR.map(([id]) => [id, sr(w[id], (x) => x.z / x.H)]));
    const boss = sr([...w.f19p3, ...w.f20p3], (x) => x.b / x.B), bossA = sr(w.f20A, (x) => x.b / x.B), bossB = sr(w.f20B, (x) => x.b / x.B);
    let zesp = 0, sama = 0;
    if (!O.bezZesp) for (const id of ['z14', 'z17', 'z20']) { const a = wyn['-'][id], S = sr(a, (x) => (x.z + x.b) / (x.H + x.B)); zesp += (sr(w[id], (x) => (x.z + x.b) / (x.H + x.B)) / S - 1) / 3; sama += sr(w[id], (x) => (x.xz + x.xb) / (x.H + x.B)) / S / 3; }
    return { k, n: nazwy[k][0], koszt: nazwy[k][1], ...z, boss, bossA, bossB, zesp, sama, sred: (z.f11p2 + z.f14p3 + z.f18p3) / 3 };
  }).sort((a, b) => b.sred - a.sred);
  if (O.json) return console.log(JSON.stringify(out));
  if (!O.bezZesp) console.log('piątka sama zabiera:', ['z14', 'z17', 'z20'].map((id) => pr(sr(wyn['-'][id], (x) => (x.z + x.b) / (x.H + x.B)))).join(' '));
  console.log('wieża'.padEnd(20), 'koszt', 'f6p1 f11p2 f14p3 f18p3 f20A f20B | boss p3 4A 4B | zespół (w tym sama)');
  for (const o of out) console.log(o.n.padEnd(20), String(o.koszt).padStart(4), [o.f6p1, o.f11p2, o.f14p3, o.f18p3, o.f20A, o.f20B].map(pr).join('  '), '|', [o.boss, o.bossA, o.bossB].map(pr).join(' '), '|', '+' + pr(o.zesp), pr(o.sama));
})();
