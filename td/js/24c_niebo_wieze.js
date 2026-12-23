// 24c_niebo_wieze.js — Little Bean Defense, Podniebne Królestwo: pięć wież lokacji (krok 5, 7.12.2026).
// Każda wieża ma jedną wyraźną zasadę i 4 poziomy (lvMax); poziomy 2–3 za monety, 4. za monety i TD_MASTER_EN energii ◆.
// Na 4. poziomie (mistrz, tdMaster) dostaje małą premię – opis w polu lv4.
// Działanie: tdSkyFire (woła je tdFire w 25). Altana to aura – liczy ją tdAuras (25b).
// Rysunki: 28h_niebo_wieze_rys.js (SKY_TW). Stare podwodne wieże usunięte (krok 5) – są w historii gita.
// Pola: cost – cena, up – ulepszenia [monety, energia], tablice statystyk po jednej wartości na poziom.
// Energia ◆ za 4. poziom (mistrza) – do ostatniej fali zbiera się 21◆ bez wymiany, czyli 7 mistrzów na 11 kręgów
const TD_MASTER_EN = 3;
const TD_TOWERS = {
  // Kryształowa – szybkie strzały w jeden cel: stwora najbliżej bazy
  kry: {
    n: "Kryształowa",
    d: "Szybkie kryształowe strzały w jednego stwora – tego, który jest najbliżej bazy. Bossy rani o 40% mocniej.",
    lvMax: 4,
    cost: 50,
    up: [
      [40, 0],
      [70, 0],
      [110, TD_MASTER_EN],
    ],
    dmg: [8, 12, 18, 26],
    rng: [88, 92, 96, 102],
    rate: [0.5, 0.46, 0.42, 0.38],
    pierce: [0, 0, 0, 1],
    lv4: "przebija pancerz",
  },
  // Gromu – piorun w stwora najbliżej bazy, przeskakuje na kolejne najbliższe (każdy przeskok słabszy)
  grom: {
    n: "Wieża gromu",
    d: "Piorun trafia stwora i przeskakuje na kolejne obok – każdy następny dostaje 70% obrażeń poprzedniego.",
    lvMax: 4,
    cost: 85,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [16, 24, 35, 50],
    rng: [92, 96, 100, 106],
    rate: [1.5, 1.4, 1.3, 1.2],
    chain: [3, 3, 3, 4],
    lv4: "piorun przeskakuje na 4 stwory",
  },
  // Wiatraczek – kręci się i spowalnia wszystkie stwory w zasięgu (nie rani)
  wia: {
    n: "Wiatraczek",
    d: "Kręci się i wieje pod wiatr – wszystkie stwory w zasięgu idą wolniej. Sam nie rani, pomaga innym wieżom.",
    lvMax: 4,
    cost: 65,
    up: [
      [45, 0],
      [75, 0],
      [120, TD_MASTER_EN],
    ],
    dmg: [0, 0, 0, 0],
    rng: [84, 90, 96, 104],
    rate: [0.25, 0.25, 0.25, 0.25],
    slow: [0.7, 0.65, 0.6, 0.55],
    weak: [0, 0, 0, 0.15],
    lv4: "stwory w zasięgu dostają +15% obrażeń",
  },
  // Altana – wsparcie: wieże w zasięgu strzelają szybciej (dwie altany się nie sumują – działa silniejsza)
  alt: {
    n: "Altana",
    d: "Wsparcie: sama nie strzela, ale wieże w jej zasięgu strzelają szybciej. Dwie altany się nie sumują (działa silniejsza).",
    lvMax: 4,
    aura: 1,
    cost: 80,
    up: [
      [60, 0],
      [95, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [0, 0, 0, 0],
    rng: [130, 138, 146, 156],
    rate: [1, 1, 1, 1],
    haste: [0.2, 0.23, 0.26, 0.3],
    amp: [0, 0, 0, 0.1],
    lv4: "wieże w zasięgu zadają +10% obrażeń",
  },
  // Podmuch – silny wiatr cofa zwykłe stwory po trasie; ciężkie (3+ życia, bossy) tylko spowalnia
  pod: {
    n: "Podmuch",
    d: "Silny podmuch cofa stwora najbliżej bazy kawałek do tyłu. Ciężkich stworów nie przesunie – tylko je spowalnia.",
    lvMax: 4,
    cost: 75,
    up: [
      [50, 0],
      [85, 0],
      [130, TD_MASTER_EN],
    ],
    dmg: [8, 12, 17, 24],
    rng: [86, 90, 95, 100],
    rate: [2, 1.85, 1.7, 1.55],
    kb: [60, 70, 80, 90],
    hslow: [0.6, 0.55, 0.5, 0.45],
    lv4: "podmuch cofa też stwory tuż obok",
  },
};
// Kolejność w menu budowy
const TD_TORD = ["kry", "grom", "wia", "alt", "pod"];
// Czy wieża jest mistrzem (ostatni, 4. poziom) – wtedy działa premia lv4
function tdMaster(w) {
  return w.lv >= TD_TOWERS[w.k].lvMax - 1;
}
let TD_KRY_BOSS = 1.4; // Kryształowa rani bossy o tyle mocniej
const TD_GROM_JUMP = 0.7, // każdy przeskok pioruna: 70% obrażeń poprzedniego
  TD_GROM_HOP = 70, // najdalszy przeskok
  TD_POD_NEAR = 32, // mistrz Podmuchu: promień „tuż obok”
  TD_WIA_LAST = 1.5; // spowolnienie Wiatraczka trwa jeszcze tyle s po wyjściu z zasięgu
// Ciężki stwór (Podmuch go nie cofa): 3+ życia albo boss
const tdHeavy = (e) => !!TD_EN[e.t].boss || TD_EN[e.t].lives >= 3;
// Strzał wieży lokacji; zwraca true, gdy wieża zadziałała (wtedy czeka rate s)
function tdSkyFire(w) {
  const range = tdStat(w, "rng"),
    tx = w.x,
    ty = w.y - 12,
    master = tdMaster(w),
    inR = (e) => e.hp > 0 && Math.hypot(e.x - tx, e.y - ty) <= range;
  if (w.k === "wia") {
    // Wiatraczek: co 0,25 s spowalnia wszystkich w zasięgu
    const list = TD.enemies.filter(inR);
    if (!list.length) return false;
    const f = tdStat(w, "slow"),
      wk = tdStat(w, "weak");
    for (const e of list) {
      tdSlow(e, f, TD_WIA_LAST); // wiatr trzyma jeszcze chwilę po wyjściu z zasięgu
      if (wk) (e.wk = Math.max(e.wk || 0, 0.4)), (e.wkF = Math.max(e.wkF || 0, wk));
    }
    w.anim = 1;
    tdSfx("wia");
    return true;
  }
  // Pozostałe celują w stwora najbliżej bazy; stwory, które i tak zginą od pocisków w locie (e.pend), na końcu
  const cand = TD.enemies.filter((e) => inR(e)).map((e) => [e.d - e.route.len - ((e.pend || 0) >= e.hp ? 1e6 : 0), e]);
  if (!cand.length) return false;
  cand.sort((a, b) => b[0] - a[0]);
  const target = cand[0][1],
    dmg = tdStat(w, "dmg"); // premię altany (bD) dolicza tdHit
  w.aim = Math.atan2(target.y - ty, target.x - tx);
  w.anim = 1;
  if (w.k === "kry") {
    tdShot({ k: "kr", x: tx, y: ty - 6, tgt: target, src: w, sp: 320, dmg: dmg * (TD_EN[target.t].boss ? TD_KRY_BOSS : 1), pc: !!tdStat(w, "pierce") });
    tdSfx("kr");
  } else if (w.k === "grom") {
    // Piorun: przeskakuje na najbliższego jeszcze nietrafionego stwora (do TD_GROM_HOP px)
    const list = [target],
      n = tdStat(w, "chain");
    let cur = target;
    while (list.length < n) {
      let nx = null,
        nd = TD_GROM_HOP;
      for (const e of TD.enemies) {
        if (e.hp <= 0 || list.includes(e)) continue;
        const d = Math.hypot(e.x - cur.x, e.y - cur.y);
        if (d < nd) (nd = d), (nx = e);
      }
      if (!nx) break;
      list.push(nx);
      cur = nx;
    }
    let px = tx,
      py = w.y + tdTopK() * skyGromTip(Math.min(w.lv, 3)), // spod burzowej chmurki (28h)
      d = dmg;
    for (const e of list) {
      TD.rings.push({ k: "beam", x: px, y: py, x2: e.x, y2: e.y, t: 0, max: 0.3, c: "grom" });
      (px = e.x), (py = e.y);
      tdHit(e, d, false, false, w);
      d *= TD_GROM_JUMP;
    }
    tdSfx("st");
  } else if (w.k === "pod") {
    // Podmuch: cofa stwora (mistrz – także stwory tuż obok); ciężkie tylko spowalnia
    const list = master ? TD.enemies.filter((o) => o.hp > 0 && Math.hypot(o.x - target.x, o.y - target.y) < TD_POD_NEAR) : [target],
      kb = tdStat(w, "kb");
    for (const e of list) {
      tdHit(e, dmg, false, false, w);
      if (e.hp <= 0) continue;
      if (tdHeavy(e)) tdSlow(e, tdStat(w, "hslow"), 1.5);
      else tdKnock(e, kb);
    }
    TD.rings.push({ k: "gej", x: target.x, y: target.y, r: master ? TD_POD_NEAR : 18, t: 0, max: 0.6 });
    tdFx(target.x, target.y, "#E6F9FF", 8, true);
    tdSfx("pod");
  }
  return true;
}
// Ikonki statystyk w menu budowy dla wież lokacji (woła je tdChips w 26d). Pola id takie same na każdym poziomie,
// żeby przy ulepszaniu było widać „stara → nowa”. Na 4. poziomie korona „mistrz”.
function tdSkyChips(k, lv) {
  const t = TD_TOWERS[k],
    v = (key) => (t[key] ? t[key][lv] : 0),
    out = [],
    add = (id, i, txt) => out.push({ id, i, v: String(txt) }),
    pc = (f) => Math.round(100 - 100 * f);
  if (k === "wia") {
    add("rng", "◎", v("rng"));
    add("slow", "🐌", "−" + pc(v("slow")) + "%");
    add("last", "⌛", "+" + tdNum(TD_WIA_LAST) + " s");
    if (v("weak")) add("weak", "💢", "+" + Math.round(100 * v("weak")) + "%");
  } else if (k === "alt") {
    add("rng", "◎", v("rng"));
    add("haste", "⏱", "przerwa −" + Math.round(100 * v("haste")) + "%");
    if (v("amp")) add("amp", "⚔", "+" + Math.round(100 * v("amp")) + "%");
  } else {
    add("dmg", "⚔", v("dmg"));
    add("rate", "⏱", tdNum(v("rate")) + " s");
    add("rng", "◎", v("rng"));
    if (v("chain")) add("chain", "⚡", "×" + v("chain"));
    if (v("kb")) add("kb", "↩", v("kb"));
    if (v("hslow")) add("hslow", "🐌", "ciężkie −" + pc(v("hslow")) + "%");
    if (k === "pod" && lv >= 3) add("near", "↔", "także obok");
    if (v("pierce")) add("pierce", "🛡", "przebija");
  }
  if (lv >= t.lvMax - 1) add("leg", "👑", "mistrz");
  return out;
}
