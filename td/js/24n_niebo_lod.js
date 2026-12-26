// 24n_niebo_lod.js — Little Bean Defense: trzy nowe wieże lodu (kul Śnieżna kula, gal Lodziarnia, blw Bałwanek): dane, moce i działanie. Kryształowa – 24c.
// Role zaakceptowane 25.12.2026 (docs/td/wieze.md). Każda robi coś innego:
//   kul – zbiera śnieg, a potem zamiecią zatrzymuje i rani cały krąg,
//   gal – kładzie na drodze śliskie plamy lodów (TD.plamy), które spowalniają każdego,
//   blw – oblepia jednego stwora śnieżkami (pola stwora sni, sniT), a ostatnia zmienia go w bryłę, która wybucha.
// Woła: tdSkyFire (24c) – OGN_FIRE, tdUpdShots (25) – TD_LOT, tdSim (25) – lodTick. Rysunki: 28ze.
Object.assign(TD_TOWERS, {
  kul: {
    n: "Śnieżna kula",
    d: "Zbiera śnieg, a potem robi zamieć: zatrzymuje i rani wszystkie stwory w zasięgu naraz. Pełna czeka chwilę, aż zbierze się ich więcej. Bossa tylko spowalnia.",
    lvMax: 4,
    cost: 90,
    up: [
      [65, 0],
      [105, 0],
      [155, TD_MASTER_EN],
    ],
    dmg: [20, 30, 43, 60, 50],
    rng: [106, 111, 116, 123, 123],
    rate: [5, 4.8, 4.6, 4.5, 2.7],
    stop: [0.9, 1, 1.1, 1.8, 1],
    lv4: "zamieć trzyma stwory prawie dwa razy dłużej",
    lv4b: "zbiera śnieg prawie dwa razy szybciej",
    way: ["Długa zima", "Zawieja"],
    wayI: ["czas", "szyb"],
  },
  gal: {
    n: "Lodziarnia",
    d: "Zrzuca na drogę gałki lodów. Każda zostawia śliską plamę, która rani i mocno spowalnia wszystkich, a stwór ślizga się jeszcze chwilę po zejściu z niej.",
    lvMax: 4,
    cost: 70,
    up: [
      [50, 0],
      [85, 0],
      [135, TD_MASTER_EN],
    ],
    dmg: [10, 14, 18, 24, 26],
    rng: [110, 115, 120, 127, 127],
    rate: [3, 2.9, 2.8, 2.8, 2.7],
    area: [26, 27, 28, 30, 30], // promień plamy
    slow: [0.68, 0.67, 0.66, 0.65, 0.5],
    pln: [3, 3, 3, 6, 3], // ile plam najwyżej leży
    plr: [1, 1, 1, 2, 1], // ile gałek naraz
    pls: [8, 8, 8, 8, 9], // ile s leży plama
    lv4: "zrzuca po dwie gałki i ma dwa razy więcej plam",
    lv4b: "plamy spowalniają dużo mocniej",
    way: ["Dwie gałki", "Lodowisko"],
    wayI: ["dwa", "wol"],
  },
  blw: {
    n: "Bałwanek",
    d: "Rzuca śnieżkami w jednego stwora, aż go oblepi. Piąta śnieżka zmienia go w bryłę śniegu, która wybucha i rani też stwory obok. Bossa bryła tylko spowalnia.",
    lvMax: 4,
    cost: 80,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [7, 10, 14, 20, 18],
    rng: [112, 117, 122, 129, 129],
    rate: [0.6, 0.58, 0.55, 0.52, 0.52],
    ile: [5, 5, 5, 5, 3], // po ilu śnieżkach bryła
    bry: [4.5, 4.5, 4.5, 7.5, 4], // bryła rani tyle razy mocniej niż śnieżka
    area: [40, 42, 44, 58, 46],
    stop: [0.8, 0.9, 1, 1.2, 1],
    lv4: "wielka bryła bije mocniej i w większym kręgu",
    lv4b: "do bryły wystarczą trzy śnieżki",
    way: ["Wielka bryła", "Szybkie lepienie"],
    wayI: ["moc", "szyb"],
  },
});
Object.assign(TD_MOCE, {
  kul: {
    2: mocZnak(0.12, "Kruchy lód"),
    3: ["chl", [0.7, 3], "Szron", "Po zamieci stwór jeszcze przez 3 s idzie o 30% wolniej"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  gal: {
    2: ["pos", 0.35, "Ostra posypka", "Plama co sekundę rani wszystkich, którzy na niej stoją, za 35% obrażeń"],
    3: ["psl", 0.4, "Poślizg", "Stwór, który pierwszy raz wejdzie na plamę, przewraca się i stoi 0,4 s"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  blw: {
    2: mocChl(0.75, "Zimno w łapki"),
    3: ["sop", [4, 1.5], "Sople", "Z wybuchającej bryły lecą 4 sople w stwory trochę dalej, każdy rani półtora raza mocniej niż śnieżka"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
});
Object.assign(TD_OBIE, { pln: 1, plr: 1, pls: 1, ile: -1, bry: 1 });
const KUL_CZEKA = 2, // tyle s pełna kula czeka na większą grupę
  PLA_PO = 1.6, // tyle s po zejściu z plamy stwór się jeszcze ślizga
  GAL_LOT = 0.5,
  SNI_SP = 260,
  SNI_T = 5; // po tylu s bez trafienia śnieg opada

// Gdzie stwór e będzie za t s
function tdZa(e, t, o) {
  const p = { t: e.t, route: e.route, d: Math.min(e.route.len, e.d + tdEnemySpeed(e) * t + (o || 0)), seg: 0 };
  tdPosAt(p);
  return p;
}
Object.assign(OGN_FIRE, {
  kul(w, inR) {
    const list = TD.enemies.filter(inR);
    if (!list.length) return ((w.czk = 0), false);
    w.czk = (w.czk || 0) + 0.05; // tdSim pyta ponownie co 0,05 s
    if (list.length < 3 && !list.some(tdHeavy) && w.czk < KUL_CZEKA) return false;
    w.czk = 0;
    for (const e of list) {
      tdHit(e, tdStat(w, "dmg"), false, true, w);
      if (e.hp > 0) tdStop(e, tdStat(w, "stop"));
    }
    TD.rings.push({ k: "zamc", x: w.x, y: w.y - 12, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.9 });
    w.anim = 1.5;
    tdSfx("kul");
    return true;
  },
  gal(w, inR, tx, ty) {
    const P = (TD.plamy = TD.plamy || []),
      brak = tdStat(w, "pln") - P.filter((q) => q.w === w).length,
      r = tdStat(w, "area");
    if (brak <= 0) return false;
    let n = 0;
    for (const e of wodKolej(TD.enemies.filter(inR))) {
      if (e.jmp > 0 || e.pch > 0) continue;
      const p = tdZa(e, GAL_LOT, r * 0.7);
      if (P.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 1.5 * r)) continue;
      P.push({ w, x: p.x, y: p.y + 4, x0: rchPkt(w, 0, -36)[0], y0: rchPkt(w, 0, -36)[1], r, lot: GAL_LOT, t: 0, max: tdStat(w, "pls"), byly: new Set(), sek: 0, c: w.smak || 0 });
      w.smak = ((w.smak || 0) + 1) % 3; // następna gałka na wierzchu ma inny smak
      if (!n) w.aim = Math.atan2(p.y - ty, p.x - tx);
      if (++n >= Math.min(brak, tdStat(w, "plr"))) break;
    }
    if (!n) return false;
    w.anim = 1;
    tdSfx("gal");
    return true;
  },
  blw(w, inR, tx, ty) {
    // trzyma cel, dopóki stwór żyje i jest w zasięgu
    let e = w.cel;
    if (!e || !inR(e) || (e.pend || 0) >= e.hp + (e.kubS || 0)) {
      const l = wodKolej(TD.enemies.filter(inR));
      e = l.find((q) => !((q.pend || 0) >= q.hp + (q.kubS || 0))) || l[0];
    }
    if (!e) return false;
    w.cel = e;
    w.aim = Math.atan2(e.y - ty, e.x - tx);
    tdShot({ k: "snk", x: tx + 12 * tdTopK(), y: w.y - 30 * tdTopK(), tgt: e, src: w, sp: SNI_SP, dmg: tdStat(w, "dmg"), wyl: rchPkt(w, Math.cos(w.aim) < 0 ? -18 : 18, -28) });
    w.anim = 1;
    tdSfx("blw");
    return true;
  },
});
// Śnieżka w locie; zwraca true, gdy zniknęła
function snkLot(s, dt) {
  const e = s.tgt;
  if (!e || e.hp <= 0) return true;
  const dx = e.x - s.x,
    dy = e.y - s.y,
    dist = Math.hypot(dx, dy) || 1;
  if (dist > 8) {
    const k = Math.min(dist, s.sp * dt) / dist;
    ((s.x += dx * k), (s.y += dy * k));
    return false;
  }
  e.pend = Math.max(0, (e.pend || 0) - s.dmg);
  const w = s.src;
  tdHit(e, s.dmg, false, false, w);
  tdFx(e.x, e.y, "#FFFFFF", 4);
  e.sni = (e.sniT > 0 ? e.sni : 0) + 1;
  e.sniT = SNI_T;
  if (e.sni >= tdStat(w, "ile")) snkBryla(e, w);
  return true;
}
// Stwór oblepiony śniegiem: bryła wybucha
function snkBryla(e, w) {
  const r = tdStat(w, "area"),
    d = tdStat(w, "dmg") * tdStat(w, "bry"),
    traf = tdNear(e.x, e.y, r),
    sop = tdMoc(w, "sop"),
    { x, y } = e;
  e.sni = e.sniT = 0;
  for (const o of traf) tdHit(o, d, false, false, w);
  if (e.hp > 0) tdStop(e, tdStat(w, "stop"));
  TD.rings.push({ k: "bryl", x, y: y - 4, r, t: 0, max: 0.55 });
  if (sop)
    for (const o of tdNear(x, y, 110)
      .filter((q) => !traf.includes(q))
      .slice(0, sop[0])) {
      TD.rings.push({ k: "sopl", x, y: y - 8, x2: o.x, y2: o.y - 6, t: 0, max: 0.3 });
      tdWtor(o, sop[1] * tdStat(w, "dmg"), w);
    }
  tdSfx("bryl");
}
TD_LOT.snk = snkLot;
// co krok gry: plamy lodów i topniejący śnieg
function lodTick(dt) {
  for (const e of TD.enemies) if (e.sniT > 0 && (e.sniT -= dt) <= 0) e.sni = 0;
  if (!TD.plamy || !TD.plamy.length) return;
  for (const q of TD.plamy) {
    if (q.lot > 0) {
      if ((q.lot -= dt) <= 0) tdSfx("plask");
      continue;
    }
    q.t += dt;
    const co = Math.floor(q.t) > q.sek && tdMoc(q.w, "pos");
    q.sek = Math.floor(q.t);
    for (const e of tdNear(q.x, q.y, q.r + 4)) {
      if (e.jmp > 0 || e.pch > 0) continue;
      tdSlow(e, tdStat(q.w, "slow"), PLA_PO);
      const d = tdStat(q.w, "dmg");
      if (!q.byly.has(e)) {
        q.byly.add(e);
        tdHit(e, d, false, false, q.w);
        const s = tdMoc(q.w, "psl");
        if (s && e.hp > 0 && !e.posl) ((e.posl = 1), tdStop(e, s), (e.ice = 0));
      } else if (co) tdWtor(e, co * d, q.w, true);
    }
  }
  TD.plamy = TD.plamy.filter((q) => q.t < q.max && TD.towers.includes(q.w) && q.w.k === "gal");
}
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  kul: (v) => `Zamieć co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń każdemu w zasięgu ${v("rng")} i zatrzymanie na ${tdNum(v("stop"))} s (bossa tylko spowalnia)`,
  gal: (v) =>
    `${v("plr") > 1 ? "Dwie gałki" : "Gałka"} co ${tdNum(v("rate"))} s, na drodze do ${v("pln")} plam na ${tdNum(v("pls"))} s · plama: ${v("dmg")} obrażeń i o ${Math.round(100 - 100 * v("slow"))}% wolniej · zasięg ${v("rng")}`,
  blw: (v) =>
    `Śnieżka co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń · ${v("ile") > 3 ? "piąta" : "trzecia"} robi bryłę: ${Math.round(v("dmg") * v("bry"))} obrażeń w kręgu ${v("area")} i zatrzymanie na ${tdNum(v("stop"))} s · zasięg ${v("rng")}`,
});
TD_STATY.push(
  { k: "pln", i: "🍦", f: String, n: "Plam na drodze", l: "plam na drodze", c: "#FFE3EA" },
  { k: "plr", i: "✚", f: (x) => "po " + x, n: "Gałek naraz", l: "gałek naraz", c: "#E4E6FA" },
  { k: "pls", i: "⌛", f: zwS, n: "Plama leży", l: "plama leży", c: "#E4E6FA" },
  { k: "ile", i: "⛄", f: String, n: "Śnieżek do bryły", l: "śnieżek do bryły", c: "#D9F4FD" },
  { k: "bry", i: "✹", f: (x) => "×" + tdNum(x), n: "Bryła mocniejsza", l: "bryła mocniejsza", c: "#FFE9DC" },
);
