// 24l_niebo_woda.js — Little Bean Defense: cztery wieże wody (des Deszczowa, mus Muszla, akw Akwarium, ban Bańki mydlane): dane, moce i działanie.
// Role zaakceptowane 25.12.2026 (docs/td/wieze.md). Każda robi coś innego:
//   des – moczy cały krąg; mokry stwór dostaje więcej od wież gromu i lodu (zyTraf, 24j; pola stwora mok, mokF, mokW),
//   mus – fala płynie drogą pod prąd: rani wszystkich po kolei i zmywa osłony (TD.fale),
//   akw – strumień w prostej linii tam, gdzie trafi najwięcej stworów,
//   ban – bańka unosi stwora, pęka i rani obok (TD.banki, pole stwora ban).
// Woła: tdSkyFire (24c) – OGN_FIRE, tdUpdShots (25) – TD_LOT, tdSim (25) – wodaTick. Rysunki: 28zc. Liczby na kartach nowych wież wody i ziemi: TD_STATY.
Object.assign(TD_TOWERS, {
  des: {
    n: "Deszczowa",
    d: "Pada na wszystkie stwory w zasięgu i je moczy. Mokry stwór przez kilka sekund dostaje więcej obrażeń od wież gromu i lodu, więc stawiaj ją obok nich.",
    lvMax: 4,
    cost: 75,
    up: [
      [55, 0],
      [90, 0],
      [140, TD_MASTER_EN],
    ],
    dmg: [4, 6, 9, 13, 13],
    rng: [108, 113, 118, 125, 125],
    rate: [1, 1, 1, 0.6, 1],
    mok: [0.2, 0.25, 0.3, 0.35, 0.6], // o tyle więcej od gromu i lodu
    moks: [3, 3, 3, 3, 3],
    lv4: "ulewa: pada prawie dwa razy częściej",
    lv4b: "mokre stwory dostają od gromu i lodu aż o 60% więcej",
    way: ["Ulewa", "Do suchej nitki"],
    wayI: ["szyb", "moc"],
  },
  mus: {
    n: "Muszla",
    d: "Co kilka sekund puszcza falę, która płynie drogą naprzeciw stworom. Rani wszystkie po kolei i zmywa z nich mgłę, tarcze i kubraczki.",
    lvMax: 4,
    cost: 95,
    up: [
      [65, 0],
      [110, 0],
      [160, TD_MASTER_EN],
    ],
    dmg: [14, 20, 28, 40, 40],
    rng: [112, 117, 122, 129, 129],
    rate: [4.6, 4.4, 4.2, 4, 4],
    dal: [200, 220, 240, 420, 260], // jak daleko płynie fala
    spy: [0, 0, 0, 0, 45], // o ile spycha lekkie stwory
    lv4: "fala płynie prawie dwa razy dalej",
    lv4b: "fala spycha lekkie stwory do tyłu",
    way: ["Długa fala", "Przypływ"],
    wayI: ["sze", "cof"],
  },
  akw: {
    n: "Akwarium",
    d: "Rybka strzela wodą daleko i w prostej linii. Strumień przebija wszystkie stwory po drodze, a rybka sama wybiera kierunek, w którym trafi ich najwięcej.",
    lvMax: 4,
    cost: 80,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [9, 14, 20, 27, 22],
    rng: [150, 156, 162, 215, 170],
    rate: [1.4, 1.35, 1.3, 1.2, 1.2],
    str: [1, 1, 1, 1, 2],
    lv4: "strumień sięga dużo dalej",
    lv4b: "dwie rybki strzelają w dwie strony naraz",
    way: ["Długi strumień", "Dwie rybki"],
    wayI: ["sze", "dwa"],
  },
  ban: {
    n: "Bańki mydlane",
    d: "Zamyka stwora w bańce i unosi na chwilę, a potem bańka pęka i rani też stwory obok. Ciężkich i bossów nie uniesie: na nich bańka pęka od razu.",
    lvMax: 4,
    cost: 85,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [14, 20, 29, 41, 33],
    rng: [110, 115, 120, 127, 127],
    rate: [1.8, 1.7, 1.6, 1.5, 1.5],
    area: [34, 36, 38, 44, 40],
    uno: [1.2, 1.3, 1.4, 1.6, 1.5], // ile s stwór wisi w bańce
    duz: [0, 0, 0, 1, 0],
    bnk: [1, 1, 1, 1, 2],
    lv4: "wielka bańka unosi też ciężkie stwory (oprócz bossów)",
    lv4b: "puszcza dwie bańki naraz",
    way: ["Wielka bańka", "Dwie bańki"],
    wayI: ["moc", "dwa"],
  },
});
Object.assign(TD_MOCE, {
  des: {
    2: ["kal", 2, "Kałuże", "Stwory schną dłużej: są mokre jeszcze o 2 s więcej"],
    3: mocChl(0.8, "Zimny deszcz"),
    5: mocZnak(0.12, "Przemoczenie"),
    6: mocLam(),
    7: mocObie(),
  },
  mus: {
    2: mocChl(0.7, "Mokry piasek"),
    3: ["per", 3, "Perła", "Pierwszy stwór trafiony falą dostaje 3 razy więcej obrażeń"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  akw: {
    2: mocKryt(4, 2.5),
    3: ["rozp", 0.15, "Rozpęd", "Każdy następny stwór trafiony tym samym strumieniem dostaje o 15% więcej, najwyżej o 60%"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  ban: {
    2: mocChl(0.7, "Śliskie mydło"),
    3: ["dro", [3, 0.4], "Drobne bańki", "Z pękniętej bańki wylatują 3 małe i ranią stwory trochę dalej za 40% obrażeń"],
    5: mocZnak(0.15, "Mydło w oczach"),
    6: mocLam(),
    7: mocObie(),
  },
});
Object.assign(TD_OBIE, { rate: -1, mok: 1, dal: 1, spy: 1, str: 1, uno: 1, duz: 1, bnk: 1 });
const TD_WOD = ["des", "mus", "akw", "ban", "stu"]; // wieże wody (stu – 24pb)
const MUS_SP = 190, // szybkość fali Muszli
  MUS_R = 25, // jak szeroko rani
  AKW_SZ = 13, // pół szerokości strumienia
  BAN_SP = 170;

// Stwory od najbliższego bazy
const wodKolej = (l) => l.sort((a, b) => b.d - b.route.len - (a.d - a.route.len));
// Najlepszy kierunek strumienia: { e – w kogo celuje, l – trafieni od najbliższego }; pomin – już trafieni drugim strumieniem
function akwLinia(list, tx, ty, zas, pomin) {
  let best = null;
  for (const c of list.filter((e) => !pomin.has(e)).slice(0, 12)) {
    const a = Math.atan2(c.y - ty, c.x - tx),
      ca = Math.cos(a),
      sa = Math.sin(a),
      l = [];
    for (const e of TD.enemies) {
      if (e.hp <= 0 || pomin.has(e)) continue;
      const dx = e.x - tx,
        dy = e.y - ty,
        wz = dx * ca + dy * sa;
      if (wz > 0 && wz <= zas && Math.abs(dy * ca - dx * sa) <= AKW_SZ) l.push([wz, e]);
    }
    if (!best || l.length > best.l.length) best = { a, l };
  }
  if (best) best.l = best.l.sort((a, b) => a[0] - b[0]).map((q) => q[1]);
  return best;
}
Object.assign(OGN_FIRE, {
  des(w, inR) {
    const list = TD.enemies.filter(inR);
    if (!list.length) return false;
    const m = tdStat(w, "mok"),
      s = tdStat(w, "moks") + (tdMoc(w, "kal") || 0),
      d = tdStat(w, "dmg");
    for (const e of list) {
      if (!(e.mok > 0) || m >= e.mokF) ((e.mokF = m), (e.mokW = w));
      e.mok = Math.max(e.mok || 0, s);
      tdHit(e, d, false, true, w);
    }
    w.anim = Math.max(w.anim, 0.7);
    TD.rings.push({ k: "desz", x: w.x, y: w.y - 12, r: tdStat(w, "rng") * (w.bR || 1), t: 0, max: 0.8 });
    tdSfx("des");
    return true;
  },
  mus(w, inR) {
    const e = wodKolej(TD.enemies.filter(inR))[0];
    if (!e) return false;
    const d = Math.min(e.route.len, e.d + 30);
    (TD.fale = TD.fale || []).push({ w, route: e.route, d, kon: Math.max(0, d - tdStat(w, "dal")), x: e.x, y: e.y, a: 0, byly: new Set() });
    const [mx, my] = rchPkt(w, 0, -13);
    TD.rings.push({ k: "chlus", x: mx, y: my, x2: e.x, y2: e.y, t: 0, max: 0.4 });
    w.anim = 1;
    tdSfx("mus");
    return true;
  },
  akw(w, inR, tx, ty) {
    const list = wodKolej(TD.enemies.filter(inR)),
      zas = tdStat(w, "rng") * (w.bR || 1),
      roz = tdMoc(w, "rozp") || 0,
      byly = new Set();
    if (!list.length) return false;
    for (let i = 0; i < tdStat(w, "str"); i++) {
      const s = akwLinia(list, tx, ty, zas, byly);
      if (!s) break;
      if (!i) w.aim = s.a;
      s.l.forEach((e, j) => (byly.add(e), tdHit(e, tdStat(w, "dmg") * (1 + Math.min(0.6, roz * j)), false, false, w)));
      TD.rings.push({ k: "stru", x: rchPkt(w, ...akwRurka(s.a))[0], y: rchPkt(w, ...akwRurka(s.a))[1], x2: tx + zas * Math.cos(s.a), y2: ty + zas * Math.sin(s.a), t: 0, max: 0.4 });
    }
    w.anim = 1;
    tdSfx("akw");
    return true;
  },
  ban(w, inR, tx) {
    // najpierw stwory, które da się unieść i nie wiszą już w bańce
    const wolny = (e) => (banUnosi(w, e) && !((e.pend || 0) >= e.hp) ? 0 : 1),
      list = wodKolej(TD.enemies.filter((e) => inR(e) && !(e.ban > 0))).sort((a, b) => wolny(a) - wolny(b));
    if (!list.length) return false;
    for (const e of list.slice(0, tdStat(w, "bnk")))
      tdShot({ k: "ban", x: tx + 6 * tdTopK(), y: w.y - 36 * tdTopK(), tgt: e, src: w, sp: BAN_SP, dmg: tdStat(w, "dmg"), ph: Math.random() * 6, wyl: rchPkt(w, 13, -32) });
    w.anim = 1;
    tdSfx("ban");
    return true;
  },
});
// Czy bańka wieży w uniesie stwora e
const banUnosi = (w, e) => !TD_EN[e.t].boss && !TD_EN[e.t].noSlow && !(e.stopIm > 0) && !(e.jmp > 0) && !(e.pch > 0) && (!tdHeavy(e) || !!tdStat(w, "duz"));
// Bańka w locie; zwraca true, gdy już zniknęła (doleciała albo cel przepadł)
function banLot(s, dt) {
  const e = s.tgt;
  if (!e || e.hp <= 0) return (TD.rings.push({ k: "pluk", x: s.x, y: s.y, r: 9, t: 0, max: 0.25 }), true);
  const dx = e.x - s.x,
    dy = e.y - s.y,
    dist = Math.hypot(dx, dy) || 1;
  if (dist > 9) {
    const k = Math.min(dist, s.sp * dt) / dist;
    ((s.x += dx * k), (s.y += dy * k));
    return false;
  }
  e.pend = Math.max(0, (e.pend || 0) - s.dmg);
  const b = { e, w: s.src, dmg: s.dmg, x: e.x, y: e.y, t: 0 };
  if (banUnosi(s.src, e)) {
    const u = tdStat(s.src, "uno");
    tdStop(e, u);
    e.ice = 0; // to nie lód, tylko bańka
    b.t = e.ban = e.banM = u;
    (TD.banki = TD.banki || []).push(b);
  } else banPeka(b);
  return true;
}
function banPeka(b) {
  const r = tdStat(b.w, "area"),
    traf = tdNear(b.x, b.y, r),
    dr = tdMoc(b.w, "dro");
  for (const o of traf) tdHit(o, b.dmg, false, false, b.w);
  TD.rings.push({ k: "pluk", x: b.x, y: b.y - 8, r, t: 0, max: 0.4 });
  if (dr)
    for (const o of tdNear(b.x, b.y, 100)
      .filter((q) => !traf.includes(q))
      .slice(0, dr[0])) {
      TD.rings.push({ k: "banl", x: b.x, y: b.y - 8, x2: o.x, y2: o.y - 6, t: 0, max: 0.35 });
      tdWtor(o, b.dmg * dr[1], b.w);
    }
  tdSfx("banp");
}
// co krok gry: schnięcie, bańki i fale Muszli
function wodaTick(dt) {
  for (const e of TD.enemies) {
    if (e.mok > 0) e.mok -= dt;
    if (e.ban > 0) e.ban -= dt;
  }
  if (TD.banki && TD.banki.length) {
    for (const b of TD.banki) {
      if (b.e.hp > 0) ((b.x = b.e.x), (b.y = b.e.y));
      if ((b.t -= dt) <= 0 || b.e.hp <= 0) ((b.t = 0), (b.e.ban = 0), banPeka(b));
    }
    TD.banki = TD.banki.filter((b) => b.t > 0);
  }
  if (!TD.fale || !TD.fale.length) return;
  for (const f of TD.fale) {
    f.d -= MUS_SP * dt;
    const p = { t: "lat", route: f.route, d: Math.max(0, f.d), seg: 0 };
    tdPosAt(p);
    if (Math.hypot(p.x - f.x, p.y - f.y) > 0.2) f.a = Math.atan2(p.y - f.y, p.x - f.x);
    ((f.x = p.x), (f.y = p.y));
    for (const e of tdNear(f.x, f.y, MUS_R)) {
      if (f.byly.has(e)) continue;
      const par = tdUmbrella(e);
      if (par) par.umb = Math.max(1, par.umb - 2); // z tdHit razem 3 ciosy
      tdZdarcie(e);
      tdHit(e, tdStat(f.w, "dmg") * (f.sila || 1) * (f.byly.size ? 1 : tdMoc(f.w, "per") || 1), false, false, f.w);
      f.byly.add(e);
      const sp = tdStat(f.w, "spy");
      if (sp && e.hp > 0 && !tdHeavy(e)) tdKnock(e, sp);
      tdFx(e.x, e.y, "#BFE6FF", 4, true);
    }
  }
  TD.fale = TD.fale.filter((f) => f.d > f.kon);
}
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  des: (v) => `Moczy i rani wszystkich w zasięgu ${v("rng")}: ${v("dmg")} co ${tdNum(v("rate"))} s · mokry stwór przez ${tdNum(v("moks"))} s dostaje o ${tdPct(v("mok"))} więcej od wież gromu i lodu`,
  mus: (v) => `Fala co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń każdemu na ${v("dal")} drogi, zmywa osłony` + (v("spy") ? ` · spycha lekkie stwory o ${v("spy")}` : "") + ` · zasięg ${v("rng")}`,
  akw: (v) => `${v("str") > 1 ? "Dwa strumienie, każdy" : "Strumień"} ${v("dmg")} obrażeń każdemu w linii co ${tdNum(v("rate"))} s · zasięg ${v("rng")}`,
  ban: (v) =>
    `${v("bnk") > 1 ? "Dwie bańki" : "Bańka"} co ${tdNum(v("rate"))} s: unosi ${v("duz") ? "także ciężkie stwory" : "lekkiego stwora"} na ${tdNum(v("uno"))} s, potem ${v("dmg")} obrażeń w kręgu ${v("area")} · zasięg ${v("rng")}`,
});
// Liczby nowych wież: k – pole, i – ikonka, f – zapis wartości, n – wiersz tabeli w Poradniku (29c), l – podpis kafelka, c – tło.
// Biorą je tdSkyChips (24c), TD_CHIP (26d), tdTowerRows i TD_TILE (29c).
const zwS = (x) => tdNum(x) + " s",
  zwP = (x) => "+" + Math.round(100 * x) + "%";
const TD_STATY = [
  { k: "mok", i: "💧", f: zwP, n: "Od gromu i lodu", l: "od gromu i lodu", c: "#DCEBFB" },
  { k: "moks", i: "⌛", f: zwS, n: "Mokry przez", l: "mokry przez", c: "#E4E6FA" },
  { k: "dal", i: "🌊", f: String, n: "Fala płynie", l: "fala płynie", c: "#DCEBFB" },
  { k: "spy", i: "↩", f: String, n: "Spycha lekkie o", l: "spycha lekkie o", c: "#E4E6FA" },
  { k: "str", i: "➶", f: String, n: "Strumieni naraz", l: "strumieni naraz", c: "#DCEBFB" },
  { k: "uno", i: "◯", f: zwS, n: "Unosi na", l: "unosi na", c: "#DCEBFB" },
  { k: "duz", i: "🐘", f: () => "tak", n: "Unosi ciężkie", l: "unosi ciężkie", c: "#FFE9DC" },
  { k: "bnk", i: "✚", f: String, n: "Baniek naraz", l: "baniek naraz", c: "#E4E6FA" },
];
