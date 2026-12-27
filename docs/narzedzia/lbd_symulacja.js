// Balans Little Bean Defense: gracz-automat (lbd_automat.js, Playwright, bez rysowania), gry liczone naraz na wszystkich rdzeniach.
// Użycie: node docs/narzedzia/lbd_symulacja.js '<json>', np. '{"N":6,"cases":[{"n":"M3","lv":2,"mods":[{"hpMul":1.4}]}]}'
// cases: n – nazwa, q – dopisek adresu, lv – numer mapy od 0, mods – zmienione pola mapy (każdy wpis to osobna próba)
//   w mods także: tw – statystyki wież {"grom":{"dmg":[16,24,35,50]}}, kb – Kryształowa na bossy, st – stałe z 24 {"TD_SEN":0.2,"TD_KUB":0.3}, kubX – gdzie na dywaniku (x) stwór dostaje kubraczek
// plans: gk, g, k, o, os, ol, oj (sam Piecyk, Soczewka, Lampiony, Jajo), og (cztery wieże ognia), woda wd, wm, wa, wb (sama Deszczowa, Muszla, Akwarium, Bańki), wo (cztery), ziemia zr, zm, zc, zk (sama Różana, Moździerz, Muchomor, Kret), zi (cztery), lód lk, lg, lb, ld (Śnieżna kula, Lodziarnia, Bałwanek, cztery), powietrze ps, pd, pw (Sterowiec, Dzwonki, cztery), grom gm, gs, gc, gr (Magnes, Słoik z Wieżą gromu, Cewki, cztery), nw (mieszana z nowych, bez łączenia), nm (nw z kilkoma dawnymi, łączy się), nl (nowe z partnerami, wszystkie połączenia z 24r), pl, pz, pb, pk, pp, pt (po jednym: lawina, zimowa altana, balon, karuzela, plazma, latawiec), wsz (wszystkie sześć żywiołów), now (bez wody i ziemi), mix, sup, roz (wszystkie żywioły), mad (wieża pod zapowiedzianą falę); skills: 0 początkujący, 1 przeciętny, 2 dobry; N – ile losowań; W – ile przeglądarek naraz
// loss:1 – 1000 żyć i średnia liczba straconych (dokładniejsze niż % wygranych przy porównaniach); hist:1 – straty w każdej fali; geo:1 – długość trasy i zasięg kręgów
// merge:1 – łączy wieże, br:1 – druga droga 4. poziomu, inf:1 – dalej po wygranej, do setnej fali (wygrana = setna fala); log:1 – stan gry co 10 fal; js – kod wykonany przed grą, np. "TD_FAR_HP=[0.05,0.001]" (też w mods)
// max – z inf:1: gra kończy się po tej fali, a „wygrane” to gry, które do niej dotrwały; drzewko Ulepszeń: js np. "for(const k of ['ogn','prd'])for(let j=1;j<5;j++)TDS.drz[k+j]=1" (gałęzie w 33d)
// bezObl:1 – bot nie używa obłoku myszki; wiatr:1 – bot łapie wiatr na Wietrznej łące (35b)
// kup – wędrowny kupiec (38), też w mods: 0 – bot nie kupuje, 1 – kupuje przed ulepszaniem wież, 2 – z tego, co zostanie; kupT – tylko ten towar (np. "koc")
// odk:1 – wieże dochodzą po kolei jak w pierwszej grze (TD_ODK, 24i)
// czas:1 – średni czas fali [s] i użycia obłoku na falę: fale 1–7, 8–14, 15–20, 21+
// Wynik: 80%(6ż)[f20] = wygrane, średnio zostaje 6 żyć, przegrane średnio w fali 20.
const { chromium } = require('playwright'), os = require('os'), path = require('path').join(__dirname, '../../td/index.html');
const automat = require('./lbd_automat.js');
const O = JSON.parse(process.argv[2] || '{}'), N = O.N || 6;
const avg = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length;

