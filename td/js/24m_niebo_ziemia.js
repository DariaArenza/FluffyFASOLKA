// 24m_niebo_ziemia.js — Little Bean Defense: cztery wieże ziemi (roz Różana, moz Moździerz, muc Muchomor, kre Kret): dane, moce i działanie.
// Role zaakceptowane 25.12.2026 (docs/td/wieze.md). Każda robi coś innego:
//   roz – rozkłada na drodze kolczaste kłębki (TD.klebki), także w przerwie; na początku fali ma pełny zapas,
//   moz – bomba leci łukiem w największą grupę, daleko, ale nie blisko wieży (rmin),
//   muc – trucizna zabiera procent zdrowia (truj; pola stwora tru, truP, truW, truS), najlepsza na olbrzymy,
//   kre – wyskakuje spod drogi pod największą grupą, podrzuca ją i ogłusza (pole stwora pod).
// Woła: tdSkyFire (24c) – OGN_FIRE, tdUpdShots (25) – TD_LOT, tdSim (25) – ziemiaTick, tdStartWave (25) – klebPelno, tdHit (25c) – trujPop. Rysunki: 28zd.
Object.assign(TD_TOWERS, {
  roz: {
    n: "Różana",
    d: "Rozkłada na drodze kolczaste kłębki. Każdy czeka na stwora, kłuje go i znika. Kłębki leżą też w przerwie, a na początku fali jest ich pełny zapas.",
    lvMax: 4,
    cost: 70,
    up: [
      [50, 0],
      [85, 0],
      [135, TD_MASTER_EN],
    ],
    dmg: [21, 31, 46, 60, 58],
    rng: [108, 113, 118, 125, 125],
    rate: [1.4, 1.3, 1.2, 1.4, 1.3],
    kln: [6, 7, 8, 16, 9], // ile kłębków najwyżej leży na drodze
    klr: [1, 1, 1, 2, 1], // ile rzuca naraz
    klz: [1, 1, 1, 1, 3], // ile stworów kłuje jeden kłębek
    lv4: "rzuca po dwa kłębki i ma ich dwa razy więcej",
    lv4b: "jeden kłębek kłuje trzy stwory, zanim zniknie",
    way: ["Gęsty krzew", "Twarde kolce"],
    wayI: ["dwa", "trzy"],
  },
  moz: {
    n: "Moździerz",
    d: "Strzela rzadko, ale daleko i w całą grupę: bomba spada tam, gdzie stworów jest najwięcej. Nie sięga stworów tuż obok, więc postaw przy nim inną wieżę.",
    lvMax: 4,
    cost: 100,
    up: [
      [70, 0],
      [120, 0],
      [170, TD_MASTER_EN],
    ],
    dmg: [15, 22, 32, 48, 25],
    rng: [205, 212, 220, 230, 230],
    rmin: [75, 75, 75, 75, 75], // bliżej nie strzela
    rate: [3.5, 3.4, 3.3, 3.2, 3.2],
    area: [42, 44, 46, 58, 42],
    bom: [1, 1, 1, 1, 3],
    lv4: "wielka bomba bije mocniej i w większym kręgu",
    lv4b: "strzela trzema mniejszymi bombami w trzy miejsca",
    way: ["Wielka bomba", "Trzy bomby"],
    wayI: ["moc", "trzy"],
  },
  muc: {
    n: "Muchomor",
    d: "Zatruwa stwora z największym zdrowiem. Trucizna zabiera procent zdrowia, omija pancerz i działa też za zasięgiem, więc jest najlepsza na olbrzymy. Na bossów działa słabiej.",
    lvMax: 4,
    cost: 85,
    up: [
      [60, 0],
      [100, 0],
      [150, TD_MASTER_EN],
    ],
    dmg: [15, 22, 30, 40, 40],
    rng: [112, 117, 122, 129, 129],
    rate: [1.2, 1.15, 1.1, 1, 1],
    tru: [0.03, 0.036, 0.042, 0.05, 0.08], // część pełnego zdrowia na sekundę
    trs: [5, 5, 5, 5, 5],
    trn: [1, 1, 1, 3, 1], // ile stworów zatruwa naraz
    lv4: "chmura zarodników zatruwa trzy stwory naraz",
    lv4b: "trucizna działa dużo mocniej",
    way: ["Zarodniki", "Mocny jad"],
    wayI: ["trzy", "moc"],
  },
  kre: {
    n: "Kret",
    d: "Kopie pod drogą i co kilka sekund wyskakuje pod największą grupą stworów. Podrzuca je, rani i ogłusza. Bossa tylko spowalnia.",
    lvMax: 4,
    cost: 95,
    up: [
      [65, 0],
      [110, 0],
      [160, TD_MASTER_EN],
    ],
    dmg: [18, 26, 36, 50, 40],
    rng: [140, 146, 152, 160, 160],
    rate: [4, 3.8, 3.6, 3.4, 3.4],
    area: [36, 38, 40, 48, 42],
    stop: [0.7, 0.8, 0.9, 1.3, 1],
    nor: [1, 1, 1, 1, 2],
    lv4: "wielki kopiec: większy krąg i dłuższe ogłuszenie",
    lv4b: "dwa krety wyskakują w dwóch miejscach",
    way: ["Wielki kopiec", "Dwa krety"],
    wayI: ["sze", "dwa"],
  },
});
Object.assign(TD_MOCE, {
  roz: {
    2: mocChl(0.75, "Zadrapanie"),
    3: ["pek", 0.4, "Pękające kłębki", "Kłębek po ukłuciu pęka i rani stwory obok za 40% obrażeń"],
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  moz: {
    2: mocChl(0.65, "Wstrząs"),
    3: ["odl", 0.4, "Odłamki", "Wybuch rani też stwory trochę dalej, za 40% obrażeń"],
    5: mocZnak(0.15, "Huk"),
    6: mocLam(),
    7: mocObie(),
  },
  muc: {
    2: ["rozs", 3, "Rozsiewanie", "Gdy zatruty stwór przepadnie, trucizna przechodzi na najbliższego na 3 s"],
    3: mocChl(0.8, "Mdłości"),
    5: mocDob(),
    6: mocLam(),
    7: mocObie(),
  },
  kre: {
    2: mocZdz(),
    3: mocZnak(0.12, "Piach w oczach"),
    5: ["mon", 25, "Znaleziony skarb", "Po każdej fali przynosi 25 monet"],
    6: mocLam(),
    7: mocObie(),
  },
});
Object.assign(TD_OBIE, { kln: 1, klr: 1, klz: 1, bom: 1, tru: 1, trn: 1, nor: 1, stop: 1 });
const TD_ZIE = ["roz", "moz", "muc", "kre", "olb"]; // wieże ziemi (olb – 24pb)
const KLEB_R = 13, // jak blisko stwór musi wejść na kłębek
  KLEB_PRZ = 0.35, // co ile s kłębek przybywa w przerwie
  MOZ_LOT = 0.9, // ile s leci bomba
  TRU_KROK = 0.5,
  TRU_BOSS = 0.35, // na bossa trucizna działa tyle razy słabiej
  TRU_MAX = [0.6, 0.25]; // tyle zdrowia najwyżej zabierze trucizna jednemu stworowi: zwykłemu, bossowi

// ---------- Różana ----------
// Punkty drogi w zasięgu wieży (co 8 px), wspólny kawałek dwóch dróg tylko raz
function klebDroga(w) {
  const r = tdStat(w, "rng") * (w.bR || 1);
  if (w.drP && w.drR === r) return w.drP;
  const out = [];
  for (const R of [TD.routeA, TD.routeB].filter(Boolean)) {
    const p = { t: "lat", route: R, d: 0, seg: 0 };
    for (let d = 40; d < R.len - 26; d += 8) {
      if (R === TD.routeB && d < TD.forkD) continue;
      p.d = d;
      tdPosAt(p);
      if (Math.hypot(p.x - w.x, p.y - w.y + 12) <= r) out.push([p.x, p.y]);
    }
  }
  w.drR = r;
  return (w.drP = out);
}
const klebMoje = (w) => (TD.klebki || []).filter((q) => q.w === w).length;
// Nowy kłębek w miejscu najdalej od innych (z ośmiu wylosowanych); szybko – bez lotu z wieży
function klebNowy(w, szybko) {
  const P = klebDroga(w);
  if (!P.length) return false;
  TD.klebki = TD.klebki || [];
  let b = null,
    bd = -1;
  for (let i = 0; i < 8; i++) {
    const q = P[Math.floor(Math.random() * P.length)],
      d = Math.min(200, ...TD.klebki.map((o) => Math.hypot(o.x - q[0], o.y - q[1])));
    if (d > bd) ((bd = d), (b = q));
  }
  TD.klebki.push({ w, x: b[0] + 8 * (Math.random() - 0.5), y: b[1] + 8 * (Math.random() - 0.5), n: tdStat(w, "klz"), lot: szybko ? 0 : 0.35, byly: new Set(), ph: 6 * Math.random() });
  return true;
}
// Początek fali: każda Różana ma pełny zapas
function klebPelno() {
  for (const w of TD.towers) if (w.k === "roz") for (let i = klebMoje(w); i < tdStat(w, "kln"); i++) if (!klebNowy(w, true)) break;
}
function klebTick(dt) {
  if (TD.mode === "build")
    for (const w of TD.towers) {
      if (w.k !== "roz" || (w.klT = (w.klT || 0) + dt) < KLEB_PRZ) continue;
      w.klT = 0;
      if (klebMoje(w) < tdStat(w, "kln") && klebNowy(w)) w.anim = 0.6;
    }
  if (!TD.klebki || !TD.klebki.length) return;
  for (const q of TD.klebki) {
    if (q.lot > 0) {
      q.lot -= dt;
      continue;
    }
    for (const e of TD.enemies) {
      if (q.n <= 0) break;
      if (e.hp <= 0 || e.jmp > 0 || e.pch > 0 || Math.abs(e.x - q.x) > KLEB_R || Math.hypot(e.x - q.x, e.y - q.y) > KLEB_R || q.byly.has(e)) continue;
      q.byly.add(e);
      q.n--;
      const d = tdStat(q.w, "dmg"),
        pek = tdMoc(q.w, "pek");
      tdHit(e, d, false, false, q.w);
      if (pek) for (const o of tdNear(q.x, q.y, 38)) if (o !== e) tdWtor(o, pek * d, q.w);
      TD.rings.push({ k: "kolc", x: q.x, y: q.y, r: pek ? 38 : 16, t: 0, max: 0.35 });
      tdSfx("rozk");
    }
  }
  TD.klebki = TD.klebki.filter((q) => q.n > 0 && TD.towers.includes(q.w) && q.w.k === "roz");
}
// ---------- wspólne ----------
// Środek największej grupy: stwór z list, wokół którego w promieniu r jest najwięcej stworów (ciężkie liczą się podwójnie); pomin – stwory już wybranych grup
function zieGrupa(list, r, pomin) {
  let b = null,
    bs = 0;
  for (const c of list) {
    if (pomin && pomin.has(c)) continue;
    let s = 0;
    for (const o of TD.enemies) if (o.hp > 0 && !(pomin && pomin.has(o)) && Math.hypot(o.x - c.x, o.y - c.y) < r) s += tdHeavy(o) ? 2 : 1;
    if (s > bs || (s === bs && b && c.d - c.route.len > b.d - b.route.len)) ((bs = s), (b = c));
  }
  if (b && pomin) for (const o of tdNear(b.x, b.y, r)) pomin.add(o);
  return b;
}
Object.assign(OGN_FIRE, {
  roz(w) {
    const brak = tdStat(w, "kln") - klebMoje(w);
    if (brak <= 0) return false;
    for (let i = 0; i < Math.min(brak, tdStat(w, "klr")); i++) if (!klebNowy(w)) return false;
    TD.rings.push({ k: "platk", x: w.x, y: w.y - 40 * tdTopK(), f: w.x, t: 0, max: 0.8 });
    w.anim = 1;
    tdSfx("roz");
    return true;
  },
  moz(w, inR, tx, ty) {
    const list = TD.enemies.filter((e) => inR(e) && Math.hypot(e.x - tx, e.y - ty) >= tdStat(w, "rmin")),
      r = tdStat(w, "area"),
      byly = new Set();
    if (!list.length) return false;
    for (let i = 0; i < tdStat(w, "bom"); i++) {
      const e = zieGrupa(list, r, byly) || list[i % list.length],
        // gdzie stwór będzie, gdy bomba spadnie
        p = { t: e.t, route: e.route, d: Math.min(e.route.len, e.d + tdEnemySpeed(e) * MOZ_LOT), seg: 0 };
      tdPosAt(p);
      if (!i) w.aim = Math.atan2(p.y - ty, p.x - tx);
      const [x0, y0] = mozWylot(w, w.aim);
      TD.shots.push({ k: "bom", x: x0, y: y0, x0, y0, x1: p.x, y1: p.y, t: -0.12 * i, src: w, dmg: tdStat(w, "dmg"), r });
    }
    w.anim = 1;
    tdSfx("moz");
    return true;
  },
  muc(w, inR) {
    const s = tdStat(w, "trs"),
      p = tdStat(w, "tru"),
      zdrowy = (e) => !(e.tru > 0.6 && e.truP >= p) && trujZostalo(e) > 0,
      list = TD.enemies.filter(inR).sort((a, b) => zdrowy(b) - zdrowy(a) || b.max - a.max);
    if (!list.length) return false;
    for (const e of list.slice(0, tdStat(w, "trn"))) {
      tdHit(e, tdStat(w, "dmg"), false, false, w);
      truj(e, w, p, s);
      TD.rings.push({ k: "zaro", x: e.x, y: e.y - 6, x0: w.x, y0: w.y - 34 * tdTopK(), r: 20, t: 0, max: 0.6 });
    }
    w.anim = 1;
    tdSfx("muc");
    return true;
  },
  kre(w, inR) {
    const list = TD.enemies.filter(inR),
      r = tdStat(w, "area"),
      byly = new Set();
    if (!list.length) return false;
    for (let i = 0; i < tdStat(w, "nor"); i++) {
      const c = zieGrupa(list, r, byly);
      if (!c) break;
      const { x, y } = c;
      for (const e of tdNear(x, y, r)) {
        tdHit(e, tdStat(w, "dmg"), false, false, w);
        if (e.hp <= 0) continue;
        if (!TD_EN[e.t].boss && !(e.stopIm > 0) && !TD_EN[e.t].noSlow) e.pod = 0.5; // podskok (rysunek, 26b)
        tdStop(e, tdStat(w, "stop"));
        e.ice = 0;
      }
      TD.rings.push({ k: "kret", x, y: y + 4, r, t: 0, max: 0.9 });
    }
    w.anim = 1.6;
    tdSfx("kre");
    return true;
  },
});
// Bomba w locie; zwraca true, gdy spadła
function bomLot(s, dt) {
  if ((s.t += dt) < 0) return false;
  const p = Math.min(1, s.t / MOZ_LOT);
  s.x = s.x0 + (s.x1 - s.x0) * p;
  s.y = s.y0 + (s.y1 - s.y0) * p;
  if (p < 1) return false;
  const traf = tdNear(s.x1, s.y1, s.r),
    odl = tdMoc(s.src, "odl");
  for (const e of traf) tdHit(e, s.dmg, false, false, s.src);
  if (odl) for (const e of tdNear(s.x1, s.y1, s.r + 30)) if (!traf.includes(e)) tdWtor(e, odl * s.dmg, s.src);
  TD.rings.push({ k: "bum", x: s.x1, y: s.y1, r: s.r, t: 0, max: 0.55 });
  tdSfx("mozb");
  return true;
}
Object.assign(TD_LOT, { ban: banLot, bom: bomLot });
// ---------- trucizna ----------
const trujZostalo = (e) => TRU_MAX[TD_EN[e.t].boss ? 1 : 0] - (e.truS || 0);
function truj(e, w, p, s) {
  if (e.hp <= 0) return;
  if (!(e.tru > 0)) ((e.truT = 0), (e.truP = 0));
  if (p >= e.truP) ((e.truP = p), (e.truW = w));
  e.tru = Math.max(e.tru || 0, s);
}
// Pokonany zatruty stwór („Rozsiewanie”)
function trujPop(e) {
  const r = e.tru > 0 && tdMoc(e.truW, "rozs");
  if (!r) return;
  const o = tdNear(e.x, e.y, 90)
    .filter((q) => q !== e && !(q.tru > 0) && trujZostalo(q) > 0)
    .sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y))[0];
  if (!o) return;
  truj(o, e.truW, e.truP, r);
  TD.rings.push({ k: "zaro", x: o.x, y: o.y - 6, x0: e.x, y0: e.y - 6, r: 16, t: 0, max: 0.5 });
}
// co krok gry: kłębki i trucizna
function ziemiaTick(dt) {
  klebTick(dt);
  for (const e of TD.enemies) {
    if (e.pod > 0) e.pod -= dt;
    if (!(e.tru > 0) || e.hp <= 0) continue;
    e.tru -= dt;
    e.truT += dt;
    if (e.truT < TRU_KROK) continue;
    e.truT -= TRU_KROK;
    const q = Math.min(trujZostalo(e), e.truP * TRU_KROK * (TD_EN[e.t].boss ? TRU_BOSS : 1));
    if (q <= 0) {
      e.tru = 0;
      continue;
    }
    e.truS = (e.truS || 0) + q;
    TD_WTOR++; // trucizna nie uruchamia mocy trafienia
    tdHit(e, q * e.max, true, true, e.truW);
    TD_WTOR--;
  }
}
// ---------- opisy ----------
Object.assign(OGN_TXT, {
  roz: (v) =>
    `Kłębek co ${tdNum(v("rate"))} s${v("klr") > 1 ? " (po dwa)" : ""}, na drodze leży ich do ${v("kln")} · kłuje ${v("klz") > 1 ? v("klz") + " stwory" : "jednego stwora"} za ${v("dmg")} · zasięg ${v("rng")}`,
  moz: (v) => `${v("bom") > 1 ? "Trzy bomby" : "Bomba"} co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń w kręgu ${v("area")} · zasięg od ${v("rmin")} do ${v("rng")}`,
  muc: (v) =>
    `Obrażenia ${v("dmg")} co ${tdNum(v("rate"))} s i trucizna: ${zwPr(v("tru"))} pełnego zdrowia na sekundę przez ${tdNum(v("trs"))} s, najwyżej ${tdPct(TRU_MAX[0])} zdrowia (bossowi ${tdPct(TRU_MAX[1])})` +
    (v("trn") > 1 ? ` · zatruwa ${v("trn")} stwory naraz` : "") +
    ` · zasięg ${v("rng")}`,
  kre: (v) =>
    `${v("nor") > 1 ? "Dwa krety wyskakują" : "Wyskakuje"} co ${tdNum(v("rate"))} s: ${v("dmg")} obrażeń w kręgu ${v("area")} i ogłuszenie na ${tdNum(v("stop"))} s (bossa tylko spowalnia) · zasięg ${v("rng")}`,
});
const zwPr = (x) => tdNum(100 * x) + "%";
TD_STATY.push(
  { k: "kln", i: "✹", f: String, n: "Kłębków na drodze", l: "kłębków na drodze", c: "#F3E2CF" },
  { k: "klr", i: "✚", f: String, n: "Rzuca naraz", l: "rzuca naraz", c: "#E4E6FA" },
  { k: "klz", i: "➶", f: String, n: "Kłębek kłuje stworów", l: "kłuje stworów", c: "#FFE3EA" },
  { k: "rmin", i: "⊘", f: String, n: "Nie sięga bliżej niż", l: "nie sięga bliżej", c: "#FFE9DC" },
  { k: "bom", i: "💣", f: String, n: "Bomb naraz", l: "bomb naraz", c: "#E4E6FA" },
  { k: "tru", i: "☠", f: zwPr, n: "Trucizna na sekundę", l: "zdrowia na s", c: "#E3F2CF" },
  { k: "trs", i: "⌛", f: zwS, n: "Zatruty przez", l: "zatruty przez", c: "#E3F2CF" },
  { k: "trn", i: "✚", f: String, n: "Zatruwa naraz", l: "zatruwa naraz", c: "#E4E6FA" },
  { k: "nor", i: "✚", f: String, n: "Kretów naraz", l: "kretów naraz", c: "#E4E6FA" },
);