async function pageFor(b, c, mod) {
  const p = await b.newPage();
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  if (mod.st) await p.route('**/24_podwodna_dane.js*', async (r) => {
    let t = require('fs').readFileSync(require('path').join(__dirname, '../../td/js/24_podwodna_dane.js'), 'utf8');
    for (const k in mod.st) { const u = t.replace(new RegExp(`\\b${k} = [\\d.]+`), `${k} = ${mod.st[k]}`); if (u === t && !t.includes(`${k} = ${mod.st[k]}`)) throw new Error('Nie ma stałej ' + k); t = u; }
    await r.fulfill({ body: t, contentType: 'text/javascript' });
  });
  await p.goto('file://' + path + (c.q || ''));
  if (mod.js || O.js) await p.evaluate((c) => (0, eval)(c), [O.js, mod.js].filter(Boolean).join(';')); // np. zmiana TD_FAR_HP
  await p.evaluate(automat, { br: O.br || 0, merge: O.merge || 0, inf: O.inf || 0, log: O.log || 0, bezObl: O.bezObl || 0, wiatr: O.wiatr || 0, max: O.max, kubX: mod.kubX, odk: O.odk || 0, kup: mod.kup === undefined ? O.kup || 0 : mod.kup, kupT: mod.kupT });
  return p;
}
const geo = (lv) => {
  tdStart(lv);
  const czas = (r) => Math.round(r.pts.reduce((s, q, i) => (i ? s + (q.d - r.pts[i - 1].d) / ({ "+": 1.6, "-": 0.6, b: 2, s: 0.85 }[q.k] || 1) : 0), 0));
  return [TD.routeA, TD.routeB].filter(Boolean).map((r) => { const k = tdPads().map((p) => Math.round(cov(p, r, 95))); return `droga ${Math.round(r.len)} px, czas ${czas(r)}, kręgi ${k} = ${k.reduce((x, y) => x + y)}`; });
};
function opis(R) {
  if (O.loss) return avg(R, (r) => r.hist.reduce((a, x) => a + x, 0)).toFixed(1);
  const ok = (r) => r.win || (O.max && r.w >= O.max && r.lives > 0), w = R.filter(ok), l = R.filter((r) => !ok(r));
  return `${Math.round((100 * w.length) / R.length)}%` + (w.length ? `(${Math.round(avg(w, (r) => r.lives))}ż)` : '') + (l.length ? `[f${avg(l, (r) => r.w).toFixed(0)}]` : '') + (R.some((r) => r.stall) ? 'STALL' : '');
}
(async () => {
  // zadanie = jeden plan i jeden gracz; długie serie dzielone po 5 losowań
  const rows = [], jobs = [];
  for (const c of O.cases) for (const mod of c.mods || [{}]) for (const sw of c.sw || ['A']) {
    const row = { c, mod, sw, cells: [] };
    rows.push(row);
    for (const plan of O.plans || ['gk', 'g', 'k', 'mix', 'sup']) for (const skill of O.skills || [0, 1, 2]) {
      const cell = { plan, skill, R: [], nm: 0 };
      row.cells.push(cell);
      for (let s = 0; s < N; s += 5) jobs.push({ row, cell, from: s, n: Math.min(5, N - s) });
    }
  }
  const work = async () => {
    const b = await chromium.launch();
    let p, last;
    for (let j; (j = jobs.shift()); ) {
      const { c, mod, sw } = j.row, key = (c.q || '') + JSON.stringify(mod);
      if (key !== last) { if (p) await p.close(); p = await pageFor(b, c, mod); last = key; }
      const { st, kubX, js, kup, kupT, ...m } = mod;
      if (O.loss) m.lives = 1000;
      const r = await p.evaluate(({ o, from, n }) => { window.NM = 0; const R = Array.from({ length: n }, (_, i) => run({ ...o, seed: from + i + 1 })); return { R, nm: window.NM }; }, { o: { lv: c.lv, plan: j.cell.plan, skill: j.cell.skill, sw, mod: m }, from: j.from, n: j.n });
      r.R.forEach((x, i) => (j.cell.R[j.from + i] = x));
      j.cell.nm += r.nm;
    }
    await b.close();
  };
  if (O.geo) { const b = await chromium.launch(); for (const c of O.cases) { const p = await pageFor(b, c, {}); console.log(c.n, (await p.evaluate(geo, c.lv)).join('\n   ')); } await b.close(); }
  await Promise.all(Array.from({ length: O.W || os.cpus().length }, work));
  for (const { c, mod, sw, cells } of rows) {
    if (O.hist) for (const { plan, skill, R } of cells) console.log(plan, skill, sw, R.map((r) => r.hist.join(' ') + ' |' + r.tot + 's').join('\n   '));
    if (O.czas) for (const { plan, skill, R } of cells) console.log(plan + skill, [[0, 7], [7, 14], [14, 20], [20, 200]].map(([a, b]) => {
      const t = R.flatMap((r) => r.wt.slice(a, b)), u = R.flatMap((r) => r.ob.slice(a, b));
      return t.length ? `${avg(t, (x) => x).toFixed(0)}s/${avg(u, (x) => x).toFixed(1)}` : '-';
    }).join('  '));
    if (O.log) for (const { plan, skill, R } of cells) console.log(plan, skill, '\n  ' + R[0].log.join('\n  '), R[0].lk || '');
    console.log(c.n, JSON.stringify(mod), sw, O.merge ? 'łączeń: ' + cells.reduce((s, x) => s + x.nm, 0) : '', '\n   ', cells.map((x) => `${x.plan}${x.skill}:${opis(x.R)}`).join('  '));
  }
})();
